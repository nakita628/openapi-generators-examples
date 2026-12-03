import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AttachmentMasterCardActionRefundSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the attached Attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentMasterCardActionRefund' })

export type AttachmentMasterCardActionRefund = z.infer<
  typeof AttachmentMasterCardActionRefundSchema
>

export const AdditionalInformationSchema = z
  .object({
    category: z
      .string()
      .meta({
        description: 'The category of the refund, required for chargeback.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description: 'The reason to refund, required for chargeback.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Comment about the refund.', readOnly: true, writeOnly: false })
      .exactOptional(),
    attachment: z
      .array(AttachmentMasterCardActionRefundSchema)
      .meta({
        description: 'The Attachments to attach to the refund request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    terms_and_conditions: z
      .string()
      .meta({
        description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalInformation' })

export type AdditionalInformation = z.infer<typeof AdditionalInformationSchema>

export const AdditionalTransactionInformationCategorySchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Who created this category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Whether this category is active. Only relevant for user-defined categories.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    order: z
      .int()
      .meta({ description: 'The sort order of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description_translated: z
      .string()
      .meta({
        description: 'The translation of the description of the category.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'The color of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'The icon of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalTransactionInformationCategory' })

export type AdditionalTransactionInformationCategory = z.infer<
  typeof AdditionalTransactionInformationCategorySchema
>

export const AdditionalTransactionInformationCategoryListingSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Who created this category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Whether this category is active. Only relevant for user-defined categories.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    order: z
      .int()
      .meta({ description: 'The sort order of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description_translated: z
      .string()
      .meta({
        description: 'The translation of the description of the category.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'The color of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'The icon of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalTransactionInformationCategoryListing' })

export type AdditionalTransactionInformationCategoryListing = z.infer<
  typeof AdditionalTransactionInformationCategoryListingSchema
>

export const AdditionalTransactionInformationCategoryUserDefinedSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The category.', readOnly: false, writeOnly: true })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Whether this category is active. Only relevant for user-defined categories.',
        readOnly: false,
        writeOnly: true,
      }),
    description: z
      .string()
      .meta({ description: 'The description of the category.', readOnly: false, writeOnly: true })
      .exactOptional(),
    color: z
      .string()
      .meta({ description: 'The color of the category.', readOnly: false, writeOnly: true })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'The icon of the category.', readOnly: false, writeOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'AdditionalTransactionInformationCategoryUserDefined' })

export type AdditionalTransactionInformationCategoryUserDefined = z.infer<
  typeof AdditionalTransactionInformationCategoryUserDefinedSchema
>

export const BunqIdSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'An integer ID of an object. Unique per object type.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqId' })

export type BunqId = z.infer<typeof BunqIdSchema>

export const AdditionalTransactionInformationCategoryUserDefinedCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'AdditionalTransactionInformationCategoryUserDefinedCreate' })

export type AdditionalTransactionInformationCategoryUserDefinedCreate = z.infer<
  typeof AdditionalTransactionInformationCategoryUserDefinedCreateSchema
>

export const AddressSchema = z
  .object({
    street: z
      .string()
      .meta({ description: 'The street.', readOnly: false, writeOnly: false })
      .exactOptional(),
    house_number: z
      .string()
      .meta({ description: 'The house number.', readOnly: false, writeOnly: false })
      .exactOptional(),
    po_box: z
      .string()
      .meta({ description: 'The PO box.', readOnly: false, writeOnly: false })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: 'The postal code.', readOnly: false, writeOnly: false })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: 'The city.', readOnly: false, writeOnly: false })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country as an ISO 3166-1 alpha-2 country code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    extra: z
      .string()
      .meta({
        description: 'The apartment, building or other extra information for addresses.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    mailbox_name: z
      .string()
      .meta({
        description: 'The name on the mailbox (only used for Postal and Shipping addresses).',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    province: z
      .string()
      .meta({
        description: 'The province according to local standard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    is_user_address_updated: z
      .boolean()
      .meta({
        description: 'To show whether user created or updated her address for app event listing.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const AmountSchema = z
  .object({
    value: z
      .string()
      .meta({
        description: 'The amount formatted to two decimal places.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const AttachmentUrlSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The file type of attachment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The URL where the attachment can be downloaded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentUrl' })

export type AttachmentUrl = z.infer<typeof AttachmentUrlSchema>

export const AttachmentSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of the attachment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    content_type: z
      .string()
      .meta({
        description: "The content type of the attachment's file.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    urls: z
      .array(AttachmentUrlSchema)
      .meta({
        description: 'The URLs where the file can be downloaded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const AttachmentConversationContentListingSchema = z
  .object({})
  .meta({ ref: 'AttachmentConversationContentListing' })

export type AttachmentConversationContentListing = z.infer<
  typeof AttachmentConversationContentListingSchema
>

export const AttachmentMonetaryAccountSchema = z
  .object({})
  .meta({ ref: 'AttachmentMonetaryAccount' })

export type AttachmentMonetaryAccount = z.infer<typeof AttachmentMonetaryAccountSchema>

export const AttachmentMonetaryAccountContentListingSchema = z
  .object({})
  .meta({ ref: 'AttachmentMonetaryAccountContentListing' })

export type AttachmentMonetaryAccountContentListing = z.infer<
  typeof AttachmentMonetaryAccountContentListingSchema
>

export const AttachmentMonetaryAccountCreateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the attachment created.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentMonetaryAccountCreate' })

export type AttachmentMonetaryAccountCreate = z.infer<typeof AttachmentMonetaryAccountCreateSchema>

export const AttachmentMonetaryAccountPaymentSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the attached Attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount this Attachment is attached from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'AttachmentMonetaryAccountPayment' })

export type AttachmentMonetaryAccountPayment = z.infer<
  typeof AttachmentMonetaryAccountPaymentSchema
>

export const AttachmentPublicSchema = z.object({}).meta({ ref: 'AttachmentPublic' })

export type AttachmentPublic = z.infer<typeof AttachmentPublicSchema>

export const AttachmentPublicContentListingSchema = z
  .object({})
  .meta({ ref: 'AttachmentPublicContentListing' })

export type AttachmentPublicContentListing = z.infer<typeof AttachmentPublicContentListingSchema>

export const AttachmentPublicCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'AttachmentPublicCreate' })

export type AttachmentPublicCreate = z.infer<typeof AttachmentPublicCreateSchema>

export const AttachmentPublicReadSchema = z
  .object({
    uuid: z
      .string()
      .meta({ description: 'The UUID of the attachment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the attachment's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the attachment's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: AttachmentSchema.meta({
      description: 'The attachment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'AttachmentPublicRead' })

export type AttachmentPublicRead = z.infer<typeof AttachmentPublicReadSchema>

export const AttachmentUserContentListingSchema = z
  .object({})
  .meta({ ref: 'AttachmentUserContentListing' })

export type AttachmentUserContentListing = z.infer<typeof AttachmentUserContentListingSchema>

export const AttachmentUserReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the attachment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the attachment's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the attachment's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: AttachmentSchema.meta({
      description: 'The attachment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'AttachmentUserRead' })

export type AttachmentUserRead = z.infer<typeof AttachmentUserReadSchema>

export const ImageSchema = z
  .object({
    attachment_public_uuid: z
      .string()
      .meta({
        description: 'The public UUID of the public attachment containing the image.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    content_type: z
      .string()
      .meta({
        description: 'The content-type as a MIME filetype.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    height: z
      .int()
      .meta({ description: 'The image height in pixels.', readOnly: true, writeOnly: false })
      .exactOptional(),
    width: z
      .int()
      .meta({ description: 'The image width in pixels.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'Image' })

export type Image = z.infer<typeof ImageSchema>

export const AvatarSchema = z
  .object({
    uuid: z
      .string()
      .meta({ description: 'The public UUID of the avatar.', readOnly: false, writeOnly: false })
      .exactOptional(),
    anchor_uuid: z
      .string()
      .meta({
        description: 'The public UUID of object this avatar is anchored to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    image: z
      .array(ImageSchema)
      .meta({
        description: 'The actual image information of this avatar.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    style: z
      .string()
      .meta({
        description: 'The style (if applicable) for this Avatar.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Avatar' })

export type Avatar = z.infer<typeof AvatarSchema>

export const AvatarCreateSchema = z
  .object({
    uuid: z
      .string()
      .meta({ description: 'The UUID of the created avatar.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'AvatarCreate' })

export type AvatarCreate = z.infer<typeof AvatarCreateSchema>

export const AvatarReadSchema = z
  .object({
    uuid: z
      .string()
      .meta({ description: 'The UUID of the created avatar.', readOnly: true, writeOnly: false })
      .exactOptional(),
    image: z
      .array(ImageSchema)
      .meta({ description: 'The content type of the image.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'AvatarRead' })

export type AvatarRead = z.infer<typeof AvatarReadSchema>

export const LabelUserSchema = z
  .object({
    uuid: z
      .string()
      .meta({
        description: 'The public UUID of the label-user.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The name to be displayed for this user, as it was given on the request.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country of the user. 000 stands for "unknown"',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The current avatar of the user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    public_nick_name: z
      .string()
      .meta({ description: 'The current nickname of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'LabelUser' })

export type LabelUser = z.infer<typeof LabelUserSchema>

export const PointerSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The alias value.', readOnly: false, writeOnly: false })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The alias name.', readOnly: false, writeOnly: false })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description: 'The pointer service. Only required for external counterparties.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Pointer' })

export type Pointer = z.infer<typeof PointerSchema>

export const LabelMonetaryAccountSchema = z
  .object({
    iban: z
      .string()
      .meta({ description: 'The IBAN of the monetary account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The name to display with this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The avatar of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_user: LabelUserSchema.meta({
      description: 'The user this monetary account belongs to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunq_me: PointerSchema.meta({
      description: 'Bunq.me pointer with type and value.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    is_light: z
      .boolean()
      .meta({
        description: 'Whether or not the monetary account is light.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    swift_bic: z
      .string()
      .meta({ description: 'The BIC used for a SWIFT payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    swift_account_number: z
      .string()
      .meta({
        description: 'The account number used for a SWIFT payment. May or may not be an IBAN.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    transferwise_account_number: z
      .string()
      .meta({
        description:
          'The account number used for a Transferwise payment. May or may not be an IBAN.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    transferwise_bank_code: z
      .string()
      .meta({
        description: 'The bank code used for a Transferwise payment. May or may not be a BIC.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_category_code: z
      .string()
      .meta({ description: 'The merchant category code.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'LabelMonetaryAccount' })

export type LabelMonetaryAccount = z.infer<typeof LabelMonetaryAccountSchema>

export const BankSwitchServiceNetherlandsIncomingSchema = z
  .object({
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The label of the monetary of this switch service.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: "The IBAN alias that's displayed for this switch service.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the switch service.', readOnly: false, writeOnly: false })
      .exactOptional(),
    user_alias: LabelUserSchema.meta({
      description: 'The label of the user creator of this switch service.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    sub_status: z
      .string()
      .meta({
        description: 'The sub status of the switch service.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_start_desired: z
      .string()
      .meta({
        description: 'The timestamp when the switch service desired to be start.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_start_actual: z
      .string()
      .meta({
        description: 'The timestamp when the switch service actually starts.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_end: z
      .string()
      .meta({
        description: 'The timestamp when the switch service ends.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: AttachmentSchema.meta({
      description: 'Reference to the bank transfer form for this switch-service.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rejection_reason: z
      .string()
      .meta({ description: 'Rejection reason enum.', readOnly: true, writeOnly: false })
      .exactOptional(),
    rejection_reason_description: z
      .string()
      .meta({
        description: 'Rejection reason description to be shown to the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    rejection_reason_description_translated: z
      .string()
      .meta({
        description: 'Rejection reason description to be shown to the user, translated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    rejection_reason_together_url: z
      .string()
      .meta({ description: 'Rejection reason together URL.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'BankSwitchServiceNetherlandsIncoming' })

export type BankSwitchServiceNetherlandsIncoming = z.infer<
  typeof BankSwitchServiceNetherlandsIncomingSchema
>

export const PaymentArrivalExpectedSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'Indicates when we expect the payment to arrive.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time: z
      .string()
      .meta({
        description: 'The time when the payment is expected to arrive.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentArrivalExpected' })

export type PaymentArrivalExpected = z.infer<typeof PaymentArrivalExpectedSchema>

export const GeolocationSchema = z
  .object({
    latitude: z
      .int()
      .meta({
        description: 'The latitude for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    longitude: z
      .int()
      .meta({
        description: 'The longitude for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    altitude: z
      .int()
      .meta({
        description: 'The altitude for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    radius: z
      .int()
      .meta({
        description: 'The radius for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Geolocation' })

export type Geolocation = z.infer<typeof GeolocationSchema>

export const RequestInquiryReferenceSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the request inquiry (batch).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestInquiryReference' })

export type RequestInquiryReference = z.infer<typeof RequestInquiryReferenceSchema>

export const ErrorSchema = z
  .array(
    z.object({
      error_description: z
        .string()
        .meta({ description: 'The error description in English.' })
        .exactOptional(),
      error_description_translated: z
        .string()
        .meta({ description: "The error description translated to the user's language." })
        .exactOptional(),
    }),
  )
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const GinmonTransactionSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_description: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_description_translated: z
      .string()
      .meta({
        description: 'The translated status of the transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_billing: AmountSchema.meta({
      description: 'The final amount the user will pay or receive.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_billing_original: AmountSchema.meta({
      description: 'The estimated amount the user will pay or receive.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    isin: z
      .string()
      .meta({ description: 'The ISIN of the security.', readOnly: true, writeOnly: false })
      .exactOptional(),
    external_identifier: z
      .string()
      .meta({
        description: 'External identifier of this order at Ginmon.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user: LabelUserSchema.meta({
      description: 'The label of the user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    event_id: z
      .int()
      .meta({
        description: 'The id of the event of transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'GinmonTransaction' })

export type GinmonTransaction = z.infer<typeof GinmonTransactionSchema>

export const PaymentSuspendedOutgoingSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of the payment.', readOnly: false, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .string()
      .meta({
        description: 'The ID of the monetary account the payment was sent from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_execution: z
      .string()
      .meta({
        description: 'The time this payment should be executed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentSuspendedOutgoing' })

export type PaymentSuspendedOutgoing = z.infer<typeof PaymentSuspendedOutgoingSchema>

export const PaymentFeeSchema = z
  .object({
    value: z
      .string()
      .meta({
        description: 'The amount formatted to two decimal places.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_id: z
      .int()
      .meta({
        description: 'The id of the invoice related to possible payment fee.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentFee' })

export type PaymentFee = z.infer<typeof PaymentFeeSchema>

type PaymentType = {
  amount?: z.infer<typeof AmountSchema>
  counterparty_alias?: z.infer<typeof LabelMonetaryAccountSchema>
  description?: string
  attachment?: z.infer<typeof AttachmentMonetaryAccountPaymentSchema>[]
  merchant_reference?: string
  allow_bunqto?: boolean
  id?: number
  created?: string
  updated?: string
  monetary_account_id?: number
  alias?: z.infer<typeof LabelMonetaryAccountSchema>
  type?: string
  sub_type?: string
  payment_arrival_expected?: z.infer<typeof PaymentArrivalExpectedSchema>
  bunqto_status?: string
  bunqto_sub_status?: string
  bunqto_share_url?: string
  bunqto_expiry?: string
  bunqto_time_responded?: string
  batch_id?: number
  scheduled_id?: number
  address_shipping?: z.infer<typeof AddressSchema>
  address_billing?: z.infer<typeof AddressSchema>
  geolocation?: z.infer<typeof GeolocationSchema>
  request_reference_split_the_bill?: z.infer<typeof RequestInquiryReferenceSchema>[]
  balance_after_mutation?: z.infer<typeof AmountSchema>
  payment_auto_allocate_instance?: z.infer<typeof PaymentAutoAllocateInstanceSchema>
  payment_suspended_outgoing?: z.infer<typeof PaymentSuspendedOutgoingSchema>
  payment_fee?: z.infer<typeof PaymentFeeSchema>
}

export const PaymentSchema: z.ZodType<PaymentType> = z
  .object({
    amount: AmountSchema.meta({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The Attachments attached to the Payment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    allow_bunqto: z
      .boolean()
      .meta({
        description: 'Whether or not sending a bunq.to payment is allowed.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the created Payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the Payment was done.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description:
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description:
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_arrival_expected: PaymentArrivalExpectedSchema.meta({
      description: 'Information about the expected arrival of the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqto_status: z
      .string()
      .meta({ description: 'The status of the bunq.to payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bunqto_sub_status: z
      .string()
      .meta({
        description: 'The sub status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqto_share_url: z
      .string()
      .meta({ description: 'The status of the bunq.to payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bunqto_expiry: z
      .string()
      .meta({
        description: 'When bunq.to payment is about to expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqto_time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the bunq.to payment was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the PaymentBatch if this Payment was part of one.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the JobScheduled if the Payment was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description: 'A shipping Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description: 'A billing Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the Payment was done from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    balance_after_mutation: AmountSchema.meta({
      description: 'The new balance of the monetary account after the mutation.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_auto_allocate_instance: z
      .lazy(() => PaymentAutoAllocateInstanceSchema)
      .meta({
        description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_suspended_outgoing: PaymentSuspendedOutgoingSchema.meta({
      description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_fee: PaymentFeeSchema.meta({
      description: 'Incurred fee for the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

type PaymentAutoAllocateInstanceType = {
  id?: number
  created?: string
  updated?: string
  payment_auto_allocate_id?: number
  status?: string
  error_message?: z.infer<typeof ErrorSchema>[]
  payment_batch?: z.infer<typeof PaymentBatchSchema>
  payment_id?: number
  all_ginmon_transaction_order?: z.infer<typeof GinmonTransactionSchema>[]
}

export const PaymentAutoAllocateInstanceSchema: z.ZodType<PaymentAutoAllocateInstanceType> = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the PaymentAutoAllocateInstance.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_auto_allocate_id: z
      .int()
      .meta({
        description: 'The ID of the payment auto allocate this instance belongs to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The error message, if the payment auto allocating failed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_batch: z
      .lazy(() => PaymentBatchSchema)
      .meta({
        description: 'The payment batch allocating all the payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_id: z
      .int()
      .meta({
        description: 'The ID of the payment that triggered the allocating of the payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_ginmon_transaction_order: z
      .array(GinmonTransactionSchema)
      .meta({
        description: 'All Ginmon transaction orders executed with this instance.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateInstance' })

export type PaymentAutoAllocateInstance = z.infer<typeof PaymentAutoAllocateInstanceSchema>

type PaymentBatchType = { payments?: z.infer<typeof PaymentBatchAnchoredPaymentSchema> }

export const PaymentBatchSchema: z.ZodType<PaymentBatchType> = z
  .object({
    payments: z
      .lazy(() => PaymentBatchAnchoredPaymentSchema)
      .meta({
        description: 'The list of mutations that were made.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentBatch' })

export type PaymentBatch = z.infer<typeof PaymentBatchSchema>

type PaymentBatchAnchoredPaymentType = { Payment?: z.infer<typeof PaymentSchema>[] }

export const PaymentBatchAnchoredPaymentSchema: z.ZodType<PaymentBatchAnchoredPaymentType> = z
  .object({
    Payment: z
      .array(z.lazy(() => PaymentSchema))
      .meta({ description: '', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentBatchAnchoredPayment' })

export type PaymentBatchAnchoredPayment = z.infer<typeof PaymentBatchAnchoredPaymentSchema>

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = z
  .object({
    bank_switch_service: BankSwitchServiceNetherlandsIncomingSchema.meta({
      description: 'The bank switch service details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'The payment made using bank switch service.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'BankSwitchServiceNetherlandsIncomingPayment' })

export type BankSwitchServiceNetherlandsIncomingPayment = z.infer<
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = z
  .object({
    bank_switch_service: BankSwitchServiceNetherlandsIncomingSchema.meta({
      description: 'The bank switch service details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'The payment made using bank switch service.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'BankSwitchServiceNetherlandsIncomingPaymentRead' })

export type BankSwitchServiceNetherlandsIncomingPaymentRead = z.infer<
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const BillingContractSubscriptionSchema = z
  .object({
    subscription_type: z
      .string()
      .meta({
        description:
          'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the billing contract.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the billing contract was made.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the billing contract was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    contract_date_start: z
      .string()
      .meta({
        description: 'The date from when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    contract_date_end: z
      .string()
      .meta({
        description: 'The date until when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    contract_version: z
      .int()
      .meta({
        description: 'The version of the billing contract.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    subscription_type_downgrade: z
      .string()
      .meta({
        description:
          'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The subscription status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The subscription substatus.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'BillingContractSubscription' })

export type BillingContractSubscription = z.infer<typeof BillingContractSubscriptionSchema>

export const BillingContractSubscriptionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the billing contract.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the billing contract was made.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the billing contract was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    contract_date_start: z
      .string()
      .meta({
        description: 'The date from when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    contract_date_end: z
      .string()
      .meta({
        description: 'The date until when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    contract_version: z
      .int()
      .meta({
        description: 'The version of the billing contract.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    subscription_type: z
      .string()
      .meta({
        description:
          'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    subscription_type_downgrade: z
      .string()
      .meta({
        description:
          'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The subscription status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The subscription substatus.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'BillingContractSubscriptionListing' })

export type BillingContractSubscriptionListing = z.infer<
  typeof BillingContractSubscriptionListingSchema
>

export const BirdeeInvestmentPortfolioGoalSchema = z
  .object({
    amount_target: AmountSchema.meta({
      description: 'The investment goal amount.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The investment goal end time.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'BirdeeInvestmentPortfolioGoal' })

export type BirdeeInvestmentPortfolioGoal = z.infer<typeof BirdeeInvestmentPortfolioGoalSchema>

export const BirdeeInvestmentPortfolioBalanceSchema = z
  .object({
    amount_available: AmountSchema.meta({
      description: 'The current valuation of the portfolio, minus any amount pending withdrawal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_deposit_total: AmountSchema.meta({
      description: 'The total amount deposited.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_withdrawal_total: AmountSchema.meta({
      description: 'The total amount withdrawn.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_fee_total: AmountSchema.meta({
      description: 'The total fee amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_profit: AmountSchema.meta({
      description: 'The difference between the netto deposited amount and the current valuation.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_deposit_pending: AmountSchema.meta({
      description: "The amount that's sent to Birdee, but pending investment on the portfolio.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_withdrawal_pending: AmountSchema.meta({
      description: "The amount that's sent to Birdee, but pending withdrawal.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'BirdeeInvestmentPortfolioBalance' })

export type BirdeeInvestmentPortfolioBalance = z.infer<
  typeof BirdeeInvestmentPortfolioBalanceSchema
>

export const BirdeePortfolioAllocationSchema = z
  .object({
    instrument_currency: z
      .string()
      .meta({ description: 'Currency of the instrument.', readOnly: true, writeOnly: false })
      .exactOptional(),
    instrument_asset_class: z
      .string()
      .meta({ description: 'Asset Class of the instrument.', readOnly: true, writeOnly: false })
      .exactOptional(),
    instrument_asset_class_name: z
      .string()
      .meta({ description: 'Name of the asset class.', readOnly: true, writeOnly: false })
      .exactOptional(),
    instrument_isin: z
      .string()
      .meta({ description: 'ISIN code of the instrument.', readOnly: true, writeOnly: false })
      .exactOptional(),
    instrument_name: z
      .string()
      .meta({ description: 'Name of the instrument.', readOnly: true, writeOnly: false })
      .exactOptional(),
    instrument_region_name: z
      .string()
      .meta({
        description: 'Name of the geographical region covered by the instrument',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    instrument_key_information_document_uri: z
      .string()
      .meta({
        description: 'Key Information Document of the instrument.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    weight: z
      .string()
      .meta({
        description: 'Weight of the financial instrument in the model portfolio.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    quantity: z
      .string()
      .meta({
        description: 'Quantity of the financial instrument in the portfolio.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    price: z
      .string()
      .meta({
        description: 'Unit price of the financial instrument.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount: z
      .string()
      .meta({
        description: 'Monetary amount of the financial instrument in the portfolio.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BirdeePortfolioAllocation' })

export type BirdeePortfolioAllocation = z.infer<typeof BirdeePortfolioAllocationSchema>

export const BirdeeInvestmentPortfolioSchema = z
  .object({
    risk_profile_type: z
      .string()
      .meta({
        description: 'The type of risk profile associated with the portfolio.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    investment_theme: z
      .string()
      .meta({ description: 'The investment theme.', readOnly: false, writeOnly: false })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name associated with the investment portfolio.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    goal: BirdeeInvestmentPortfolioGoalSchema.meta({
      description: 'The investment goal.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status of the portfolio.', readOnly: true, writeOnly: false })
      .exactOptional(),
    number_of_strategy_change_annual_maximum: z
      .int()
      .meta({
        description: 'Maximum number of strategy changes in a year.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_strategy_change_annual_used: z
      .int()
      .meta({
        description: 'Maximum number of strategy changes used.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    external_identifier: z
      .string()
      .meta({
        description: 'The external identifier of the portfolio.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    balance: BirdeeInvestmentPortfolioBalanceSchema.meta({
      description: 'The investment portfolio balance.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    allocations: z
      .array(BirdeePortfolioAllocationSchema)
      .meta({
        description: 'The allocations of the investment portfolio.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BirdeeInvestmentPortfolio' })

export type BirdeeInvestmentPortfolio = z.infer<typeof BirdeeInvestmentPortfolioSchema>

export const BunqMeMerchantAvailableSchema = z
  .object({
    merchant_type: z
      .string()
      .meta({
        description: 'A merchant type supported by bunq.me.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    available: z
      .boolean()
      .meta({
        description: 'Whether or not the merchant is available for the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeMerchantAvailable' })

export type BunqMeMerchantAvailable = z.infer<typeof BunqMeMerchantAvailableSchema>

export const BunqMeFundraiserProfileSchema = z
  .object({
    pointer: PointerSchema.meta({
      description: 'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    color: z
      .string()
      .meta({
        description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: AttachmentPublicSchema.meta({
      description: 'The attachment attached to the fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invite_profile_name: z
      .string()
      .meta({
        description: 'Provided if the user has enabled their invite link.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_available: z
      .array(BunqMeMerchantAvailableSchema)
      .meta({ description: 'List of available merchants.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeFundraiserProfile' })

export type BunqMeFundraiserProfile = z.infer<typeof BunqMeFundraiserProfileSchema>

export const BunqMeFundraiserProfileUserListingSchema = z
  .object({
    monetary_account_id: z
      .int()
      .meta({
        description: 'Id of the monetary account on which you want to receive bunq.me payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    owner_user_id: z
      .int()
      .meta({ description: 'Id of the user owning the profile.', readOnly: true, writeOnly: false })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: AttachmentPublicSchema.meta({
      description: 'The attachment used for the background of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    pointer: PointerSchema.meta({
      description: 'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeFundraiserProfileUserListing' })

export type BunqMeFundraiserProfileUserListing = z.infer<
  typeof BunqMeFundraiserProfileUserListingSchema
>

export const BunqMeFundraiserProfileUserReadSchema = z
  .object({
    monetary_account_id: z
      .int()
      .meta({
        description: 'Id of the monetary account on which you want to receive bunq.me payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    owner_user_id: z
      .int()
      .meta({ description: 'Id of the user owning the profile.', readOnly: true, writeOnly: false })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: AttachmentPublicSchema.meta({
      description: 'The attachment used for the background of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    pointer: PointerSchema.meta({
      description: 'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeFundraiserProfileUserRead' })

export type BunqMeFundraiserProfileUserRead = z.infer<typeof BunqMeFundraiserProfileUserReadSchema>

export const BunqMeFundraiserResultSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the bunq.me.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_fundraiser_profile: BunqMeFundraiserProfileSchema.meta({
      description: 'The bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payments: z
      .array(PaymentSchema)
      .meta({
        description: 'The list of payments, paid to the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeFundraiserResult' })

export type BunqMeFundraiserResult = z.infer<typeof BunqMeFundraiserResultSchema>

export const BunqMeFundraiserResultReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the bunq.me.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_fundraiser_profile: BunqMeFundraiserProfileSchema.meta({
      description: 'The bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payments: z
      .array(PaymentSchema)
      .meta({
        description: 'The list of payments, paid to the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeFundraiserResultRead' })

export type BunqMeFundraiserResultRead = z.infer<typeof BunqMeFundraiserResultReadSchema>

export const BunqMeTabEntrySchema = z
  .object({
    amount_inquired: AmountSchema.meta({
      description: 'The requested Amount.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for the bunq.me. Maximum 9000 characters.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'The uuid of the bunq.me.', readOnly: true, writeOnly: false })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_available: z
      .array(BunqMeMerchantAvailableSchema)
      .meta({ description: 'List of available merchants.', readOnly: true, writeOnly: false })
      .exactOptional(),
    invite_profile_name: z
      .string()
      .meta({
        description: 'Provided if the user has enabled their invite link.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeTabEntry' })

export type BunqMeTabEntry = z.infer<typeof BunqMeTabEntrySchema>

export const BunqMeTabSchema = z
  .object({
    bunqme_tab_entry: BunqMeTabEntrySchema.meta({
      description: 'The bunq.me entry containing the payment information.',
      readOnly: false,
      writeOnly: false,
    }),
    status: z
      .string()
      .meta({
        description:
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    event_id: z
      .int()
      .meta({
        description: "The ID of the related event if the bunqMeTab made by 'split' functionality.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeTab' })

export type BunqMeTab = z.infer<typeof BunqMeTabSchema>

export const BunqMeTabCreateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created bunq.me.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeTabCreate' })

export type BunqMeTabCreate = z.infer<typeof BunqMeTabCreateSchema>

export const BunqMeTabResultInquirySchema = z
  .object({
    payment: PaymentSchema.meta({
      description: 'The payment made for the Tab.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunq_me_tab_id: z
      .int()
      .meta({
        description: 'The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeTabResultInquiry' })

export type BunqMeTabResultInquiry = z.infer<typeof BunqMeTabResultInquirySchema>

export const BunqMeTabListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created bunq.me.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the bunq.me expired or will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the bunq.me was sent from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias_monetary_account: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqme_tab_share_url: z
      .string()
      .meta({
        description: 'The url that points to the bunq.me page.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_tab_entry: BunqMeTabEntrySchema.meta({
      description: 'The bunq.me entry containing the payment information.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqme_tab_entries: z
      .array(BunqMeTabEntrySchema)
      .meta({
        description: 'The bunq.me tab entries attached to this bunq.me Tab.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    result_inquiries: z
      .array(BunqMeTabResultInquirySchema)
      .meta({
        description: 'The list of bunq.me result Inquiries successfully made and paid.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeTabListing' })

export type BunqMeTabListing = z.infer<typeof BunqMeTabListingSchema>

export const BunqMeTabReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created bunq.me.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the bunq.me expired or will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the bunq.me was sent from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias_monetary_account: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqme_tab_share_url: z
      .string()
      .meta({
        description: 'The url that points to the bunq.me page.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_tab_entry: BunqMeTabEntrySchema.meta({
      description: 'The bunq.me entry containing the payment information.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqme_tab_entries: z
      .array(BunqMeTabEntrySchema)
      .meta({
        description: 'The bunq.me tab entries attached to this bunq.me Tab.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    result_inquiries: z
      .array(BunqMeTabResultInquirySchema)
      .meta({
        description: 'The list of bunq.me result Inquiries successfully made and paid.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'BunqMeTabRead' })

export type BunqMeTabRead = z.infer<typeof BunqMeTabReadSchema>

export const BunqMeTabResultResponseSchema = z
  .object({
    payment: PaymentSchema.meta({
      description: 'The payment made for the bunq.me tab.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'BunqMeTabResultResponse' })

export type BunqMeTabResultResponse = z.infer<typeof BunqMeTabResultResponseSchema>

export const BunqMeTabResultResponseReadSchema = z
  .object({
    payment: PaymentSchema.meta({
      description: 'The payment made for the bunq.me tab.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'BunqMeTabResultResponseRead' })

export type BunqMeTabResultResponseRead = z.infer<typeof BunqMeTabResultResponseReadSchema>

export const BunqMeTabUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'BunqMeTabUpdate' })

export type BunqMeTabUpdate = z.infer<typeof BunqMeTabUpdateSchema>

export const CardCountryPermissionSchema = z
  .object({
    country: z
      .string()
      .meta({
        description: 'The country to allow transactions in (e.g. NL, DE).',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({ description: 'Expiry time of this rule.', readOnly: false, writeOnly: true })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the card country permission entry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardCountryPermission' })

export type CardCountryPermission = z.infer<typeof CardCountryPermissionSchema>

export const CardPinAssignmentSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'PIN type. Can be PRIMARY, SECONDARY or TERTIARY',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    routing_type: z
      .string()
      .meta({ description: 'Routing type.', readOnly: false, writeOnly: false })
      .exactOptional(),
    pin_code: z
      .string()
      .meta({
        description: 'The 4 digit PIN to be assigned to this account.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The ID of the monetary account to assign to this pin for the card.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the card pin assignment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardPinAssignment' })

export type CardPinAssignment = z.infer<typeof CardPinAssignmentSchema>

export const CardPrimaryAccountNumberSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID for this Virtual PAN.', readOnly: false, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for this PAN.', readOnly: false, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status for this PAN, only for Online Cards.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The ID of the monetary account to assign to this PAN, only for Online Cards.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({ description: 'The UUID for this Virtual PAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    four_digit: z
      .string()
      .meta({ description: 'The last four digits of the PAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the PAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'CardPrimaryAccountNumber' })

export type CardPrimaryAccountNumber = z.infer<typeof CardPrimaryAccountNumberSchema>

export const CardSchema = z
  .object({
    pin_code: z
      .string()
      .meta({
        description: 'The plaintext pin code. Requests require encryption to be enabled.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    activation_code: z
      .string()
      .meta({
        description:
          'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    order_status: z
      .string()
      .meta({
        description:
          'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    card_limit: AmountSchema.meta({
      description: 'The spending limit for the card.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    card_limit_atm: AmountSchema.meta({
      description: 'The ATM spending limit for the card.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    country_permission: z
      .array(CardCountryPermissionSchema)
      .meta({
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    primary_account_numbers: z
      .array(CardPrimaryAccountNumberSchema)
      .meta({
        description: 'Array of PANs and their attributes.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id_fallback: z
      .int()
      .meta({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name as it will be on the card.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    second_line: z
      .string()
      .meta({
        description: 'The second line of text on the card',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    cancellation_reason: z
      .string()
      .meta({ description: 'The reason for card cancellation.', readOnly: false, writeOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'Card' })

export type Card = z.infer<typeof CardSchema>

export const CardBatchEntrySchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The ID of the card that needs to be updated.',
        readOnly: false,
        writeOnly: true,
      }),
    status: z
      .string()
      .meta({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    card_limit: AmountSchema.meta({
      description: 'The spending limit for the card.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    card_limit_atm: AmountSchema.meta({
      description: 'The ATM spending limit for the card.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    country_permission: z
      .array(CardCountryPermissionSchema)
      .meta({
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    monetary_account_id_fallback: z
      .int()
      .meta({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardBatchEntry' })

export type CardBatchEntry = z.infer<typeof CardBatchEntrySchema>

export const CardBatchSchema = z
  .object({
    cards: z
      .array(CardBatchEntrySchema)
      .meta({
        description: 'The cards that need to be updated.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'CardBatch' })

export type CardBatch = z.infer<typeof CardBatchSchema>

export const CardBatchCreateSchema = z
  .object({
    updated_card_ids: z
      .array(BunqIdSchema)
      .meta({
        description: 'The ids of the cards that have been updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardBatchCreate' })

export type CardBatchCreate = z.infer<typeof CardBatchCreateSchema>

export const CardBatchReplaceEntrySchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The ID of the card that needs to be replaced.',
        readOnly: false,
        writeOnly: true,
      }),
    name_on_card: z
      .string()
      .meta({
        description:
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    second_line: z
      .string()
      .meta({ description: 'The second line on the card.', readOnly: false, writeOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'CardBatchReplaceEntry' })

export type CardBatchReplaceEntry = z.infer<typeof CardBatchReplaceEntrySchema>

export const CardBatchReplaceSchema = z
  .object({
    cards: z
      .array(CardBatchReplaceEntrySchema)
      .meta({
        description: 'The cards that need to be replaced.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'CardBatchReplace' })

export type CardBatchReplace = z.infer<typeof CardBatchReplaceSchema>

export const CardBatchReplaceCreateSchema = z
  .object({
    updated_card_ids: z
      .array(BunqIdSchema)
      .meta({
        description: 'The ids of the cards that have been replaced.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardBatchReplaceCreate' })

export type CardBatchReplaceCreate = z.infer<typeof CardBatchReplaceCreateSchema>

export const CardCreditSchema = z
  .object({
    first_line: z
      .string()
      .meta({
        description:
          'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    second_line: z
      .string()
      .meta({
        description:
          'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        readOnly: false,
        writeOnly: true,
      }),
    name_on_card: z
      .string()
      .meta({
        description:
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        readOnly: false,
        writeOnly: true,
      }),
    preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name that can be put on the card.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    alias: PointerSchema.meta({
      description:
        'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of card to order. Can be MASTERCARD.',
        readOnly: false,
        writeOnly: true,
      }),
    product_type: z
      .string()
      .meta({
        description: 'The product type of the card to order.',
        readOnly: false,
        writeOnly: true,
      }),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    monetary_account_id_fallback: z
      .int()
      .meta({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    order_status: z
      .string()
      .meta({
        description:
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardCredit' })

export type CardCredit = z.infer<typeof CardCreditSchema>

export const CardCreditCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardCreditCreate' })

export type CardCreditCreate = z.infer<typeof CardCreditCreateSchema>

export const CardDebitSchema = z
  .object({
    second_line: z
      .string()
      .meta({
        description:
          'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        readOnly: false,
        writeOnly: true,
      }),
    name_on_card: z
      .string()
      .meta({
        description:
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        readOnly: false,
        writeOnly: true,
      }),
    preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name that can be put on the card.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    alias: PointerSchema.meta({
      description:
        'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of card to order. Can be MAESTRO or MASTERCARD.',
        readOnly: false,
        writeOnly: true,
      }),
    product_type: z
      .string()
      .meta({
        description: 'The product type of the card to order.',
        readOnly: false,
        writeOnly: true,
      }),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    monetary_account_id_fallback: z
      .int()
      .meta({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    order_status: z
      .string()
      .meta({
        description:
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardDebit' })

export type CardDebit = z.infer<typeof CardDebitSchema>

export const CardDebitCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardDebitCreate' })

export type CardDebitCreate = z.infer<typeof CardDebitCreateSchema>

export const CardGeneratedCvc2Schema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardGeneratedCvc2' })

export type CardGeneratedCvc2 = z.infer<typeof CardGeneratedCvc2Schema>

export const CardGeneratedCvc2CreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardGeneratedCvc2Create' })

export type CardGeneratedCvc2Create = z.infer<typeof CardGeneratedCvc2CreateSchema>

export const CardGeneratedCvc2ListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the cvc code.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the cvc code's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the cvc code's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    cvc2: z
      .string()
      .meta({ description: 'The cvc2 code.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({ description: 'Expiry time of the cvc2.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'CardGeneratedCvc2Listing' })

export type CardGeneratedCvc2Listing = z.infer<typeof CardGeneratedCvc2ListingSchema>

export const CardGeneratedCvc2ReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the cvc code.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the cvc code's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the cvc code's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    cvc2: z
      .string()
      .meta({ description: 'The cvc2 code.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({ description: 'Expiry time of the cvc2.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'CardGeneratedCvc2Read' })

export type CardGeneratedCvc2Read = z.infer<typeof CardGeneratedCvc2ReadSchema>

export const CardGeneratedCvc2UpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardGeneratedCvc2Update' })

export type CardGeneratedCvc2Update = z.infer<typeof CardGeneratedCvc2UpdateSchema>

export const IssuerSchema = z
  .object({
    bic: z
      .string()
      .meta({ description: 'The BIC code.', readOnly: false, writeOnly: false })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the bank.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'Issuer' })

export type Issuer = z.infer<typeof IssuerSchema>

export const MonetaryAccountProfileFillSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of the profile.', readOnly: false, writeOnly: false })
      .exactOptional(),
    balance_preferred: AmountSchema.meta({
      description: 'The goal balance.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    balance_threshold_low: AmountSchema.meta({
      description: 'The low threshold balance.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    issuer: IssuerSchema.meta({
      description: 'The bank the fill is supposed to happen from, with BIC and bank name.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountProfileFill' })

export type MonetaryAccountProfileFill = z.infer<typeof MonetaryAccountProfileFillSchema>

export const MonetaryAccountProfileDrainSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of the profile.', readOnly: false, writeOnly: false })
      .exactOptional(),
    balance_preferred: AmountSchema.meta({
      description: 'The goal balance.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    balance_threshold_high: AmountSchema.meta({
      description: 'The high threshold balance.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    savings_account_alias: LabelMonetaryAccountSchema.meta({
      description: 'The savings monetary account.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountProfileDrain' })

export type MonetaryAccountProfileDrain = z.infer<typeof MonetaryAccountProfileDrainSchema>

export const MonetaryAccountProfileSchema = z
  .object({
    profile_fill: MonetaryAccountProfileFillSchema.meta({
      description: 'The profile settings for triggering the fill of a monetary account.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    profile_drain: MonetaryAccountProfileDrainSchema.meta({
      description: 'The profile settings for moving excesses to a savings account',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountProfile' })

export type MonetaryAccountProfile = z.infer<typeof MonetaryAccountProfileSchema>

export const MonetaryAccountSettingSchema = z
  .object({
    color: z
      .string()
      .meta({
        description: 'The color chosen for the MonetaryAccount.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description: 'The icon chosen for the MonetaryAccount.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    default_avatar_status: z
      .string()
      .meta({
        description:
          'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    restriction_chat: z
      .string()
      .meta({
        description: 'The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sdd_expiration_action: z
      .string()
      .meta({
        description:
          'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSetting' })

export type MonetaryAccountSetting = z.infer<typeof MonetaryAccountSettingSchema>

export const MonetaryAccountBudgetSchema = z
  .object({
    all_category: z
      .array(z.string())
      .meta({
        description:
          'DEPRECATED. The list of categories on which the user wants to set the budget.',
        readOnly: false,
        writeOnly: true,
      }),
    amount: AmountSchema.meta({
      description: 'DEPRECATED. The amount for the budget.',
      readOnly: false,
      writeOnly: true,
    }),
    recurrence_type: z
      .string()
      .meta({
        description: 'DEPRECATED. The recurrence type for the automatic top-up.',
        readOnly: false,
        writeOnly: true,
      }),
    monetary_account_source_funding_id: z
      .int()
      .meta({
        description:
          "DEPRECATED. The monetary account's ID from/to which the missing/exceeding funds will be transferred.",
        readOnly: false,
        writeOnly: true,
      }),
    payment_day_of_month: z
      .int()
      .meta({
        description: 'DEPRECATED. The day of the month for the automatic top-up.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountBudget' })

export type MonetaryAccountBudget = z.infer<typeof MonetaryAccountBudgetSchema>

export const ShareDetailPaymentSchema = z
  .object({
    make_payments: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to make payments from the shared account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    make_draft_payments: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to make draft payments from the shared account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_balance: z
      .boolean()
      .meta({
        description: 'If set to true, the invited user will be able to view the account balance.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_old_events: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to view events from before the share was active.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_new_events: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareDetailPayment' })

export type ShareDetailPayment = z.infer<typeof ShareDetailPaymentSchema>

export const ShareDetailReadOnlySchema = z
  .object({
    view_balance: z
      .boolean()
      .meta({
        description: 'If set to true, the invited user will be able to view the account balance.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_old_events: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to view events from before the share was active.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_new_events: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareDetailReadOnly' })

export type ShareDetailReadOnly = z.infer<typeof ShareDetailReadOnlySchema>

export const ShareDetailDraftPaymentSchema = z
  .object({
    make_draft_payments: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to make draft payments from the shared account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_balance: z
      .boolean()
      .meta({
        description: 'If set to true, the invited user will be able to view the account balance.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_old_events: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to view events from before the share was active.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    view_new_events: z
      .boolean()
      .meta({
        description:
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareDetailDraftPayment' })

export type ShareDetailDraftPayment = z.infer<typeof ShareDetailDraftPaymentSchema>

export const ShareDetailSchema = z
  .object({
    payment: ShareDetailPaymentSchema.meta({
      description:
        "The share details for a payment share. In the response 'payment' is replaced by 'ShareDetailPayment'.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    read_only: ShareDetailReadOnlySchema.meta({
      description:
        "The share details for viewing a share. In the response 'read_only' is replaced by 'ShareDetailReadOnly'.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    draft_payment: ShareDetailDraftPaymentSchema.meta({
      description:
        "The share details for a draft payment share. In the response 'draft_payment' is replaced by 'ShareDetailDraftPayment'.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ShareDetail' })

export type ShareDetail = z.infer<typeof ShareDetailSchema>

export const CompanyEmployeeSettingAdyenCardTransactionSchema = z
  .object({
    pointer_counter_user: PointerSchema.meta({
      description: 'The pointer to the employee for which you want to create a card.',
      readOnly: false,
      writeOnly: true,
    }),
    status: z
      .string()
      .meta({
        description: 'Whether the user is allowed to use Tap to Pay.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_payout_id: z
      .int()
      .meta({
        description:
          'The ID of the monetary account where Tap to Pay transactions should be paid out to.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CompanyEmployeeSettingAdyenCardTransaction' })

export type CompanyEmployeeSettingAdyenCardTransaction = z.infer<
  typeof CompanyEmployeeSettingAdyenCardTransactionSchema
>

export const CompanyEmployeeCardSchema = z
  .object({
    pointer_counter_user: PointerSchema.meta({
      description: 'The pointer to the employee for which you want to create a card.',
      readOnly: false,
      writeOnly: true,
    }),
    pointer_monetary_account: PointerSchema.meta({
      description:
        'The pointer to the monetary account that will be connected at first with the card.',
      readOnly: false,
      writeOnly: true,
    }),
    type: z
      .string()
      .meta({ description: 'The type of card to order.', readOnly: false, writeOnly: true }),
    product_type: z
      .string()
      .meta({
        description: 'The product type of the card to order.',
        readOnly: false,
        writeOnly: true,
      }),
    company_name_on_card: z
      .string()
      .meta({
        description: 'The name of the company that should be displayed on the card.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    employee_name_on_card: z
      .string()
      .meta({
        description: 'The name of the employee that should be displayed on the card.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    employee_preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name as it will be on the card.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    amount_limit_monthly: AmountSchema.meta({
      description: 'The monthly spending limit for this employee on the card.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the employee card.', readOnly: false, writeOnly: false })
      .exactOptional(),
    card: CardSchema.meta({
      description: 'The actual card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_spent_monthly: AmountSchema.meta({
      description: 'The monthly spend for this employee on the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    number_of_company_employee_card_receipt_pending: z
      .int()
      .meta({
        description: 'The number of transactions that still need a receipt.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CompanyEmployeeCard' })

export type CompanyEmployeeCard = z.infer<typeof CompanyEmployeeCardSchema>

export const RelationUserSchema = z
  .object({
    user_id: z
      .string()
      .meta({ description: "The user's ID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    counter_user_id: z
      .string()
      .meta({ description: "The counter user's ID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    label_user: LabelUserSchema.meta({
      description: "The user's label.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_label_user: LabelUserSchema.meta({
      description: "The counter user's label.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    relationship: z
      .string()
      .meta({ description: 'The requested relation type.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: "The request's status, only for UPDATE.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_status: z
      .string()
      .meta({ description: 'The account status of a user', readOnly: true, writeOnly: false })
      .exactOptional(),
    counter_user_status: z
      .string()
      .meta({ description: 'The account status of a user', readOnly: true, writeOnly: false })
      .exactOptional(),
    company_employee_setting_adyen_card_transaction:
      CompanyEmployeeSettingAdyenCardTransactionSchema.meta({
        description: 'Tap to Pay settings for the company employee.',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
    all_company_employee_card: z
      .array(CompanyEmployeeCardSchema)
      .meta({
        description: 'Cards accessible by the company employee',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RelationUser' })

export type RelationUser = z.infer<typeof RelationUserSchema>

export const ShareInviteMonetaryAccountResponseSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description:
          'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the ShareInviteBankResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp of the ShareInviteBankResponse creation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp of the ShareInviteBankResponse last update.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counter_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account and user who created the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_cancelled: LabelUserSchema.meta({
      description: 'The user who cancelled the share if it has been revoked or rejected.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description:
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    draft_share_invite_bank_id: z
      .int()
      .meta({
        description: 'The id of the draft share invite bank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    share_detail: ShareDetailSchema.meta({
      description: 'The share details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    access_type: z
      .string()
      .meta({
        description:
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    relation_user: RelationUserSchema.meta({
      description: 'All of the relation users towards this MA.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    share_type: z
      .string()
      .meta({
        description: 'The share type, either STANDARD or MUTUAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ description: 'The start date of this share.', readOnly: true, writeOnly: false })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The expiration date of this share.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of this share. It is basically the monetary account description.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountResponse' })

export type ShareInviteMonetaryAccountResponse = z.infer<
  typeof ShareInviteMonetaryAccountResponseSchema
>

export const FulfillmentSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'Type of the information fulfillment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description: 'The reason why this fulfillment is requested.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_translated: z
      .string()
      .meta({
        description: 'The translated reason why this fulfillment is requested.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'Status of this fulfillment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_mandatory: z
      .string()
      .meta({
        description: 'Time when the information fulfillment becomes mandatory.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The user id this fulfillment is required for.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_status_allowed: z
      .array(z.string())
      .meta({
        description: 'The allowed statusses for this fulfillment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Fulfillment' })

export type Fulfillment = z.infer<typeof FulfillmentSchema>

export const CoOwnerSchema = z
  .object({
    alias: LabelUserSchema.meta({
      description: 'The Alias of the co-owner.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'Can be: ACCEPTED, REJECTED, PENDING or REVOKED',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CoOwner' })

export type CoOwner = z.infer<typeof CoOwnerSchema>

export const CoOwnerInviteResponseSchema = z
  .object({
    status: z
      .string()
      .meta({
        description:
          "The status of the invite. Can be PENDING, REVOKED (the user deletes the share inquiry before it's accepted) or ACCEPTED",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account and user who get the invite for the joint account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account and user who created the joint account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({ description: 'The ID of the monetaryAccount', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_type: z
      .string()
      .meta({
        description: 'The extension type of the monetaryAccount',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    freeze_status: z
      .string()
      .meta({ description: 'The freeze_status of the invite.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label_freeze_user: LabelUserSchema.meta({
      description: 'The label of the user that froze the coowner invite (if frozen).',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CoOwnerInviteResponse' })

export type CoOwnerInviteResponse = z.infer<typeof CoOwnerInviteResponseSchema>

export const OpenBankingProviderBankSchema = z
  .object({
    account_information_service_status: z
      .string()
      .meta({
        description: 'Whether we support Open Banking budgeting using the bank provider.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    payment_information_service_status: z
      .string()
      .meta({
        description: 'Whether we support top ups using the bank provider.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the bank provider.', readOnly: true, writeOnly: false })
      .exactOptional(),
    aiia_provider_id: z
      .string()
      .meta({
        description: 'The external identifier for this bank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'Country of provider', readOnly: true, writeOnly: false })
      .exactOptional(),
    all_payment_method_allowed_sepa: z
      .array(z.string())
      .meta({
        description: 'All payment methods allowed for Sepa payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_payment_method_allowed_domestic: z
      .array(z.string())
      .meta({
        description: 'All payment methods allowed for Domestic payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    audience_business_status: z
      .boolean()
      .meta({
        description: 'Whether business banking is supported by the provider.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    audience_private_status: z
      .boolean()
      .meta({
        description: 'Whether personal banking is supported by the provider.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The avatar of the bank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'OpenBankingProviderBank' })

export type OpenBankingProviderBank = z.infer<typeof OpenBankingProviderBankSchema>

export const OpenBankingAccountSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of this account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    iban: z
      .string()
      .meta({ description: 'The iban of this account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_synced_last: z
      .string()
      .meta({
        description:
          'The timestamp of the last time the account was synced with our open banking partner.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    provider_bank: OpenBankingProviderBankSchema.meta({
      description: 'The bank provider the account comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance_booked: AmountSchema.meta({
      description: 'The booked balance of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance_available: AmountSchema.meta({
      description: 'The available balance of the account, if provided by the other bank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'OpenBankingAccount' })

export type OpenBankingAccount = z.infer<typeof OpenBankingAccountSchema>

export const MonetaryAccountLightSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountLight. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountLight. Defaults to 1000 EUR. Currency must match the MonetaryAccountLight's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountLight.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountLight.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountLight.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountLight's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountLight's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountLight.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountLight's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountLight.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    balance_maximum: AmountSchema.meta({
      description: 'The maximum balance Amount of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget_month_used: AmountSchema.meta({
      description: 'The amount of the monthly budget used.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget_month_maximum: AmountSchema.meta({
      description: 'The total amount of the monthly budget.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget_year_used: AmountSchema.meta({
      description: 'The amount of the yearly budget used.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget_year_maximum: AmountSchema.meta({
      description: 'The total amount of the yearly budget.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget_withdrawal_year_used: AmountSchema.meta({
      description: 'The amount of the yearly withdrawal budget used.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget_withdrawal_year_maximum: AmountSchema.meta({
      description: 'The total amount of the yearly withdrawal budget.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountLight' })

export type MonetaryAccountLight = z.infer<typeof MonetaryAccountLightSchema>

export const MonetaryAccountBankSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountBank.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountBank.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    country_iban: z
      .string()
      .meta({
        description: 'The country of the monetary account IBAN.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the MonetaryAccountBank.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountBank's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountBank's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountBank's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountBank' })

export type MonetaryAccountBank = z.infer<typeof MonetaryAccountBankSchema>

export const MonetaryAccountExternalSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description: 'The external service the Monetary Account is connected with.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountExternal.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternal's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternal's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountExternal's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    open_banking_account: OpenBankingAccountSchema.meta({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternal' })

export type MonetaryAccountExternal = z.infer<typeof MonetaryAccountExternalSchema>

export const MonetaryAccountInvestmentSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    provider: z
      .string()
      .meta({
        description: 'The provider of the investment service.',
        readOnly: false,
        writeOnly: true,
      }),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountInvestment. Defaults to 1000 EUR. Currency must match the MonetaryAccountInvestment's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountInvestment.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountInvestment.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    birdee_investment_portfolio: BirdeeInvestmentPortfolioSchema.meta({
      description: 'The Birdee investment portfolio.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    monetary_account_deposit_initial_id: z
      .int()
      .meta({
        description: 'ID of the MA to be used for the initial deposit to the investment account.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    amount_deposit_initial: AmountSchema.meta({
      description: 'The amount to be transferred to the investment account as the initial deposit.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountInvestment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountInvestment's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountInvestment's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountInvestment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountInvestment's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountInvestment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountInvestment' })

export type MonetaryAccountInvestment = z.infer<typeof MonetaryAccountInvestmentSchema>

export const MonetaryAccountJointSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountJoint.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountJoint.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountJoint's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountJoint's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountJoint's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountJoint' })

export type MonetaryAccountJoint = z.infer<typeof MonetaryAccountJointSchema>

export const MonetaryAccountSavingsSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountSavings.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    savings_goal: AmountSchema.meta({
      description: 'The Savings Goal set for this MonetaryAccountSavings.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountSavings's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountSavings's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal_progress: z
      .int()
      .meta({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_payment_remaining: z
      .string()
      .meta({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSavings' })

export type MonetaryAccountSavings = z.infer<typeof MonetaryAccountSavingsSchema>

export const MonetaryAccountSwitchServiceSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the monetary account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the monetary account's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for the bank account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The sub-status of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSwitchService' })

export type MonetaryAccountSwitchService = z.infer<typeof MonetaryAccountSwitchServiceSchema>

export const MonetaryAccountExternalSavingsSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description: 'The service the MonetaryAccountExternalSavings is connected with.',
        readOnly: false,
        writeOnly: true,
      }),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountExternalSavings.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    savings_goal: AmountSchema.meta({
      description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountExternalSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    savings_goal_progress: z
      .int()
      .meta({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_payment_remaining: z
      .string()
      .meta({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalSavings' })

export type MonetaryAccountExternalSavings = z.infer<typeof MonetaryAccountExternalSavingsSchema>

export const MonetaryAccountCardSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MonetaryAccountCard.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountCard's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountCard's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description: 'The daily spending limit Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance_real: AmountSchema.meta({
      description: 'The current real balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountCard's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountCard' })

export type MonetaryAccountCard = z.infer<typeof MonetaryAccountCardSchema>

export const MonetaryAccountSchema = z
  .object({
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The aliases for the MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance amount of the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_profile: z
      .array(MonetaryAccountProfileSchema)
      .meta({ description: 'The profiles of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    budget: z
      .array(MonetaryAccountBudgetSchema)
      .meta({
        description: 'The budgets of the MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description: 'The reason for voluntarily cancelling (closing) the MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccount. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    share: ShareInviteMonetaryAccountResponseSchema.meta({
      description:
        'The ShareInviteBankResponse when the MonetaryAccount is accessed by the User via a share/connect.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    fulfillments: z
      .array(FulfillmentSchema)
      .meta({
        description: 'The fulfillments for this MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    relation_user: RelationUserSchema.meta({
      description:
        'The RelationUser when the MonetaryAccount is accessed by the User via a share/connect.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    co_owner_invite: CoOwnerInviteResponseSchema.meta({
      description:
        'The CoOwnerInvite when the MonetaryAccount is accessed by the User via a CoOwnerInvite.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    open_banking_account: OpenBankingAccountSchema.meta({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    birdee_investment_portfolio: BirdeeInvestmentPortfolioSchema.meta({
      description: 'The Birdee investment portfolio.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountLight: MonetaryAccountLightSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountBank: MonetaryAccountBankSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountExternal: MonetaryAccountExternalSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountInvestment: MonetaryAccountInvestmentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountJoint: MonetaryAccountJointSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountSavings: MonetaryAccountSavingsSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountSwitchService: MonetaryAccountSwitchServiceSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountExternalSavings: MonetaryAccountExternalSavingsSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountCard: MonetaryAccountCardSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccount' })

export type MonetaryAccount = z.infer<typeof MonetaryAccountSchema>

export const CardReplacementSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'The status of the CardReplacement.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    address_main: AddressSchema.meta({
      description: "The user's main address.",
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    address_postal: AddressSchema.meta({
      description: "The user's postal address.",
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The original card that belongs to the CardReplacement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_new_id: z
      .int()
      .meta({
        description: 'The new card that replaces the original card in the CardReplacement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardReplacement' })

export type CardReplacement = z.infer<typeof CardReplacementSchema>

export const CardListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the card's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the card's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: 'The public UUID of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'DEPRECATED. ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_owner_id: z
      .int()
      .meta({
        description: 'ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_holder_id: z
      .int()
      .meta({
        description: 'ID of the user who is holder of the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({ description: 'The sub-type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    product_type: z
      .string()
      .meta({ description: 'The product type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    product_sub_type: z
      .string()
      .meta({ description: 'The product sub-type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    first_line: z
      .string()
      .meta({ description: 'The first line of text on the card', readOnly: true, writeOnly: false })
      .exactOptional(),
    second_line: z
      .string()
      .meta({
        description: 'The second line of text on the card',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description: 'The sub-status of the card. Can be NONE or REPLACED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    order_status: z
      .string()
      .meta({
        description:
          'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    expiry_date: z
      .string()
      .meta({ description: 'Expiry date of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    name_on_card: z
      .string()
      .meta({ description: "The user's name on the card.", readOnly: true, writeOnly: false })
      .exactOptional(),
    preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name on the card.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    primary_account_numbers: z
      .array(CardPrimaryAccountNumberSchema)
      .meta({
        description: 'Array of PANs and their attributes.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_account_reference: z
      .string()
      .meta({
        description: 'The payment account reference number associated with the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_limit: AmountSchema.meta({
      description: 'The spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_limit_atm: AmountSchema.meta({
      description: 'The ATM spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    country_permission: z
      .array(CardCountryPermissionSchema)
      .meta({
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_monetary_account_ordered: LabelMonetaryAccountSchema.meta({
      description:
        'The monetary account this card was ordered on and the label user that owns the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_monetary_account_current: LabelMonetaryAccountSchema.meta({
      description:
        'The monetary account that this card is currently linked to and the label user viewing it.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account: MonetaryAccountSchema.meta({
      description: 'Current monetary account (only for prepaid credit cards).',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id_fallback: z
      .int()
      .meta({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'The country that is domestic to the card. Defaults to country of residence of user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_shipment_tracking_url: z
      .string()
      .meta({
        description: 'A tracking link provided by our shipment provider.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    is_card_eligible_for_free_replacement: z
      .boolean()
      .meta({
        description: 'Whether this card is eligible for a free replacement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_replacement: CardReplacementSchema.meta({
      description: 'The card replacement for this card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_generated_cvc2: CardGeneratedCvc2Schema.meta({
      description: 'The generated CVC2 code for this card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    is_limited_edition: z
      .boolean()
      .meta({
        description: 'Whether this card is a limited edition metal card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_metal_member_since_date: z
      .string()
      .meta({
        description: 'The date for the member since field on the black metal card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    company_employee_card: CompanyEmployeeCardSchema.meta({
      description: 'Details of this card belonging to a company, if applicable.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardListing' })

export type CardListing = z.infer<typeof CardListingSchema>

export const CardNameListingSchema = z
  .object({
    possible_card_name_array: z
      .array(z.string())
      .meta({
        description:
          "All possible variations (of suitable length) of user's legal name for the debit card.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CardNameListing' })

export type CardNameListing = z.infer<typeof CardNameListingSchema>

export const CardReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the card's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the card's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: 'The public UUID of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'DEPRECATED. ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_owner_id: z
      .int()
      .meta({
        description: 'ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_holder_id: z
      .int()
      .meta({
        description: 'ID of the user who is holder of the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({ description: 'The sub-type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    product_type: z
      .string()
      .meta({ description: 'The product type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    product_sub_type: z
      .string()
      .meta({ description: 'The product sub-type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    first_line: z
      .string()
      .meta({ description: 'The first line of text on the card', readOnly: true, writeOnly: false })
      .exactOptional(),
    second_line: z
      .string()
      .meta({
        description: 'The second line of text on the card',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description: 'The sub-status of the card. Can be NONE or REPLACED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    order_status: z
      .string()
      .meta({
        description:
          'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    expiry_date: z
      .string()
      .meta({ description: 'Expiry date of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    name_on_card: z
      .string()
      .meta({ description: "The user's name on the card.", readOnly: true, writeOnly: false })
      .exactOptional(),
    preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name on the card.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    primary_account_numbers: z
      .array(CardPrimaryAccountNumberSchema)
      .meta({
        description: 'Array of PANs and their attributes.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_account_reference: z
      .string()
      .meta({
        description: 'The payment account reference number associated with the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_limit: AmountSchema.meta({
      description: 'The spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_limit_atm: AmountSchema.meta({
      description: 'The ATM spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    country_permission: z
      .array(CardCountryPermissionSchema)
      .meta({
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_monetary_account_ordered: LabelMonetaryAccountSchema.meta({
      description:
        'The monetary account this card was ordered on and the label user that owns the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_monetary_account_current: LabelMonetaryAccountSchema.meta({
      description:
        'The monetary account that this card is currently linked to and the label user viewing it.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account: MonetaryAccountSchema.meta({
      description: 'Current monetary account (only for prepaid credit cards).',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id_fallback: z
      .int()
      .meta({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          'The country that is domestic to the card. Defaults to country of residence of user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_shipment_tracking_url: z
      .string()
      .meta({
        description: 'A tracking link provided by our shipment provider.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    is_card_eligible_for_free_replacement: z
      .boolean()
      .meta({
        description: 'Whether this card is eligible for a free replacement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_replacement: CardReplacementSchema.meta({
      description: 'The card replacement for this card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_generated_cvc2: CardGeneratedCvc2Schema.meta({
      description: 'The generated CVC2 code for this card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    is_limited_edition: z
      .boolean()
      .meta({
        description: 'Whether this card is a limited edition metal card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_metal_member_since_date: z
      .string()
      .meta({
        description: 'The date for the member since field on the black metal card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    company_employee_card: CompanyEmployeeCardSchema.meta({
      description: 'Details of this card belonging to a company, if applicable.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardRead' })

export type CardRead = z.infer<typeof CardReadSchema>

export const CardReplaceSchema = z
  .object({
    name_on_card: z
      .string()
      .meta({
        description:
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    preferred_name_on_card: z
      .string()
      .meta({
        description: "The user's preferred name that can be put on the card.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    pin_code_assignment: z
      .array(CardPinAssignmentSchema)
      .meta({
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    second_line: z
      .string()
      .meta({ description: 'The second line on the card.', readOnly: false, writeOnly: true })
      .exactOptional(),
  })
  .meta({ ref: 'CardReplace' })

export type CardReplace = z.infer<typeof CardReplaceSchema>

export const CardReplaceCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardReplaceCreate' })

export type CardReplaceCreate = z.infer<typeof CardReplaceCreateSchema>

export const CardUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CardUpdate' })

export type CardUpdate = z.infer<typeof CardUpdateSchema>

export const PartnerPromotionCashbackSchema = z
  .object({
    public_uuid: z
      .string()
      .meta({
        description: 'The public UUID of the cashback promotion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the cashback promotion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    promotion_code: z
      .string()
      .meta({
        description:
          'The promotion code used in signup to indicate the partner that referred the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_cashback_per_transaction_maximum: AmountSchema.meta({
      description:
        'The amount of cashback per transaction, will not be higher than the amount of the transaction.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    number_of_transaction_maximum: z
      .int()
      .meta({
        description: 'The maximum number of transactions that can be made.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_transaction_minimum: AmountSchema.meta({
      description: 'The minimum amount of a transaction.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    url_together: z
      .string()
      .meta({
        description: 'The URL to the Together page with FAQs about this promotion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    deeplink: z
      .string()
      .meta({
        description: 'The deeplink to the cashback promotion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    partner_name: z
      .string()
      .meta({ description: 'The name of the partner.', readOnly: true, writeOnly: false })
      .exactOptional(),
    partner_avatar: AvatarSchema.meta({
      description: 'The avatar of the partner.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    promotion_title_short: z
      .array(z.string())
      .meta({ description: 'The short title of the promotion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    promotion_title_long: z
      .array(z.string())
      .meta({ description: 'The long title of the promotion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    promotion_description: z
      .array(z.string())
      .meta({ description: 'The description of the promotion.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'PartnerPromotionCashback' })

export type PartnerPromotionCashback = z.infer<typeof PartnerPromotionCashbackSchema>

export const UserPartnerPromotionCashbackSchema = z
  .object({
    promotion_code: z
      .string()
      .meta({
        description:
          'The promotion code used in signup to indicate the partner that referred the user.',
        readOnly: false,
        writeOnly: true,
      }),
    status: z
      .string()
      .meta({
        description: 'The status of the user partner promotion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_transaction_remaining: z
      .int()
      .meta({
        description: 'The number of transactions that are still eligible for this promotion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    partner_promotion: PartnerPromotionCashbackSchema.meta({
      description: 'The promotion that the user signed up with.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserPartnerPromotionCashback' })

export type UserPartnerPromotionCashback = z.infer<typeof UserPartnerPromotionCashbackSchema>

export const CashbackPayoutItemSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'The status of the cashback payout item.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount of cashback earned.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate_applied: z
      .string()
      .meta({ description: 'The cashback rate.', readOnly: true, writeOnly: false })
      .exactOptional(),
    transaction_category: AdditionalTransactionInformationCategorySchema.meta({
      description: 'The transaction category that this cashback is for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_partner_promotion: UserPartnerPromotionCashbackSchema.meta({
      description: 'The partner promotion that this cashback is for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CashbackPayoutItem' })

export type CashbackPayoutItem = z.infer<typeof CashbackPayoutItemSchema>

export const CertificateSchema = z
  .object({
    certificate: z
      .string()
      .meta({
        description: 'A single certificate in the chain in .PEM format.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const CertificatePinnedSchema = z
  .object({
    certificate_chain: z
      .array(CertificateSchema)
      .meta({
        description: 'The certificate chain in .PEM format.',
        readOnly: false,
        writeOnly: false,
      }),
  })
  .meta({ ref: 'CertificatePinned' })

export type CertificatePinned = z.infer<typeof CertificatePinnedSchema>

export const CertificatePinnedCreateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id generated for the pinned certificate chain.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CertificatePinnedCreate' })

export type CertificatePinnedCreate = z.infer<typeof CertificatePinnedCreateSchema>

export const CertificatePinnedDeleteSchema = z.object({}).meta({ ref: 'CertificatePinnedDelete' })

export type CertificatePinnedDelete = z.infer<typeof CertificatePinnedDeleteSchema>

export const CertificatePinnedListingSchema = z
  .object({
    certificate_chain: z
      .string()
      .meta({
        description:
          'The certificate chain in .PEM format. Certificates are glued with newline characters.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id generated for the pinned certificate chain.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CertificatePinnedListing' })

export type CertificatePinnedListing = z.infer<typeof CertificatePinnedListingSchema>

export const CertificatePinnedReadSchema = z
  .object({
    certificate_chain: z
      .string()
      .meta({
        description:
          'The certificate chain in .PEM format. Certificates are glued with newline characters.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id generated for the pinned certificate chain.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CertificatePinnedRead' })

export type CertificatePinnedRead = z.infer<typeof CertificatePinnedReadSchema>

export const UboSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the ultimate beneficiary owner.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    date_of_birth: z
      .string()
      .meta({
        description: 'The date of birth of the ultimate beneficiary owner.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    nationality: z
      .string()
      .meta({
        description: 'The nationality of the ultimate beneficiary owner.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Ubo' })

export type Ubo = z.infer<typeof UboSchema>

export const CompanyVatNumberSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The VAT identification number type.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country of the VAT identification number.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The VAT identification number number.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CompanyVatNumber' })

export type CompanyVatNumber = z.infer<typeof CompanyVatNumberSchema>

export const CompanySchema = z
  .object({
    name: z.string().meta({ description: 'The company name.', readOnly: false, writeOnly: true }),
    address_main: AddressSchema.meta({
      description: "The company's main address.",
      readOnly: false,
      writeOnly: true,
    }),
    address_postal: AddressSchema.meta({
      description: "The company's postal address.",
      readOnly: false,
      writeOnly: true,
    }),
    country: z
      .string()
      .meta({
        description: 'The country where the company is registered.',
        readOnly: false,
        writeOnly: true,
      }),
    ubo: z
      .array(UboSchema)
      .meta({
        description:
          "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    legal_form: z
      .string()
      .meta({ description: "The company's legal form.", readOnly: false, writeOnly: true }),
    subscription_type: z
      .string()
      .meta({
        description: 'The subscription type for the company.',
        readOnly: false,
        writeOnly: true,
      }),
    avatar_uuid: z
      .string()
      .meta({
        description: "The public UUID of the company's avatar.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    vat_number: CompanyVatNumberSchema.meta({
      description: 'DEPRECATED All the vat numbers of the company',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    vat_numbers: z
      .array(CompanyVatNumberSchema)
      .meta({ description: 'All the vat numbers of the company', readOnly: false, writeOnly: true })
      .exactOptional(),
    signup_track_type: z
      .string()
      .meta({
        description: 'The type of signup track the user is following.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Company' })

export type Company = z.infer<typeof CompanySchema>

export const CompanyCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CompanyCreate' })

export type CompanyCreate = z.infer<typeof CompanyCreateSchema>

export const CompanyEmployeeCardReceiptSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of the receipt.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'CompanyEmployeeCardReceipt' })

export type CompanyEmployeeCardReceipt = z.infer<typeof CompanyEmployeeCardReceiptSchema>

export const NotificationFilterSchema = z
  .object({
    notification_delivery_method: z
      .string()
      .meta({
        description:
          'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    notification_target: z
      .string()
      .meta({
        description:
          'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilter' })

export type NotificationFilter = z.infer<typeof NotificationFilterSchema>

export const CustomerSchema = z
  .object({
    billing_account_id: z
      .string()
      .meta({
        description: "The primary billing account account's id.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_notification_preference: z
      .string()
      .meta({
        description: 'The preferred notification type for invoices.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the customer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the customer object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the customer object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const CustomerLimitSchema = z
  .object({
    limit_monetary_account: z
      .int()
      .meta({ description: 'The limit of monetary accounts.', readOnly: true, writeOnly: false })
      .exactOptional(),
    limit_monetary_account_remaining: z
      .int()
      .meta({
        description: 'The amount of additional monetary accounts you can create.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_card_debit_maestro: z
      .int()
      .meta({ description: 'The limit of Maestro cards.', readOnly: true, writeOnly: false })
      .exactOptional(),
    limit_card_debit_mastercard: z
      .int()
      .meta({ description: 'The limit of MasterCard cards.', readOnly: true, writeOnly: false })
      .exactOptional(),
    limit_card_debit_wildcard: z
      .int()
      .meta({
        description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_card_wildcard: z
      .int()
      .meta({
        description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_card_replacement: z
      .int()
      .meta({
        description: 'The limit of free replacement cards.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_amount_monthly: AmountSchema.meta({
      description: 'The maximum amount a user is allowed to spend in a month.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    spent_amount_monthly: AmountSchema.meta({
      description: 'The amount the user has spent in the last month.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CustomerLimit' })

export type CustomerLimit = z.infer<typeof CustomerLimitSchema>

export const TaxResidentSchema = z
  .object({
    country: z
      .string()
      .meta({ description: 'The country of the tax number.', readOnly: false, writeOnly: false })
      .exactOptional(),
    tax_number: z
      .string()
      .meta({ description: 'The tax number.', readOnly: false, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the tax number. Either CONFIRMED or UNCONFIRMED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the tax resident.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TaxResident' })

export type TaxResident = z.infer<typeof TaxResidentSchema>

export const UserCompanySchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The company name.', readOnly: false, writeOnly: false })
      .exactOptional(),
    public_nick_name: z
      .string()
      .meta({ description: "The company's public nick name.", readOnly: false, writeOnly: false })
      .exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: "The public UUID of the company's avatar.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    address_main: AddressSchema.meta({
      description: "The company's main address.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    address_postal: AddressSchema.meta({
      description: "The company's postal address.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country as an ISO 3166-1 alpha-2 country code.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    ubo: z
      .array(UboSchema)
      .meta({
        description:
          "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    legal_form: z
      .string()
      .meta({ description: "The company's legal form.", readOnly: false, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    session_timeout: z
      .int()
      .meta({
        description: 'The setting for the session timeout of the company in seconds.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit_without_confirmation_login: AmountSchema.meta({
      description: 'The amount the company can pay in the session without asking for credentials.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the modified company.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the company object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the company object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: "The company's public UUID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: "The company's display name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({ description: 'The aliases of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type_of_business_entity: z
      .string()
      .meta({ description: 'The type of business entity.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sector_of_industry: z
      .string()
      .meta({ description: 'The sector of industry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    counter_bank_iban: z
      .string()
      .meta({
        description: "The company's other bank account IBAN, through which we verify it.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: "The company's avatar.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_shipping: AddressSchema.meta({
      description: "The company's shipping address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    version_terms_of_service: z
      .string()
      .meta({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    directors: z
      .array(LabelUserSchema)
      .meta({
        description: "The existing bunq aliases for the company's directors.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    notification_filters: z
      .array(NotificationFilterSchema)
      .meta({
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    customer: CustomerSchema.meta({
      description: 'The customer profile of the company.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    customer_limit: CustomerLimitSchema.meta({
      description: 'The customer limits of the company.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    billing_contract: z
      .array(BillingContractSubscriptionSchema)
      .meta({ description: 'The subscription of the company.', readOnly: true, writeOnly: false })
      .exactOptional(),
    deny_reason: z
      .string()
      .meta({ description: 'The user deny reason.', readOnly: true, writeOnly: false })
      .exactOptional(),
    relations: z
      .array(RelationUserSchema)
      .meta({ description: 'The relations for this user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    tax_resident: z
      .array(TaxResidentSchema)
      .meta({
        description: "The user's tax residence numbers for different countries.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserCompany' })

export type UserCompany = z.infer<typeof UserCompanySchema>

export const CompanyListingSchema = z
  .object({
    UserCompany: UserCompanySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CompanyListing' })

export type CompanyListing = z.infer<typeof CompanyListingSchema>

export const CompanyReadSchema = z
  .object({
    UserCompany: UserCompanySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CompanyRead' })

export type CompanyRead = z.infer<typeof CompanyReadSchema>

export const CompanyUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CompanyUpdate' })

export type CompanyUpdate = z.infer<typeof CompanyUpdateSchema>

export const ConfirmationOfFundsSchema = z
  .object({
    pointer_iban: PointerSchema.meta({
      description: "The pointer (IBAN) of the account we're querying.",
      readOnly: false,
      writeOnly: true,
    }),
    amount: AmountSchema.meta({
      description: 'The amount we want to check for.',
      readOnly: false,
      writeOnly: true,
    }),
  })
  .meta({ ref: 'ConfirmationOfFunds' })

export type ConfirmationOfFunds = z.infer<typeof ConfirmationOfFundsSchema>

export const ConfirmationOfFundsCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ConfirmationOfFundsCreate' })

export type ConfirmationOfFundsCreate = z.infer<typeof ConfirmationOfFundsCreateSchema>

export const CurrencyCloudBeneficiarySchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the beneficiary.', readOnly: false, writeOnly: false }),
    country: z
      .string()
      .meta({ description: 'The country of the beneficiary.', readOnly: false, writeOnly: true }),
    currency: z
      .string()
      .meta({ description: 'The currency of the beneficiary.', readOnly: false, writeOnly: false }),
    payment_type: z
      .string()
      .meta({
        description: 'The payment type this requirement is for.',
        readOnly: false,
        writeOnly: true,
      }),
    legal_entity_type: z
      .string()
      .meta({
        description: 'The legal entity type of the beneficiary.',
        readOnly: false,
        writeOnly: true,
      }),
    all_field: z
      .array(z.string())
      .meta({
        description:
          'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'CurrencyCloudBeneficiary' })

export type CurrencyCloudBeneficiary = z.infer<typeof CurrencyCloudBeneficiarySchema>

export const CurrencyCloudBeneficiaryCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyCloudBeneficiaryCreate' })

export type CurrencyCloudBeneficiaryCreate = z.infer<typeof CurrencyCloudBeneficiaryCreateSchema>

export const CurrencyCloudBeneficiaryListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the profile.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp of the beneficiaries creation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp of the beneficiaries last update.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the beneficiary.', readOnly: true, writeOnly: false })
      .exactOptional(),
    account_number: z
      .string()
      .meta({
        description: 'The account number to display for the beneficiary.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency of the beneficiary.', readOnly: true, writeOnly: false })
      .exactOptional(),
    external_identifier: z
      .string()
      .meta({
        description: 'The external identifier of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencyCloudBeneficiaryListing' })

export type CurrencyCloudBeneficiaryListing = z.infer<typeof CurrencyCloudBeneficiaryListingSchema>

export const CurrencyCloudBeneficiaryReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the profile.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp of the beneficiaries creation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp of the beneficiaries last update.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the beneficiary.', readOnly: true, writeOnly: false })
      .exactOptional(),
    account_number: z
      .string()
      .meta({
        description: 'The account number to display for the beneficiary.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency of the beneficiary.', readOnly: true, writeOnly: false })
      .exactOptional(),
    external_identifier: z
      .string()
      .meta({
        description: 'The external identifier of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencyCloudBeneficiaryRead' })

export type CurrencyCloudBeneficiaryRead = z.infer<typeof CurrencyCloudBeneficiaryReadSchema>

export const CurrencyCloudBeneficiaryRequirementFieldSchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'The label to display for the field.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the field.', readOnly: true, writeOnly: false })
      .exactOptional(),
    validation_expression: z
      .string()
      .meta({
        description: 'The expression to validate field input.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    input_type: z
      .string()
      .meta({
        description: 'The type of data to input. Determines the keyboard to display.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencyCloudBeneficiaryRequirementField' })

export type CurrencyCloudBeneficiaryRequirementField = z.infer<
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema
>

export const CurrencyCloudBeneficiaryRequirementListingSchema = z
  .object({
    payment_type: z
      .string()
      .meta({
        description: 'The payment type this requirement is for.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    legal_entity_type: z
      .string()
      .meta({
        description: 'The entity type this requirement is for.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_field: z
      .array(CurrencyCloudBeneficiaryRequirementFieldSchema)
      .meta({ description: 'The fields that are required.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencyCloudBeneficiaryRequirementListing' })

export type CurrencyCloudBeneficiaryRequirementListing = z.infer<
  typeof CurrencyCloudBeneficiaryRequirementListingSchema
>

export const CurrencyCloudPaymentQuoteSchema = z
  .object({
    pointers: z
      .array(PointerSchema)
      .meta({
        description: 'The points we want to know the fees for.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'CurrencyCloudPaymentQuote' })

export type CurrencyCloudPaymentQuote = z.infer<typeof CurrencyCloudPaymentQuoteSchema>

export const CurrencyCloudPaymentQuoteCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyCloudPaymentQuoteCreate' })

export type CurrencyCloudPaymentQuoteCreate = z.infer<typeof CurrencyCloudPaymentQuoteCreateSchema>

export const CurrencyConversionSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the conversion's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the conversion's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    date_delivery_expected: z
      .string()
      .meta({
        description: 'The expected delivery date of the conversion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount of the conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_amount: AmountSchema.meta({
      description: 'The amount of the counter conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    group_uuid: z
      .string()
      .meta({ description: 'The group uuid of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of this conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    order_type: z
      .string()
      .meta({ description: 'The order type, buying or selling.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'The payment associated with this conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyConversion' })

export type CurrencyConversion = z.infer<typeof CurrencyConversionSchema>

export const CurrencyConversionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the conversion's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the conversion's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    date_delivery_expected: z
      .string()
      .meta({
        description: 'The expected delivery date of the conversion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount of the conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_amount: AmountSchema.meta({
      description: 'The amount of the counter conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    group_uuid: z
      .string()
      .meta({ description: 'The group uuid of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of this conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    order_type: z
      .string()
      .meta({ description: 'The order type, buying or selling.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'The payment associated with this conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyConversionListing' })

export type CurrencyConversionListing = z.infer<typeof CurrencyConversionListingSchema>

export const CurrencyConversionQuoteSchema = z
  .object({
    amount: AmountSchema.meta({
      description: 'The amount to convert.',
      readOnly: false,
      writeOnly: true,
    }),
    currency_source: z
      .string()
      .meta({ description: 'The currency we are converting.', readOnly: false, writeOnly: true }),
    currency_target: z
      .string()
      .meta({
        description: 'The currency we are converting towards.',
        readOnly: false,
        writeOnly: true,
      }),
    order_type: z
      .string()
      .meta({
        description: 'The type of the quote, SELL or BUY.',
        readOnly: false,
        writeOnly: true,
      }),
    counterparty_alias: PointerSchema.meta({
      description: 'The Alias of the party we are transferring the money to.',
      readOnly: false,
      writeOnly: true,
    }),
    status: z
      .string()
      .meta({ description: 'The status of the quote.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencyConversionQuote' })

export type CurrencyConversionQuote = z.infer<typeof CurrencyConversionQuoteSchema>

export const CurrencyConversionQuoteCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyConversionQuoteCreate' })

export type CurrencyConversionQuoteCreate = z.infer<typeof CurrencyConversionQuoteCreateSchema>

export const CurrencyConversionQuoteReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the quote.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the quote's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the quote's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the quote.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount_source: AmountSchema.meta({
      description: 'The amount to convert.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The amount to convert to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The conversion rate.', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'Timestamp for when this quote expires and the user should request a new one.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'CurrencyConversionQuoteRead' })

export type CurrencyConversionQuoteRead = z.infer<typeof CurrencyConversionQuoteReadSchema>

export const CurrencyConversionQuoteUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyConversionQuoteUpdate' })

export type CurrencyConversionQuoteUpdate = z.infer<typeof CurrencyConversionQuoteUpdateSchema>

export const CurrencyConversionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the conversion's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the conversion's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    date_delivery_expected: z
      .string()
      .meta({
        description: 'The expected delivery date of the conversion.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount of the conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_amount: AmountSchema.meta({
      description: 'The amount of the counter conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    group_uuid: z
      .string()
      .meta({ description: 'The group uuid of the conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of this conversion.', readOnly: true, writeOnly: false })
      .exactOptional(),
    order_type: z
      .string()
      .meta({ description: 'The order type, buying or selling.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_label_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'The payment associated with this conversion.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CurrencyConversionRead' })

export type CurrencyConversionRead = z.infer<typeof CurrencyConversionReadSchema>

export const CustomerLimitListingSchema = z
  .object({
    limit_monetary_account: z
      .int()
      .meta({ description: 'The limit of monetary accounts.', readOnly: true, writeOnly: false })
      .exactOptional(),
    limit_monetary_account_remaining: z
      .int()
      .meta({
        description: 'The amount of additional monetary accounts you can create.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_card_debit_maestro: z
      .int()
      .meta({ description: 'The limit of Maestro cards.', readOnly: true, writeOnly: false })
      .exactOptional(),
    limit_card_debit_mastercard: z
      .int()
      .meta({ description: 'The limit of MasterCard cards.', readOnly: true, writeOnly: false })
      .exactOptional(),
    limit_card_debit_wildcard: z
      .int()
      .meta({
        description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_card_wildcard: z
      .int()
      .meta({
        description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_card_replacement: z
      .int()
      .meta({
        description: 'The limit of free replacement cards.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    limit_amount_monthly: AmountSchema.meta({
      description: 'The maximum amount a user is allowed to spend in a month.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    spent_amount_monthly: AmountSchema.meta({
      description: 'The amount the user has spent in the last month.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'CustomerLimitListing' })

export type CustomerLimitListing = z.infer<typeof CustomerLimitListingSchema>

export const DeviceServerSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
        readOnly: false,
        writeOnly: false,
      }),
    secret: z
      .string()
      .meta({
        description: 'The API key. You can request an API key in the bunq app.',
        readOnly: false,
        writeOnly: true,
      }),
    permitted_ips: z
      .array(z.string())
      .meta({
        description:
          'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeviceServer' })

export type DeviceServer = z.infer<typeof DeviceServerSchema>

export const DeviceListingSchema = z
  .object({
    DeviceServer: DeviceServerSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DeviceListing' })

export type DeviceListing = z.infer<typeof DeviceListingSchema>

export const DeviceReadSchema = z
  .object({
    DeviceServer: DeviceServerSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DeviceRead' })

export type DeviceRead = z.infer<typeof DeviceReadSchema>

export const DeviceServerCreateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the DeviceServer as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeviceServerCreate' })

export type DeviceServerCreate = z.infer<typeof DeviceServerCreateSchema>

export const DeviceServerListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the DeviceServer as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the DeviceServer's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the DeviceServer's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description: 'The ip address which was used to create the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeviceServerListing' })

export type DeviceServerListing = z.infer<typeof DeviceServerListingSchema>

export const DeviceServerReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the DeviceServer as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the DeviceServer's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the DeviceServer's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description: 'The ip address which was used to create the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DeviceServerRead' })

export type DeviceServerRead = z.infer<typeof DeviceServerReadSchema>

export const DraftPaymentEntrySchema = z
  .object({
    amount: AmountSchema.meta({
      description: 'The amount of the payment.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the DraftPayment.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description: 'Optional data to be included with the Payment specific to the merchant.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The Attachments attached to the DraftPayment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the draft payment entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the DraftPayment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the draft payment entry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'DraftPaymentEntry' })

export type DraftPaymentEntry = z.infer<typeof DraftPaymentEntrySchema>

export const ScheduleAnchorObjectSchema = z
  .object({
    Payment: PaymentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    PaymentBatch: PaymentBatchSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ScheduleAnchorObject' })

export type ScheduleAnchorObject = z.infer<typeof ScheduleAnchorObjectSchema>

export const ScheduleSchema = z
  .object({
    time_start: z
      .string()
      .meta({ description: 'The schedule start time (UTC).', readOnly: false, writeOnly: false })
      .exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The schedule end time (UTC).', readOnly: false, writeOnly: false })
      .exactOptional(),
    recurrence_unit: z
      .string()
      .meta({
        description:
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    recurrence_size: z
      .int()
      .meta({
        description:
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: ScheduleAnchorObjectSchema.meta({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const DraftPaymentSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The status of the DraftPayment.', readOnly: false, writeOnly: false })
      .exactOptional(),
    entries: z
      .array(DraftPaymentEntrySchema)
      .meta({
        description:
          'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
        readOnly: false,
        writeOnly: false,
      }),
    previous_updated_timestamp: z
      .string()
      .meta({
        description:
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    number_of_required_accepts: z
      .int()
      .meta({
        description:
          'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
        readOnly: false,
        writeOnly: true,
      }),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details when creating or updating a scheduled payment.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DraftPayment' })

export type DraftPayment = z.infer<typeof DraftPaymentSchema>

export const DraftPaymentAnchorObjectSchema = z
  .object({
    Payment: PaymentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    PaymentBatch: PaymentBatchSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DraftPaymentAnchorObject' })

export type DraftPaymentAnchorObject = z.infer<typeof DraftPaymentAnchorObjectSchema>

export const DraftPaymentCreateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created DrafPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'DraftPaymentCreate' })

export type DraftPaymentCreate = z.infer<typeof DraftPaymentCreateSchema>

export const DraftPaymentResponseSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'The status with which was responded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user that responded to the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DraftPaymentResponse' })

export type DraftPaymentResponse = z.infer<typeof DraftPaymentResponseSchema>

export const DraftPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created DrafPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the DraftPayment applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The label of the User who created the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    responses: z
      .array(DraftPaymentResponseSchema)
      .meta({
        description: 'All responses to this draft payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the DraftPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the DraftPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    entries: z
      .array(DraftPaymentEntrySchema)
      .meta({ description: 'The entries in the DraftPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    object: DraftPaymentAnchorObjectSchema.meta({
      description:
        'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DraftPaymentListing' })

export type DraftPaymentListing = z.infer<typeof DraftPaymentListingSchema>

export const DraftPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created DrafPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the DraftPayment applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The label of the User who created the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    responses: z
      .array(DraftPaymentResponseSchema)
      .meta({
        description: 'All responses to this draft payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the DraftPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the DraftPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    entries: z
      .array(DraftPaymentEntrySchema)
      .meta({ description: 'The entries in the DraftPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    object: DraftPaymentAnchorObjectSchema.meta({
      description:
        'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'DraftPaymentRead' })

export type DraftPaymentRead = z.infer<typeof DraftPaymentReadSchema>

export const DraftPaymentUpdateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created DrafPayment.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'DraftPaymentUpdate' })

export type DraftPaymentUpdate = z.infer<typeof DraftPaymentUpdateSchema>

export const FeatureAnnouncementSchema = z
  .object({
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the event overview.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The event overview title of the feature display',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_title: z
      .string()
      .meta({
        description: 'The event overview subtitle of the feature display',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the feature announcement so apps can override with their own stuff if desired',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureAnnouncement' })

export type FeatureAnnouncement = z.infer<typeof FeatureAnnouncementSchema>

export const IdealMerchantTransactionSchema = z
  .object({
    amount_requested: AmountSchema.meta({
      description: 'The requested amount of money to add.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this ideal merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_guaranteed: AmountSchema.meta({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    expiration: z
      .string()
      .meta({ description: 'When the transaction will expire.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_name: z
      .string()
      .meta({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_authentication_url: z
      .string()
      .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
      .exactOptional(),
    purchase_identifier: z
      .string()
      .meta({
        description: "The 'purchase ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_timestamp: z
      .string()
      .meta({ description: 'When the status was last updated.', readOnly: true, writeOnly: false })
      .exactOptional(),
    transaction_identifier: z
      .string()
      .meta({
        description: "The 'transaction ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'IdealMerchantTransaction' })

export type IdealMerchantTransaction = z.infer<typeof IdealMerchantTransactionSchema>

export const InvoiceItemSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the invoice item.', readOnly: true, writeOnly: false })
      .exactOptional(),
    billing_date: z
      .string()
      .meta({ description: 'The billing date of the item.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type_description: z
      .string()
      .meta({ description: 'The price description.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type_description_translated: z
      .string()
      .meta({ description: 'The translated price description.', readOnly: true, writeOnly: false })
      .exactOptional(),
    unit_vat_exclusive: AmountSchema.meta({
      description: 'The unit item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    unit_vat_inclusive: AmountSchema.meta({
      description: 'The unit item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    vat: z
      .int()
      .meta({ description: 'The VAT tax fraction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    quantity: z
      .int()
      .meta({ description: 'The number of items priced.', readOnly: true, writeOnly: false })
      .exactOptional(),
    total_vat_exclusive: AmountSchema.meta({
      description: 'The item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat_inclusive: AmountSchema.meta({
      description: 'The item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'InvoiceItem' })

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const InvoiceItemGroupSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type_description: z
      .string()
      .meta({
        description: 'The description of the type of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type_description_translated: z
      .string()
      .meta({
        description: 'The translated description of the type of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    instance_description: z
      .string()
      .meta({
        description: 'The identifier of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    product_vat_exclusive: AmountSchema.meta({
      description: 'The unit item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    product_vat_inclusive: AmountSchema.meta({
      description: 'The unit item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    item: z
      .array(InvoiceItemSchema)
      .meta({ description: 'The invoice items in the group.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceItemGroup' })

export type InvoiceItemGroup = z.infer<typeof InvoiceItemGroupSchema>

export const InvoiceSchema = z
  .object({
    status: z
      .string()
      .meta({ description: 'The invoice status.', readOnly: false, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description provided by the admin.',
        readOnly: false,
        writeOnly: true,
      }),
    external_url: z
      .string()
      .meta({
        description: 'The external url provided by the admin.',
        readOnly: false,
        writeOnly: true,
      }),
    id: z
      .int()
      .meta({ description: 'The id of the invoice object.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_date: z
      .string()
      .meta({ description: 'The invoice date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: 'The invoice number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description: 'The category to display to the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    group: z
      .array(InvoiceItemGroupSchema)
      .meta({ description: 'The invoice item groups.', readOnly: true, writeOnly: false })
      .exactOptional(),
    total_vat_inclusive: AmountSchema.meta({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat_exclusive: AmountSchema.meta({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat: AmountSchema.meta({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address: AddressSchema.meta({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_address: AddressSchema.meta({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    vat_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Invoice' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const SchedulePaymentEntrySchema = z
  .object({
    amount: AmountSchema.meta({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The Attachments attached to the Payment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    allow_bunqto: z
      .boolean()
      .meta({
        description: 'Whether or not sending a bunq.to payment is allowed.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentEntry' })

export type SchedulePaymentEntry = z.infer<typeof SchedulePaymentEntrySchema>

export const SchedulePaymentSchema = z
  .object({
    payment: SchedulePaymentEntrySchema.meta({
      description: 'The payment details.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    purpose: z
      .string()
      .meta({ description: 'The schedule purpose.', readOnly: false, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SchedulePayment' })

export type SchedulePayment = z.infer<typeof SchedulePaymentSchema>

export const SchedulePaymentBatchSchema = z
  .object({
    payments: z
      .array(SchedulePaymentEntrySchema)
      .meta({ description: 'The payment details.', readOnly: false, writeOnly: false })
      .exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentBatch' })

export type SchedulePaymentBatch = z.infer<typeof SchedulePaymentBatchSchema>

export const ScheduleInstanceAnchorObjectSchema = z
  .object({
    Payment: PaymentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    PaymentBatch: PaymentBatchSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ScheduleInstanceAnchorObject' })

export type ScheduleInstanceAnchorObject = z.infer<typeof ScheduleInstanceAnchorObjectSchema>

export const ScheduleInstanceSchema = z
  .object({
    state: z
      .string()
      .meta({
        description:
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    time_start: z
      .string()
      .meta({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description:
          'The message when the scheduled instance has run and failed due to user error.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_object: ScheduleAnchorObjectSchema.meta({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    result_object: ScheduleInstanceAnchorObjectSchema.meta({
      description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduleInstance' })

export type ScheduleInstance = z.infer<typeof ScheduleInstanceSchema>

export const LabelCardSchema = z
  .object({
    uuid: z
      .string()
      .meta({ description: 'The public UUID.', readOnly: true, writeOnly: false })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    second_line: z
      .string()
      .meta({ description: 'The second line on the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    expiry_date: z
      .string()
      .meta({ description: 'The date this card will expire.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the card.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label_user: LabelUserSchema.meta({
      description: 'The owner of this card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'LabelCard' })

export type LabelCard = z.infer<typeof LabelCardSchema>

export const MasterCardActionReferenceSchema = z
  .object({
    event_id: z
      .int()
      .meta({ description: 'The id of the event.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MasterCardActionReference' })

export type MasterCardActionReference = z.infer<typeof MasterCardActionReferenceSchema>

export const MasterCardActionRefundSchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'Type of this refund. Can de REFUND or CHARGEBACK',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount to refund.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    category: z
      .string()
      .meta({
        description: 'The category of the refund, required for chargeback.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Comment about the refund.', readOnly: false, writeOnly: true })
      .exactOptional(),
    attachment: z
      .array(AttachmentMasterCardActionRefundSchema)
      .meta({
        description: 'The Attachments to attach to the refund request.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    terms_and_conditions: z
      .string()
      .meta({
        description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the refund.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the refund's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the refund's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reference_mastercard_action_event: z
      .array(MasterCardActionReferenceSchema)
      .meta({
        description: 'The reference to the object this refund applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mastercard_action_id: z
      .int()
      .meta({
        description: 'The id of mastercard action being refunded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_card: LabelCardSchema.meta({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    time_refund: z
      .string()
      .meta({
        description: 'The time the refund will take place.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    additional_information: AdditionalInformationSchema.meta({
      description: 'All additional information provided by the user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status_description: z
      .string()
      .meta({
        description: "Description of the refund's current status.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status_description_translated: z
      .string()
      .meta({
        description: "Description of the refund's current status, translated in user's language.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status_together_url: z
      .string()
      .meta({
        description: "Together topic concerning the refund's current status.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MasterCardActionRefund' })

export type MasterCardActionRefund = z.infer<typeof MasterCardActionRefundSchema>

export const PointMutationSchema = z
  .object({
    number_of_point: z
      .int()
      .meta({ description: 'The number of points earned.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'PointMutation' })

export type PointMutation = z.infer<typeof PointMutationSchema>

export const UserBlocklistMasterCardMerchantSchema = z
  .object({
    merchant_name: z
      .string()
      .meta({ description: 'The name of the merchant.', readOnly: false, writeOnly: false })
      .exactOptional(),
    merchant_id: z
      .string()
      .meta({ description: 'The blocklisted merchant.', readOnly: false, writeOnly: false })
      .exactOptional(),
    merchant_identifier: z
      .string()
      .meta({
        description: 'Identifier of the merchant we are blocklisting.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    mastercard_merchant_id: z
      .string()
      .meta({ description: 'The blocklisted merchant.', readOnly: false, writeOnly: false })
      .exactOptional(),
    external_merchant_id: z
      .string()
      .meta({
        description: 'Externally provided merchant identification.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the blocklist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the the blocklist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    merchant_hash: z
      .string()
      .meta({
        description: 'Hash of the merchant we are blocklisting.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_avatar: AvatarSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserBlocklistMasterCardMerchant' })

export type UserBlocklistMasterCardMerchant = z.infer<typeof UserBlocklistMasterCardMerchantSchema>

export const MasterCardActionReportSchema = z
  .object({
    mastercard_action_id: z
      .int()
      .meta({
        description: 'The id of mastercard action being reported.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The id of mastercard action being reported.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The id of mastercard action being reported.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_id: z
      .string()
      .meta({ description: 'The reported merchant.', readOnly: true, writeOnly: false })
      .exactOptional(),
    merchant_name: z
      .string()
      .meta({ description: 'The name of the merchant.', readOnly: true, writeOnly: false })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the merchant.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MasterCardActionReport' })

export type MasterCardActionReport = z.infer<typeof MasterCardActionReportSchema>

export const RequestResponseSchema = z
  .object({
    amount_responded: AmountSchema.meta({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    currency_conversion_quote_id: z
      .int()
      .meta({
        description:
          'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the Request Response.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the Request Response was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description:
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_refund_requested: z
      .string()
      .meta({
        description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_refunded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was refunded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_refund_requested: LabelUserSchema.meta({
      description: 'The label of the user that requested the refund.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    attachment: z
      .array(AttachmentSchema)
      .meta({
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description:
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    registration_action: z
      .string()
      .meta({
        description:
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    event_id: z
      .int()
      .meta({
        description: 'The ID of the latest event for the request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_preferred_id: z
      .int()
      .meta({
        description: 'The ID of the monetary account this user prefers to pay the request from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestResponse' })

export type RequestResponse = z.infer<typeof RequestResponseSchema>

export const WhitelistSchema = z.object({}).meta({ ref: 'Whitelist' })

export type Whitelist = z.infer<typeof WhitelistSchema>

export const WhitelistResultViewAnchoredObjectSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    requestResponse: RequestResponseSchema.meta({
      description: 'The RequestResponse object',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    draftPayment: DraftPaymentSchema.meta({
      description: 'The DraftPayment object',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistResultViewAnchoredObject' })

export type WhitelistResultViewAnchoredObject = z.infer<
  typeof WhitelistResultViewAnchoredObjectSchema
>

export const WhitelistResultSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the WhitelistResult.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description: 'The subStatus of the WhitelistResult.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The message when the whitelist result has failed due to user error.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    whitelist: WhitelistSchema.meta({
      description: 'The corresponding whitelist.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    object: WhitelistResultViewAnchoredObjectSchema.meta({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistResult' })

export type WhitelistResult = z.infer<typeof WhitelistResultSchema>

export const TransferwiseQuoteSchema = z
  .object({
    currency_source: z
      .string()
      .meta({ description: 'The source currency.', readOnly: false, writeOnly: true }),
    currency_target: z
      .string()
      .meta({ description: 'The target currency.', readOnly: false, writeOnly: true }),
    amount_source: AmountSchema.meta({
      description: 'The source amount.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    id: z
      .int()
      .meta({ description: 'The id of the quote.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the quote's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the quote's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The expiration timestamp of the quote.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    quote_id: z
      .string()
      .meta({ description: 'The quote id Transferwise needs.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount_fee: AmountSchema.meta({
      description: 'The fee amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate.', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_delivery_estimate: z
      .string()
      .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseQuote' })

export type TransferwiseQuote = z.infer<typeof TransferwiseQuoteSchema>

export const TransferwiseTransferSchema = z
  .object({
    monetary_account_id: z
      .string()
      .meta({
        description: 'The id of the monetary account the payment should be made from.',
        readOnly: false,
        writeOnly: true,
      }),
    recipient_id: z
      .string()
      .meta({ description: 'The id of the target account.', readOnly: false, writeOnly: true }),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The subStatus.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_transferwise: z
      .string()
      .meta({
        description: 'The status as Transferwise reports it.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status_transferwise_issue: z
      .string()
      .meta({
        description:
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_source: AmountSchema.meta({
      description: 'The source amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate of the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference of the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    pay_in_reference: z
      .string()
      .meta({
        description: 'The Pay-In reference of the payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_delivery_estimate: z
      .string()
      .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
      .exactOptional(),
    quote: TransferwiseQuoteSchema.meta({
      description: 'The quote details used to created the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseTransfer' })

export type TransferwiseTransfer = z.infer<typeof TransferwiseTransferSchema>

export const ShareInviteMonetaryAccountInquirySchema = z
  .object({
    counter_user_alias: LabelUserSchema.meta({
      description: 'The label of the user to share with.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    access_type: z
      .string()
      .meta({ description: 'Type of access that is in place.', readOnly: false, writeOnly: false })
      .exactOptional(),
    draft_share_invite_bank_id: z
      .int()
      .meta({
        description:
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    share_detail: ShareDetailSchema.meta({
      description:
        'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    relationship: z
      .string()
      .meta({
        description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    share_type: z
      .string()
      .meta({
        description:
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({
        description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    end_date: z
      .string()
      .meta({
        description: 'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: "The label of the monetary account that's being shared.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description: 'The user who revoked the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the share applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountInquiry' })

export type ShareInviteMonetaryAccountInquiry = z.infer<
  typeof ShareInviteMonetaryAccountInquirySchema
>

export const SofortMerchantTransactionSchema = z
  .object({
    amount_requested: AmountSchema.meta({
      description: 'The requested amount of money to add.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this sofort merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_guaranteed: AmountSchema.meta({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    issuer_authentication_url: z
      .string()
      .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The error message of the transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    transaction_identifier: z
      .string()
      .meta({
        description: "The 'transaction ID' of the Sofort transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SofortMerchantTransaction' })

export type SofortMerchantTransaction = z.infer<typeof SofortMerchantTransactionSchema>

type EventType = {
  id?: number
  created?: string
  updated?: string
  action?: string
  user_id?: string
  monetary_account_id?: string
  object?: z.infer<typeof EventObjectSchema>
  status?: string
  object_data_at_event?: z.infer<typeof EventObjectSchema>
  is_event_latest_for_object?: boolean
  is_event_reassignable?: boolean
}

export const EventSchema: z.ZodType<EventType> = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the event.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .string()
      .meta({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: z
      .lazy(() => EventObjectSchema)
      .meta({
        description: 'The details of the external object the event was created for.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object_data_at_event: z
      .lazy(() => EventObjectSchema)
      .meta({
        description:
          'Fields of the external model which we have stored so we know what they were at the time of the event.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    is_event_latest_for_object: z
      .boolean()
      .meta({
        description: 'Indicator whether this is the latest event for the object.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    is_event_reassignable: z
      .boolean()
      .meta({
        description:
          'Indicator whether this is event can be reassigned to another Monetary Account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

type EventObjectType = {
  BunqMeTab?: z.infer<typeof BunqMeTabSchema>
  BunqMeTabResultResponse?: z.infer<typeof BunqMeTabResultResponseSchema>
  BunqMeFundraiserResult?: z.infer<typeof BunqMeFundraiserResultSchema>
  Card?: z.infer<typeof CardSchema>
  CardDebit?: z.infer<typeof CardDebitSchema>
  DraftPayment?: z.infer<typeof DraftPaymentSchema>
  FeatureAnnouncement?: z.infer<typeof FeatureAnnouncementSchema>
  IdealMerchantTransaction?: z.infer<typeof IdealMerchantTransactionSchema>
  Invoice?: z.infer<typeof InvoiceSchema>
  ScheduledPayment?: z.infer<typeof SchedulePaymentSchema>
  ScheduledPaymentBatch?: z.infer<typeof SchedulePaymentBatchSchema>
  ScheduledInstance?: z.infer<typeof ScheduleInstanceSchema>
  MasterCardAction?: z.infer<typeof MasterCardActionSchema>
  BankSwitchServiceNetherlandsIncomingPayment?: z.infer<
    typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
  >
  Payment?: z.infer<typeof PaymentSchema>
  PaymentBatch?: z.infer<typeof PaymentBatchSchema>
  RequestInquiryBatch?: z.infer<typeof RequestInquiryBatchSchema>
  RequestInquiry?: z.infer<typeof RequestInquirySchema>
  RequestResponse?: z.infer<typeof RequestResponseSchema>
  ShareInviteBankInquiry?: z.infer<typeof ShareInviteMonetaryAccountInquirySchema>
  ShareInviteBankResponse?: z.infer<typeof ShareInviteMonetaryAccountResponseSchema>
  SofortMerchantTransaction?: z.infer<typeof SofortMerchantTransactionSchema>
  TransferwisePayment?: z.infer<typeof TransferwiseTransferSchema>
}

export const EventObjectSchema: z.ZodType<EventObjectType> = z
  .object({
    BunqMeTab: BunqMeTabSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    BunqMeTabResultResponse: BunqMeTabResultResponseSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    BunqMeFundraiserResult: BunqMeFundraiserResultSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    Card: CardSchema.meta({ description: '', readOnly: true, writeOnly: false }).exactOptional(),
    CardDebit: CardDebitSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    DraftPayment: DraftPaymentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    FeatureAnnouncement: FeatureAnnouncementSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    IdealMerchantTransaction: IdealMerchantTransactionSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    Invoice: InvoiceSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    ScheduledPayment: SchedulePaymentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    ScheduledPaymentBatch: SchedulePaymentBatchSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    ScheduledInstance: ScheduleInstanceSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MasterCardAction: z
      .lazy(() => MasterCardActionSchema)
      .meta({ description: '', readOnly: true, writeOnly: false })
      .exactOptional(),
    BankSwitchServiceNetherlandsIncomingPayment:
      BankSwitchServiceNetherlandsIncomingPaymentSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
    Payment: PaymentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    PaymentBatch: PaymentBatchSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    RequestInquiryBatch: z
      .lazy(() => RequestInquiryBatchSchema)
      .meta({ description: '', readOnly: true, writeOnly: false })
      .exactOptional(),
    RequestInquiry: z
      .lazy(() => RequestInquirySchema)
      .meta({ description: '', readOnly: true, writeOnly: false })
      .exactOptional(),
    RequestResponse: RequestResponseSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    ShareInviteBankInquiry: ShareInviteMonetaryAccountInquirySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    ShareInviteBankResponse: ShareInviteMonetaryAccountResponseSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    SofortMerchantTransaction: SofortMerchantTransactionSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    TransferwisePayment: TransferwiseTransferSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'EventObject' })

export type EventObject = z.infer<typeof EventObjectSchema>

type MasterCardActionType = {
  id?: number
  monetary_account_id?: number
  card_id?: number
  amount_local?: z.infer<typeof AmountSchema>
  amount_converted?: z.infer<typeof AmountSchema>
  amount_billing?: z.infer<typeof AmountSchema>
  amount_original_local?: z.infer<typeof AmountSchema>
  amount_original_billing?: z.infer<typeof AmountSchema>
  amount_fee?: z.infer<typeof AmountSchema>
  card_authorisation_id_response?: string
  decision?: string
  payment_status?: string
  decision_description?: string
  decision_description_translated?: string
  decision_together_url?: string
  description?: string
  authorisation_status?: string
  authorisation_type?: string
  pan_entry_mode_user?: string
  settlement_status?: string
  clearing_status?: string
  maturity_date?: string
  city?: string
  alias?: z.infer<typeof LabelMonetaryAccountSchema>
  counterparty_alias?: z.infer<typeof LabelMonetaryAccountSchema>
  label_card?: z.infer<typeof LabelCardSchema>
  merchant_id?: string
  token_status?: string
  reservation_expiry_time?: string
  clearing_expiry_time?: string
  applied_limit?: string
  secure_code_id?: number
  wallet_provider_id?: string
  request_reference_split_the_bill?: z.infer<typeof RequestInquiryReferenceSchema>[]
  card_tokenization_event?: z.infer<typeof EventSchema>
  all_mastercard_action_refund?: z.infer<typeof MasterCardActionRefundSchema>[]
  pos_card_presence?: string
  pos_card_holder_presence?: string
  eligible_whitelist_id?: number
  cashback_payout_item?: z.infer<typeof CashbackPayoutItemSchema>
  point_mutation?: z.infer<typeof PointMutationSchema>
  blacklist?: z.infer<typeof UserBlocklistMasterCardMerchantSchema>
  blocklist?: z.infer<typeof UserBlocklistMasterCardMerchantSchema>
  additional_authentication_status?: string
  pin_status?: string
  mastercard_action_report?: z.infer<typeof MasterCardActionReportSchema>
  merchant_category_code?: string
  company_employee_card_receipt?: z.infer<typeof CompanyEmployeeCardReceiptSchema>
}

export const MasterCardActionSchema: z.ZodType<MasterCardActionType> = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MastercardAction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this action links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The id of the card this action links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_local: AmountSchema.meta({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_converted: AmountSchema.meta({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_billing: AmountSchema.meta({
      description: "The amount of the transaction in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_original_local: AmountSchema.meta({
      description: 'The original amount in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_original_billing: AmountSchema.meta({
      description: "The original amount in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_fee: AmountSchema.meta({
      description: 'The fee amount as charged by the merchant, if applicable.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_authorisation_id_response: z
      .string()
      .meta({
        description:
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision: z
      .string()
      .meta({
        description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_status: z
      .string()
      .meta({
        description:
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description: z
      .string()
      .meta({
        description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description_translated: z
      .string()
      .meta({
        description:
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_together_url: z
      .string()
      .meta({
        description:
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    authorisation_status: z
      .string()
      .meta({
        description: 'The status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    authorisation_type: z
      .string()
      .meta({
        description: 'The type of transaction that was delivered using the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pan_entry_mode_user: z
      .string()
      .meta({
        description:
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    settlement_status: z
      .string()
      .meta({
        description: 'The setlement status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    clearing_status: z
      .string()
      .meta({
        description:
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    maturity_date: z
      .string()
      .meta({ description: 'The maturity date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    city: z
      .string()
      .meta({
        description: 'The city where the message originates from as announced by the terminal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_card: LabelCardSchema.meta({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    merchant_id: z
      .string()
      .meta({
        description: 'The identification string of the merchant.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token_status: z
      .string()
      .meta({
        description: 'If this is a tokenisation action, this shows the status of the token.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reservation_expiry_time: z
      .string()
      .meta({
        description: 'If this is a reservation, the moment the reservation will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    clearing_expiry_time: z
      .string()
      .meta({
        description:
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    applied_limit: z
      .string()
      .meta({
        description:
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    secure_code_id: z
      .int()
      .meta({
        description: 'The secure code id for this mastercard action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    wallet_provider_id: z
      .string()
      .meta({
        description:
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_tokenization_event: z
      .lazy(() => EventSchema)
      .meta({
        description: 'The cardTokenization event awaiting acceptance by the user',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_mastercard_action_refund: z
      .array(MasterCardActionRefundSchema)
      .meta({
        description: 'A reference to the Refunds if they exist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pos_card_presence: z
      .string()
      .meta({ description: 'The Card Presence type of the POS.', readOnly: true, writeOnly: false })
      .exactOptional(),
    pos_card_holder_presence: z
      .string()
      .meta({
        description: 'The Card Holder Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    cashback_payout_item: CashbackPayoutItemSchema.meta({
      description: 'The cashback payout item for this action or null',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    point_mutation: PointMutationSchema.meta({
      description: 'The point mutation for this action or null',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    blacklist: UserBlocklistMasterCardMerchantSchema.meta({
      description: 'DEPRECATED. The blacklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    blocklist: UserBlocklistMasterCardMerchantSchema.meta({
      description: 'The blocklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    additional_authentication_status: z
      .string()
      .meta({
        description:
          'The status of the additional authentication performed (3ds) by the user for this transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pin_status: z
      .string()
      .meta({ description: 'Status checking the provided PIN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    mastercard_action_report: MasterCardActionReportSchema.meta({
      description: 'The report for this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    merchant_category_code: z
      .string()
      .meta({ description: 'The MCC provided.', readOnly: true, writeOnly: false })
      .exactOptional(),
    company_employee_card_receipt: CompanyEmployeeCardReceiptSchema.meta({
      description: 'The receipt the company employee has to provide for this transaction.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MasterCardAction' })

export type MasterCardAction = z.infer<typeof MasterCardActionSchema>

type RequestInquiryBatchType = {
  request_inquiries?: z.infer<typeof RequestInquirySchema>[]
  status?: string
  total_amount_inquired?: z.infer<typeof AmountSchema>
  event_id?: number
  reference_split_the_bill?: z.infer<typeof RequestReferenceSplitTheBillAnchorObjectSchema>
}

export const RequestInquiryBatchSchema: z.ZodType<RequestInquiryBatchType> = z
  .object({
    request_inquiries: z
      .array(z.lazy(() => RequestInquirySchema))
      .meta({
        description: 'The list of requests that were made.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the request.', readOnly: false, writeOnly: true })
      .exactOptional(),
    total_amount_inquired: AmountSchema.meta({
      description: 'The total amount originally inquired for this batch.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    event_id: z
      .int()
      .meta({
        description:
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    reference_split_the_bill: z
      .lazy(() => RequestReferenceSplitTheBillAnchorObjectSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestInquiryBatch' })

export type RequestInquiryBatch = z.infer<typeof RequestInquiryBatchSchema>

type RequestInquiryType = {
  amount_inquired?: z.infer<typeof AmountSchema>
  counterparty_alias?: z.infer<typeof LabelMonetaryAccountSchema>
  description?: string
  attachment?: z.infer<typeof BunqIdSchema>[]
  merchant_reference?: string
  status?: string
  minimum_age?: number
  require_address?: string
  want_tip?: boolean
  allow_amount_lower?: boolean
  allow_amount_higher?: boolean
  allow_bunqme: boolean
  redirect_url?: string
  event_id?: number
  id?: number
  created?: string
  updated?: string
  time_responded?: string
  time_expiry?: string
  monetary_account_id?: number
  amount_responded?: z.infer<typeof AmountSchema>
  user_alias_created?: z.infer<typeof LabelUserSchema>
  user_alias_revoked?: z.infer<typeof LabelUserSchema>
  batch_id?: number
  scheduled_id?: number
  bunqme_share_url?: string
  address_shipping?: z.infer<typeof AddressSchema>
  address_billing?: z.infer<typeof AddressSchema>
  geolocation?: z.infer<typeof GeolocationSchema>
  reference_split_the_bill?: z.infer<typeof RequestReferenceSplitTheBillAnchorObjectSchema>
}

export const RequestInquirySchema: z.ZodType<RequestInquiryType> = z
  .object({
    amount_inquired: AmountSchema.meta({
      description: 'The requested amount.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the inquiry.', readOnly: false, writeOnly: false })
      .exactOptional(),
    attachment: z
      .array(BunqIdSchema)
      .meta({
        description: 'The attachments attached to the payment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the request.', readOnly: false, writeOnly: false })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    want_tip: z
      .boolean()
      .meta({
        description:
          '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    allow_amount_lower: z
      .boolean()
      .meta({
        description:
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    allow_amount_higher: z
      .boolean()
      .meta({
        description:
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    allow_bunqme: z
      .boolean()
      .meta({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    event_id: z
      .int()
      .meta({
        description:
          "The ID of the associated event if the request was made using 'split the bill'.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_share_url: z
      .string()
      .meta({
        description: 'The url that points to the bunq.me request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    reference_split_the_bill: z
      .lazy(() => RequestReferenceSplitTheBillAnchorObjectSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestInquiry' })

export type RequestInquiry = z.infer<typeof RequestInquirySchema>

type RequestReferenceSplitTheBillAnchorObjectType = {
  BillingInvoice?: z.infer<typeof InvoiceSchema>
  DraftPayment?: z.infer<typeof DraftPaymentSchema>
  MasterCardAction?: z.infer<typeof MasterCardActionSchema>
  Payment?: z.infer<typeof PaymentSchema>
  PaymentBatch?: z.infer<typeof PaymentBatchSchema>
  RequestResponse?: z.infer<typeof RequestResponseSchema>
  ScheduleInstance?: z.infer<typeof ScheduleInstanceSchema>
  WhitelistResult?: z.infer<typeof WhitelistResultSchema>
  TransferwisePayment?: z.infer<typeof TransferwiseTransferSchema>
  CurrencyConversion?: z.infer<typeof CurrencyConversionSchema>
}

export const RequestReferenceSplitTheBillAnchorObjectSchema: z.ZodType<RequestReferenceSplitTheBillAnchorObjectType> =
  z
    .object({
      BillingInvoice: InvoiceSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      DraftPayment: DraftPaymentSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      MasterCardAction: z
        .lazy(() => MasterCardActionSchema)
        .meta({ description: '', readOnly: true, writeOnly: false })
        .exactOptional(),
      Payment: PaymentSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      PaymentBatch: PaymentBatchSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      RequestResponse: RequestResponseSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      ScheduleInstance: ScheduleInstanceSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      WhitelistResult: WhitelistResultSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      TransferwisePayment: TransferwiseTransferSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
      CurrencyConversion: CurrencyConversionSchema.meta({
        description: '',
        readOnly: true,
        writeOnly: false,
      }).exactOptional(),
    })
    .meta({ ref: 'RequestReferenceSplitTheBillAnchorObject' })

export type RequestReferenceSplitTheBillAnchorObject = z.infer<
  typeof RequestReferenceSplitTheBillAnchorObjectSchema
>

export const EventListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the event.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .string()
      .meta({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: EventObjectSchema.meta({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventListing' })

export type EventListing = z.infer<typeof EventListingSchema>

export const EventReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the event.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .string()
      .meta({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: EventObjectSchema.meta({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventRead' })

export type EventRead = z.infer<typeof EventReadSchema>

export const ExportAnnualOverviewSchema = z
  .object({
    year: z
      .int()
      .meta({
        description: 'The year for which the overview is.',
        readOnly: false,
        writeOnly: false,
      }),
  })
  .meta({ ref: 'ExportAnnualOverview' })

export type ExportAnnualOverview = z.infer<typeof ExportAnnualOverviewSchema>

export const ExportAnnualOverviewContentListingSchema = z
  .object({})
  .meta({ ref: 'ExportAnnualOverviewContentListing' })

export type ExportAnnualOverviewContentListing = z.infer<
  typeof ExportAnnualOverviewContentListingSchema
>

export const ExportAnnualOverviewCreateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the annual overview as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportAnnualOverviewCreate' })

export type ExportAnnualOverviewCreate = z.infer<typeof ExportAnnualOverviewCreateSchema>

export const ExportAnnualOverviewDeleteSchema = z
  .object({})
  .meta({ ref: 'ExportAnnualOverviewDelete' })

export type ExportAnnualOverviewDelete = z.infer<typeof ExportAnnualOverviewDeleteSchema>

export const ExportAnnualOverviewListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the annual overview as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the annual overview 's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the annual overview 's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    year: z
      .int()
      .meta({
        description: 'The year for which the overview is.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias_user: LabelUserSchema.meta({
      description: 'The user to which this annual overview belongs.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportAnnualOverviewListing' })

export type ExportAnnualOverviewListing = z.infer<typeof ExportAnnualOverviewListingSchema>

export const ExportAnnualOverviewReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the annual overview as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the annual overview 's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the annual overview 's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    year: z
      .int()
      .meta({
        description: 'The year for which the overview is.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias_user: LabelUserSchema.meta({
      description: 'The user to which this annual overview belongs.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportAnnualOverviewRead' })

export type ExportAnnualOverviewRead = z.infer<typeof ExportAnnualOverviewReadSchema>

export const ExportRibSchema = z.object({}).meta({ ref: 'ExportRib' })

export type ExportRib = z.infer<typeof ExportRibSchema>

export const ExportRibContentListingSchema = z.object({}).meta({ ref: 'ExportRibContentListing' })

export type ExportRibContentListing = z.infer<typeof ExportRibContentListingSchema>

export const ExportRibCreateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the rib as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportRibCreate' })

export type ExportRibCreate = z.infer<typeof ExportRibCreateSchema>

export const ExportRibDeleteSchema = z.object({}).meta({ ref: 'ExportRibDelete' })

export type ExportRibDelete = z.infer<typeof ExportRibDeleteSchema>

export const ExportRibListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the rib as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the RIB's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the RIB's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportRibListing' })

export type ExportRibListing = z.infer<typeof ExportRibListingSchema>

export const ExportRibReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the rib as created on the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the RIB's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the RIB's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportRibRead' })

export type ExportRibRead = z.infer<typeof ExportRibReadSchema>

export const ExportStatementSchema = z
  .object({
    statement_format: z
      .string()
      .meta({
        description: 'The format type of statement. Allowed values: MT940, CSV, PDF.',
        readOnly: false,
        writeOnly: false,
      }),
    date_start: z
      .string()
      .meta({
        description: 'The start date for making statements.',
        readOnly: false,
        writeOnly: false,
      }),
    date_end: z
      .string()
      .meta({
        description: 'The end date for making statements.',
        readOnly: false,
        writeOnly: false,
      }),
    regional_format: z
      .string()
      .meta({
        description:
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    include_attachment: z
      .boolean()
      .meta({
        description:
          'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatement' })

export type ExportStatement = z.infer<typeof ExportStatementSchema>

export const ExportStatementCardContentListingSchema = z
  .object({})
  .meta({ ref: 'ExportStatementCardContentListing' })

export type ExportStatementCardContentListing = z.infer<
  typeof ExportStatementCardContentListingSchema
>

export const ExportStatementCardCsvSchema = z
  .object({
    date_start: z
      .string()
      .meta({
        description: 'The start date for making statements.',
        readOnly: false,
        writeOnly: false,
      }),
    date_end: z
      .string()
      .meta({
        description: 'The end date for making statements.',
        readOnly: false,
        writeOnly: false,
      }),
    regional_format: z
      .string()
      .meta({
        description:
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        readOnly: false,
        writeOnly: false,
      }),
  })
  .meta({ ref: 'ExportStatementCardCsv' })

export type ExportStatementCardCsv = z.infer<typeof ExportStatementCardCsvSchema>

export const ExportStatementCardCsvCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardCsvCreate' })

export type ExportStatementCardCsvCreate = z.infer<typeof ExportStatementCardCsvCreateSchema>

export const ExportStatementCardCsvDeleteSchema = z
  .object({})
  .meta({ ref: 'ExportStatementCardCsvDelete' })

export type ExportStatementCardCsvDelete = z.infer<typeof ExportStatementCardCsvDeleteSchema>

export const ExportStatementCardCsvListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    regional_format: z
      .string()
      .meta({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardCsvListing' })

export type ExportStatementCardCsvListing = z.infer<typeof ExportStatementCardCsvListingSchema>

export const ExportStatementCardCsvReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    regional_format: z
      .string()
      .meta({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardCsvRead' })

export type ExportStatementCardCsvRead = z.infer<typeof ExportStatementCardCsvReadSchema>

export const ExportStatementCardListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    regional_format: z
      .string()
      .meta({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardListing' })

export type ExportStatementCardListing = z.infer<typeof ExportStatementCardListingSchema>

export const ExportStatementCardPdfSchema = z
  .object({
    date_start: z
      .string()
      .meta({
        description: 'The start date for making statements.',
        readOnly: false,
        writeOnly: false,
      }),
    date_end: z
      .string()
      .meta({
        description: 'The end date for making statements.',
        readOnly: false,
        writeOnly: false,
      }),
  })
  .meta({ ref: 'ExportStatementCardPdf' })

export type ExportStatementCardPdf = z.infer<typeof ExportStatementCardPdfSchema>

export const ExportStatementCardPdfCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardPdfCreate' })

export type ExportStatementCardPdfCreate = z.infer<typeof ExportStatementCardPdfCreateSchema>

export const ExportStatementCardPdfDeleteSchema = z
  .object({})
  .meta({ ref: 'ExportStatementCardPdfDelete' })

export type ExportStatementCardPdfDelete = z.infer<typeof ExportStatementCardPdfDeleteSchema>

export const ExportStatementCardPdfListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardPdfListing' })

export type ExportStatementCardPdfListing = z.infer<typeof ExportStatementCardPdfListingSchema>

export const ExportStatementCardPdfReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardPdfRead' })

export type ExportStatementCardPdfRead = z.infer<typeof ExportStatementCardPdfReadSchema>

export const ExportStatementCardReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    regional_format: z
      .string()
      .meta({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementCardRead' })

export type ExportStatementCardRead = z.infer<typeof ExportStatementCardReadSchema>

export const ExportStatementContentListingSchema = z
  .object({})
  .meta({ ref: 'ExportStatementContentListing' })

export type ExportStatementContentListing = z.infer<typeof ExportStatementContentListingSchema>

export const ExportStatementCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportStatementCreate' })

export type ExportStatementCreate = z.infer<typeof ExportStatementCreateSchema>

export const ExportStatementDeleteSchema = z.object({}).meta({ ref: 'ExportStatementDelete' })

export type ExportStatementDelete = z.infer<typeof ExportStatementDeleteSchema>

export const ExportStatementListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    statement_number: z
      .int()
      .meta({
        description: 'MT940 Statement number. Unique per monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    statement_format: z
      .string()
      .meta({ description: 'The format of statement.', readOnly: true, writeOnly: false })
      .exactOptional(),
    regional_format: z
      .string()
      .meta({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportStatementListing' })

export type ExportStatementListing = z.infer<typeof ExportStatementListingSchema>

export const ExportStatementPaymentSchema = z.object({}).meta({ ref: 'ExportStatementPayment' })

export type ExportStatementPayment = z.infer<typeof ExportStatementPaymentSchema>

export const ExportStatementPaymentContentListingSchema = z
  .object({})
  .meta({ ref: 'ExportStatementPaymentContentListing' })

export type ExportStatementPaymentContentListing = z.infer<
  typeof ExportStatementPaymentContentListingSchema
>

export const ExportStatementPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportStatementPaymentCreate' })

export type ExportStatementPaymentCreate = z.infer<typeof ExportStatementPaymentCreateSchema>

export const ExportStatementPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the single payment statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'ExportStatementPaymentRead' })

export type ExportStatementPaymentRead = z.infer<typeof ExportStatementPaymentReadSchema>

export const ExportStatementReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_start: z
      .string()
      .meta({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    date_end: z
      .string()
      .meta({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the export.', readOnly: true, writeOnly: false })
      .exactOptional(),
    statement_number: z
      .int()
      .meta({
        description: 'MT940 Statement number. Unique per monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    statement_format: z
      .string()
      .meta({ description: 'The format of statement.', readOnly: true, writeOnly: false })
      .exactOptional(),
    regional_format: z
      .string()
      .meta({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias_monetary_account: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ExportStatementRead' })

export type ExportStatementRead = z.infer<typeof ExportStatementReadSchema>

export const FeatureAnnouncementReadSchema = z
  .object({
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the event overview.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The event overview title of the feature display',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_title: z
      .string()
      .meta({
        description: 'The event overview subtitle of the feature display',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the feature announcement so apps can override with their own stuff if desired',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'FeatureAnnouncementRead' })

export type FeatureAnnouncementRead = z.infer<typeof FeatureAnnouncementReadSchema>

export const HealthCheckResultEntrySchema = z
  .object({
    type: z
      .string()
      .meta({
        description: 'The type of HealthCheckResultEntry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the HealthCheckResultEntry',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'HealthCheckResultEntry' })

export type HealthCheckResultEntry = z.infer<typeof HealthCheckResultEntrySchema>

export const HealthCheckResultSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'The result status of the health check.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    allEntry: z
      .array(HealthCheckResultEntrySchema)
      .meta({
        description: 'The entries on which the current status is based.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'HealthCheckResult' })

export type HealthCheckResult = z.infer<typeof HealthCheckResultSchema>

export const HealthCheckListingSchema = z
  .object({
    HealthResult: HealthCheckResultSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'HealthCheckListing' })

export type HealthCheckListing = z.infer<typeof HealthCheckListingSchema>

export const IdealMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'IdealMerchantTransactionCreate' })

export type IdealMerchantTransactionCreate = z.infer<typeof IdealMerchantTransactionCreateSchema>

export const IdealMerchantTransactionListingSchema = z
  .object({
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this ideal merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_guaranteed: AmountSchema.meta({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_requested: AmountSchema.meta({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    expiration: z
      .string()
      .meta({ description: 'When the transaction will expire.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_name: z
      .string()
      .meta({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_authentication_url: z
      .string()
      .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
      .exactOptional(),
    purchase_identifier: z
      .string()
      .meta({
        description: "The 'purchase ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_timestamp: z
      .string()
      .meta({ description: 'When the status was last updated.', readOnly: true, writeOnly: false })
      .exactOptional(),
    transaction_identifier: z
      .string()
      .meta({
        description: "The 'transaction ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'IdealMerchantTransactionListing' })

export type IdealMerchantTransactionListing = z.infer<typeof IdealMerchantTransactionListingSchema>

export const IdealMerchantTransactionReadSchema = z
  .object({
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this ideal merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_guaranteed: AmountSchema.meta({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_requested: AmountSchema.meta({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    expiration: z
      .string()
      .meta({ description: 'When the transaction will expire.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_name: z
      .string()
      .meta({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_authentication_url: z
      .string()
      .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
      .exactOptional(),
    purchase_identifier: z
      .string()
      .meta({
        description: "The 'purchase ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_timestamp: z
      .string()
      .meta({ description: 'When the status was last updated.', readOnly: true, writeOnly: false })
      .exactOptional(),
    transaction_identifier: z
      .string()
      .meta({
        description: "The 'transaction ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'IdealMerchantTransactionRead' })

export type IdealMerchantTransactionRead = z.infer<typeof IdealMerchantTransactionReadSchema>

export const InsightEventListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the event.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .string()
      .meta({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .string()
      .meta({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: EventObjectSchema.meta({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InsightEventListing' })

export type InsightEventListing = z.infer<typeof InsightEventListingSchema>

export const InsightListingSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    category_translated: z
      .string()
      .meta({ description: 'The translated category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    category_color: z
      .string()
      .meta({ description: 'The color of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    category_icon: z
      .string()
      .meta({ description: 'The icon of the category.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount_total: AmountSchema.meta({
      description: 'The total amount of the transactions in the category.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    number_of_transactions: z
      .int()
      .meta({
        description: 'The number of the transactions in the category.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InsightListing' })

export type InsightListing = z.infer<typeof InsightListingSchema>

export const InsightPreferenceDateListingSchema = z
  .object({
    day_of_month: z
      .int()
      .meta({
        description: 'The day of month at which budgeting/insights should start.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InsightPreferenceDateListing' })

export type InsightPreferenceDateListing = z.infer<typeof InsightPreferenceDateListingSchema>

export const InstallationSchema = z
  .object({
    client_public_key: z
      .string()
      .meta({
        description:
          'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'Installation' })

export type Installation = z.infer<typeof InstallationSchema>

export const InstallationTokenSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the Token.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the Token's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the Token's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InstallationToken' })

export type InstallationToken = z.infer<typeof InstallationTokenSchema>

export const InstallationServerPublicKeySchema = z
  .object({
    server_public_key: z
      .string()
      .meta({
        description:
          'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InstallationServerPublicKey' })

export type InstallationServerPublicKey = z.infer<typeof InstallationServerPublicKeySchema>

export const InstallationCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The Id object of the created Installation',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    Token: InstallationTokenSchema.meta({
      description: 'The Token object of this Installation.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    ServerPublicKey: InstallationServerPublicKeySchema.meta({
      description: 'The ServerPublicKey object of the created Installation',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'InstallationCreate' })

export type InstallationCreate = z.infer<typeof InstallationCreateSchema>

export const InstallationListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description:
          "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InstallationListing' })

export type InstallationListing = z.infer<typeof InstallationListingSchema>

export const InstallationReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description:
          "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InstallationRead' })

export type InstallationRead = z.infer<typeof InstallationReadSchema>

export const InstallationServerPublicKeyListingSchema = z
  .object({
    server_public_key: z
      .string()
      .meta({
        description: "The server's public key for this Installation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InstallationServerPublicKeyListing' })

export type InstallationServerPublicKeyListing = z.infer<
  typeof InstallationServerPublicKeyListingSchema
>

export const InvoiceByUserListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the invoice object.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_date: z
      .string()
      .meta({ description: 'The invoice date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: 'The invoice number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The invoice status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    group: z
      .array(InvoiceItemGroupSchema)
      .meta({ description: 'The invoice item groups.', readOnly: true, writeOnly: false })
      .exactOptional(),
    total_vat_inclusive: AmountSchema.meta({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat_exclusive: AmountSchema.meta({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat: AmountSchema.meta({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address: AddressSchema.meta({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_address: AddressSchema.meta({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    vat_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceByUserListing' })

export type InvoiceByUserListing = z.infer<typeof InvoiceByUserListingSchema>

export const InvoiceByUserReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the invoice object.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_date: z
      .string()
      .meta({ description: 'The invoice date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: 'The invoice number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The invoice status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    group: z
      .array(InvoiceItemGroupSchema)
      .meta({ description: 'The invoice item groups.', readOnly: true, writeOnly: false })
      .exactOptional(),
    total_vat_inclusive: AmountSchema.meta({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat_exclusive: AmountSchema.meta({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat: AmountSchema.meta({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address: AddressSchema.meta({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_address: AddressSchema.meta({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    vat_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceByUserRead' })

export type InvoiceByUserRead = z.infer<typeof InvoiceByUserReadSchema>

export const InvoiceExportPdfSchema = z.object({}).meta({ ref: 'InvoiceExportPdf' })

export type InvoiceExportPdf = z.infer<typeof InvoiceExportPdfSchema>

export const InvoiceExportPdfContentListingSchema = z
  .object({})
  .meta({ ref: 'InvoiceExportPdfContentListing' })

export type InvoiceExportPdfContentListing = z.infer<typeof InvoiceExportPdfContentListingSchema>

export const InvoiceExportPdfCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'InvoiceExportPdfCreate' })

export type InvoiceExportPdfCreate = z.infer<typeof InvoiceExportPdfCreateSchema>

export const InvoiceExportPdfDeleteSchema = z.object({}).meta({ ref: 'InvoiceExportPdfDelete' })

export type InvoiceExportPdfDelete = z.infer<typeof InvoiceExportPdfDeleteSchema>

export const InvoiceExportPdfReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the invoice export model.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the invoice export's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the invoice export's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the invoice export.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceExportPdfRead' })

export type InvoiceExportPdfRead = z.infer<typeof InvoiceExportPdfReadSchema>

export const InvoiceExportPdfUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'InvoiceExportPdfUpdate' })

export type InvoiceExportPdfUpdate = z.infer<typeof InvoiceExportPdfUpdateSchema>

export const InvoiceListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the invoice object.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_date: z
      .string()
      .meta({ description: 'The invoice date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: 'The invoice number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The invoice status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description: 'The category to display to the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    group: z
      .array(InvoiceItemGroupSchema)
      .meta({ description: 'The invoice item groups.', readOnly: true, writeOnly: false })
      .exactOptional(),
    total_vat_inclusive: AmountSchema.meta({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat_exclusive: AmountSchema.meta({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat: AmountSchema.meta({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address: AddressSchema.meta({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_address: AddressSchema.meta({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    vat_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceListing' })

export type InvoiceListing = z.infer<typeof InvoiceListingSchema>

export const InvoiceReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the invoice object.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    invoice_date: z
      .string()
      .meta({ description: 'The invoice date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: 'The invoice number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The invoice status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description: 'The category to display to the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    group: z
      .array(InvoiceItemGroupSchema)
      .meta({ description: 'The invoice item groups.', readOnly: true, writeOnly: false })
      .exactOptional(),
    total_vat_inclusive: AmountSchema.meta({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat_exclusive: AmountSchema.meta({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    total_vat: AmountSchema.meta({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address: AddressSchema.meta({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_address: AddressSchema.meta({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    vat_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'InvoiceRead' })

export type InvoiceRead = z.infer<typeof InvoiceReadSchema>

export const MasterCardActionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MastercardAction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this action links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The id of the card this action links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_local: AmountSchema.meta({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_converted: AmountSchema.meta({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_billing: AmountSchema.meta({
      description: "The amount of the transaction in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_original_local: AmountSchema.meta({
      description: 'The original amount in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_original_billing: AmountSchema.meta({
      description: "The original amount in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_fee: AmountSchema.meta({
      description: 'The fee amount as charged by the merchant, if applicable.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_authorisation_id_response: z
      .string()
      .meta({
        description:
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision: z
      .string()
      .meta({
        description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_status: z
      .string()
      .meta({
        description:
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description: z
      .string()
      .meta({
        description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description_translated: z
      .string()
      .meta({
        description:
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_together_url: z
      .string()
      .meta({
        description:
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    authorisation_status: z
      .string()
      .meta({
        description: 'The status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    authorisation_type: z
      .string()
      .meta({
        description: 'The type of transaction that was delivered using the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pan_entry_mode_user: z
      .string()
      .meta({
        description:
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    settlement_status: z
      .string()
      .meta({
        description: 'The setlement status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    clearing_status: z
      .string()
      .meta({
        description:
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    maturity_date: z
      .string()
      .meta({ description: 'The maturity date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    city: z
      .string()
      .meta({
        description: 'The city where the message originates from as announced by the terminal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_card: LabelCardSchema.meta({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    merchant_id: z
      .string()
      .meta({
        description: 'The identification string of the merchant.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token_status: z
      .string()
      .meta({
        description: 'If this is a tokenisation action, this shows the status of the token.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reservation_expiry_time: z
      .string()
      .meta({
        description: 'If this is a reservation, the moment the reservation will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    clearing_expiry_time: z
      .string()
      .meta({
        description:
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    applied_limit: z
      .string()
      .meta({
        description:
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    secure_code_id: z
      .int()
      .meta({
        description: 'The secure code id for this mastercard action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    wallet_provider_id: z
      .string()
      .meta({
        description:
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_tokenization_event: EventSchema.meta({
      description: 'The cardTokenization event awaiting acceptance by the user',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_mastercard_action_refund: z
      .array(MasterCardActionRefundSchema)
      .meta({
        description: 'A reference to the Refunds if they exist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pos_card_presence: z
      .string()
      .meta({ description: 'The Card Presence type of the POS.', readOnly: true, writeOnly: false })
      .exactOptional(),
    pos_card_holder_presence: z
      .string()
      .meta({
        description: 'The Card Holder Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    cashback_payout_item: CashbackPayoutItemSchema.meta({
      description: 'The cashback payout item for this action or null',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    point_mutation: PointMutationSchema.meta({
      description: 'The point mutation for this action or null',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    blacklist: UserBlocklistMasterCardMerchantSchema.meta({
      description: 'DEPRECATED. The blacklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    blocklist: UserBlocklistMasterCardMerchantSchema.meta({
      description: 'The blocklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    additional_authentication_status: z
      .string()
      .meta({
        description:
          'The status of the additional authentication performed (3ds) by the user for this transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pin_status: z
      .string()
      .meta({ description: 'Status checking the provided PIN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    mastercard_action_report: MasterCardActionReportSchema.meta({
      description: 'The report for this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    merchant_category_code: z
      .string()
      .meta({ description: 'The MCC provided.', readOnly: true, writeOnly: false })
      .exactOptional(),
    company_employee_card_receipt: CompanyEmployeeCardReceiptSchema.meta({
      description: 'The receipt the company employee has to provide for this transaction.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MasterCardActionListing' })

export type MasterCardActionListing = z.infer<typeof MasterCardActionListingSchema>

export const MasterCardActionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MastercardAction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this action links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description: 'The id of the card this action links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_local: AmountSchema.meta({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_converted: AmountSchema.meta({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_billing: AmountSchema.meta({
      description: "The amount of the transaction in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_original_local: AmountSchema.meta({
      description: 'The original amount in local currency.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_original_billing: AmountSchema.meta({
      description: "The original amount in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_fee: AmountSchema.meta({
      description: 'The fee amount as charged by the merchant, if applicable.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    card_authorisation_id_response: z
      .string()
      .meta({
        description:
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision: z
      .string()
      .meta({
        description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_status: z
      .string()
      .meta({
        description:
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description: z
      .string()
      .meta({
        description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description_translated: z
      .string()
      .meta({
        description:
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_together_url: z
      .string()
      .meta({
        description:
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    authorisation_status: z
      .string()
      .meta({
        description: 'The status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    authorisation_type: z
      .string()
      .meta({
        description: 'The type of transaction that was delivered using the card.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pan_entry_mode_user: z
      .string()
      .meta({
        description:
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    settlement_status: z
      .string()
      .meta({
        description: 'The setlement status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    clearing_status: z
      .string()
      .meta({
        description:
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    maturity_date: z
      .string()
      .meta({ description: 'The maturity date.', readOnly: true, writeOnly: false })
      .exactOptional(),
    city: z
      .string()
      .meta({
        description: 'The city where the message originates from as announced by the terminal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    label_card: LabelCardSchema.meta({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    merchant_id: z
      .string()
      .meta({
        description: 'The identification string of the merchant.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token_status: z
      .string()
      .meta({
        description: 'If this is a tokenisation action, this shows the status of the token.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reservation_expiry_time: z
      .string()
      .meta({
        description: 'If this is a reservation, the moment the reservation will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    clearing_expiry_time: z
      .string()
      .meta({
        description:
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    applied_limit: z
      .string()
      .meta({
        description:
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    secure_code_id: z
      .int()
      .meta({
        description: 'The secure code id for this mastercard action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    wallet_provider_id: z
      .string()
      .meta({
        description:
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_tokenization_event: EventSchema.meta({
      description: 'The cardTokenization event awaiting acceptance by the user',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_mastercard_action_refund: z
      .array(MasterCardActionRefundSchema)
      .meta({
        description: 'A reference to the Refunds if they exist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pos_card_presence: z
      .string()
      .meta({ description: 'The Card Presence type of the POS.', readOnly: true, writeOnly: false })
      .exactOptional(),
    pos_card_holder_presence: z
      .string()
      .meta({
        description: 'The Card Holder Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    cashback_payout_item: CashbackPayoutItemSchema.meta({
      description: 'The cashback payout item for this action or null',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    point_mutation: PointMutationSchema.meta({
      description: 'The point mutation for this action or null',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    blacklist: UserBlocklistMasterCardMerchantSchema.meta({
      description: 'DEPRECATED. The blacklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    blocklist: UserBlocklistMasterCardMerchantSchema.meta({
      description: 'The blocklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    additional_authentication_status: z
      .string()
      .meta({
        description:
          'The status of the additional authentication performed (3ds) by the user for this transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    pin_status: z
      .string()
      .meta({ description: 'Status checking the provided PIN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    mastercard_action_report: MasterCardActionReportSchema.meta({
      description: 'The report for this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    merchant_category_code: z
      .string()
      .meta({ description: 'The MCC provided.', readOnly: true, writeOnly: false })
      .exactOptional(),
    company_employee_card_receipt: CompanyEmployeeCardReceiptSchema.meta({
      description: 'The receipt the company employee has to provide for this transaction.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MasterCardActionRead' })

export type MasterCardActionRead = z.infer<typeof MasterCardActionReadSchema>

export const MasterCardIdentityCheckChallengeRequestUserSchema = z
  .object({
    status: z
      .string()
      .meta({
        description:
          'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
        readOnly: false,
        writeOnly: false,
      }),
  })
  .meta({ ref: 'MasterCardIdentityCheckChallengeRequestUser' })

export type MasterCardIdentityCheckChallengeRequestUser = z.infer<
  typeof MasterCardIdentityCheckChallengeRequestUserSchema
>

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = z
  .object({
    amount: z
      .string()
      .meta({ description: 'The transaction amount.', readOnly: true, writeOnly: false })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({ description: 'When the identity check expires.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'The description of the purchase. NULL if no description is given.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description: z
      .string()
      .meta({
        description: 'Textual explanation of the decision.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    decision_description_translated: z
      .string()
      .meta({
        description: "Textual explanation of the decision in user's language.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    url_merchant_app: z
      .string()
      .meta({
        description:
          'The return url for the merchant app after the challenge is accepted or rejected.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    event_id: z
      .int()
      .meta({
        description: 'The ID of the latest event for the identity check.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    card_id: z
      .int()
      .meta({
        description:
          'The ID of the card used for the authentication request of the identity check.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MasterCardIdentityCheckChallengeRequestUserRead' })

export type MasterCardIdentityCheckChallengeRequestUserRead = z.infer<
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema
>

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MasterCardIdentityCheckChallengeRequestUserUpdate' })

export type MasterCardIdentityCheckChallengeRequestUserUpdate = z.infer<
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema
>

export const MasterCardPaymentListingSchema = z.object({}).meta({ ref: 'MasterCardPaymentListing' })

export type MasterCardPaymentListing = z.infer<typeof MasterCardPaymentListingSchema>

export const MonetaryAccountBankCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountBankCreate' })

export type MonetaryAccountBankCreate = z.infer<typeof MonetaryAccountBankCreateSchema>

export const MonetaryAccountBankListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MonetaryAccountBank.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountBank's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountBank's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountBank's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountBankListing' })

export type MonetaryAccountBankListing = z.infer<typeof MonetaryAccountBankListingSchema>

export const MonetaryAccountBankReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MonetaryAccountBank.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountBank's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountBank's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountBank's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountBankRead' })

export type MonetaryAccountBankRead = z.infer<typeof MonetaryAccountBankReadSchema>

export const MonetaryAccountBankUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountBankUpdate' })

export type MonetaryAccountBankUpdate = z.infer<typeof MonetaryAccountBankUpdateSchema>

export const MonetaryAccountCardListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MonetaryAccountCard.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountCard's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountCard's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description: 'The daily spending limit Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance_real: AmountSchema.meta({
      description: 'The current real balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountCard's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountCardListing' })

export type MonetaryAccountCardListing = z.infer<typeof MonetaryAccountCardListingSchema>

export const MonetaryAccountCardReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the MonetaryAccountCard.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountCard's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountCard's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description: 'The daily spending limit Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance_real: AmountSchema.meta({
      description: 'The current real balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountCard's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountCardRead' })

export type MonetaryAccountCardRead = z.infer<typeof MonetaryAccountCardReadSchema>

export const MonetaryAccountCardUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountCardUpdate' })

export type MonetaryAccountCardUpdate = z.infer<typeof MonetaryAccountCardUpdateSchema>

export const MonetaryAccountExternalCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalCreate' })

export type MonetaryAccountExternalCreate = z.infer<typeof MonetaryAccountExternalCreateSchema>

export const MonetaryAccountExternalListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternal's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternal's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountExternal's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description: 'The external service the Monetary Account is connected with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    open_banking_account: OpenBankingAccountSchema.meta({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalListing' })

export type MonetaryAccountExternalListing = z.infer<typeof MonetaryAccountExternalListingSchema>

export const MonetaryAccountExternalReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternal's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternal's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountExternal's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description: 'The external service the Monetary Account is connected with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    open_banking_account: OpenBankingAccountSchema.meta({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalRead' })

export type MonetaryAccountExternalRead = z.infer<typeof MonetaryAccountExternalReadSchema>

export const MonetaryAccountExternalSavingsCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalSavingsCreate' })

export type MonetaryAccountExternalSavingsCreate = z.infer<
  typeof MonetaryAccountExternalSavingsCreateSchema
>

export const MonetaryAccountExternalSavingsListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountExternalSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    savings_goal: AmountSchema.meta({
      description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal_progress: z
      .int()
      .meta({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_payment_remaining: z
      .string()
      .meta({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalSavingsListing' })

export type MonetaryAccountExternalSavingsListing = z.infer<
  typeof MonetaryAccountExternalSavingsListingSchema
>

export const MonetaryAccountExternalSavingsReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountExternalSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
    savings_goal: AmountSchema.meta({
      description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal_progress: z
      .int()
      .meta({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_payment_remaining: z
      .string()
      .meta({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalSavingsRead' })

export type MonetaryAccountExternalSavingsRead = z.infer<
  typeof MonetaryAccountExternalSavingsReadSchema
>

export const MonetaryAccountExternalSavingsUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalSavingsUpdate' })

export type MonetaryAccountExternalSavingsUpdate = z.infer<
  typeof MonetaryAccountExternalSavingsUpdateSchema
>

export const MonetaryAccountExternalUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountExternalUpdate' })

export type MonetaryAccountExternalUpdate = z.infer<typeof MonetaryAccountExternalUpdateSchema>

export const MonetaryAccountJointCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountJointCreate' })

export type MonetaryAccountJointCreate = z.infer<typeof MonetaryAccountJointCreateSchema>

export const MonetaryAccountJointListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountJoint's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountJoint's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountJoint's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountJointListing' })

export type MonetaryAccountJointListing = z.infer<typeof MonetaryAccountJointListingSchema>

export const MonetaryAccountJointReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountJoint's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountJoint's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    overdraft_limit: AmountSchema.meta({
      description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountJoint's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountJointRead' })

export type MonetaryAccountJointRead = z.infer<typeof MonetaryAccountJointReadSchema>

export const MonetaryAccountJointUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountJointUpdate' })

export type MonetaryAccountJointUpdate = z.infer<typeof MonetaryAccountJointUpdateSchema>

export const MonetaryAccountListingSchema = z
  .object({
    MonetaryAccountLight: MonetaryAccountLightSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountBank: MonetaryAccountBankSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountExternal: MonetaryAccountExternalSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountInvestment: MonetaryAccountInvestmentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountJoint: MonetaryAccountJointSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountSavings: MonetaryAccountSavingsSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountSwitchService: MonetaryAccountSwitchServiceSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountExternalSavings: MonetaryAccountExternalSavingsSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountCard: MonetaryAccountCardSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountListing' })

export type MonetaryAccountListing = z.infer<typeof MonetaryAccountListingSchema>

export const MonetaryAccountReadSchema = z
  .object({
    MonetaryAccountLight: MonetaryAccountLightSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountBank: MonetaryAccountBankSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountExternal: MonetaryAccountExternalSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountInvestment: MonetaryAccountInvestmentSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountJoint: MonetaryAccountJointSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountSavings: MonetaryAccountSavingsSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountSwitchService: MonetaryAccountSwitchServiceSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountExternalSavings: MonetaryAccountExternalSavingsSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    MonetaryAccountCard: MonetaryAccountCardSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountRead' })

export type MonetaryAccountRead = z.infer<typeof MonetaryAccountReadSchema>

export const MonetaryAccountSavingsCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSavingsCreate' })

export type MonetaryAccountSavingsCreate = z.infer<typeof MonetaryAccountSavingsCreateSchema>

export const MonetaryAccountSavingsListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountSavings's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountSavings's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal: AmountSchema.meta({
      description: 'The Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal_progress: z
      .int()
      .meta({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_payment_remaining: z
      .string()
      .meta({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSavingsListing' })

export type MonetaryAccountSavingsListing = z.infer<typeof MonetaryAccountSavingsListingSchema>

export const MonetaryAccountSavingsReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountSavings's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the MonetaryAccountSavings's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: 'The Avatar of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    currency: z
      .string()
      .meta({
        description:
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit: AmountSchema.meta({
      description:
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    balance: AmountSchema.meta({
      description: 'The current available balance Amount of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({
        description: 'The Aliases for the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: "The MonetaryAccountSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    reason_description: z
      .string()
      .meta({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_co_owner: z
      .array(CoOwnerSchema)
      .meta({
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_id: z
      .int()
      .meta({
        description: 'The id of the User who owns the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_profile: MonetaryAccountProfileSchema.meta({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    setting: MonetaryAccountSettingSchema.meta({
      description: 'The settings of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal: AmountSchema.meta({
      description: 'The Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    savings_goal_progress: z
      .int()
      .meta({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    number_of_payment_remaining: z
      .string()
      .meta({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_auto_save_id: z
      .array(BunqIdSchema)
      .meta({ description: 'The ids of the AutoSave.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSavingsRead' })

export type MonetaryAccountSavingsRead = z.infer<typeof MonetaryAccountSavingsReadSchema>

export const MonetaryAccountSavingsUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'MonetaryAccountSavingsUpdate' })

export type MonetaryAccountSavingsUpdate = z.infer<typeof MonetaryAccountSavingsUpdateSchema>

export const NoteAttachmentAdyenCardTransactionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentAdyenCardTransaction' })

export type NoteAttachmentAdyenCardTransaction = z.infer<
  typeof NoteAttachmentAdyenCardTransactionSchema
>

export const NoteAttachmentAdyenCardTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentAdyenCardTransactionCreate' })

export type NoteAttachmentAdyenCardTransactionCreate = z.infer<
  typeof NoteAttachmentAdyenCardTransactionCreateSchema
>

export const NoteAttachmentAdyenCardTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentAdyenCardTransactionDelete' })

export type NoteAttachmentAdyenCardTransactionDelete = z.infer<
  typeof NoteAttachmentAdyenCardTransactionDeleteSchema
>

export const NoteAttachmentAdyenCardTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentAdyenCardTransactionListing' })

export type NoteAttachmentAdyenCardTransactionListing = z.infer<
  typeof NoteAttachmentAdyenCardTransactionListingSchema
>

export const NoteAttachmentAdyenCardTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentAdyenCardTransactionRead' })

export type NoteAttachmentAdyenCardTransactionRead = z.infer<
  typeof NoteAttachmentAdyenCardTransactionReadSchema
>

export const NoteAttachmentAdyenCardTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentAdyenCardTransactionUpdate' })

export type NoteAttachmentAdyenCardTransactionUpdate = z.infer<
  typeof NoteAttachmentAdyenCardTransactionUpdateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment = z.infer<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate = z.infer<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete = z.infer<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing = z.infer<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead = z.infer<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate = z.infer<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteAttachmentBunqMeFundraiserResultSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentBunqMeFundraiserResult' })

export type NoteAttachmentBunqMeFundraiserResult = z.infer<
  typeof NoteAttachmentBunqMeFundraiserResultSchema
>

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBunqMeFundraiserResultCreate' })

export type NoteAttachmentBunqMeFundraiserResultCreate = z.infer<
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema
>

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentBunqMeFundraiserResultDelete' })

export type NoteAttachmentBunqMeFundraiserResultDelete = z.infer<
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema
>

export const NoteAttachmentBunqMeFundraiserResultListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBunqMeFundraiserResultListing' })

export type NoteAttachmentBunqMeFundraiserResultListing = z.infer<
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema
>

export const NoteAttachmentBunqMeFundraiserResultReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBunqMeFundraiserResultRead' })

export type NoteAttachmentBunqMeFundraiserResultRead = z.infer<
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema
>

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentBunqMeFundraiserResultUpdate' })

export type NoteAttachmentBunqMeFundraiserResultUpdate = z.infer<
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema
>

export const NoteAttachmentDraftPaymentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentDraftPayment' })

export type NoteAttachmentDraftPayment = z.infer<typeof NoteAttachmentDraftPaymentSchema>

export const NoteAttachmentDraftPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentDraftPaymentCreate' })

export type NoteAttachmentDraftPaymentCreate = z.infer<
  typeof NoteAttachmentDraftPaymentCreateSchema
>

export const NoteAttachmentDraftPaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentDraftPaymentDelete' })

export type NoteAttachmentDraftPaymentDelete = z.infer<
  typeof NoteAttachmentDraftPaymentDeleteSchema
>

export const NoteAttachmentDraftPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentDraftPaymentListing' })

export type NoteAttachmentDraftPaymentListing = z.infer<
  typeof NoteAttachmentDraftPaymentListingSchema
>

export const NoteAttachmentDraftPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentDraftPaymentRead' })

export type NoteAttachmentDraftPaymentRead = z.infer<typeof NoteAttachmentDraftPaymentReadSchema>

export const NoteAttachmentDraftPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentDraftPaymentUpdate' })

export type NoteAttachmentDraftPaymentUpdate = z.infer<
  typeof NoteAttachmentDraftPaymentUpdateSchema
>

export const NoteAttachmentIdealMerchantTransactionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentIdealMerchantTransaction' })

export type NoteAttachmentIdealMerchantTransaction = z.infer<
  typeof NoteAttachmentIdealMerchantTransactionSchema
>

export const NoteAttachmentIdealMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentIdealMerchantTransactionCreate' })

export type NoteAttachmentIdealMerchantTransactionCreate = z.infer<
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema
>

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentIdealMerchantTransactionDelete' })

export type NoteAttachmentIdealMerchantTransactionDelete = z.infer<
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema
>

export const NoteAttachmentIdealMerchantTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentIdealMerchantTransactionListing' })

export type NoteAttachmentIdealMerchantTransactionListing = z.infer<
  typeof NoteAttachmentIdealMerchantTransactionListingSchema
>

export const NoteAttachmentIdealMerchantTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentIdealMerchantTransactionRead' })

export type NoteAttachmentIdealMerchantTransactionRead = z.infer<
  typeof NoteAttachmentIdealMerchantTransactionReadSchema
>

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentIdealMerchantTransactionUpdate' })

export type NoteAttachmentIdealMerchantTransactionUpdate = z.infer<
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema
>

export const NoteAttachmentMasterCardActionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentMasterCardAction' })

export type NoteAttachmentMasterCardAction = z.infer<typeof NoteAttachmentMasterCardActionSchema>

export const NoteAttachmentMasterCardActionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentMasterCardActionCreate' })

export type NoteAttachmentMasterCardActionCreate = z.infer<
  typeof NoteAttachmentMasterCardActionCreateSchema
>

export const NoteAttachmentMasterCardActionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentMasterCardActionDelete' })

export type NoteAttachmentMasterCardActionDelete = z.infer<
  typeof NoteAttachmentMasterCardActionDeleteSchema
>

export const NoteAttachmentMasterCardActionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentMasterCardActionListing' })

export type NoteAttachmentMasterCardActionListing = z.infer<
  typeof NoteAttachmentMasterCardActionListingSchema
>

export const NoteAttachmentMasterCardActionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentMasterCardActionRead' })

export type NoteAttachmentMasterCardActionRead = z.infer<
  typeof NoteAttachmentMasterCardActionReadSchema
>

export const NoteAttachmentMasterCardActionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentMasterCardActionUpdate' })

export type NoteAttachmentMasterCardActionUpdate = z.infer<
  typeof NoteAttachmentMasterCardActionUpdateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentOpenBankingMerchantTransaction' })

export type NoteAttachmentOpenBankingMerchantTransaction = z.infer<
  typeof NoteAttachmentOpenBankingMerchantTransactionSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentOpenBankingMerchantTransactionCreate' })

export type NoteAttachmentOpenBankingMerchantTransactionCreate = z.infer<
  typeof NoteAttachmentOpenBankingMerchantTransactionCreateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentOpenBankingMerchantTransactionDelete' })

export type NoteAttachmentOpenBankingMerchantTransactionDelete = z.infer<
  typeof NoteAttachmentOpenBankingMerchantTransactionDeleteSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentOpenBankingMerchantTransactionListing' })

export type NoteAttachmentOpenBankingMerchantTransactionListing = z.infer<
  typeof NoteAttachmentOpenBankingMerchantTransactionListingSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentOpenBankingMerchantTransactionRead' })

export type NoteAttachmentOpenBankingMerchantTransactionRead = z.infer<
  typeof NoteAttachmentOpenBankingMerchantTransactionReadSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentOpenBankingMerchantTransactionUpdate' })

export type NoteAttachmentOpenBankingMerchantTransactionUpdate = z.infer<
  typeof NoteAttachmentOpenBankingMerchantTransactionUpdateSchema
>

export const NoteAttachmentPaymentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentPayment' })

export type NoteAttachmentPayment = z.infer<typeof NoteAttachmentPaymentSchema>

export const NoteAttachmentPaymentBatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentPaymentBatch' })

export type NoteAttachmentPaymentBatch = z.infer<typeof NoteAttachmentPaymentBatchSchema>

export const NoteAttachmentPaymentBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentBatchCreate' })

export type NoteAttachmentPaymentBatchCreate = z.infer<
  typeof NoteAttachmentPaymentBatchCreateSchema
>

export const NoteAttachmentPaymentBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentPaymentBatchDelete' })

export type NoteAttachmentPaymentBatchDelete = z.infer<
  typeof NoteAttachmentPaymentBatchDeleteSchema
>

export const NoteAttachmentPaymentBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentBatchListing' })

export type NoteAttachmentPaymentBatchListing = z.infer<
  typeof NoteAttachmentPaymentBatchListingSchema
>

export const NoteAttachmentPaymentBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentBatchRead' })

export type NoteAttachmentPaymentBatchRead = z.infer<typeof NoteAttachmentPaymentBatchReadSchema>

export const NoteAttachmentPaymentBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentBatchUpdate' })

export type NoteAttachmentPaymentBatchUpdate = z.infer<
  typeof NoteAttachmentPaymentBatchUpdateSchema
>

export const NoteAttachmentPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentCreate' })

export type NoteAttachmentPaymentCreate = z.infer<typeof NoteAttachmentPaymentCreateSchema>

export const NoteAttachmentPaymentDelayedSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentPaymentDelayed' })

export type NoteAttachmentPaymentDelayed = z.infer<typeof NoteAttachmentPaymentDelayedSchema>

export const NoteAttachmentPaymentDelayedCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentDelayedCreate' })

export type NoteAttachmentPaymentDelayedCreate = z.infer<
  typeof NoteAttachmentPaymentDelayedCreateSchema
>

export const NoteAttachmentPaymentDelayedDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentPaymentDelayedDelete' })

export type NoteAttachmentPaymentDelayedDelete = z.infer<
  typeof NoteAttachmentPaymentDelayedDeleteSchema
>

export const NoteAttachmentPaymentDelayedListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentDelayedListing' })

export type NoteAttachmentPaymentDelayedListing = z.infer<
  typeof NoteAttachmentPaymentDelayedListingSchema
>

export const NoteAttachmentPaymentDelayedReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentDelayedRead' })

export type NoteAttachmentPaymentDelayedRead = z.infer<
  typeof NoteAttachmentPaymentDelayedReadSchema
>

export const NoteAttachmentPaymentDelayedUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentDelayedUpdate' })

export type NoteAttachmentPaymentDelayedUpdate = z.infer<
  typeof NoteAttachmentPaymentDelayedUpdateSchema
>

export const NoteAttachmentPaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentPaymentDelete' })

export type NoteAttachmentPaymentDelete = z.infer<typeof NoteAttachmentPaymentDeleteSchema>

export const NoteAttachmentPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentListing' })

export type NoteAttachmentPaymentListing = z.infer<typeof NoteAttachmentPaymentListingSchema>

export const NoteAttachmentPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentRead' })

export type NoteAttachmentPaymentRead = z.infer<typeof NoteAttachmentPaymentReadSchema>

export const NoteAttachmentPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentPaymentUpdate' })

export type NoteAttachmentPaymentUpdate = z.infer<typeof NoteAttachmentPaymentUpdateSchema>

export const NoteAttachmentRequestInquirySchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiry' })

export type NoteAttachmentRequestInquiry = z.infer<typeof NoteAttachmentRequestInquirySchema>

export const NoteAttachmentRequestInquiryBatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryBatch' })

export type NoteAttachmentRequestInquiryBatch = z.infer<
  typeof NoteAttachmentRequestInquiryBatchSchema
>

export const NoteAttachmentRequestInquiryBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryBatchCreate' })

export type NoteAttachmentRequestInquiryBatchCreate = z.infer<
  typeof NoteAttachmentRequestInquiryBatchCreateSchema
>

export const NoteAttachmentRequestInquiryBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentRequestInquiryBatchDelete' })

export type NoteAttachmentRequestInquiryBatchDelete = z.infer<
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema
>

export const NoteAttachmentRequestInquiryBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryBatchListing' })

export type NoteAttachmentRequestInquiryBatchListing = z.infer<
  typeof NoteAttachmentRequestInquiryBatchListingSchema
>

export const NoteAttachmentRequestInquiryBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryBatchRead' })

export type NoteAttachmentRequestInquiryBatchRead = z.infer<
  typeof NoteAttachmentRequestInquiryBatchReadSchema
>

export const NoteAttachmentRequestInquiryBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryBatchUpdate' })

export type NoteAttachmentRequestInquiryBatchUpdate = z.infer<
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema
>

export const NoteAttachmentRequestInquiryCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryCreate' })

export type NoteAttachmentRequestInquiryCreate = z.infer<
  typeof NoteAttachmentRequestInquiryCreateSchema
>

export const NoteAttachmentRequestInquiryDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentRequestInquiryDelete' })

export type NoteAttachmentRequestInquiryDelete = z.infer<
  typeof NoteAttachmentRequestInquiryDeleteSchema
>

export const NoteAttachmentRequestInquiryListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryListing' })

export type NoteAttachmentRequestInquiryListing = z.infer<
  typeof NoteAttachmentRequestInquiryListingSchema
>

export const NoteAttachmentRequestInquiryReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryRead' })

export type NoteAttachmentRequestInquiryRead = z.infer<
  typeof NoteAttachmentRequestInquiryReadSchema
>

export const NoteAttachmentRequestInquiryUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestInquiryUpdate' })

export type NoteAttachmentRequestInquiryUpdate = z.infer<
  typeof NoteAttachmentRequestInquiryUpdateSchema
>

export const NoteAttachmentRequestResponseSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentRequestResponse' })

export type NoteAttachmentRequestResponse = z.infer<typeof NoteAttachmentRequestResponseSchema>

export const NoteAttachmentRequestResponseCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestResponseCreate' })

export type NoteAttachmentRequestResponseCreate = z.infer<
  typeof NoteAttachmentRequestResponseCreateSchema
>

export const NoteAttachmentRequestResponseDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentRequestResponseDelete' })

export type NoteAttachmentRequestResponseDelete = z.infer<
  typeof NoteAttachmentRequestResponseDeleteSchema
>

export const NoteAttachmentRequestResponseListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestResponseListing' })

export type NoteAttachmentRequestResponseListing = z.infer<
  typeof NoteAttachmentRequestResponseListingSchema
>

export const NoteAttachmentRequestResponseReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestResponseRead' })

export type NoteAttachmentRequestResponseRead = z.infer<
  typeof NoteAttachmentRequestResponseReadSchema
>

export const NoteAttachmentRequestResponseUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentRequestResponseUpdate' })

export type NoteAttachmentRequestResponseUpdate = z.infer<
  typeof NoteAttachmentRequestResponseUpdateSchema
>

export const NoteAttachmentScheduleInstanceSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentScheduleInstance' })

export type NoteAttachmentScheduleInstance = z.infer<typeof NoteAttachmentScheduleInstanceSchema>

export const NoteAttachmentScheduleInstanceCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleInstanceCreate' })

export type NoteAttachmentScheduleInstanceCreate = z.infer<
  typeof NoteAttachmentScheduleInstanceCreateSchema
>

export const NoteAttachmentScheduleInstanceDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentScheduleInstanceDelete' })

export type NoteAttachmentScheduleInstanceDelete = z.infer<
  typeof NoteAttachmentScheduleInstanceDeleteSchema
>

export const NoteAttachmentScheduleInstanceListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleInstanceListing' })

export type NoteAttachmentScheduleInstanceListing = z.infer<
  typeof NoteAttachmentScheduleInstanceListingSchema
>

export const NoteAttachmentScheduleInstanceReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleInstanceRead' })

export type NoteAttachmentScheduleInstanceRead = z.infer<
  typeof NoteAttachmentScheduleInstanceReadSchema
>

export const NoteAttachmentScheduleInstanceUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleInstanceUpdate' })

export type NoteAttachmentScheduleInstanceUpdate = z.infer<
  typeof NoteAttachmentScheduleInstanceUpdateSchema
>

export const NoteAttachmentSchedulePaymentSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentSchedulePayment' })

export type NoteAttachmentSchedulePayment = z.infer<typeof NoteAttachmentSchedulePaymentSchema>

export const NoteAttachmentSchedulePaymentBatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentBatch' })

export type NoteAttachmentSchedulePaymentBatch = z.infer<
  typeof NoteAttachmentSchedulePaymentBatchSchema
>

export const NoteAttachmentSchedulePaymentBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentBatchCreate' })

export type NoteAttachmentSchedulePaymentBatchCreate = z.infer<
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema
>

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentSchedulePaymentBatchDelete' })

export type NoteAttachmentSchedulePaymentBatchDelete = z.infer<
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema
>

export const NoteAttachmentSchedulePaymentBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentBatchListing' })

export type NoteAttachmentSchedulePaymentBatchListing = z.infer<
  typeof NoteAttachmentSchedulePaymentBatchListingSchema
>

export const NoteAttachmentSchedulePaymentBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentBatchRead' })

export type NoteAttachmentSchedulePaymentBatchRead = z.infer<
  typeof NoteAttachmentSchedulePaymentBatchReadSchema
>

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentBatchUpdate' })

export type NoteAttachmentSchedulePaymentBatchUpdate = z.infer<
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema
>

export const NoteAttachmentSchedulePaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentCreate' })

export type NoteAttachmentSchedulePaymentCreate = z.infer<
  typeof NoteAttachmentSchedulePaymentCreateSchema
>

export const NoteAttachmentSchedulePaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentSchedulePaymentDelete' })

export type NoteAttachmentSchedulePaymentDelete = z.infer<
  typeof NoteAttachmentSchedulePaymentDeleteSchema
>

export const NoteAttachmentSchedulePaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentListing' })

export type NoteAttachmentSchedulePaymentListing = z.infer<
  typeof NoteAttachmentSchedulePaymentListingSchema
>

export const NoteAttachmentSchedulePaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentRead' })

export type NoteAttachmentSchedulePaymentRead = z.infer<
  typeof NoteAttachmentSchedulePaymentReadSchema
>

export const NoteAttachmentSchedulePaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSchedulePaymentUpdate' })

export type NoteAttachmentSchedulePaymentUpdate = z.infer<
  typeof NoteAttachmentSchedulePaymentUpdateSchema
>

export const NoteAttachmentScheduleRequestSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequest' })

export type NoteAttachmentScheduleRequest = z.infer<typeof NoteAttachmentScheduleRequestSchema>

export const NoteAttachmentScheduleRequestBatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestBatch' })

export type NoteAttachmentScheduleRequestBatch = z.infer<
  typeof NoteAttachmentScheduleRequestBatchSchema
>

export const NoteAttachmentScheduleRequestBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestBatchCreate' })

export type NoteAttachmentScheduleRequestBatchCreate = z.infer<
  typeof NoteAttachmentScheduleRequestBatchCreateSchema
>

export const NoteAttachmentScheduleRequestBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentScheduleRequestBatchDelete' })

export type NoteAttachmentScheduleRequestBatchDelete = z.infer<
  typeof NoteAttachmentScheduleRequestBatchDeleteSchema
>

export const NoteAttachmentScheduleRequestBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestBatchListing' })

export type NoteAttachmentScheduleRequestBatchListing = z.infer<
  typeof NoteAttachmentScheduleRequestBatchListingSchema
>

export const NoteAttachmentScheduleRequestBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestBatchRead' })

export type NoteAttachmentScheduleRequestBatchRead = z.infer<
  typeof NoteAttachmentScheduleRequestBatchReadSchema
>

export const NoteAttachmentScheduleRequestBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestBatchUpdate' })

export type NoteAttachmentScheduleRequestBatchUpdate = z.infer<
  typeof NoteAttachmentScheduleRequestBatchUpdateSchema
>

export const NoteAttachmentScheduleRequestCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestCreate' })

export type NoteAttachmentScheduleRequestCreate = z.infer<
  typeof NoteAttachmentScheduleRequestCreateSchema
>

export const NoteAttachmentScheduleRequestDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentScheduleRequestDelete' })

export type NoteAttachmentScheduleRequestDelete = z.infer<
  typeof NoteAttachmentScheduleRequestDeleteSchema
>

export const NoteAttachmentScheduleRequestListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestListing' })

export type NoteAttachmentScheduleRequestListing = z.infer<
  typeof NoteAttachmentScheduleRequestListingSchema
>

export const NoteAttachmentScheduleRequestReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestRead' })

export type NoteAttachmentScheduleRequestRead = z.infer<
  typeof NoteAttachmentScheduleRequestReadSchema
>

export const NoteAttachmentScheduleRequestUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentScheduleRequestUpdate' })

export type NoteAttachmentScheduleRequestUpdate = z.infer<
  typeof NoteAttachmentScheduleRequestUpdateSchema
>

export const NoteAttachmentSofortMerchantTransactionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentSofortMerchantTransaction' })

export type NoteAttachmentSofortMerchantTransaction = z.infer<
  typeof NoteAttachmentSofortMerchantTransactionSchema
>

export const NoteAttachmentSofortMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSofortMerchantTransactionCreate' })

export type NoteAttachmentSofortMerchantTransactionCreate = z.infer<
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema
>

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentSofortMerchantTransactionDelete' })

export type NoteAttachmentSofortMerchantTransactionDelete = z.infer<
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema
>

export const NoteAttachmentSofortMerchantTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSofortMerchantTransactionListing' })

export type NoteAttachmentSofortMerchantTransactionListing = z.infer<
  typeof NoteAttachmentSofortMerchantTransactionListingSchema
>

export const NoteAttachmentSofortMerchantTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSofortMerchantTransactionRead' })

export type NoteAttachmentSofortMerchantTransactionRead = z.infer<
  typeof NoteAttachmentSofortMerchantTransactionReadSchema
>

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentSofortMerchantTransactionUpdate' })

export type NoteAttachmentSofortMerchantTransactionUpdate = z.infer<
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema
>

export const NoteAttachmentWhitelistResultSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    attachment_id: z
      .int()
      .meta({
        description: 'The reference to the uploaded file to attach to this note.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'NoteAttachmentWhitelistResult' })

export type NoteAttachmentWhitelistResult = z.infer<typeof NoteAttachmentWhitelistResultSchema>

export const NoteAttachmentWhitelistResultCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentWhitelistResultCreate' })

export type NoteAttachmentWhitelistResultCreate = z.infer<
  typeof NoteAttachmentWhitelistResultCreateSchema
>

export const NoteAttachmentWhitelistResultDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteAttachmentWhitelistResultDelete' })

export type NoteAttachmentWhitelistResultDelete = z.infer<
  typeof NoteAttachmentWhitelistResultDeleteSchema
>

export const NoteAttachmentWhitelistResultListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentWhitelistResultListing' })

export type NoteAttachmentWhitelistResultListing = z.infer<
  typeof NoteAttachmentWhitelistResultListingSchema
>

export const NoteAttachmentWhitelistResultReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentWhitelistResultRead' })

export type NoteAttachmentWhitelistResultRead = z.infer<
  typeof NoteAttachmentWhitelistResultReadSchema
>

export const NoteAttachmentWhitelistResultUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteAttachmentWhitelistResultUpdate' })

export type NoteAttachmentWhitelistResultUpdate = z.infer<
  typeof NoteAttachmentWhitelistResultUpdateSchema
>

export const NoteTextAdyenCardTransactionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextAdyenCardTransaction' })

export type NoteTextAdyenCardTransaction = z.infer<typeof NoteTextAdyenCardTransactionSchema>

export const NoteTextAdyenCardTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextAdyenCardTransactionCreate' })

export type NoteTextAdyenCardTransactionCreate = z.infer<
  typeof NoteTextAdyenCardTransactionCreateSchema
>

export const NoteTextAdyenCardTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextAdyenCardTransactionDelete' })

export type NoteTextAdyenCardTransactionDelete = z.infer<
  typeof NoteTextAdyenCardTransactionDeleteSchema
>

export const NoteTextAdyenCardTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextAdyenCardTransactionListing' })

export type NoteTextAdyenCardTransactionListing = z.infer<
  typeof NoteTextAdyenCardTransactionListingSchema
>

export const NoteTextAdyenCardTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextAdyenCardTransactionRead' })

export type NoteTextAdyenCardTransactionRead = z.infer<
  typeof NoteTextAdyenCardTransactionReadSchema
>

export const NoteTextAdyenCardTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextAdyenCardTransactionUpdate' })

export type NoteTextAdyenCardTransactionUpdate = z.infer<
  typeof NoteTextAdyenCardTransactionUpdateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPayment' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPayment = z.infer<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate = z.infer<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete = z.infer<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing = z.infer<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead = z.infer<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate = z.infer<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteTextBunqMeFundraiserResultSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextBunqMeFundraiserResult' })

export type NoteTextBunqMeFundraiserResult = z.infer<typeof NoteTextBunqMeFundraiserResultSchema>

export const NoteTextBunqMeFundraiserResultCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextBunqMeFundraiserResultCreate' })

export type NoteTextBunqMeFundraiserResultCreate = z.infer<
  typeof NoteTextBunqMeFundraiserResultCreateSchema
>

export const NoteTextBunqMeFundraiserResultDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextBunqMeFundraiserResultDelete' })

export type NoteTextBunqMeFundraiserResultDelete = z.infer<
  typeof NoteTextBunqMeFundraiserResultDeleteSchema
>

export const NoteTextBunqMeFundraiserResultListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextBunqMeFundraiserResultListing' })

export type NoteTextBunqMeFundraiserResultListing = z.infer<
  typeof NoteTextBunqMeFundraiserResultListingSchema
>

export const NoteTextBunqMeFundraiserResultReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextBunqMeFundraiserResultRead' })

export type NoteTextBunqMeFundraiserResultRead = z.infer<
  typeof NoteTextBunqMeFundraiserResultReadSchema
>

export const NoteTextBunqMeFundraiserResultUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextBunqMeFundraiserResultUpdate' })

export type NoteTextBunqMeFundraiserResultUpdate = z.infer<
  typeof NoteTextBunqMeFundraiserResultUpdateSchema
>

export const NoteTextDraftPaymentSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextDraftPayment' })

export type NoteTextDraftPayment = z.infer<typeof NoteTextDraftPaymentSchema>

export const NoteTextDraftPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextDraftPaymentCreate' })

export type NoteTextDraftPaymentCreate = z.infer<typeof NoteTextDraftPaymentCreateSchema>

export const NoteTextDraftPaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextDraftPaymentDelete' })

export type NoteTextDraftPaymentDelete = z.infer<typeof NoteTextDraftPaymentDeleteSchema>

export const NoteTextDraftPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextDraftPaymentListing' })

export type NoteTextDraftPaymentListing = z.infer<typeof NoteTextDraftPaymentListingSchema>

export const NoteTextDraftPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextDraftPaymentRead' })

export type NoteTextDraftPaymentRead = z.infer<typeof NoteTextDraftPaymentReadSchema>

export const NoteTextDraftPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextDraftPaymentUpdate' })

export type NoteTextDraftPaymentUpdate = z.infer<typeof NoteTextDraftPaymentUpdateSchema>

export const NoteTextIdealMerchantTransactionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextIdealMerchantTransaction' })

export type NoteTextIdealMerchantTransaction = z.infer<
  typeof NoteTextIdealMerchantTransactionSchema
>

export const NoteTextIdealMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextIdealMerchantTransactionCreate' })

export type NoteTextIdealMerchantTransactionCreate = z.infer<
  typeof NoteTextIdealMerchantTransactionCreateSchema
>

export const NoteTextIdealMerchantTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextIdealMerchantTransactionDelete' })

export type NoteTextIdealMerchantTransactionDelete = z.infer<
  typeof NoteTextIdealMerchantTransactionDeleteSchema
>

export const NoteTextIdealMerchantTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextIdealMerchantTransactionListing' })

export type NoteTextIdealMerchantTransactionListing = z.infer<
  typeof NoteTextIdealMerchantTransactionListingSchema
>

export const NoteTextIdealMerchantTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextIdealMerchantTransactionRead' })

export type NoteTextIdealMerchantTransactionRead = z.infer<
  typeof NoteTextIdealMerchantTransactionReadSchema
>

export const NoteTextIdealMerchantTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextIdealMerchantTransactionUpdate' })

export type NoteTextIdealMerchantTransactionUpdate = z.infer<
  typeof NoteTextIdealMerchantTransactionUpdateSchema
>

export const NoteTextMasterCardActionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextMasterCardAction' })

export type NoteTextMasterCardAction = z.infer<typeof NoteTextMasterCardActionSchema>

export const NoteTextMasterCardActionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextMasterCardActionCreate' })

export type NoteTextMasterCardActionCreate = z.infer<typeof NoteTextMasterCardActionCreateSchema>

export const NoteTextMasterCardActionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextMasterCardActionDelete' })

export type NoteTextMasterCardActionDelete = z.infer<typeof NoteTextMasterCardActionDeleteSchema>

export const NoteTextMasterCardActionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextMasterCardActionListing' })

export type NoteTextMasterCardActionListing = z.infer<typeof NoteTextMasterCardActionListingSchema>

export const NoteTextMasterCardActionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextMasterCardActionRead' })

export type NoteTextMasterCardActionRead = z.infer<typeof NoteTextMasterCardActionReadSchema>

export const NoteTextMasterCardActionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextMasterCardActionUpdate' })

export type NoteTextMasterCardActionUpdate = z.infer<typeof NoteTextMasterCardActionUpdateSchema>

export const NoteTextOpenBankingMerchantTransactionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextOpenBankingMerchantTransaction' })

export type NoteTextOpenBankingMerchantTransaction = z.infer<
  typeof NoteTextOpenBankingMerchantTransactionSchema
>

export const NoteTextOpenBankingMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextOpenBankingMerchantTransactionCreate' })

export type NoteTextOpenBankingMerchantTransactionCreate = z.infer<
  typeof NoteTextOpenBankingMerchantTransactionCreateSchema
>

export const NoteTextOpenBankingMerchantTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextOpenBankingMerchantTransactionDelete' })

export type NoteTextOpenBankingMerchantTransactionDelete = z.infer<
  typeof NoteTextOpenBankingMerchantTransactionDeleteSchema
>

export const NoteTextOpenBankingMerchantTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextOpenBankingMerchantTransactionListing' })

export type NoteTextOpenBankingMerchantTransactionListing = z.infer<
  typeof NoteTextOpenBankingMerchantTransactionListingSchema
>

export const NoteTextOpenBankingMerchantTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextOpenBankingMerchantTransactionRead' })

export type NoteTextOpenBankingMerchantTransactionRead = z.infer<
  typeof NoteTextOpenBankingMerchantTransactionReadSchema
>

export const NoteTextOpenBankingMerchantTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextOpenBankingMerchantTransactionUpdate' })

export type NoteTextOpenBankingMerchantTransactionUpdate = z.infer<
  typeof NoteTextOpenBankingMerchantTransactionUpdateSchema
>

export const NoteTextPaymentSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPayment' })

export type NoteTextPayment = z.infer<typeof NoteTextPaymentSchema>

export const NoteTextPaymentBatchSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentBatch' })

export type NoteTextPaymentBatch = z.infer<typeof NoteTextPaymentBatchSchema>

export const NoteTextPaymentBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentBatchCreate' })

export type NoteTextPaymentBatchCreate = z.infer<typeof NoteTextPaymentBatchCreateSchema>

export const NoteTextPaymentBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextPaymentBatchDelete' })

export type NoteTextPaymentBatchDelete = z.infer<typeof NoteTextPaymentBatchDeleteSchema>

export const NoteTextPaymentBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentBatchListing' })

export type NoteTextPaymentBatchListing = z.infer<typeof NoteTextPaymentBatchListingSchema>

export const NoteTextPaymentBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentBatchRead' })

export type NoteTextPaymentBatchRead = z.infer<typeof NoteTextPaymentBatchReadSchema>

export const NoteTextPaymentBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentBatchUpdate' })

export type NoteTextPaymentBatchUpdate = z.infer<typeof NoteTextPaymentBatchUpdateSchema>

export const NoteTextPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentCreate' })

export type NoteTextPaymentCreate = z.infer<typeof NoteTextPaymentCreateSchema>

export const NoteTextPaymentDelayedSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentDelayed' })

export type NoteTextPaymentDelayed = z.infer<typeof NoteTextPaymentDelayedSchema>

export const NoteTextPaymentDelayedCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentDelayedCreate' })

export type NoteTextPaymentDelayedCreate = z.infer<typeof NoteTextPaymentDelayedCreateSchema>

export const NoteTextPaymentDelayedDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextPaymentDelayedDelete' })

export type NoteTextPaymentDelayedDelete = z.infer<typeof NoteTextPaymentDelayedDeleteSchema>

export const NoteTextPaymentDelayedListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentDelayedListing' })

export type NoteTextPaymentDelayedListing = z.infer<typeof NoteTextPaymentDelayedListingSchema>

export const NoteTextPaymentDelayedReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentDelayedRead' })

export type NoteTextPaymentDelayedRead = z.infer<typeof NoteTextPaymentDelayedReadSchema>

export const NoteTextPaymentDelayedUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentDelayedUpdate' })

export type NoteTextPaymentDelayedUpdate = z.infer<typeof NoteTextPaymentDelayedUpdateSchema>

export const NoteTextPaymentDeleteSchema = z.object({}).meta({ ref: 'NoteTextPaymentDelete' })

export type NoteTextPaymentDelete = z.infer<typeof NoteTextPaymentDeleteSchema>

export const NoteTextPaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentListing' })

export type NoteTextPaymentListing = z.infer<typeof NoteTextPaymentListingSchema>

export const NoteTextPaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentRead' })

export type NoteTextPaymentRead = z.infer<typeof NoteTextPaymentReadSchema>

export const NoteTextPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextPaymentUpdate' })

export type NoteTextPaymentUpdate = z.infer<typeof NoteTextPaymentUpdateSchema>

export const NoteTextRequestInquirySchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiry' })

export type NoteTextRequestInquiry = z.infer<typeof NoteTextRequestInquirySchema>

export const NoteTextRequestInquiryBatchSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryBatch' })

export type NoteTextRequestInquiryBatch = z.infer<typeof NoteTextRequestInquiryBatchSchema>

export const NoteTextRequestInquiryBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryBatchCreate' })

export type NoteTextRequestInquiryBatchCreate = z.infer<
  typeof NoteTextRequestInquiryBatchCreateSchema
>

export const NoteTextRequestInquiryBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextRequestInquiryBatchDelete' })

export type NoteTextRequestInquiryBatchDelete = z.infer<
  typeof NoteTextRequestInquiryBatchDeleteSchema
>

export const NoteTextRequestInquiryBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryBatchListing' })

export type NoteTextRequestInquiryBatchListing = z.infer<
  typeof NoteTextRequestInquiryBatchListingSchema
>

export const NoteTextRequestInquiryBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryBatchRead' })

export type NoteTextRequestInquiryBatchRead = z.infer<typeof NoteTextRequestInquiryBatchReadSchema>

export const NoteTextRequestInquiryBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryBatchUpdate' })

export type NoteTextRequestInquiryBatchUpdate = z.infer<
  typeof NoteTextRequestInquiryBatchUpdateSchema
>

export const NoteTextRequestInquiryCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryCreate' })

export type NoteTextRequestInquiryCreate = z.infer<typeof NoteTextRequestInquiryCreateSchema>

export const NoteTextRequestInquiryDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextRequestInquiryDelete' })

export type NoteTextRequestInquiryDelete = z.infer<typeof NoteTextRequestInquiryDeleteSchema>

export const NoteTextRequestInquiryListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryListing' })

export type NoteTextRequestInquiryListing = z.infer<typeof NoteTextRequestInquiryListingSchema>

export const NoteTextRequestInquiryReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryRead' })

export type NoteTextRequestInquiryRead = z.infer<typeof NoteTextRequestInquiryReadSchema>

export const NoteTextRequestInquiryUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestInquiryUpdate' })

export type NoteTextRequestInquiryUpdate = z.infer<typeof NoteTextRequestInquiryUpdateSchema>

export const NoteTextRequestResponseSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestResponse' })

export type NoteTextRequestResponse = z.infer<typeof NoteTextRequestResponseSchema>

export const NoteTextRequestResponseCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestResponseCreate' })

export type NoteTextRequestResponseCreate = z.infer<typeof NoteTextRequestResponseCreateSchema>

export const NoteTextRequestResponseDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextRequestResponseDelete' })

export type NoteTextRequestResponseDelete = z.infer<typeof NoteTextRequestResponseDeleteSchema>

export const NoteTextRequestResponseListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestResponseListing' })

export type NoteTextRequestResponseListing = z.infer<typeof NoteTextRequestResponseListingSchema>

export const NoteTextRequestResponseReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestResponseRead' })

export type NoteTextRequestResponseRead = z.infer<typeof NoteTextRequestResponseReadSchema>

export const NoteTextRequestResponseUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextRequestResponseUpdate' })

export type NoteTextRequestResponseUpdate = z.infer<typeof NoteTextRequestResponseUpdateSchema>

export const NoteTextScheduleInstanceSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleInstance' })

export type NoteTextScheduleInstance = z.infer<typeof NoteTextScheduleInstanceSchema>

export const NoteTextScheduleInstanceCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleInstanceCreate' })

export type NoteTextScheduleInstanceCreate = z.infer<typeof NoteTextScheduleInstanceCreateSchema>

export const NoteTextScheduleInstanceDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextScheduleInstanceDelete' })

export type NoteTextScheduleInstanceDelete = z.infer<typeof NoteTextScheduleInstanceDeleteSchema>

export const NoteTextScheduleInstanceListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleInstanceListing' })

export type NoteTextScheduleInstanceListing = z.infer<typeof NoteTextScheduleInstanceListingSchema>

export const NoteTextScheduleInstanceReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleInstanceRead' })

export type NoteTextScheduleInstanceRead = z.infer<typeof NoteTextScheduleInstanceReadSchema>

export const NoteTextScheduleInstanceUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleInstanceUpdate' })

export type NoteTextScheduleInstanceUpdate = z.infer<typeof NoteTextScheduleInstanceUpdateSchema>

export const NoteTextSchedulePaymentSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePayment' })

export type NoteTextSchedulePayment = z.infer<typeof NoteTextSchedulePaymentSchema>

export const NoteTextSchedulePaymentBatchSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentBatch' })

export type NoteTextSchedulePaymentBatch = z.infer<typeof NoteTextSchedulePaymentBatchSchema>

export const NoteTextSchedulePaymentBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentBatchCreate' })

export type NoteTextSchedulePaymentBatchCreate = z.infer<
  typeof NoteTextSchedulePaymentBatchCreateSchema
>

export const NoteTextSchedulePaymentBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextSchedulePaymentBatchDelete' })

export type NoteTextSchedulePaymentBatchDelete = z.infer<
  typeof NoteTextSchedulePaymentBatchDeleteSchema
>

export const NoteTextSchedulePaymentBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentBatchListing' })

export type NoteTextSchedulePaymentBatchListing = z.infer<
  typeof NoteTextSchedulePaymentBatchListingSchema
>

export const NoteTextSchedulePaymentBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentBatchRead' })

export type NoteTextSchedulePaymentBatchRead = z.infer<
  typeof NoteTextSchedulePaymentBatchReadSchema
>

export const NoteTextSchedulePaymentBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentBatchUpdate' })

export type NoteTextSchedulePaymentBatchUpdate = z.infer<
  typeof NoteTextSchedulePaymentBatchUpdateSchema
>

export const NoteTextSchedulePaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentCreate' })

export type NoteTextSchedulePaymentCreate = z.infer<typeof NoteTextSchedulePaymentCreateSchema>

export const NoteTextSchedulePaymentDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextSchedulePaymentDelete' })

export type NoteTextSchedulePaymentDelete = z.infer<typeof NoteTextSchedulePaymentDeleteSchema>

export const NoteTextSchedulePaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentListing' })

export type NoteTextSchedulePaymentListing = z.infer<typeof NoteTextSchedulePaymentListingSchema>

export const NoteTextSchedulePaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentRead' })

export type NoteTextSchedulePaymentRead = z.infer<typeof NoteTextSchedulePaymentReadSchema>

export const NoteTextSchedulePaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextSchedulePaymentUpdate' })

export type NoteTextSchedulePaymentUpdate = z.infer<typeof NoteTextSchedulePaymentUpdateSchema>

export const NoteTextScheduleRequestSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequest' })

export type NoteTextScheduleRequest = z.infer<typeof NoteTextScheduleRequestSchema>

export const NoteTextScheduleRequestBatchSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestBatch' })

export type NoteTextScheduleRequestBatch = z.infer<typeof NoteTextScheduleRequestBatchSchema>

export const NoteTextScheduleRequestBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestBatchCreate' })

export type NoteTextScheduleRequestBatchCreate = z.infer<
  typeof NoteTextScheduleRequestBatchCreateSchema
>

export const NoteTextScheduleRequestBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextScheduleRequestBatchDelete' })

export type NoteTextScheduleRequestBatchDelete = z.infer<
  typeof NoteTextScheduleRequestBatchDeleteSchema
>

export const NoteTextScheduleRequestBatchListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestBatchListing' })

export type NoteTextScheduleRequestBatchListing = z.infer<
  typeof NoteTextScheduleRequestBatchListingSchema
>

export const NoteTextScheduleRequestBatchReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestBatchRead' })

export type NoteTextScheduleRequestBatchRead = z.infer<
  typeof NoteTextScheduleRequestBatchReadSchema
>

export const NoteTextScheduleRequestBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestBatchUpdate' })

export type NoteTextScheduleRequestBatchUpdate = z.infer<
  typeof NoteTextScheduleRequestBatchUpdateSchema
>

export const NoteTextScheduleRequestCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestCreate' })

export type NoteTextScheduleRequestCreate = z.infer<typeof NoteTextScheduleRequestCreateSchema>

export const NoteTextScheduleRequestDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextScheduleRequestDelete' })

export type NoteTextScheduleRequestDelete = z.infer<typeof NoteTextScheduleRequestDeleteSchema>

export const NoteTextScheduleRequestListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestListing' })

export type NoteTextScheduleRequestListing = z.infer<typeof NoteTextScheduleRequestListingSchema>

export const NoteTextScheduleRequestReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestRead' })

export type NoteTextScheduleRequestRead = z.infer<typeof NoteTextScheduleRequestReadSchema>

export const NoteTextScheduleRequestUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextScheduleRequestUpdate' })

export type NoteTextScheduleRequestUpdate = z.infer<typeof NoteTextScheduleRequestUpdateSchema>

export const NoteTextSofortMerchantTransactionSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSofortMerchantTransaction' })

export type NoteTextSofortMerchantTransaction = z.infer<
  typeof NoteTextSofortMerchantTransactionSchema
>

export const NoteTextSofortMerchantTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextSofortMerchantTransactionCreate' })

export type NoteTextSofortMerchantTransactionCreate = z.infer<
  typeof NoteTextSofortMerchantTransactionCreateSchema
>

export const NoteTextSofortMerchantTransactionDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextSofortMerchantTransactionDelete' })

export type NoteTextSofortMerchantTransactionDelete = z.infer<
  typeof NoteTextSofortMerchantTransactionDeleteSchema
>

export const NoteTextSofortMerchantTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSofortMerchantTransactionListing' })

export type NoteTextSofortMerchantTransactionListing = z.infer<
  typeof NoteTextSofortMerchantTransactionListingSchema
>

export const NoteTextSofortMerchantTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextSofortMerchantTransactionRead' })

export type NoteTextSofortMerchantTransactionRead = z.infer<
  typeof NoteTextSofortMerchantTransactionReadSchema
>

export const NoteTextSofortMerchantTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextSofortMerchantTransactionUpdate' })

export type NoteTextSofortMerchantTransactionUpdate = z.infer<
  typeof NoteTextSofortMerchantTransactionUpdateSchema
>

export const NoteTextWhitelistResultSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: false, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextWhitelistResult' })

export type NoteTextWhitelistResult = z.infer<typeof NoteTextWhitelistResultSchema>

export const NoteTextWhitelistResultCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextWhitelistResultCreate' })

export type NoteTextWhitelistResultCreate = z.infer<typeof NoteTextWhitelistResultCreateSchema>

export const NoteTextWhitelistResultDeleteSchema = z
  .object({})
  .meta({ ref: 'NoteTextWhitelistResultDelete' })

export type NoteTextWhitelistResultDelete = z.infer<typeof NoteTextWhitelistResultDeleteSchema>

export const NoteTextWhitelistResultListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextWhitelistResultListing' })

export type NoteTextWhitelistResultListing = z.infer<typeof NoteTextWhitelistResultListingSchema>

export const NoteTextWhitelistResultReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    label_user_creator: LabelUserSchema.meta({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    content: z
      .string()
      .meta({ description: 'The content of the note.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'NoteTextWhitelistResultRead' })

export type NoteTextWhitelistResultRead = z.infer<typeof NoteTextWhitelistResultReadSchema>

export const NoteTextWhitelistResultUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NoteTextWhitelistResultUpdate' })

export type NoteTextWhitelistResultUpdate = z.infer<typeof NoteTextWhitelistResultUpdateSchema>

type NotificationFilterEmailType = { notification_filters?: NotificationFilterEmailType[] }

export const NotificationFilterEmailSchema: z.ZodType<NotificationFilterEmailType> = z
  .object({
    notification_filters: z
      .array(z.lazy(() => NotificationFilterEmailSchema))
      .meta({
        description:
          'The types of notifications that will result in a email notification for this user.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterEmail' })

export type NotificationFilterEmail = z.infer<typeof NotificationFilterEmailSchema>

export const NotificationFilterEmailCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NotificationFilterEmailCreate' })

export type NotificationFilterEmailCreate = z.infer<typeof NotificationFilterEmailCreateSchema>

export const NotificationFilterEmailListingSchema = z
  .object({
    notification_filters: z
      .array(NotificationFilterEmailSchema)
      .meta({
        description:
          'The types of notifications that will result in a email notification for this user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterEmailListing' })

export type NotificationFilterEmailListing = z.infer<typeof NotificationFilterEmailListingSchema>

export const NotificationFilterFailureSchema = z
  .object({
    notification_filter_failed_ids: z
      .string()
      .meta({ description: 'The IDs to retry.', readOnly: false, writeOnly: true }),
  })
  .meta({ ref: 'NotificationFilterFailure' })

export type NotificationFilterFailure = z.infer<typeof NotificationFilterFailureSchema>

export const NotificationFilterFailureCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NotificationFilterFailureCreate' })

export type NotificationFilterFailureCreate = z.infer<typeof NotificationFilterFailureCreateSchema>

export const NotificationFilterFailureListingSchema = z
  .object({
    notification_filters: z
      .array(NotificationFilterSchema)
      .meta({
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description: 'The category of the failed notification.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    event_type: z
      .string()
      .meta({
        description: 'The event type of the failed notification.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object_id: z
      .int()
      .meta({
        description: 'The object id used to generate the body of the notification.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    exception_message: z
      .string()
      .meta({
        description: 'The exception bunq encountered when processing the callback.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    response_code: z
      .int()
      .meta({
        description: 'The response code (or null) received from the endpoint.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterFailureListing' })

export type NotificationFilterFailureListing = z.infer<
  typeof NotificationFilterFailureListingSchema
>

type NotificationFilterPushType = { notification_filters?: NotificationFilterPushType[] }

export const NotificationFilterPushSchema: z.ZodType<NotificationFilterPushType> = z
  .object({
    notification_filters: z
      .array(z.lazy(() => NotificationFilterPushSchema))
      .meta({
        description:
          'The types of notifications that will result in a push notification for this user.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterPush' })

export type NotificationFilterPush = z.infer<typeof NotificationFilterPushSchema>

export const NotificationFilterPushCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NotificationFilterPushCreate' })

export type NotificationFilterPushCreate = z.infer<typeof NotificationFilterPushCreateSchema>

export const NotificationFilterPushListingSchema = z
  .object({
    notification_filters: z
      .array(NotificationFilterPushSchema)
      .meta({
        description:
          'The types of notifications that will result in a push notification for this user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterPushListing' })

export type NotificationFilterPushListing = z.infer<typeof NotificationFilterPushListingSchema>

type NotificationFilterUrlType = { notification_filters?: NotificationFilterUrlType[] }

export const NotificationFilterUrlSchema: z.ZodType<NotificationFilterUrlType> = z
  .object({
    notification_filters: z
      .array(z.lazy(() => NotificationFilterUrlSchema))
      .meta({
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterUrl' })

export type NotificationFilterUrl = z.infer<typeof NotificationFilterUrlSchema>

export const NotificationFilterUrlCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NotificationFilterUrlCreate' })

export type NotificationFilterUrlCreate = z.infer<typeof NotificationFilterUrlCreateSchema>

export const NotificationFilterUrlListingSchema = z
  .object({
    notification_filters: z
      .array(NotificationFilterUrlSchema)
      .meta({
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterUrlListing' })

export type NotificationFilterUrlListing = z.infer<typeof NotificationFilterUrlListingSchema>

export const NotificationFilterUrlMonetaryAccountSchema = z
  .object({
    notification_filters: z
      .array(NotificationFilterUrlSchema)
      .meta({
        description:
          'The types of notifications that will result in a url notification for this monetary account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterUrlMonetaryAccount' })

export type NotificationFilterUrlMonetaryAccount = z.infer<
  typeof NotificationFilterUrlMonetaryAccountSchema
>

export const NotificationFilterUrlMonetaryAccountCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'NotificationFilterUrlMonetaryAccountCreate' })

export type NotificationFilterUrlMonetaryAccountCreate = z.infer<
  typeof NotificationFilterUrlMonetaryAccountCreateSchema
>

export const NotificationFilterUrlMonetaryAccountListingSchema = z
  .object({
    notification_filters: z
      .array(NotificationFilterUrlSchema)
      .meta({
        description:
          'The types of notifications that will result in a url notification for this monetary account.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotificationFilterUrlMonetaryAccountListing' })

export type NotificationFilterUrlMonetaryAccountListing = z.infer<
  typeof NotificationFilterUrlMonetaryAccountListingSchema
>

export const OauthCallbackUrlSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'The URL for this callback.', readOnly: false, writeOnly: false }),
  })
  .meta({ ref: 'OauthCallbackUrl' })

export type OauthCallbackUrl = z.infer<typeof OauthCallbackUrlSchema>

export const OauthCallbackUrlCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'OauthCallbackUrlCreate' })

export type OauthCallbackUrlCreate = z.infer<typeof OauthCallbackUrlCreateSchema>

export const OauthCallbackUrlDeleteSchema = z.object({}).meta({ ref: 'OauthCallbackUrlDelete' })

export type OauthCallbackUrlDelete = z.infer<typeof OauthCallbackUrlDeleteSchema>

export const OauthCallbackUrlListingSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'The URL for this callback.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'OauthCallbackUrlListing' })

export type OauthCallbackUrlListing = z.infer<typeof OauthCallbackUrlListingSchema>

export const OauthCallbackUrlReadSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'The URL for this callback.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'OauthCallbackUrlRead' })

export type OauthCallbackUrlRead = z.infer<typeof OauthCallbackUrlReadSchema>

export const OauthCallbackUrlUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'OauthCallbackUrlUpdate' })

export type OauthCallbackUrlUpdate = z.infer<typeof OauthCallbackUrlUpdateSchema>

export const OauthClientSchema = z
  .object({
    status: z
      .string()
      .meta({
        description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'OauthClient' })

export type OauthClient = z.infer<typeof OauthClientSchema>

export const OauthClientCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'OauthClientCreate' })

export type OauthClientCreate = z.infer<typeof OauthClientCreateSchema>

export const OauthClientListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Id of the client.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The display name of this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description: 'The Client ID associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({
        description: 'Secret associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    callback_url: z
      .array(OauthCallbackUrlSchema)
      .meta({
        description: 'The callback URLs which are bound to this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'OauthClientListing' })

export type OauthClientListing = z.infer<typeof OauthClientListingSchema>

export const OauthClientReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'Id of the client.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    display_name: z
      .string()
      .meta({
        description: 'The display name of this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    client_id: z
      .string()
      .meta({
        description: 'The Client ID associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({
        description: 'Secret associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    callback_url: z
      .array(OauthCallbackUrlSchema)
      .meta({
        description: 'The callback URLs which are bound to this Oauth Client',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'OauthClientRead' })

export type OauthClientRead = z.infer<typeof OauthClientReadSchema>

export const OauthClientUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'OauthClientUpdate' })

export type OauthClientUpdate = z.infer<typeof OauthClientUpdateSchema>

export const PaymentAutoAllocateDefinitionSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of definition.', readOnly: false, writeOnly: true }),
    counterparty_alias: PointerSchema.meta({
      description: 'The alias of the party we are allocating the money to.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for the payment.', readOnly: false, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount to allocate.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    fraction: z
      .int()
      .meta({
        description: "The percentage of the triggering payment's amount to allocate.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the PaymentAutoAllocateDefinition.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateDefinition' })

export type PaymentAutoAllocateDefinition = z.infer<typeof PaymentAutoAllocateDefinitionSchema>

export const PaymentAutoAllocateSchema = z
  .object({
    payment_id: z
      .int()
      .meta({
        description:
          'The payment that should be used to define the triggers for the payment auto allocate.',
        readOnly: false,
        writeOnly: true,
      }),
    type: z
      .string()
      .meta({
        description: 'Whether a payment should be sorted ONCE or RECURRING.',
        readOnly: false,
        writeOnly: false,
      }),
    definition: z
      .array(PaymentAutoAllocateDefinitionSchema)
      .meta({
        description: 'The definition of how the money should be allocated.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'PaymentAutoAllocate' })

export type PaymentAutoAllocate = z.infer<typeof PaymentAutoAllocateSchema>

export const PaymentAutoAllocateCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateCreate' })

export type PaymentAutoAllocateCreate = z.infer<typeof PaymentAutoAllocateCreateSchema>

export const PaymentAutoAllocateDefinitionListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the PaymentAutoAllocateDefinition.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: PointerSchema.meta({
      description: 'The alias of the party we are allocating the money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description for the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount to allocate.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    fraction: z
      .int()
      .meta({
        description: "The percentage of the triggering payment's amount to allocate.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateDefinitionListing' })

export type PaymentAutoAllocateDefinitionListing = z.infer<
  typeof PaymentAutoAllocateDefinitionListingSchema
>

export const PaymentAutoAllocateDeleteSchema = z
  .object({})
  .meta({ ref: 'PaymentAutoAllocateDelete' })

export type PaymentAutoAllocateDelete = z.infer<typeof PaymentAutoAllocateDeleteSchema>

export const PaymentAutoAllocateInstanceListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the PaymentAutoAllocateInstance.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_auto_allocate_id: z
      .int()
      .meta({
        description: 'The ID of the payment auto allocate this instance belongs to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The error message, if the payment auto allocating failed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_batch: PaymentBatchSchema.meta({
      description: 'The payment batch allocating all the payments.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_id: z
      .int()
      .meta({
        description: 'The ID of the payment that triggered the allocating of the payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_ginmon_transaction_order: z
      .array(GinmonTransactionSchema)
      .meta({
        description: 'All Ginmon transaction orders executed with this instance.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateInstanceListing' })

export type PaymentAutoAllocateInstanceListing = z.infer<
  typeof PaymentAutoAllocateInstanceListingSchema
>

export const PaymentAutoAllocateInstanceReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the PaymentAutoAllocateInstance.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_auto_allocate_id: z
      .int()
      .meta({
        description: 'The ID of the payment auto allocate this instance belongs to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The error message, if the payment auto allocating failed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_batch: PaymentBatchSchema.meta({
      description: 'The payment batch allocating all the payments.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_id: z
      .int()
      .meta({
        description: 'The ID of the payment that triggered the allocating of the payments.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_ginmon_transaction_order: z
      .array(GinmonTransactionSchema)
      .meta({
        description: 'All Ginmon transaction orders executed with this instance.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateInstanceRead' })

export type PaymentAutoAllocateInstanceRead = z.infer<typeof PaymentAutoAllocateInstanceReadSchema>

export const PaymentAutoAllocateListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the PaymentAutoAllocate.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocate was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocate was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    trigger_amount: AmountSchema.meta({
      description: 'The amount on which this payment auto allocate will be triggered.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'DEPRECATED: superseded by `payment_original` and `payment_latest`',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_original: PaymentSchema.meta({
      description:
        'The payment that was used to define the triggers for this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_latest: PaymentSchema.meta({
      description: 'The latest payment allocated using this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateListing' })

export type PaymentAutoAllocateListing = z.infer<typeof PaymentAutoAllocateListingSchema>

export const PaymentAutoAllocateReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the PaymentAutoAllocate.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocate was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp when the PaymentAutoAllocate was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    trigger_amount: AmountSchema.meta({
      description: 'The amount on which this payment auto allocate will be triggered.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment: PaymentSchema.meta({
      description: 'DEPRECATED: superseded by `payment_original` and `payment_latest`',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_original: PaymentSchema.meta({
      description:
        'The payment that was used to define the triggers for this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_latest: PaymentSchema.meta({
      description: 'The latest payment allocated using this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateRead' })

export type PaymentAutoAllocateRead = z.infer<typeof PaymentAutoAllocateReadSchema>

export const PaymentAutoAllocateUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateUpdate' })

export type PaymentAutoAllocateUpdate = z.infer<typeof PaymentAutoAllocateUpdateSchema>

export const PaymentAutoAllocateUserListingSchema = z
  .object({
    PaymentAutoAllocate: PaymentAutoAllocateSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentAutoAllocateUserListing' })

export type PaymentAutoAllocateUserListing = z.infer<typeof PaymentAutoAllocateUserListingSchema>

export const PaymentBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentBatchCreate' })

export type PaymentBatchCreate = z.infer<typeof PaymentBatchCreateSchema>

export const PaymentBatchListingSchema = z
  .object({
    payments: PaymentBatchAnchoredPaymentSchema.meta({
      description: 'The list of mutations that were made.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentBatchListing' })

export type PaymentBatchListing = z.infer<typeof PaymentBatchListingSchema>

export const PaymentBatchReadSchema = z
  .object({
    payments: PaymentBatchAnchoredPaymentSchema.meta({
      description: 'The list of mutations that were made.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentBatchRead' })

export type PaymentBatchRead = z.infer<typeof PaymentBatchReadSchema>

export const PaymentBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentBatchUpdate' })

export type PaymentBatchUpdate = z.infer<typeof PaymentBatchUpdateSchema>

export const PaymentCreateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created Payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentCreate' })

export type PaymentCreate = z.infer<typeof PaymentCreateSchema>

export const PaymentListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created Payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the Payment was done.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description:
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description:
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_arrival_expected: PaymentArrivalExpectedSchema.meta({
      description: 'Information about the expected arrival of the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqto_status: z
      .string()
      .meta({ description: 'The status of the bunq.to payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bunqto_sub_status: z
      .string()
      .meta({
        description: 'The sub status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqto_share_url: z
      .string()
      .meta({ description: 'The status of the bunq.to payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bunqto_expiry: z
      .string()
      .meta({
        description: 'When bunq.to payment is about to expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqto_time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the bunq.to payment was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The Attachments attached to the Payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the PaymentBatch if this Payment was part of one.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the JobScheduled if the Payment was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description: 'A shipping Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description: 'A billing Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the Payment was done from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    balance_after_mutation: AmountSchema.meta({
      description: 'The new balance of the monetary account after the mutation.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_auto_allocate_instance: PaymentAutoAllocateInstanceSchema.meta({
      description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_suspended_outgoing: PaymentSuspendedOutgoingSchema.meta({
      description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_fee: PaymentFeeSchema.meta({
      description: 'Incurred fee for the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentListing' })

export type PaymentListing = z.infer<typeof PaymentListingSchema>

export const PaymentReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the created Payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the Payment was done.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description:
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description:
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount: AmountSchema.meta({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    payment_arrival_expected: PaymentArrivalExpectedSchema.meta({
      description: 'Information about the expected arrival of the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    bunqto_status: z
      .string()
      .meta({ description: 'The status of the bunq.to payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bunqto_sub_status: z
      .string()
      .meta({
        description: 'The sub status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqto_share_url: z
      .string()
      .meta({ description: 'The status of the bunq.to payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bunqto_expiry: z
      .string()
      .meta({
        description: 'When bunq.to payment is about to expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqto_time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the bunq.to payment was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentMonetaryAccountPaymentSchema)
      .meta({
        description: 'The Attachments attached to the Payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the PaymentBatch if this Payment was part of one.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the JobScheduled if the Payment was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description: 'A shipping Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description: 'A billing Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the Payment was done from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    balance_after_mutation: AmountSchema.meta({
      description: 'The new balance of the monetary account after the mutation.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_auto_allocate_instance: PaymentAutoAllocateInstanceSchema.meta({
      description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_suspended_outgoing: PaymentSuspendedOutgoingSchema.meta({
      description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    payment_fee: PaymentFeeSchema.meta({
      description: 'Incurred fee for the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentRead' })

export type PaymentRead = z.infer<typeof PaymentReadSchema>

export const PaymentServiceProviderCredentialSchema = z
  .object({
    client_payment_service_provider_certificate: z
      .string()
      .meta({
        description: 'Payment Services Directive 2 compatible QSEAL certificate',
        readOnly: false,
        writeOnly: true,
      }),
    client_payment_service_provider_certificate_chain: z
      .string()
      .meta({
        description: 'Intermediate and root certificate belonging to the provided certificate.',
        readOnly: false,
        writeOnly: true,
      }),
    client_public_key_signature: z
      .string()
      .meta({
        description:
          'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'PaymentServiceProviderCredential' })

export type PaymentServiceProviderCredential = z.infer<
  typeof PaymentServiceProviderCredentialSchema
>

export const PaymentServiceProviderCredentialCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderCredentialCreate' })

export type PaymentServiceProviderCredentialCreate = z.infer<
  typeof PaymentServiceProviderCredentialCreateSchema
>

export const PermittedDeviceSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'The description of the device that may use the credential.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    ip: z
      .string()
      .meta({
        description: 'The IP address of the device that may use the credential.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PermittedDevice' })

export type PermittedDevice = z.infer<typeof PermittedDeviceSchema>

export const PaymentServiceProviderCredentialReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the credential.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the credential object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the credential object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the credential.', readOnly: true, writeOnly: false })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({
        description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token_value: z
      .string()
      .meta({
        description: 'When the status is PENDING_FIRST_USE: the value of the token.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    permitted_device: PermittedDeviceSchema.meta({
      description:
        'When the status is ACTIVE: the details of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderCredentialRead' })

export type PaymentServiceProviderCredentialRead = z.infer<
  typeof PaymentServiceProviderCredentialReadSchema
>

export const PaymentServiceProviderDraftPaymentSchema = z
  .object({
    sender_iban: z
      .string()
      .meta({ description: 'The IBAN of the sender.', readOnly: false, writeOnly: false }),
    sender_name: z
      .string()
      .meta({ description: 'The name of the sender.', readOnly: false, writeOnly: true })
      .exactOptional(),
    counterparty_iban: z
      .string()
      .meta({ description: 'The IBAN of the counterparty.', readOnly: false, writeOnly: true }),
    counterparty_name: z
      .string()
      .meta({ description: 'The name of the counterparty.', readOnly: false, writeOnly: true }),
    description: z
      .string()
      .meta({ description: 'Description of the payment.', readOnly: false, writeOnly: true }),
    amount: AmountSchema.meta({
      description: 'The Amount to transfer with the Payment. Must be bigger than 0.',
      readOnly: false,
      writeOnly: false,
    }),
    status: z
      .string()
      .meta({
        description:
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderDraftPayment' })

export type PaymentServiceProviderDraftPayment = z.infer<
  typeof PaymentServiceProviderDraftPaymentSchema
>

export const PaymentServiceProviderDraftPaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderDraftPaymentCreate' })

export type PaymentServiceProviderDraftPaymentCreate = z.infer<
  typeof PaymentServiceProviderDraftPaymentCreateSchema
>

export const PaymentServiceProviderDraftPaymentListingSchema = z
  .object({
    sender_iban: z
      .string()
      .meta({ description: 'The sender IBAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    receiver_iban: z
      .string()
      .meta({ description: 'The sender IBAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount of the draft payment',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the draft payment', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderDraftPaymentListing' })

export type PaymentServiceProviderDraftPaymentListing = z.infer<
  typeof PaymentServiceProviderDraftPaymentListingSchema
>

export const PaymentServiceProviderDraftPaymentReadSchema = z
  .object({
    sender_iban: z
      .string()
      .meta({ description: 'The sender IBAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    receiver_iban: z
      .string()
      .meta({ description: 'The sender IBAN.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount: AmountSchema.meta({
      description: 'The amount of the draft payment',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the draft payment', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderDraftPaymentRead' })

export type PaymentServiceProviderDraftPaymentRead = z.infer<
  typeof PaymentServiceProviderDraftPaymentReadSchema
>

export const PaymentServiceProviderDraftPaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderDraftPaymentUpdate' })

export type PaymentServiceProviderDraftPaymentUpdate = z.infer<
  typeof PaymentServiceProviderDraftPaymentUpdateSchema
>

export const PaymentServiceProviderIssuerTransactionSchema = z
  .object({
    counterparty_alias: PointerSchema.meta({
      description: 'The counter party this transaction should be sent to.',
      readOnly: false,
      writeOnly: false,
    }),
    amount: AmountSchema.meta({
      description: 'The money amount of this transaction',
      readOnly: false,
      writeOnly: false,
    }),
    description: z
      .string()
      .meta({
        description:
          'The description of this transaction, to be shown to the user and to the counter party.',
        readOnly: false,
        writeOnly: false,
      }),
    url_redirect: z
      .string()
      .meta({
        description:
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        readOnly: false,
        writeOnly: false,
      }),
    time_expiry: z
      .string()
      .meta({
        description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the transaction. Can only be used for cancelling the transaction.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderIssuerTransaction' })

export type PaymentServiceProviderIssuerTransaction = z.infer<
  typeof PaymentServiceProviderIssuerTransactionSchema
>

export const PaymentServiceProviderIssuerTransactionCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderIssuerTransactionCreate' })

export type PaymentServiceProviderIssuerTransactionCreate = z.infer<
  typeof PaymentServiceProviderIssuerTransactionCreateSchema
>

export const PaymentServiceProviderIssuerTransactionListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of this transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The time this transaction was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The time this transaction was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: 'The public uuid used to identify this transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The counter party this transaction should be sent to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount: AmountSchema.meta({
      description: 'The money amount of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of this transaction, to be shown to the user and to the counter party.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    url_redirect: z
      .string()
      .meta({
        description:
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the transaction. Can only be used for cancelling the transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account this transaction is made from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderIssuerTransactionListing' })

export type PaymentServiceProviderIssuerTransactionListing = z.infer<
  typeof PaymentServiceProviderIssuerTransactionListingSchema
>

export const PaymentServiceProviderIssuerTransactionReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of this transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The time this transaction was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The time this transaction was last updated.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({
        description: 'The public uuid used to identify this transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The counter party this transaction should be sent to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount: AmountSchema.meta({
      description: 'The money amount of this transaction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of this transaction, to be shown to the user and to the counter party.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    url_redirect: z
      .string()
      .meta({
        description:
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the transaction. Can only be used for cancelling the transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account this transaction is made from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderIssuerTransactionRead' })

export type PaymentServiceProviderIssuerTransactionRead = z.infer<
  typeof PaymentServiceProviderIssuerTransactionReadSchema
>

export const PaymentServiceProviderIssuerTransactionUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PaymentServiceProviderIssuerTransactionUpdate' })

export type PaymentServiceProviderIssuerTransactionUpdate = z.infer<
  typeof PaymentServiceProviderIssuerTransactionUpdateSchema
>

export const PermittedIpSchema = z
  .object({
    ip: z.string().meta({ description: 'The IP address.', readOnly: false, writeOnly: false }),
    status: z
      .string()
      .meta({
        description:
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PermittedIp' })

export type PermittedIp = z.infer<typeof PermittedIpSchema>

export const PermittedIpCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PermittedIpCreate' })

export type PermittedIpCreate = z.infer<typeof PermittedIpCreateSchema>

export const PermittedIpListingSchema = z
  .object({
    ip: z
      .string()
      .meta({ description: 'The IP address.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PermittedIpListing' })

export type PermittedIpListing = z.infer<typeof PermittedIpListingSchema>

export const PermittedIpReadSchema = z
  .object({
    ip: z
      .string()
      .meta({ description: 'The IP address.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'PermittedIpRead' })

export type PermittedIpRead = z.infer<typeof PermittedIpReadSchema>

export const PermittedIpUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'PermittedIpUpdate' })

export type PermittedIpUpdate = z.infer<typeof PermittedIpUpdateSchema>

export const RequestInquiryBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryBatchCreate' })

export type RequestInquiryBatchCreate = z.infer<typeof RequestInquiryBatchCreateSchema>

export const RequestInquiryBatchListingSchema = z
  .object({
    request_inquiries: z
      .array(RequestInquirySchema)
      .meta({
        description: 'The list of requests that were made.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    total_amount_inquired: AmountSchema.meta({
      description: 'The total amount originally inquired for this batch.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryBatchListing' })

export type RequestInquiryBatchListing = z.infer<typeof RequestInquiryBatchListingSchema>

export const RequestInquiryBatchReadSchema = z
  .object({
    request_inquiries: z
      .array(RequestInquirySchema)
      .meta({
        description: 'The list of requests that were made.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    total_amount_inquired: AmountSchema.meta({
      description: 'The total amount originally inquired for this batch.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryBatchRead' })

export type RequestInquiryBatchRead = z.infer<typeof RequestInquiryBatchReadSchema>

export const RequestInquiryBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryBatchUpdate' })

export type RequestInquiryBatchUpdate = z.infer<typeof RequestInquiryBatchUpdateSchema>

export const RequestInquiryCreateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestInquiryCreate' })

export type RequestInquiryCreate = z.infer<typeof RequestInquiryCreateSchema>

export const RequestInquiryListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the inquiry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(BunqIdSchema)
      .meta({
        description: 'The attachments attached to the payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the request.', readOnly: true, writeOnly: false })
      .exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_share_url: z
      .string()
      .meta({
        description: 'The url that points to the bunq.me request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryListing' })

export type RequestInquiryListing = z.infer<typeof RequestInquiryListingSchema>

export const RequestInquiryReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the inquiry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(BunqIdSchema)
      .meta({
        description: 'The attachments attached to the payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the request.', readOnly: true, writeOnly: false })
      .exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    bunqme_share_url: z
      .string()
      .meta({
        description: 'The url that points to the bunq.me request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryRead' })

export type RequestInquiryRead = z.infer<typeof RequestInquiryReadSchema>

export const RequestInquiryUpdateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the payment request.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the inquiry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    merchant_reference: z
      .string()
      .meta({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(BunqIdSchema)
      .meta({
        description: 'The attachments attached to the payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the request.', readOnly: true, writeOnly: false })
      .exactOptional(),
    batch_id: z
      .int()
      .meta({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_id: z
      .int()
      .meta({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    reference_split_the_bill: RequestReferenceSplitTheBillAnchorObjectSchema.meta({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestInquiryUpdate' })

export type RequestInquiryUpdate = z.infer<typeof RequestInquiryUpdateSchema>

export const RequestResponseListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the Request Response.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the Request Response was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description:
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_refund_requested: z
      .string()
      .meta({
        description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_refunded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was refunded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_refund_requested: LabelUserSchema.meta({
      description: 'The label of the user that requested the refund.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    attachment: z
      .array(AttachmentSchema)
      .meta({
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description:
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    registration_action: z
      .string()
      .meta({
        description:
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    event_id: z
      .int()
      .meta({
        description: 'The ID of the latest event for the request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_preferred_id: z
      .int()
      .meta({
        description: 'The ID of the monetary account this user prefers to pay the request from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestResponseListing' })

export type RequestResponseListing = z.infer<typeof RequestResponseListingSchema>

export const RequestResponseReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the Request Response.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp when the Request Response was created.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description:
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_refund_requested: z
      .string()
      .meta({
        description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_refunded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was refunded.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    user_refund_requested: LabelUserSchema.meta({
      description: 'The label of the user that requested the refund.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    attachment: z
      .array(AttachmentSchema)
      .meta({
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description:
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description:
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    registration_action: z
      .string()
      .meta({
        description:
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    event_id: z
      .int()
      .meta({
        description: 'The ID of the latest event for the request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_preferred_id: z
      .int()
      .meta({
        description: 'The ID of the monetary account this user prefers to pay the request from.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'RequestResponseRead' })

export type RequestResponseRead = z.infer<typeof RequestResponseReadSchema>

export const RequestResponseUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'RequestResponseUpdate' })

export type RequestResponseUpdate = z.infer<typeof RequestResponseUpdateSchema>

export const SandboxUserCompanySchema = z.object({}).meta({ ref: 'SandboxUserCompany' })

export type SandboxUserCompany = z.infer<typeof SandboxUserCompanySchema>

export const SandboxUserCompanyCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SandboxUserCompanyCreate' })

export type SandboxUserCompanyCreate = z.infer<typeof SandboxUserCompanyCreateSchema>

export const SandboxUserPersonSchema = z.object({}).meta({ ref: 'SandboxUserPerson' })

export type SandboxUserPerson = z.infer<typeof SandboxUserPersonSchema>

export const SandboxUserPersonCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SandboxUserPersonCreate' })

export type SandboxUserPersonCreate = z.infer<typeof SandboxUserPersonCreateSchema>

export const ScheduleInstanceListingSchema = z
  .object({
    state: z
      .string()
      .meta({
        description:
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_start: z
      .string()
      .meta({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description:
          'The message when the scheduled instance has run and failed due to user error.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_object: ScheduleAnchorObjectSchema.meta({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    result_object: ScheduleInstanceAnchorObjectSchema.meta({
      description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduleInstanceListing' })

export type ScheduleInstanceListing = z.infer<typeof ScheduleInstanceListingSchema>

export const ScheduleInstanceReadSchema = z
  .object({
    state: z
      .string()
      .meta({
        description:
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_start: z
      .string()
      .meta({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description:
          'The message when the scheduled instance has run and failed due to user error.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    scheduled_object: ScheduleAnchorObjectSchema.meta({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    result_object: ScheduleInstanceAnchorObjectSchema.meta({
      description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    request_reference_split_the_bill: z
      .array(RequestInquiryReferenceSchema)
      .meta({
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ScheduleInstanceRead' })

export type ScheduleInstanceRead = z.infer<typeof ScheduleInstanceReadSchema>

export const ScheduleInstanceUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ScheduleInstanceUpdate' })

export type ScheduleInstanceUpdate = z.infer<typeof ScheduleInstanceUpdateSchema>

export const ScheduleListingSchema = z
  .object({
    time_start: z
      .string()
      .meta({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    recurrence_unit: z
      .string()
      .meta({
        description:
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    recurrence_size: z
      .int()
      .meta({
        description:
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: ScheduleAnchorObjectSchema.meta({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ScheduleListing' })

export type ScheduleListing = z.infer<typeof ScheduleListingSchema>

export const SchedulePaymentBatchCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentBatchCreate' })

export type SchedulePaymentBatchCreate = z.infer<typeof SchedulePaymentBatchCreateSchema>

export const SchedulePaymentBatchDeleteSchema = z
  .object({})
  .meta({ ref: 'SchedulePaymentBatchDelete' })

export type SchedulePaymentBatchDelete = z.infer<typeof SchedulePaymentBatchDeleteSchema>

export const SchedulePaymentBatchReadSchema = z
  .object({
    payments: z
      .array(SchedulePaymentEntrySchema)
      .meta({ description: 'The payment details.', readOnly: true, writeOnly: false })
      .exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentBatchRead' })

export type SchedulePaymentBatchRead = z.infer<typeof SchedulePaymentBatchReadSchema>

export const SchedulePaymentBatchUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentBatchUpdate' })

export type SchedulePaymentBatchUpdate = z.infer<typeof SchedulePaymentBatchUpdateSchema>

export const SchedulePaymentCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentCreate' })

export type SchedulePaymentCreate = z.infer<typeof SchedulePaymentCreateSchema>

export const SchedulePaymentDeleteSchema = z.object({}).meta({ ref: 'SchedulePaymentDelete' })

export type SchedulePaymentDelete = z.infer<typeof SchedulePaymentDeleteSchema>

export const SchedulePaymentListingSchema = z
  .object({
    payment: SchedulePaymentEntrySchema.meta({
      description: 'The payment details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    purpose: z
      .string()
      .meta({ description: 'The schedule purpose.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentListing' })

export type SchedulePaymentListing = z.infer<typeof SchedulePaymentListingSchema>

export const SchedulePaymentReadSchema = z
  .object({
    payment: SchedulePaymentEntrySchema.meta({
      description: 'The payment details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    purpose: z
      .string()
      .meta({ description: 'The schedule purpose.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentRead' })

export type SchedulePaymentRead = z.infer<typeof SchedulePaymentReadSchema>

export const SchedulePaymentUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SchedulePaymentUpdate' })

export type SchedulePaymentUpdate = z.infer<typeof SchedulePaymentUpdateSchema>

export const ScheduleReadSchema = z
  .object({
    time_start: z
      .string()
      .meta({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_end: z
      .string()
      .meta({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false })
      .exactOptional(),
    recurrence_unit: z
      .string()
      .meta({
        description:
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    recurrence_size: z
      .int()
      .meta({
        description:
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    object: ScheduleAnchorObjectSchema.meta({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ScheduleRead' })

export type ScheduleRead = z.infer<typeof ScheduleReadSchema>

export const ScheduleUserListingSchema = z.object({}).meta({ ref: 'ScheduleUserListing' })

export type ScheduleUserListing = z.infer<typeof ScheduleUserListingSchema>

export const ServerErrorSchema = z.object({}).meta({ ref: 'ServerError' })

export type ServerError = z.infer<typeof ServerErrorSchema>

export const ServerErrorCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ServerErrorCreate' })

export type ServerErrorCreate = z.infer<typeof ServerErrorCreateSchema>

export const SessionDeleteSchema = z.object({}).meta({ ref: 'SessionDelete' })

export type SessionDelete = z.infer<typeof SessionDeleteSchema>

export const SessionServerSchema = z
  .object({
    secret: z
      .string()
      .meta({
        description:
          'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'SessionServer' })

export type SessionServer = z.infer<typeof SessionServerSchema>

export const SessionServerTokenSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the Token.', readOnly: true, writeOnly: false })
      .exactOptional(),
    token: z
      .string()
      .meta({
        description:
          'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SessionServerToken' })

export type SessionServerToken = z.infer<typeof SessionServerTokenSchema>

export const UserPersonSchema = z
  .object({
    subscription_type: z
      .string()
      .meta({
        description: 'The subscription type the user should start on.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: "The person's first name.", readOnly: false, writeOnly: false })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: "The person's middle name.", readOnly: false, writeOnly: false })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: "The person's last name.", readOnly: false, writeOnly: false })
      .exactOptional(),
    public_nick_name: z
      .string()
      .meta({
        description: 'The public nick name for the person.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    address_main: AddressSchema.meta({
      description: "The person's main address.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    address_postal: AddressSchema.meta({
      description: "The person's postal address.",
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    avatar_uuid: z
      .string()
      .meta({
        description: "The public UUID of the user's avatar.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    tax_resident: z
      .array(TaxResidentSchema)
      .meta({
        description: "The user's tax residence numbers for different countries.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    document_type: z
      .string()
      .meta({
        description: 'The type of identification document the person registered with.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    document_number: z
      .string()
      .meta({
        description: 'The identification document number the person registered with.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    document_country_of_issuance: z
      .string()
      .meta({
        description:
          'The country which issued the identification document the person registered with.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    document_front_attachment_id: z
      .int()
      .meta({
        description:
          'The reference to the uploaded picture/scan of the front side of the identification document.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    document_back_attachment_id: z
      .int()
      .meta({
        description:
          'The reference to the uploaded picture/scan of the back side of the identification document.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    date_of_birth: z
      .string()
      .meta({
        description: "The person's date of birth. Accepts ISO8601 date formats.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    nationality: z
      .string()
      .meta({
        description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    all_nationality: z
      .array(z.string())
      .meta({
        description: "All of the person's nationalities.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    legal_guardian_alias: PointerSchema.meta({
      description: 'The legal guardian of the user. Required for minors.',
      readOnly: false,
      writeOnly: true,
    }).exactOptional(),
    session_timeout: z
      .int()
      .meta({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit_without_confirmation_login: AmountSchema.meta({
      description: 'The amount the user can pay in the session without asking for credentials.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'The display name for the person.', readOnly: false, writeOnly: false })
      .exactOptional(),
    signup_track_type: z
      .string()
      .meta({
        description: 'The type of signup track the user is following.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the modified person object.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the person object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the person object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: "The person's public UUID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    legal_name: z
      .string()
      .meta({ description: "The person's legal name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({ description: 'The aliases of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description: "The person's shipping address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    place_of_birth: z
      .string()
      .meta({ description: "The person's place of birth.", readOnly: true, writeOnly: false })
      .exactOptional(),
    country_of_birth: z
      .string()
      .meta({
        description:
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: "The user's avatar.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    version_terms_of_service: z
      .string()
      .meta({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    notification_filters: z
      .array(NotificationFilterSchema)
      .meta({
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    relations: z
      .array(RelationUserSchema)
      .meta({ description: 'The relations for this user.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'UserPerson' })

export type UserPerson = z.infer<typeof UserPersonSchema>

export const UserPaymentServiceProviderSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the user object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the user object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    certificate_distinguished_name: z
      .string()
      .meta({
        description: 'The distinguished name from the certificate used to identify this user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({ description: 'The aliases of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: "The user's avatar.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The user sub-status. Can be: NONE', readOnly: true, writeOnly: false })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: "The providers's public UUID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'The display name for the provider.', readOnly: true, writeOnly: false })
      .exactOptional(),
    public_nick_name: z
      .string()
      .meta({
        description: 'The public nick name for the provider.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    session_timeout: z
      .int()
      .meta({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserPaymentServiceProvider' })

export type UserPaymentServiceProvider = z.infer<typeof UserPaymentServiceProviderSchema>

export const UserApiKeyAnchoredUserSchema = z
  .object({
    UserPerson: UserPersonSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserCompany: UserCompanySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserPaymentServiceProvider: UserPaymentServiceProviderSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserApiKeyAnchoredUser' })

export type UserApiKeyAnchoredUser = z.infer<typeof UserApiKeyAnchoredUserSchema>

export const UserApiKeySchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the user object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the user object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    requested_by_user: UserApiKeyAnchoredUserSchema.meta({
      description: 'The user who requested access.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    granted_by_user: UserApiKeyAnchoredUserSchema.meta({
      description: 'The user who granted access.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserApiKey' })

export type UserApiKey = z.infer<typeof UserApiKeySchema>

export const SessionServerCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The Id object of the created Session.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    Token: SessionServerTokenSchema.meta({
      description: 'The token object of this Session.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserCompany: UserCompanySchema.meta({
      description: 'The UserCompany object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserPerson: UserPersonSchema.meta({
      description: 'The UserPerson object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserApiKey: UserApiKeySchema.meta({
      description: 'The UserApiKey object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserPaymentServiceProvider: UserPaymentServiceProviderSchema.meta({
      description: 'The UserPaymentServiceProvider object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'SessionServerCreate' })

export type SessionServerCreate = z.infer<typeof SessionServerCreateSchema>

export const ShareInviteMonetaryAccountInquiryCreateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountInquiryCreate' })

export type ShareInviteMonetaryAccountInquiryCreate = z.infer<
  typeof ShareInviteMonetaryAccountInquiryCreateSchema
>

export const ShareInviteMonetaryAccountInquiryListingSchema = z
  .object({
    alias: LabelMonetaryAccountSchema.meta({
      description: "The label of the monetary account that's being shared.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description: 'The user who revoked the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_user_alias: LabelUserSchema.meta({
      description: 'The label of the user to share with.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the share applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    access_type: z
      .string()
      .meta({ description: 'Type of access that is in place.', readOnly: true, writeOnly: false })
      .exactOptional(),
    relationship: z
      .string()
      .meta({
        description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountInquiryListing' })

export type ShareInviteMonetaryAccountInquiryListing = z.infer<
  typeof ShareInviteMonetaryAccountInquiryListingSchema
>

export const ShareInviteMonetaryAccountInquiryReadSchema = z
  .object({
    alias: LabelMonetaryAccountSchema.meta({
      description: "The label of the monetary account that's being shared.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_revoked: LabelUserSchema.meta({
      description: 'The user who revoked the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counter_user_alias: LabelUserSchema.meta({
      description: 'The label of the user to share with.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account the share applies to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    access_type: z
      .string()
      .meta({ description: 'Type of access that is in place.', readOnly: true, writeOnly: false })
      .exactOptional(),
    relationship: z
      .string()
      .meta({
        description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    id: z
      .int()
      .meta({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountInquiryRead' })

export type ShareInviteMonetaryAccountInquiryRead = z.infer<
  typeof ShareInviteMonetaryAccountInquiryReadSchema
>

export const ShareInviteMonetaryAccountInquiryUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountInquiryUpdate' })

export type ShareInviteMonetaryAccountInquiryUpdate = z.infer<
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema
>

export const ShareInviteMonetaryAccountResponseListingSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the ShareInviteBankResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp of the ShareInviteBankResponse creation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp of the ShareInviteBankResponse last update.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counter_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account and user who created the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_cancelled: LabelUserSchema.meta({
      description: 'The user who cancelled the share if it has been revoked or rejected.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description:
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    draft_share_invite_bank_id: z
      .int()
      .meta({
        description: 'The id of the draft share invite bank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    share_detail: ShareDetailSchema.meta({
      description: 'The share details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    access_type: z
      .string()
      .meta({
        description:
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    relation_user: RelationUserSchema.meta({
      description: 'All of the relation users towards this MA.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    share_type: z
      .string()
      .meta({
        description: 'The share type, either STANDARD or MUTUAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ description: 'The start date of this share.', readOnly: true, writeOnly: false })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The expiration date of this share.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of this share. It is basically the monetary account description.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountResponseListing' })

export type ShareInviteMonetaryAccountResponseListing = z.infer<
  typeof ShareInviteMonetaryAccountResponseListingSchema
>

export const ShareInviteMonetaryAccountResponseReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the ShareInviteBankResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: 'The timestamp of the ShareInviteBankResponse creation.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: 'The timestamp of the ShareInviteBankResponse last update.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counter_alias: LabelMonetaryAccountSchema.meta({
      description: 'The monetary account and user who created the share.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_cancelled: LabelUserSchema.meta({
      description: 'The user who cancelled the share if it has been revoked or rejected.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description:
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    draft_share_invite_bank_id: z
      .int()
      .meta({
        description: 'The id of the draft share invite bank.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    share_detail: ShareDetailSchema.meta({
      description: 'The share details.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    access_type: z
      .string()
      .meta({
        description:
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    relation_user: RelationUserSchema.meta({
      description: 'All of the relation users towards this MA.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    share_type: z
      .string()
      .meta({
        description: 'The share type, either STANDARD or MUTUAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    start_date: z
      .string()
      .meta({ description: 'The start date of this share.', readOnly: true, writeOnly: false })
      .exactOptional(),
    end_date: z
      .string()
      .meta({ description: 'The expiration date of this share.', readOnly: true, writeOnly: false })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description of this share. It is basically the monetary account description.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountResponseRead' })

export type ShareInviteMonetaryAccountResponseRead = z.infer<
  typeof ShareInviteMonetaryAccountResponseReadSchema
>

export const ShareInviteMonetaryAccountResponseUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'ShareInviteMonetaryAccountResponseUpdate' })

export type ShareInviteMonetaryAccountResponseUpdate = z.infer<
  typeof ShareInviteMonetaryAccountResponseUpdateSchema
>

export const SofortMerchantTransactionListingSchema = z
  .object({
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this sofort merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_guaranteed: AmountSchema.meta({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_requested: AmountSchema.meta({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_authentication_url: z
      .string()
      .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The error message of the transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    transaction_identifier: z
      .string()
      .meta({
        description: "The 'transaction ID' of the Sofort transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SofortMerchantTransactionListing' })

export type SofortMerchantTransactionListing = z.infer<
  typeof SofortMerchantTransactionListingSchema
>

export const SofortMerchantTransactionReadSchema = z
  .object({
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the monetary account this sofort merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_guaranteed: AmountSchema.meta({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_requested: AmountSchema.meta({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    issuer: z
      .string()
      .meta({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false })
      .exactOptional(),
    issuer_authentication_url: z
      .string()
      .meta({ description: 'The URL to visit to ', readOnly: true, writeOnly: false })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the transaction.', readOnly: true, writeOnly: false })
      .exactOptional(),
    error_message: z
      .array(ErrorSchema)
      .meta({
        description: 'The error message of the transaction.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    transaction_identifier: z
      .string()
      .meta({
        description: "The 'transaction ID' of the Sofort transaction.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'SofortMerchantTransactionRead' })

export type SofortMerchantTransactionRead = z.infer<typeof SofortMerchantTransactionReadSchema>

export const TokenQrRequestIdealSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'The token passed from a site or read from a QR code.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'TokenQrRequestIdeal' })

export type TokenQrRequestIdeal = z.infer<typeof TokenQrRequestIdealSchema>

export const TokenQrRequestIdealCreateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the RequestResponse.', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_responded: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_id: z
      .int()
      .meta({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_inquired: AmountSchema.meta({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_responded: AmountSchema.meta({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    attachment: z
      .array(AttachmentSchema)
      .meta({
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The status of the created RequestResponse. Can only be PENDING.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    minimum_age: z
      .int()
      .meta({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    require_address: z
      .string()
      .meta({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_shipping: AddressSchema.meta({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_billing: AddressSchema.meta({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    geolocation: GeolocationSchema.meta({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the RequestResponse. Can be only be IDEAL.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_type: z
      .string()
      .meta({
        description: 'The subtype of the RequestResponse. Can be only be NONE.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    eligible_whitelist_id: z
      .int()
      .meta({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TokenQrRequestIdealCreate' })

export type TokenQrRequestIdealCreate = z.infer<typeof TokenQrRequestIdealCreateSchema>

export const TokenQrRequestSofortSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'The token passed from a site or read from a QR code.',
        readOnly: false,
        writeOnly: true,
      }),
  })
  .meta({ ref: 'TokenQrRequestSofort' })

export type TokenQrRequestSofort = z.infer<typeof TokenQrRequestSofortSchema>

export const TokenQrRequestSofortCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TokenQrRequestSofortCreate' })

export type TokenQrRequestSofortCreate = z.infer<typeof TokenQrRequestSofortCreateSchema>

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The parameter key.', readOnly: true, writeOnly: false })
      .exactOptional(),
    parameter_name: z
      .string()
      .meta({ description: 'The parameter label.', readOnly: true, writeOnly: false })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description: 'Shows whether the parameter is required or not.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseRequirementFieldGroupValidationAsyncParams' })

export type TransferwiseRequirementFieldGroupValidationAsyncParams = z.infer<
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema
>

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'The url to be used to validate user input.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    params: TransferwiseRequirementFieldGroupValidationAsyncParamsSchema.meta({
      description: 'The parameters to send when validating user input.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseRequirementFieldGroupValidationAsync' })

export type TransferwiseRequirementFieldGroupValidationAsync = z.infer<
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema
>

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The key.', readOnly: true, writeOnly: false })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The label.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseRequirementFieldGroupValuesAllowed' })

export type TransferwiseRequirementFieldGroupValuesAllowed = z.infer<
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema
>

export const TransferwiseRequirementFieldGroupSchema = z
  .object({
    key: z
      .string()
      .meta({
        description: 'The key of the field. This is the value to send as input.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The field\'s input type: "text", "select" or "radio".',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The field name.', readOnly: true, writeOnly: false })
      .exactOptional(),
    refresh_requirements_on_change: z
      .boolean()
      .meta({
        description:
          'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description: 'Whether or not the field is required.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    display_format: z
      .string()
      .meta({
        description: 'Formatting mask to guide user input.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    example: z
      .string()
      .meta({ description: 'An example value for this field.', readOnly: true, writeOnly: false })
      .exactOptional(),
    min_length: z
      .string()
      .meta({
        description: "The minimum length of the field's value.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    max_length: z
      .string()
      .meta({
        description: "The maximum length of the field's value.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    validation_regexp: z
      .string()
      .meta({
        description: 'A regular expression which may be used to validate the user input.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    validation_async: TransferwiseRequirementFieldGroupValidationAsyncSchema.meta({
      description: 'Details of an endpoint which may be used to validate the user input.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    values_allowed: TransferwiseRequirementFieldGroupValuesAllowedSchema.meta({
      description: 'Shows which values are allowed for fields of type "select" or "radio".',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseRequirementFieldGroup' })

export type TransferwiseRequirementFieldGroup = z.infer<
  typeof TransferwiseRequirementFieldGroupSchema
>

export const TransferwiseRequirementFieldSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'The name of the required field.', readOnly: false, writeOnly: true }),
    value: z
      .string()
      .meta({ description: 'The value of the required field.', readOnly: false, writeOnly: true }),
    name: z
      .string()
      .meta({
        description: 'The descriptive label of the field.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    group: TransferwiseRequirementFieldGroupSchema.meta({
      description: 'The field group.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseRequirementField' })

export type TransferwiseRequirementField = z.infer<typeof TransferwiseRequirementFieldSchema>

export const TransferwiseAccountQuoteSchema = z
  .object({
    country: z
      .string()
      .meta({
        description: 'The country of the receiving account.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
    name_account_holder: z
      .string()
      .meta({ description: 'The name of the account holder.', readOnly: false, writeOnly: false }),
    type: z
      .string()
      .meta({
        description:
          'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
        readOnly: false,
        writeOnly: true,
      }),
    detail: z
      .array(TransferwiseRequirementFieldSchema)
      .meta({
        description:
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountQuote' })

export type TransferwiseAccountQuote = z.infer<typeof TransferwiseAccountQuoteSchema>

export const TransferwiseAccountQuoteCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountQuoteCreate' })

export type TransferwiseAccountQuoteCreate = z.infer<typeof TransferwiseAccountQuoteCreateSchema>

export const TransferwiseAccountQuoteDeleteSchema = z
  .object({})
  .meta({ ref: 'TransferwiseAccountQuoteDelete' })

export type TransferwiseAccountQuoteDelete = z.infer<typeof TransferwiseAccountQuoteDeleteSchema>

export const TransferwiseAccountQuoteListingSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: "Transferwise's id of the account.", readOnly: true, writeOnly: false })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    name_account_holder: z
      .string()
      .meta({ description: 'The name of the account holder.', readOnly: true, writeOnly: false })
      .exactOptional(),
    account_number: z
      .string()
      .meta({ description: 'The account number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bank_code: z
      .string()
      .meta({ description: 'The bank code.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountQuoteListing' })

export type TransferwiseAccountQuoteListing = z.infer<typeof TransferwiseAccountQuoteListingSchema>

export const TransferwiseAccountQuoteReadSchema = z
  .object({
    account_id: z
      .string()
      .meta({ description: "Transferwise's id of the account.", readOnly: true, writeOnly: false })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: 'The currency the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: 'The country of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    name_account_holder: z
      .string()
      .meta({ description: 'The name of the account holder.', readOnly: true, writeOnly: false })
      .exactOptional(),
    account_number: z
      .string()
      .meta({ description: 'The account number.', readOnly: true, writeOnly: false })
      .exactOptional(),
    bank_code: z
      .string()
      .meta({ description: 'The bank code.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountQuoteRead' })

export type TransferwiseAccountQuoteRead = z.infer<typeof TransferwiseAccountQuoteReadSchema>

export const TransferwiseAccountRequirementSchema = z
  .object({
    country: z
      .string()
      .meta({
        description: 'The country of the receiving account.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
    name_account_holder: z
      .string()
      .meta({ description: 'The name of the account holder.', readOnly: false, writeOnly: true }),
    type: z
      .string()
      .meta({
        description:
          'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
        readOnly: false,
        writeOnly: false,
      }),
    detail: z
      .array(TransferwiseRequirementFieldSchema)
      .meta({
        description:
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountRequirement' })

export type TransferwiseAccountRequirement = z.infer<typeof TransferwiseAccountRequirementSchema>

export const TransferwiseAccountRequirementCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountRequirementCreate' })

export type TransferwiseAccountRequirementCreate = z.infer<
  typeof TransferwiseAccountRequirementCreateSchema
>

export const TransferwiseAccountRequirementListingSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'A possible recipient account type.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'The label of the possible recipient account type to show to the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    fields: z
      .array(TransferwiseRequirementFieldSchema)
      .meta({
        description: 'The fields which the user needs to fill.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseAccountRequirementListing' })

export type TransferwiseAccountRequirementListing = z.infer<
  typeof TransferwiseAccountRequirementListingSchema
>

export const TransferwiseCurrencyListingSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: 'The currency code.', readOnly: true, writeOnly: false })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The currency name.', readOnly: true, writeOnly: false })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country code associated with the currency.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseCurrencyListing' })

export type TransferwiseCurrencyListing = z.infer<typeof TransferwiseCurrencyListingSchema>

export const TransferwiseQuoteCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseQuoteCreate' })

export type TransferwiseQuoteCreate = z.infer<typeof TransferwiseQuoteCreateSchema>

export const TransferwiseQuoteReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the quote.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the quote's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the quote's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description: 'The expiration timestamp of the quote.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    quote_id: z
      .string()
      .meta({ description: 'The quote id Transferwise needs.', readOnly: true, writeOnly: false })
      .exactOptional(),
    amount_source: AmountSchema.meta({
      description: 'The source amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_fee: AmountSchema.meta({
      description: 'The fee amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate.', readOnly: true, writeOnly: false })
      .exactOptional(),
    time_delivery_estimate: z
      .string()
      .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseQuoteRead' })

export type TransferwiseQuoteRead = z.infer<typeof TransferwiseQuoteReadSchema>

export const TransferwiseQuoteTemporarySchema = z
  .object({
    currency_source: z
      .string()
      .meta({ description: 'The source currency.', readOnly: false, writeOnly: true }),
    currency_target: z
      .string()
      .meta({ description: 'The target currency.', readOnly: false, writeOnly: true }),
    amount_source: AmountSchema.meta({
      description: 'The source amount. Required if target amount is left empty.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount. Required if source amount is left empty.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseQuoteTemporary' })

export type TransferwiseQuoteTemporary = z.infer<typeof TransferwiseQuoteTemporarySchema>

export const TransferwiseQuoteTemporaryCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseQuoteTemporaryCreate' })

export type TransferwiseQuoteTemporaryCreate = z.infer<
  typeof TransferwiseQuoteTemporaryCreateSchema
>

export const TransferwiseQuoteTemporaryReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the quote.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_expiry: z
      .string()
      .meta({
        description:
          'The expiration timestamp of the quote. Will always be null for temporary quotes.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    quote_id: z
      .string()
      .meta({
        description: 'The quote id Transferwise needs. Will always be null for temporary quotes.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_source: AmountSchema.meta({
      description: 'The source amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseQuoteTemporaryRead' })

export type TransferwiseQuoteTemporaryRead = z.infer<typeof TransferwiseQuoteTemporaryReadSchema>

export const TransferwiseTransferCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseTransferCreate' })

export type TransferwiseTransferCreate = z.infer<typeof TransferwiseTransferCreateSchema>

export const TransferwiseTransferListingSchema = z
  .object({
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The subStatus.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_transferwise: z
      .string()
      .meta({
        description: 'The status as Transferwise reports it.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status_transferwise_issue: z
      .string()
      .meta({
        description:
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_source: AmountSchema.meta({
      description: 'The source amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate of the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference of the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    pay_in_reference: z
      .string()
      .meta({
        description: 'The Pay-In reference of the payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_delivery_estimate: z
      .string()
      .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
      .exactOptional(),
    quote: TransferwiseQuoteSchema.meta({
      description: 'The quote details used to created the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseTransferListing' })

export type TransferwiseTransferListing = z.infer<typeof TransferwiseTransferListingSchema>

export const TransferwiseTransferReadSchema = z
  .object({
    alias: LabelMonetaryAccountSchema.meta({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The subStatus.', readOnly: true, writeOnly: false })
      .exactOptional(),
    status_transferwise: z
      .string()
      .meta({
        description: 'The status as Transferwise reports it.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status_transferwise_issue: z
      .string()
      .meta({
        description:
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    amount_source: AmountSchema.meta({
      description: 'The source amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    amount_target: AmountSchema.meta({
      description: 'The target amount.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    rate: z
      .string()
      .meta({ description: 'The rate of the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    reference: z
      .string()
      .meta({ description: 'The reference of the payment.', readOnly: true, writeOnly: false })
      .exactOptional(),
    pay_in_reference: z
      .string()
      .meta({
        description: 'The Pay-In reference of the payment.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    time_delivery_estimate: z
      .string()
      .meta({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false })
      .exactOptional(),
    quote: TransferwiseQuoteSchema.meta({
      description: 'The quote details used to created the payment.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseTransferRead' })

export type TransferwiseTransferRead = z.infer<typeof TransferwiseTransferReadSchema>

export const TransferwiseTransferRequirementSchema = z
  .object({
    recipient_id: z
      .string()
      .meta({ description: 'The id of the target account.', readOnly: false, writeOnly: true }),
    detail: z
      .array(TransferwiseRequirementFieldSchema)
      .meta({
        description:
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseTransferRequirement' })

export type TransferwiseTransferRequirement = z.infer<typeof TransferwiseTransferRequirementSchema>

export const TransferwiseTransferRequirementCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseTransferRequirementCreate' })

export type TransferwiseTransferRequirementCreate = z.infer<
  typeof TransferwiseTransferRequirementCreateSchema
>

export const TransferwiseUserSchema = z
  .object({
    oauth_code: z
      .string()
      .meta({
        description:
          "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
        readOnly: false,
        writeOnly: true,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseUser' })

export type TransferwiseUser = z.infer<typeof TransferwiseUserSchema>

export const TransferwiseUserCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TransferwiseUserCreate' })

export type TransferwiseUserCreate = z.infer<typeof TransferwiseUserCreateSchema>

export const TransferwiseUserListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the TransferwiseUser.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the TransferwiseUser's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the TransferwiseUser's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name the user is registered with at TransferWise.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'The email the user is registered with at TransferWise.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    source: z
      .string()
      .meta({
        description: 'The source of the user at TransferWise.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'TransferwiseUserListing' })

export type TransferwiseUserListing = z.infer<typeof TransferwiseUserListingSchema>

export const TreeProgressListingSchema = z
  .object({
    number_of_tree: z
      .int()
      .meta({
        description: 'The number of trees this user and all users have planted.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    progress_tree_next: z
      .int()
      .meta({
        description: 'The progress towards the next tree.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    url_invite_profile: z
      .string()
      .meta({ description: 'URL of the invite profile.', readOnly: true, writeOnly: false })
      .exactOptional(),
    label_user: LabelUserSchema.meta({
      description: 'The label of the user the progress belongs to.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'TreeProgressListing' })

export type TreeProgressListing = z.infer<typeof TreeProgressListingSchema>

export const UserCompanyNameListingSchema = z
  .object({
    name_array: z
      .array(z.string())
      .meta({
        description: 'All known (trade) names for a user company.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserCompanyNameListing' })

export type UserCompanyNameListing = z.infer<typeof UserCompanyNameListingSchema>

export const UserCompanyReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the modified company.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the company object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the company object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: "The company's public UUID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The company name.', readOnly: true, writeOnly: false })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: "The company's display name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    public_nick_name: z
      .string()
      .meta({ description: "The company's public nick name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({ description: 'The aliases of the account.', readOnly: true, writeOnly: false })
      .exactOptional(),
    chamber_of_commerce_number: z
      .string()
      .meta({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    legal_form: z
      .string()
      .meta({ description: "The company's legal form.", readOnly: true, writeOnly: false })
      .exactOptional(),
    type_of_business_entity: z
      .string()
      .meta({ description: 'The type of business entity.', readOnly: true, writeOnly: false })
      .exactOptional(),
    sector_of_industry: z
      .string()
      .meta({ description: 'The sector of industry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    counter_bank_iban: z
      .string()
      .meta({
        description: "The company's other bank account IBAN, through which we verify it.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: "The company's avatar.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_main: AddressSchema.meta({
      description: "The company's main address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_postal: AddressSchema.meta({
      description: "The company's postal address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_shipping: AddressSchema.meta({
      description: "The company's shipping address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    version_terms_of_service: z
      .string()
      .meta({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    directors: z
      .array(LabelUserSchema)
      .meta({
        description: "The existing bunq aliases for the company's directors.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description: 'The country as an ISO 3166-1 alpha-2 country code.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    ubo: z
      .array(UboSchema)
      .meta({
        description:
          "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    session_timeout: z
      .int()
      .meta({
        description: 'The setting for the session timeout of the company in seconds.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit_without_confirmation_login: AmountSchema.meta({
      description: 'The amount the company can pay in the session without asking for credentials.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    notification_filters: z
      .array(NotificationFilterSchema)
      .meta({
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    customer: CustomerSchema.meta({
      description: 'The customer profile of the company.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    customer_limit: CustomerLimitSchema.meta({
      description: 'The customer limits of the company.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    billing_contract: z
      .array(BillingContractSubscriptionSchema)
      .meta({ description: 'The subscription of the company.', readOnly: true, writeOnly: false })
      .exactOptional(),
    deny_reason: z
      .string()
      .meta({ description: 'The user deny reason.', readOnly: true, writeOnly: false })
      .exactOptional(),
    relations: z
      .array(RelationUserSchema)
      .meta({ description: 'The relations for this user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    tax_resident: z
      .array(TaxResidentSchema)
      .meta({
        description: "The user's tax residence numbers for different countries.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserCompanyRead' })

export type UserCompanyRead = z.infer<typeof UserCompanyReadSchema>

export const UserCompanyUpdateSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the modified company.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'UserCompanyUpdate' })

export type UserCompanyUpdate = z.infer<typeof UserCompanyUpdateSchema>

export const UserCredentialPasswordIpListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the credential.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the credential object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the credential object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the credential.', readOnly: true, writeOnly: false })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({
        description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token_value: z
      .string()
      .meta({
        description: 'When the status is PENDING_FIRST_USE: the value of the token.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    permitted_device: PermittedDeviceSchema.meta({
      description:
        'When the status is ACTIVE: the details of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserCredentialPasswordIpListing' })

export type UserCredentialPasswordIpListing = z.infer<typeof UserCredentialPasswordIpListingSchema>

export const UserCredentialPasswordIpReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the credential.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the credential object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the credential object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the credential.', readOnly: true, writeOnly: false })
      .exactOptional(),
    expiry_time: z
      .string()
      .meta({
        description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    token_value: z
      .string()
      .meta({
        description: 'When the status is PENDING_FIRST_USE: the value of the token.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    permitted_device: PermittedDeviceSchema.meta({
      description:
        'When the status is ACTIVE: the details of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserCredentialPasswordIpRead' })

export type UserCredentialPasswordIpRead = z.infer<typeof UserCredentialPasswordIpReadSchema>

export const UserLegalNameListingSchema = z
  .object({
    legal_names: z
      .array(z.string())
      .meta({
        description: 'All legal names that can be used by the user',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserLegalNameListing' })

export type UserLegalNameListing = z.infer<typeof UserLegalNameListingSchema>

export const UserListingSchema = z
  .object({
    UserPerson: UserPersonSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserCompany: UserCompanySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserApiKey: UserApiKeySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserPaymentServiceProvider: UserPaymentServiceProviderSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserListing' })

export type UserListing = z.infer<typeof UserListingSchema>

export const UserPaymentServiceProviderReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The id of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the user object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the user object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    certificate_distinguished_name: z
      .string()
      .meta({
        description: 'The distinguished name from the certificate used to identify this user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({ description: 'The aliases of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: "The user's avatar.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    status: z
      .string()
      .meta({
        description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({ description: 'The user sub-status. Can be: NONE', readOnly: true, writeOnly: false })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: "The providers's public UUID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'The display name for the provider.', readOnly: true, writeOnly: false })
      .exactOptional(),
    public_nick_name: z
      .string()
      .meta({
        description: 'The public nick name for the provider.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    session_timeout: z
      .int()
      .meta({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserPaymentServiceProviderRead' })

export type UserPaymentServiceProviderRead = z.infer<typeof UserPaymentServiceProviderReadSchema>

export const UserPersonReadSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the modified person object.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    created: z
      .string()
      .meta({
        description: "The timestamp of the person object's creation.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    updated: z
      .string()
      .meta({
        description: "The timestamp of the person object's last update.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    public_uuid: z
      .string()
      .meta({ description: "The person's public UUID.", readOnly: true, writeOnly: false })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: "The person's first name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: "The person's middle name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: "The person's last name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    legal_name: z
      .string()
      .meta({ description: "The person's legal name.", readOnly: true, writeOnly: false })
      .exactOptional(),
    display_name: z
      .string()
      .meta({ description: 'The display name for the person.', readOnly: true, writeOnly: false })
      .exactOptional(),
    public_nick_name: z
      .string()
      .meta({
        description: 'The public nick name for the person.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    alias: z
      .array(PointerSchema)
      .meta({ description: 'The aliases of the user.', readOnly: true, writeOnly: false })
      .exactOptional(),
    tax_resident: z
      .array(TaxResidentSchema)
      .meta({
        description: "The user's tax residence numbers for different countries.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    address_main: AddressSchema.meta({
      description: "The person's main address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_postal: AddressSchema.meta({
      description: "The person's postal address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    address_shipping: AddressSchema.meta({
      description: "The person's shipping address.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    date_of_birth: z
      .string()
      .meta({
        description: "The person's date of birth. Accepts ISO8601 date formats.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    place_of_birth: z
      .string()
      .meta({ description: "The person's place of birth.", readOnly: true, writeOnly: false })
      .exactOptional(),
    country_of_birth: z
      .string()
      .meta({
        description:
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    nationality: z
      .string()
      .meta({
        description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    all_nationality: z
      .array(z.string())
      .meta({ description: "All of the person's nationalities.", readOnly: true, writeOnly: false })
      .exactOptional(),
    language: z
      .string()
      .meta({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    gender: z
      .string()
      .meta({
        description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    avatar: AvatarSchema.meta({
      description: "The user's avatar.",
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    version_terms_of_service: z
      .string()
      .meta({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    sub_status: z
      .string()
      .meta({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    session_timeout: z
      .int()
      .meta({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    daily_limit_without_confirmation_login: AmountSchema.meta({
      description: 'The amount the user can pay in the session without asking for credentials.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    notification_filters: z
      .array(NotificationFilterSchema)
      .meta({
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    relations: z
      .array(RelationUserSchema)
      .meta({ description: 'The relations for this user.', readOnly: true, writeOnly: false })
      .exactOptional(),
  })
  .meta({ ref: 'UserPersonRead' })

export type UserPersonRead = z.infer<typeof UserPersonReadSchema>

export const UserPersonUpdateSchema = z
  .object({
    id: z
      .int()
      .meta({
        description: 'The id of the modified person object.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'UserPersonUpdate' })

export type UserPersonUpdate = z.infer<typeof UserPersonUpdateSchema>

export const UserReadSchema = z
  .object({
    UserPerson: UserPersonSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserCompany: UserCompanySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserApiKey: UserApiKeySchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    UserPaymentServiceProvider: UserPaymentServiceProviderSchema.meta({
      description: '',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'UserRead' })

export type UserRead = z.infer<typeof UserReadSchema>

export const WhitelistSddListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddListing' })

export type WhitelistSddListing = z.infer<typeof WhitelistSddListingSchema>

export const WhitelistSddMonetaryAccountPayingListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddMonetaryAccountPayingListing' })

export type WhitelistSddMonetaryAccountPayingListing = z.infer<
  typeof WhitelistSddMonetaryAccountPayingListingSchema
>

export const WhitelistSddMonetaryAccountPayingReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddMonetaryAccountPayingRead' })

export type WhitelistSddMonetaryAccountPayingRead = z.infer<
  typeof WhitelistSddMonetaryAccountPayingReadSchema
>

export const WhitelistSddOneOffSchema = z
  .object({
    monetary_account_paying_id: z
      .int()
      .meta({
        description: 'ID of the monetary account of which you want to pay from.',
        readOnly: false,
        writeOnly: false,
      }),
    request_id: z
      .int()
      .meta({
        description: 'ID of the request for which you want to whitelist the originating SDD.',
        readOnly: false,
        writeOnly: true,
      }),
    maximum_amount_per_month: AmountSchema.meta({
      description:
        'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_payment: AmountSchema.meta({
      description:
        'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    routing_type: z
      .string()
      .meta({
        description:
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistSddOneOff' })

export type WhitelistSddOneOff = z.infer<typeof WhitelistSddOneOffSchema>

export const WhitelistSddOneOffCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddOneOffCreate' })

export type WhitelistSddOneOffCreate = z.infer<typeof WhitelistSddOneOffCreateSchema>

export const WhitelistSddOneOffDeleteSchema = z.object({}).meta({ ref: 'WhitelistSddOneOffDelete' })

export type WhitelistSddOneOffDelete = z.infer<typeof WhitelistSddOneOffDeleteSchema>

export const WhitelistSddOneOffListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_payment: AmountSchema.meta({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    routing_type: z
      .string()
      .meta({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistSddOneOffListing' })

export type WhitelistSddOneOffListing = z.infer<typeof WhitelistSddOneOffListingSchema>

export const WhitelistSddOneOffReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_payment: AmountSchema.meta({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    routing_type: z
      .string()
      .meta({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistSddOneOffRead' })

export type WhitelistSddOneOffRead = z.infer<typeof WhitelistSddOneOffReadSchema>

export const WhitelistSddOneOffUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddOneOffUpdate' })

export type WhitelistSddOneOffUpdate = z.infer<typeof WhitelistSddOneOffUpdateSchema>

export const WhitelistSddReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddRead' })

export type WhitelistSddRead = z.infer<typeof WhitelistSddReadSchema>

export const WhitelistSddRecurringSchema = z
  .object({
    monetary_account_paying_id: z
      .int()
      .meta({
        description: 'ID of the monetary account of which you want to pay from.',
        readOnly: false,
        writeOnly: false,
      }),
    request_id: z
      .int()
      .meta({
        description: 'ID of the request for which you want to whitelist the originating SDD.',
        readOnly: false,
        writeOnly: true,
      }),
    maximum_amount_per_month: AmountSchema.meta({
      description:
        'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_payment: AmountSchema.meta({
      description:
        'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }).exactOptional(),
    routing_type: z
      .string()
      .meta({
        description:
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
        readOnly: false,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistSddRecurring' })

export type WhitelistSddRecurring = z.infer<typeof WhitelistSddRecurringSchema>

export const WhitelistSddRecurringCreateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddRecurringCreate' })

export type WhitelistSddRecurringCreate = z.infer<typeof WhitelistSddRecurringCreateSchema>

export const WhitelistSddRecurringDeleteSchema = z
  .object({})
  .meta({ ref: 'WhitelistSddRecurringDelete' })

export type WhitelistSddRecurringDelete = z.infer<typeof WhitelistSddRecurringDeleteSchema>

export const WhitelistSddRecurringListingSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_payment: AmountSchema.meta({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    routing_type: z
      .string()
      .meta({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistSddRecurringListing' })

export type WhitelistSddRecurringListing = z.infer<typeof WhitelistSddRecurringListingSchema>

export const WhitelistSddRecurringReadSchema = z
  .object({
    id: z
      .int()
      .meta({ description: 'The ID of the whitelist entry.', readOnly: true, writeOnly: false })
      .exactOptional(),
    monetary_account_incoming_id: z
      .int()
      .meta({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    monetary_account_paying_id: z
      .int()
      .meta({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false })
      .exactOptional(),
    credit_scheme_identifier: z
      .string()
      .meta({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    mandate_identifier: z
      .string()
      .meta({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
    counterparty_alias: LabelMonetaryAccountSchema.meta({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_month: AmountSchema.meta({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    maximum_amount_per_payment: AmountSchema.meta({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    user_alias_created: LabelUserSchema.meta({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
    routing_type: z
      .string()
      .meta({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      })
      .exactOptional(),
  })
  .meta({ ref: 'WhitelistSddRecurringRead' })

export type WhitelistSddRecurringRead = z.infer<typeof WhitelistSddRecurringReadSchema>

export const WhitelistSddRecurringUpdateSchema = z
  .object({
    Id: BunqIdSchema.meta({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }).exactOptional(),
  })
  .meta({ ref: 'WhitelistSddRecurringUpdate' })

export type WhitelistSddRecurringUpdate = z.infer<typeof WhitelistSddRecurringUpdateSchema>

export const CacheControlParamsSchema = resolver(z.string())
export const UserAgentParamsSchema = resolver(z.string())
export const XBunqLanguageParamsSchema = resolver(z.string())
export const XBunqRegionParamsSchema = resolver(z.string())
export const XBunqClientRequestIdParamsSchema = resolver(z.string())
export const XBunqGeolocationParamsSchema = resolver(z.string())
export const XBunqClientSignatureParamsSchema = resolver(z.string())
export const XBunqClientAuthenticationParamsSchema = resolver(z.string())
export const XBunqAttachmentDescriptionParamsSchema = resolver(z.string())

export const XBunqClientRequestIdHeaderSchema = resolver(z.string())
export const XBunqClientResponseIdHeaderSchema = resolver(z.string())
export const XBunqServerSignatureHeaderSchema = resolver(z.string())

export const GenericErrorResponse = {
  description: 'This is how the error response looks like for 4XX response codes',
  headers: {
    'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
    'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
    'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
  },
  content: {
    'application/json': { schema: resolver(z.object({ Error: ErrorSchema.exactOptional() })) },
  },
}
