import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AttachmentMasterCardActionRefundSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the attached Attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AttachmentMasterCardActionRefund' })

export type AttachmentMasterCardActionRefund = Schema.Schema.Type<
  typeof AttachmentMasterCardActionRefundSchema
>

export const AdditionalInformationSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category of the refund, required for chargeback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason to refund, required for chargeback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comment about the refund.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMasterCardActionRefundSchema).annotate({
      description: 'The Attachments to attach to the refund request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  terms_and_conditions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AdditionalInformation' })

export type AdditionalInformation = Schema.Schema.Type<typeof AdditionalInformationSchema>

export const AdditionalTransactionInformationCategorySchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category.', readOnly: true, writeOnly: false }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Who created this category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether this category is active. Only relevant for user-defined categories.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The sort order of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translation of the description of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AdditionalTransactionInformationCategory' })

export type AdditionalTransactionInformationCategory = Schema.Schema.Type<
  typeof AdditionalTransactionInformationCategorySchema
>

export const AdditionalTransactionInformationCategoryListingSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category.', readOnly: true, writeOnly: false }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Who created this category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether this category is active. Only relevant for user-defined categories.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The sort order of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translation of the description of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AdditionalTransactionInformationCategoryListing' })

export type AdditionalTransactionInformationCategoryListing = Schema.Schema.Type<
  typeof AdditionalTransactionInformationCategoryListingSchema
>

export const AdditionalTransactionInformationCategoryUserDefinedSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category.', readOnly: false, writeOnly: true }),
  ),
  status: Schema.String.annotate({
    description: 'Whether this category is active. Only relevant for user-defined categories.',
    readOnly: false,
    writeOnly: true,
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the category.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color of the category.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon of the category.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'AdditionalTransactionInformationCategoryUserDefined' })

export type AdditionalTransactionInformationCategoryUserDefined = Schema.Schema.Type<
  typeof AdditionalTransactionInformationCategoryUserDefinedSchema
>

export const BunqIdSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'An integer ID of an object. Unique per object type.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqId' })

export type BunqId = Schema.Schema.Type<typeof BunqIdSchema>

export const AdditionalTransactionInformationCategoryUserDefinedCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AdditionalTransactionInformationCategoryUserDefinedCreate' })

export type AdditionalTransactionInformationCategoryUserDefinedCreate = Schema.Schema.Type<
  typeof AdditionalTransactionInformationCategoryUserDefinedCreateSchema
>

export const AddressSchema = Schema.Struct({
  street: Schema.optionalKey(
    Schema.String.annotate({ description: 'The street.', readOnly: false, writeOnly: false }),
  ),
  house_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The house number.', readOnly: false, writeOnly: false }),
  ),
  po_box: Schema.optionalKey(
    Schema.String.annotate({ description: 'The PO box.', readOnly: false, writeOnly: false }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal code.', readOnly: false, writeOnly: false }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city.', readOnly: false, writeOnly: false }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country as an ISO 3166-1 alpha-2 country code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  extra: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The apartment, building or other extra information for addresses.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  mailbox_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name on the mailbox (only used for Postal and Shipping addresses).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The province according to local standard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_user_address_updated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'To show whether user created or updated her address for app event listing.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AmountSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount formatted to two decimal places.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const AttachmentUrlSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The file type of attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL where the attachment can be downloaded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AttachmentUrl' })

export type AttachmentUrl = Schema.Schema.Type<typeof AttachmentUrlSchema>

export const AttachmentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The content type of the attachment's file.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  urls: Schema.optionalKey(
    Schema.Array(AttachmentUrlSchema).annotate({
      description: 'The URLs where the file can be downloaded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const AttachmentConversationContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'AttachmentConversationContentListing',
})

export type AttachmentConversationContentListing = Schema.Schema.Type<
  typeof AttachmentConversationContentListingSchema
>

export const AttachmentMonetaryAccountSchema = Schema.Struct({}).annotate({
  identifier: 'AttachmentMonetaryAccount',
})

export type AttachmentMonetaryAccount = Schema.Schema.Type<typeof AttachmentMonetaryAccountSchema>

export const AttachmentMonetaryAccountContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'AttachmentMonetaryAccountContentListing',
})

export type AttachmentMonetaryAccountContentListing = Schema.Schema.Type<
  typeof AttachmentMonetaryAccountContentListingSchema
>

export const AttachmentMonetaryAccountCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the attachment created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AttachmentMonetaryAccountCreate' })

export type AttachmentMonetaryAccountCreate = Schema.Schema.Type<
  typeof AttachmentMonetaryAccountCreateSchema
>

export const AttachmentMonetaryAccountPaymentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the attached Attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount this Attachment is attached from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AttachmentMonetaryAccountPayment' })

export type AttachmentMonetaryAccountPayment = Schema.Schema.Type<
  typeof AttachmentMonetaryAccountPaymentSchema
>

export const AttachmentPublicSchema = Schema.Struct({}).annotate({ identifier: 'AttachmentPublic' })

export type AttachmentPublic = Schema.Schema.Type<typeof AttachmentPublicSchema>

export const AttachmentPublicContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'AttachmentPublicContentListing',
})

export type AttachmentPublicContentListing = Schema.Schema.Type<
  typeof AttachmentPublicContentListingSchema
>

export const AttachmentPublicCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AttachmentPublicCreate' })

export type AttachmentPublicCreate = Schema.Schema.Type<typeof AttachmentPublicCreateSchema>

export const AttachmentPublicReadSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the attachment's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the attachment's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentSchema.annotate({ description: 'The attachment.', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'AttachmentPublicRead' })

export type AttachmentPublicRead = Schema.Schema.Type<typeof AttachmentPublicReadSchema>

export const AttachmentUserContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'AttachmentUserContentListing',
})

export type AttachmentUserContentListing = Schema.Schema.Type<
  typeof AttachmentUserContentListingSchema
>

export const AttachmentUserReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the attachment's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the attachment's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentSchema.annotate({ description: 'The attachment.', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'AttachmentUserRead' })

export type AttachmentUserRead = Schema.Schema.Type<typeof AttachmentUserReadSchema>

export const ImageSchema = Schema.Struct({
  attachment_public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of the public attachment containing the image.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content-type as a MIME filetype.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The image height in pixels.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The image width in pixels.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Image' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const AvatarSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of the avatar.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  anchor_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of object this avatar is anchored to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  image: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description: 'The actual image information of this avatar.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  style: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The style (if applicable) for this Avatar.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Avatar' })

export type Avatar = Schema.Schema.Type<typeof AvatarSchema>

export const AvatarCreateSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the created avatar.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AvatarCreate' })

export type AvatarCreate = Schema.Schema.Type<typeof AvatarCreateSchema>

export const AvatarReadSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the created avatar.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  image: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description: 'The content type of the image.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'AvatarRead' })

export type AvatarRead = Schema.Schema.Type<typeof AvatarReadSchema>

export const LabelUserSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of the label-user.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name to be displayed for this user, as it was given on the request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the user. 000 stands for "unknown"',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The current avatar of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current nickname of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'LabelUser' })

export type LabelUser = Schema.Schema.Type<typeof LabelUserSchema>

export const PointerSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The alias value.', readOnly: false, writeOnly: false }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The alias name.', readOnly: false, writeOnly: false }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The pointer service. Only required for external counterparties.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'Pointer' })

export type Pointer = Schema.Schema.Type<typeof PointerSchema>

export const LabelMonetaryAccountSchema = Schema.Struct({
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IBAN of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name to display with this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The avatar of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user this monetary account belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunq_me: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'Bunq.me pointer with type and value.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_light: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the monetary account is light.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  swift_bic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC used for a SWIFT payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  swift_account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number used for a SWIFT payment. May or may not be an IBAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transferwise_account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number used for a Transferwise payment. May or may not be an IBAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transferwise_bank_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The bank code used for a Transferwise payment. May or may not be a BIC.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_category_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The merchant category code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'LabelMonetaryAccount' })

export type LabelMonetaryAccount = Schema.Schema.Type<typeof LabelMonetaryAccountSchema>

export const BankSwitchServiceNetherlandsIncomingSchema = Schema.Struct({
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the monetary of this switch service.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: "The IBAN alias that's displayed for this switch service.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the switch service.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  user_alias: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user creator of this switch service.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub status of the switch service.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_start_desired: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the switch service desired to be start.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_start_actual: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the switch service actually starts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the switch service ends.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentSchema.annotate({
      description: 'Reference to the bank transfer form for this switch-service.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rejection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rejection reason enum.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rejection_reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rejection reason description to be shown to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rejection_reason_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rejection reason description to be shown to the user, translated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rejection_reason_together_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rejection reason together URL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BankSwitchServiceNetherlandsIncoming' })

export type BankSwitchServiceNetherlandsIncoming = Schema.Schema.Type<
  typeof BankSwitchServiceNetherlandsIncomingSchema
>

export const PaymentArrivalExpectedSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates when we expect the payment to arrive.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time when the payment is expected to arrive.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentArrivalExpected' })

export type PaymentArrivalExpected = Schema.Schema.Type<typeof PaymentArrivalExpectedSchema>

export const GeolocationSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The latitude for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The longitude for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  altitude: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The altitude for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  radius: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The radius for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Geolocation' })

export type Geolocation = Schema.Schema.Type<typeof GeolocationSchema>

export const RequestInquiryReferenceSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the request inquiry (batch).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryReference' })

export type RequestInquiryReference = Schema.Schema.Type<typeof RequestInquiryReferenceSchema>

export const ErrorSchema = Schema.Array(
  Schema.Struct({
    error_description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error description in English.' }),
    ),
    error_description_translated: Schema.optionalKey(
      Schema.String.annotate({
        description: "The error description translated to the user's language.",
      }),
    ),
  }),
).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const GinmonTransactionSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translated status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The final amount the user will pay or receive.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing_original: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The estimated amount the user will pay or receive.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  isin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ISIN of the security.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  external_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'External identifier of this order at Ginmon.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the event of transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'GinmonTransaction' })

export type GinmonTransaction = Schema.Schema.Type<typeof GinmonTransactionSchema>

export const PaymentSuspendedOutgoingSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the monetary account the payment was sent from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_execution: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time this payment should be executed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentSuspendedOutgoing' })

export type PaymentSuspendedOutgoing = Schema.Schema.Type<typeof PaymentSuspendedOutgoingSchema>

export const PaymentFeeSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The amount formatted to two decimal places.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice related to possible payment fee.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentFee' })

export type PaymentFee = Schema.Schema.Type<typeof PaymentFeeSchema>

type PaymentType = {
  amount?: Schema.Schema.Type<typeof AmountSchema>
  counterparty_alias?: Schema.Schema.Type<typeof LabelMonetaryAccountSchema>
  description?: string
  attachment?: readonly Schema.Schema.Type<typeof AttachmentMonetaryAccountPaymentSchema>[]
  merchant_reference?: string
  allow_bunqto?: boolean
  id?: number
  created?: string
  updated?: string
  monetary_account_id?: number
  alias?: Schema.Schema.Type<typeof LabelMonetaryAccountSchema>
  type?: string
  sub_type?: string
  payment_arrival_expected?: Schema.Schema.Type<typeof PaymentArrivalExpectedSchema>
  bunqto_status?: string
  bunqto_sub_status?: string
  bunqto_share_url?: string
  bunqto_expiry?: string
  bunqto_time_responded?: string
  batch_id?: number
  scheduled_id?: number
  address_shipping?: Schema.Schema.Type<typeof AddressSchema>
  address_billing?: Schema.Schema.Type<typeof AddressSchema>
  geolocation?: Schema.Schema.Type<typeof GeolocationSchema>
  request_reference_split_the_bill?: readonly Schema.Schema.Type<
    typeof RequestInquiryReferenceSchema
  >[]
  balance_after_mutation?: Schema.Schema.Type<typeof AmountSchema>
  payment_auto_allocate_instance?: Schema.Schema.Type<typeof PaymentAutoAllocateInstanceSchema>
  payment_suspended_outgoing?: Schema.Schema.Type<typeof PaymentSuspendedOutgoingSchema>
  payment_fee?: Schema.Schema.Type<typeof PaymentFeeSchema>
}

export const PaymentSchema: Schema.Codec<PaymentType, unknown> = Schema.Struct({
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The Attachments attached to the Payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  allow_bunqto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not sending a bunq.to payment is allowed.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_arrival_expected: Schema.optionalKey(
    PaymentArrivalExpectedSchema.annotate({
      description: 'Information about the expected arrival of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When bunq.to payment is about to expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the bunq.to payment was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentBatch if this Payment was part of one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the JobScheduled if the Payment was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'A shipping Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'A billing Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the Payment was done from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_after_mutation: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The new balance of the monetary account after the mutation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_instance: Schema.optionalKey(
    Schema.suspend(() => PaymentAutoAllocateInstanceSchema).annotate({
      description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_suspended_outgoing: Schema.optionalKey(
    PaymentSuspendedOutgoingSchema.annotate({
      description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_fee: Schema.optionalKey(
    PaymentFeeSchema.annotate({
      description: 'Incurred fee for the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Payment' })

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

type PaymentAutoAllocateInstanceType = {
  id?: number
  created?: string
  updated?: string
  payment_auto_allocate_id?: number
  status?: string
  error_message?: readonly Schema.Schema.Type<typeof ErrorSchema>[]
  payment_batch?: Schema.Schema.Type<typeof PaymentBatchSchema>
  payment_id?: number
  all_ginmon_transaction_order?: readonly Schema.Schema.Type<typeof GinmonTransactionSchema>[]
}

export const PaymentAutoAllocateInstanceSchema: Schema.Codec<
  PaymentAutoAllocateInstanceType,
  unknown
> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocateInstance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the payment auto allocate this instance belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The error message, if the payment auto allocating failed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_batch: Schema.optionalKey(
    Schema.suspend(() => PaymentBatchSchema).annotate({
      description: 'The payment batch allocating all the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the payment that triggered the allocating of the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_ginmon_transaction_order: Schema.optionalKey(
    Schema.Array(GinmonTransactionSchema).annotate({
      description: 'All Ginmon transaction orders executed with this instance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateInstance' })

export type PaymentAutoAllocateInstance = Schema.Schema.Type<
  typeof PaymentAutoAllocateInstanceSchema
>

type PaymentBatchType = { payments?: Schema.Schema.Type<typeof PaymentBatchAnchoredPaymentSchema> }

export const PaymentBatchSchema: Schema.Codec<PaymentBatchType, unknown> = Schema.Struct({
  payments: Schema.optionalKey(
    Schema.suspend(() => PaymentBatchAnchoredPaymentSchema).annotate({
      description: 'The list of mutations that were made.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentBatch' })

export type PaymentBatch = Schema.Schema.Type<typeof PaymentBatchSchema>

type PaymentBatchAnchoredPaymentType = {
  Payment?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
}

export const PaymentBatchAnchoredPaymentSchema: Schema.Codec<
  PaymentBatchAnchoredPaymentType,
  unknown
> = Schema.Struct({
  Payment: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => PaymentSchema)).annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentBatchAnchoredPayment' })

export type PaymentBatchAnchoredPayment = Schema.Schema.Type<
  typeof PaymentBatchAnchoredPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = Schema.Struct({
  bank_switch_service: Schema.optionalKey(
    BankSwitchServiceNetherlandsIncomingSchema.annotate({
      description: 'The bank switch service details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment made using bank switch service.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BankSwitchServiceNetherlandsIncomingPayment' })

export type BankSwitchServiceNetherlandsIncomingPayment = Schema.Schema.Type<
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = Schema.Struct({
  bank_switch_service: Schema.optionalKey(
    BankSwitchServiceNetherlandsIncomingSchema.annotate({
      description: 'The bank switch service details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment made using bank switch service.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BankSwitchServiceNetherlandsIncomingPaymentRead' })

export type BankSwitchServiceNetherlandsIncomingPaymentRead = Schema.Schema.Type<
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const BillingContractSubscriptionSchema = Schema.Struct({
  subscription_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the billing contract was made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the billing contract was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  subscription_type_downgrade: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription substatus.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BillingContractSubscription' })

export type BillingContractSubscription = Schema.Schema.Type<
  typeof BillingContractSubscriptionSchema
>

export const BillingContractSubscriptionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the billing contract was made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the billing contract was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  subscription_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  subscription_type_downgrade: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription substatus.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BillingContractSubscriptionListing' })

export type BillingContractSubscriptionListing = Schema.Schema.Type<
  typeof BillingContractSubscriptionListingSchema
>

export const BirdeeInvestmentPortfolioGoalSchema = Schema.Struct({
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The investment goal amount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The investment goal end time.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BirdeeInvestmentPortfolioGoal' })

export type BirdeeInvestmentPortfolioGoal = Schema.Schema.Type<
  typeof BirdeeInvestmentPortfolioGoalSchema
>

export const BirdeeInvestmentPortfolioBalanceSchema = Schema.Struct({
  amount_available: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current valuation of the portfolio, minus any amount pending withdrawal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_deposit_total: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount deposited.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_withdrawal_total: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount withdrawn.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_fee_total: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total fee amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_profit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The difference between the netto deposited amount and the current valuation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_deposit_pending: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The amount that's sent to Birdee, but pending investment on the portfolio.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_withdrawal_pending: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The amount that's sent to Birdee, but pending withdrawal.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BirdeeInvestmentPortfolioBalance' })

export type BirdeeInvestmentPortfolioBalance = Schema.Schema.Type<
  typeof BirdeeInvestmentPortfolioBalanceSchema
>

export const BirdeePortfolioAllocationSchema = Schema.Struct({
  instrument_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Currency of the instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_asset_class: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Asset Class of the instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_asset_class_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the asset class.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_isin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISIN code of the instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_region_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the geographical region covered by the instrument',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_key_information_document_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key Information Document of the instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  weight: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Weight of the financial instrument in the model portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Quantity of the financial instrument in the portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  price: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unit price of the financial instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Monetary amount of the financial instrument in the portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BirdeePortfolioAllocation' })

export type BirdeePortfolioAllocation = Schema.Schema.Type<typeof BirdeePortfolioAllocationSchema>

export const BirdeeInvestmentPortfolioSchema = Schema.Struct({
  risk_profile_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of risk profile associated with the portfolio.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  investment_theme: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The investment theme.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name associated with the investment portfolio.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  goal: Schema.optionalKey(
    BirdeeInvestmentPortfolioGoalSchema.annotate({
      description: 'The investment goal.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of the portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_strategy_change_annual_maximum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of strategy changes in a year.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_strategy_change_annual_used: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of strategy changes used.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  external_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external identifier of the portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    BirdeeInvestmentPortfolioBalanceSchema.annotate({
      description: 'The investment portfolio balance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  allocations: Schema.optionalKey(
    Schema.Array(BirdeePortfolioAllocationSchema).annotate({
      description: 'The allocations of the investment portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BirdeeInvestmentPortfolio' })

export type BirdeeInvestmentPortfolio = Schema.Schema.Type<typeof BirdeeInvestmentPortfolioSchema>

export const BunqMeMerchantAvailableSchema = Schema.Struct({
  merchant_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A merchant type supported by bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  available: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the merchant is available for the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeMerchantAvailable' })

export type BunqMeMerchantAvailable = Schema.Schema.Type<typeof BunqMeMerchantAvailableSchema>

export const BunqMeFundraiserProfileSchema = Schema.Struct({
  pointer: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentPublicSchema.annotate({
      description: 'The attachment attached to the fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invite_profile_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Provided if the user has enabled their invite link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_available: Schema.optionalKey(
    Schema.Array(BunqMeMerchantAvailableSchema).annotate({
      description: 'List of available merchants.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeFundraiserProfile' })

export type BunqMeFundraiserProfile = Schema.Schema.Type<typeof BunqMeFundraiserProfileSchema>

export const BunqMeFundraiserProfileUserListingSchema = Schema.Struct({
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the monetary account on which you want to receive bunq.me payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  owner_user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the user owning the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentPublicSchema.annotate({
      description: 'The attachment used for the background of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pointer: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeFundraiserProfileUserListing' })

export type BunqMeFundraiserProfileUserListing = Schema.Schema.Type<
  typeof BunqMeFundraiserProfileUserListingSchema
>

export const BunqMeFundraiserProfileUserReadSchema = Schema.Struct({
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the monetary account on which you want to receive bunq.me payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  owner_user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the user owning the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    AttachmentPublicSchema.annotate({
      description: 'The attachment used for the background of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pointer: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeFundraiserProfileUserRead' })

export type BunqMeFundraiserProfileUserRead = Schema.Schema.Type<
  typeof BunqMeFundraiserProfileUserReadSchema
>

export const BunqMeFundraiserResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_fundraiser_profile: Schema.optionalKey(
    BunqMeFundraiserProfileSchema.annotate({
      description: 'The bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(PaymentSchema).annotate({
      description: 'The list of payments, paid to the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeFundraiserResult' })

export type BunqMeFundraiserResult = Schema.Schema.Type<typeof BunqMeFundraiserResultSchema>

export const BunqMeFundraiserResultReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_fundraiser_profile: Schema.optionalKey(
    BunqMeFundraiserProfileSchema.annotate({
      description: 'The bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(PaymentSchema).annotate({
      description: 'The list of payments, paid to the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeFundraiserResultRead' })

export type BunqMeFundraiserResultRead = Schema.Schema.Type<typeof BunqMeFundraiserResultReadSchema>

export const BunqMeTabEntrySchema = Schema.Struct({
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested Amount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for the bunq.me. Maximum 9000 characters.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The uuid of the bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_available: Schema.optionalKey(
    Schema.Array(BunqMeMerchantAvailableSchema).annotate({
      description: 'List of available merchants.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invite_profile_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Provided if the user has enabled their invite link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabEntry' })

export type BunqMeTabEntry = Schema.Schema.Type<typeof BunqMeTabEntrySchema>

export const BunqMeTabSchema = Schema.Struct({
  bunqme_tab_entry: BunqMeTabEntrySchema.annotate({
    description: 'The bunq.me entry containing the payment information.',
    readOnly: false,
    writeOnly: false,
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The ID of the related event if the bunqMeTab made by 'split' functionality.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'BunqMeTab' })

export type BunqMeTab = Schema.Schema.Type<typeof BunqMeTabSchema>

export const BunqMeTabCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabCreate' })

export type BunqMeTabCreate = Schema.Schema.Type<typeof BunqMeTabCreateSchema>

export const BunqMeTabResultInquirySchema = Schema.Struct({
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment made for the Tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunq_me_tab_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabResultInquiry' })

export type BunqMeTabResultInquiry = Schema.Schema.Type<typeof BunqMeTabResultInquirySchema>

export const BunqMeTabListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the bunq.me expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the bunq.me was sent from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url that points to the bunq.me page.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_entry: Schema.optionalKey(
    BunqMeTabEntrySchema.annotate({
      description: 'The bunq.me entry containing the payment information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_entries: Schema.optionalKey(
    Schema.Array(BunqMeTabEntrySchema).annotate({
      description: 'The bunq.me tab entries attached to this bunq.me Tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_inquiries: Schema.optionalKey(
    Schema.Array(BunqMeTabResultInquirySchema).annotate({
      description: 'The list of bunq.me result Inquiries successfully made and paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabListing' })

export type BunqMeTabListing = Schema.Schema.Type<typeof BunqMeTabListingSchema>

export const BunqMeTabReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the bunq.me expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the bunq.me was sent from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url that points to the bunq.me page.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_entry: Schema.optionalKey(
    BunqMeTabEntrySchema.annotate({
      description: 'The bunq.me entry containing the payment information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_entries: Schema.optionalKey(
    Schema.Array(BunqMeTabEntrySchema).annotate({
      description: 'The bunq.me tab entries attached to this bunq.me Tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_inquiries: Schema.optionalKey(
    Schema.Array(BunqMeTabResultInquirySchema).annotate({
      description: 'The list of bunq.me result Inquiries successfully made and paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabRead' })

export type BunqMeTabRead = Schema.Schema.Type<typeof BunqMeTabReadSchema>

export const BunqMeTabResultResponseSchema = Schema.Struct({
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment made for the bunq.me tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabResultResponse' })

export type BunqMeTabResultResponse = Schema.Schema.Type<typeof BunqMeTabResultResponseSchema>

export const BunqMeTabResultResponseReadSchema = Schema.Struct({
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment made for the bunq.me tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabResultResponseRead' })

export type BunqMeTabResultResponseRead = Schema.Schema.Type<
  typeof BunqMeTabResultResponseReadSchema
>

export const BunqMeTabUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'BunqMeTabUpdate' })

export type BunqMeTabUpdate = Schema.Schema.Type<typeof BunqMeTabUpdateSchema>

export const CardCountryPermissionSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country to allow transactions in (e.g. NL, DE).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expiry time of this rule.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the card country permission entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardCountryPermission' })

export type CardCountryPermission = Schema.Schema.Type<typeof CardCountryPermissionSchema>

export const CardPinAssignmentSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'PIN type. Can be PRIMARY, SECONDARY or TERTIARY',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Routing type.', readOnly: false, writeOnly: false }),
  ),
  pin_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The 4 digit PIN to be assigned to this account.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the monetary account to assign to this pin for the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the card pin assignment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardPinAssignment' })

export type CardPinAssignment = Schema.Schema.Type<typeof CardPinAssignmentSchema>

export const CardPrimaryAccountNumberSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID for this Virtual PAN.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this PAN.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status for this PAN, only for Online Cards.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the monetary account to assign to this PAN, only for Online Cards.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID for this Virtual PAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  four_digit: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last four digits of the PAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the PAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardPrimaryAccountNumber' })

export type CardPrimaryAccountNumber = Schema.Schema.Type<typeof CardPrimaryAccountNumberSchema>

export const CardSchema = Schema.Struct({
  pin_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The plaintext pin code. Requests require encryption to be enabled.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  activation_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  order_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  card_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The spending limit for the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  card_limit_atm: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The ATM spending limit for the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  country_permission: Schema.optionalKey(
    Schema.Array(CardCountryPermissionSchema).annotate({
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  primary_account_numbers: Schema.optionalKey(
    Schema.Array(CardPrimaryAccountNumberSchema).annotate({
      description: 'Array of PANs and their attributes.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id_fallback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name as it will be on the card.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line of text on the card',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  cancellation_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason for card cancellation.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'Card' })

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardBatchEntrySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the card that needs to be updated.',
    readOnly: false,
    writeOnly: true,
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  card_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The spending limit for the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  card_limit_atm: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The ATM spending limit for the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  country_permission: Schema.optionalKey(
    Schema.Array(CardCountryPermissionSchema).annotate({
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  monetary_account_id_fallback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'CardBatchEntry' })

export type CardBatchEntry = Schema.Schema.Type<typeof CardBatchEntrySchema>

export const CardBatchSchema = Schema.Struct({
  cards: Schema.Array(CardBatchEntrySchema).annotate({
    description: 'The cards that need to be updated.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'CardBatch' })

export type CardBatch = Schema.Schema.Type<typeof CardBatchSchema>

export const CardBatchCreateSchema = Schema.Struct({
  updated_card_ids: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the cards that have been updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardBatchCreate' })

export type CardBatchCreate = Schema.Schema.Type<typeof CardBatchCreateSchema>

export const CardBatchReplaceEntrySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the card that needs to be replaced.',
    readOnly: false,
    writeOnly: true,
  }),
  name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line on the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'CardBatchReplaceEntry' })

export type CardBatchReplaceEntry = Schema.Schema.Type<typeof CardBatchReplaceEntrySchema>

export const CardBatchReplaceSchema = Schema.Struct({
  cards: Schema.Array(CardBatchReplaceEntrySchema).annotate({
    description: 'The cards that need to be replaced.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'CardBatchReplace' })

export type CardBatchReplace = Schema.Schema.Type<typeof CardBatchReplaceSchema>

export const CardBatchReplaceCreateSchema = Schema.Struct({
  updated_card_ids: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the cards that have been replaced.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardBatchReplaceCreate' })

export type CardBatchReplaceCreate = Schema.Schema.Type<typeof CardBatchReplaceCreateSchema>

export const CardCreditSchema = Schema.Struct({
  first_line: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  second_line: Schema.String.annotate({
    description:
      'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
    readOnly: false,
    writeOnly: true,
  }),
  name_on_card: Schema.String.annotate({
    description:
      "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
    readOnly: false,
    writeOnly: true,
  }),
  preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name that can be put on the card.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  alias: Schema.optionalKey(
    PointerSchema.annotate({
      description:
        'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  type: Schema.String.annotate({
    description: 'The type of card to order. Can be MASTERCARD.',
    readOnly: false,
    writeOnly: true,
  }),
  product_type: Schema.String.annotate({
    description: 'The product type of the card to order.',
    readOnly: false,
    writeOnly: true,
  }),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  monetary_account_id_fallback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  order_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'CardCredit' })

export type CardCredit = Schema.Schema.Type<typeof CardCreditSchema>

export const CardCreditCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardCreditCreate' })

export type CardCreditCreate = Schema.Schema.Type<typeof CardCreditCreateSchema>

export const CardDebitSchema = Schema.Struct({
  second_line: Schema.String.annotate({
    description:
      'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
    readOnly: false,
    writeOnly: true,
  }),
  name_on_card: Schema.String.annotate({
    description:
      "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
    readOnly: false,
    writeOnly: true,
  }),
  preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name that can be put on the card.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  alias: Schema.optionalKey(
    PointerSchema.annotate({
      description:
        'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  type: Schema.String.annotate({
    description: 'The type of card to order. Can be MAESTRO or MASTERCARD.',
    readOnly: false,
    writeOnly: true,
  }),
  product_type: Schema.String.annotate({
    description: 'The product type of the card to order.',
    readOnly: false,
    writeOnly: true,
  }),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  monetary_account_id_fallback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  order_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'CardDebit' })

export type CardDebit = Schema.Schema.Type<typeof CardDebitSchema>

export const CardDebitCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardDebitCreate' })

export type CardDebitCreate = Schema.Schema.Type<typeof CardDebitCreateSchema>

export const CardGeneratedCvc2Schema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardGeneratedCvc2' })

export type CardGeneratedCvc2 = Schema.Schema.Type<typeof CardGeneratedCvc2Schema>

export const CardGeneratedCvc2CreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardGeneratedCvc2Create' })

export type CardGeneratedCvc2Create = Schema.Schema.Type<typeof CardGeneratedCvc2CreateSchema>

export const CardGeneratedCvc2ListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the cvc code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the cvc code's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the cvc code's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cvc2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cvc2 code.', readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expiry time of the cvc2.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardGeneratedCvc2Listing' })

export type CardGeneratedCvc2Listing = Schema.Schema.Type<typeof CardGeneratedCvc2ListingSchema>

export const CardGeneratedCvc2ReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the cvc code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the cvc code's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the cvc code's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cvc2: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cvc2 code.', readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expiry time of the cvc2.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardGeneratedCvc2Read' })

export type CardGeneratedCvc2Read = Schema.Schema.Type<typeof CardGeneratedCvc2ReadSchema>

export const CardGeneratedCvc2UpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardGeneratedCvc2Update' })

export type CardGeneratedCvc2Update = Schema.Schema.Type<typeof CardGeneratedCvc2UpdateSchema>

export const IssuerSchema = Schema.Struct({
  bic: Schema.optionalKey(
    Schema.String.annotate({ description: 'The BIC code.', readOnly: false, writeOnly: false }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the bank.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Issuer' })

export type Issuer = Schema.Schema.Type<typeof IssuerSchema>

export const MonetaryAccountProfileFillSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the profile.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  balance_preferred: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The goal balance.', readOnly: false, writeOnly: false }),
  ),
  balance_threshold_low: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The low threshold balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    IssuerSchema.annotate({
      description: 'The bank the fill is supposed to happen from, with BIC and bank name.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountProfileFill' })

export type MonetaryAccountProfileFill = Schema.Schema.Type<typeof MonetaryAccountProfileFillSchema>

export const MonetaryAccountProfileDrainSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the profile.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  balance_preferred: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The goal balance.', readOnly: false, writeOnly: false }),
  ),
  balance_threshold_high: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The high threshold balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  savings_account_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The savings monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountProfileDrain' })

export type MonetaryAccountProfileDrain = Schema.Schema.Type<
  typeof MonetaryAccountProfileDrainSchema
>

export const MonetaryAccountProfileSchema = Schema.Struct({
  profile_fill: Schema.optionalKey(
    MonetaryAccountProfileFillSchema.annotate({
      description: 'The profile settings for triggering the fill of a monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  profile_drain: Schema.optionalKey(
    MonetaryAccountProfileDrainSchema.annotate({
      description: 'The profile settings for moving excesses to a savings account',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountProfile' })

export type MonetaryAccountProfile = Schema.Schema.Type<typeof MonetaryAccountProfileSchema>

export const MonetaryAccountSettingSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color chosen for the MonetaryAccount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon chosen for the MonetaryAccount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  default_avatar_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  restriction_chat: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sdd_expiration_action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSetting' })

export type MonetaryAccountSetting = Schema.Schema.Type<typeof MonetaryAccountSettingSchema>

export const MonetaryAccountBudgetSchema = Schema.Struct({
  all_category: Schema.Array(Schema.String).annotate({
    description: 'DEPRECATED. The list of categories on which the user wants to set the budget.',
    readOnly: false,
    writeOnly: true,
  }),
  amount: AmountSchema.annotate({
    description: 'DEPRECATED. The amount for the budget.',
    readOnly: false,
    writeOnly: true,
  }),
  recurrence_type: Schema.String.annotate({
    description: 'DEPRECATED. The recurrence type for the automatic top-up.',
    readOnly: false,
    writeOnly: true,
  }),
  monetary_account_source_funding_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "DEPRECATED. The monetary account's ID from/to which the missing/exceeding funds will be transferred.",
    readOnly: false,
    writeOnly: true,
  }),
  payment_day_of_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'DEPRECATED. The day of the month for the automatic top-up.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountBudget' })

export type MonetaryAccountBudget = Schema.Schema.Type<typeof MonetaryAccountBudgetSchema>

export const ShareDetailPaymentSchema = Schema.Struct({
  make_payments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to make payments from the shared account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  make_draft_payments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to make draft payments from the shared account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_balance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, the invited user will be able to view the account balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_old_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to view events from before the share was active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_new_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareDetailPayment' })

export type ShareDetailPayment = Schema.Schema.Type<typeof ShareDetailPaymentSchema>

export const ShareDetailReadOnlySchema = Schema.Struct({
  view_balance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, the invited user will be able to view the account balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_old_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to view events from before the share was active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_new_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareDetailReadOnly' })

export type ShareDetailReadOnly = Schema.Schema.Type<typeof ShareDetailReadOnlySchema>

export const ShareDetailDraftPaymentSchema = Schema.Struct({
  make_draft_payments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to make draft payments from the shared account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_balance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, the invited user will be able to view the account balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_old_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to view events from before the share was active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_new_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareDetailDraftPayment' })

export type ShareDetailDraftPayment = Schema.Schema.Type<typeof ShareDetailDraftPaymentSchema>

export const ShareDetailSchema = Schema.Struct({
  payment: Schema.optionalKey(
    ShareDetailPaymentSchema.annotate({
      description:
        "The share details for a payment share. In the response 'payment' is replaced by 'ShareDetailPayment'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  read_only: Schema.optionalKey(
    ShareDetailReadOnlySchema.annotate({
      description:
        "The share details for viewing a share. In the response 'read_only' is replaced by 'ShareDetailReadOnly'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  draft_payment: Schema.optionalKey(
    ShareDetailDraftPaymentSchema.annotate({
      description:
        "The share details for a draft payment share. In the response 'draft_payment' is replaced by 'ShareDetailDraftPayment'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareDetail' })

export type ShareDetail = Schema.Schema.Type<typeof ShareDetailSchema>

export const CompanyEmployeeSettingAdyenCardTransactionSchema = Schema.Struct({
  pointer_counter_user: PointerSchema.annotate({
    description: 'The pointer to the employee for which you want to create a card.',
    readOnly: false,
    writeOnly: true,
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether the user is allowed to use Tap to Pay.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_payout_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the monetary account where Tap to Pay transactions should be paid out to.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CompanyEmployeeSettingAdyenCardTransaction' })

export type CompanyEmployeeSettingAdyenCardTransaction = Schema.Schema.Type<
  typeof CompanyEmployeeSettingAdyenCardTransactionSchema
>

export const CompanyEmployeeCardSchema = Schema.Struct({
  pointer_counter_user: PointerSchema.annotate({
    description: 'The pointer to the employee for which you want to create a card.',
    readOnly: false,
    writeOnly: true,
  }),
  pointer_monetary_account: PointerSchema.annotate({
    description:
      'The pointer to the monetary account that will be connected at first with the card.',
    readOnly: false,
    writeOnly: true,
  }),
  type: Schema.String.annotate({
    description: 'The type of card to order.',
    readOnly: false,
    writeOnly: true,
  }),
  product_type: Schema.String.annotate({
    description: 'The product type of the card to order.',
    readOnly: false,
    writeOnly: true,
  }),
  company_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the company that should be displayed on the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  employee_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the employee that should be displayed on the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  employee_preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name as it will be on the card.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  amount_limit_monthly: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly spending limit for this employee on the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the employee card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  card: Schema.optionalKey(
    CardSchema.annotate({ description: 'The actual card.', readOnly: true, writeOnly: false }),
  ),
  amount_spent_monthly: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly spend for this employee on the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_company_employee_card_receipt_pending: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of transactions that still need a receipt.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CompanyEmployeeCard' })

export type CompanyEmployeeCard = Schema.Schema.Type<typeof CompanyEmployeeCardSchema>

export const RelationUserSchema = Schema.Struct({
  user_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's ID.", readOnly: true, writeOnly: false }),
  ),
  counter_user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The counter user's ID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: "The user's label.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_label_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: "The counter user's label.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relationship: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The requested relation type.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The request's status, only for UPDATE.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account status of a user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_user_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account status of a user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  company_employee_setting_adyen_card_transaction: Schema.optionalKey(
    CompanyEmployeeSettingAdyenCardTransactionSchema.annotate({
      description: 'Tap to Pay settings for the company employee.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_company_employee_card: Schema.optionalKey(
    Schema.Array(CompanyEmployeeCardSchema).annotate({
      description: 'Cards accessible by the company employee',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RelationUser' })

export type RelationUser = Schema.Schema.Type<typeof RelationUserSchema>

export const ShareInviteMonetaryAccountResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the ShareInviteBankResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the ShareInviteBankResponse creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the ShareInviteBankResponse last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account and user who created the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_cancelled: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who cancelled the share if it has been revoked or rejected.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the draft share invite bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share_detail: Schema.optionalKey(
    ShareDetailSchema.annotate({
      description: 'The share details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  access_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: Schema.optionalKey(
    RelationUserSchema.annotate({
      description: 'All of the relation users towards this MA.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The share type, either STANDARD or MUTUAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expiration date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of this share. It is basically the monetary account description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountResponse' })

export type ShareInviteMonetaryAccountResponse = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountResponseSchema
>

export const FulfillmentSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of the information fulfillment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason why this fulfillment is requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translated reason why this fulfillment is requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status of this fulfillment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_mandatory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time when the information fulfillment becomes mandatory.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user id this fulfillment is required for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_status_allowed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The allowed statusses for this fulfillment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Fulfillment' })

export type Fulfillment = Schema.Schema.Type<typeof FulfillmentSchema>

export const CoOwnerSchema = Schema.Struct({
  alias: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The Alias of the co-owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Can be: ACCEPTED, REJECTED, PENDING or REVOKED',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CoOwner' })

export type CoOwner = Schema.Schema.Type<typeof CoOwnerSchema>

export const CoOwnerInviteResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The status of the invite. Can be PENDING, REVOKED (the user deletes the share inquiry before it's accepted) or ACCEPTED",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account and user who get the invite for the joint account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account and user who created the joint account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the monetaryAccount',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The extension type of the monetaryAccount',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  freeze_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The freeze_status of the invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_freeze_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user that froze the coowner invite (if frozen).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CoOwnerInviteResponse' })

export type CoOwnerInviteResponse = Schema.Schema.Type<typeof CoOwnerInviteResponseSchema>

export const OpenBankingProviderBankSchema = Schema.Struct({
  account_information_service_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether we support Open Banking budgeting using the bank provider.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  payment_information_service_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether we support top ups using the bank provider.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the bank provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  aiia_provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external identifier for this bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of provider',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_payment_method_allowed_sepa: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All payment methods allowed for Sepa payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_payment_method_allowed_domestic: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All payment methods allowed for Domestic payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  audience_business_status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether business banking is supported by the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  audience_private_status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether personal banking is supported by the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The avatar of the bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OpenBankingProviderBank' })

export type OpenBankingProviderBank = Schema.Schema.Type<typeof OpenBankingProviderBankSchema>

export const OpenBankingAccountSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of this account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The iban of this account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_synced_last: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp of the last time the account was synced with our open banking partner.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  provider_bank: Schema.optionalKey(
    OpenBankingProviderBankSchema.annotate({
      description: 'The bank provider the account comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_booked: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The booked balance of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_available: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The available balance of the account, if provided by the other bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OpenBankingAccount' })

export type OpenBankingAccount = Schema.Schema.Type<typeof OpenBankingAccountSchema>

export const MonetaryAccountLightSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountLight. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountLight. Defaults to 1000 EUR. Currency must match the MonetaryAccountLight's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountLight.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountLight.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountLight's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountLight's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountLight's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_maximum: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum balance Amount of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget_month_used: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the monthly budget used.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget_month_maximum: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount of the monthly budget.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget_year_used: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the yearly budget used.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget_year_maximum: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount of the yearly budget.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget_withdrawal_year_used: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the yearly withdrawal budget used.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget_withdrawal_year_maximum: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount of the yearly withdrawal budget.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountLight' })

export type MonetaryAccountLight = Schema.Schema.Type<typeof MonetaryAccountLightSchema>

export const MonetaryAccountBankSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountBank.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountBank.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  country_iban: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the monetary account IBAN.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountBank's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountBank's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountBank's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountBank' })

export type MonetaryAccountBank = Schema.Schema.Type<typeof MonetaryAccountBankSchema>

export const MonetaryAccountExternalSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external service the Monetary Account is connected with.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountExternal.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternal's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternal's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountExternal's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  open_banking_account: Schema.optionalKey(
    OpenBankingAccountSchema.annotate({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternal' })

export type MonetaryAccountExternal = Schema.Schema.Type<typeof MonetaryAccountExternalSchema>

export const MonetaryAccountInvestmentSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  provider: Schema.String.annotate({
    description: 'The provider of the investment service.',
    readOnly: false,
    writeOnly: true,
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountInvestment. Defaults to 1000 EUR. Currency must match the MonetaryAccountInvestment's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountInvestment.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountInvestment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  birdee_investment_portfolio: Schema.optionalKey(
    BirdeeInvestmentPortfolioSchema.annotate({
      description: 'The Birdee investment portfolio.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  monetary_account_deposit_initial_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the MA to be used for the initial deposit to the investment account.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  amount_deposit_initial: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount to be transferred to the investment account as the initial deposit.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountInvestment's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountInvestment's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountInvestment's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountInvestment' })

export type MonetaryAccountInvestment = Schema.Schema.Type<typeof MonetaryAccountInvestmentSchema>

export const MonetaryAccountJointSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountJoint.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountJoint.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountJoint's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountJoint's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountJoint's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountJoint' })

export type MonetaryAccountJoint = Schema.Schema.Type<typeof MonetaryAccountJointSchema>

export const MonetaryAccountSavingsSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountSavings.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  savings_goal: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Savings Goal set for this MonetaryAccountSavings.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal_progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_payment_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of payments that can be made from this savings account',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSavings' })

export type MonetaryAccountSavings = Schema.Schema.Type<typeof MonetaryAccountSavingsSchema>

export const MonetaryAccountSwitchServiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the monetary account's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for the bank account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-status of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSwitchService' })

export type MonetaryAccountSwitchService = Schema.Schema.Type<
  typeof MonetaryAccountSwitchServiceSchema
>

export const MonetaryAccountExternalSavingsSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  service: Schema.String.annotate({
    description: 'The service the MonetaryAccountExternalSavings is connected with.',
    readOnly: false,
    writeOnly: true,
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountExternalSavings.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  savings_goal: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountExternalSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal_progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_payment_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of payments that can be made from this savings account',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalSavings' })

export type MonetaryAccountExternalSavings = Schema.Schema.Type<
  typeof MonetaryAccountExternalSavingsSchema
>

export const MonetaryAccountCardSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountCard's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountCard's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The daily spending limit Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_real: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current real balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountCard's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountCard' })

export type MonetaryAccountCard = Schema.Schema.Type<typeof MonetaryAccountCardSchema>

export const MonetaryAccountSchema = Schema.Struct({
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases for the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance amount of the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    Schema.Array(MonetaryAccountProfileSchema).annotate({
      description: 'The profiles of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  budget: Schema.optionalKey(
    Schema.Array(MonetaryAccountBudgetSchema).annotate({
      description: 'The budgets of the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reason for voluntarily cancelling (closing) the MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccount. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share: Schema.optionalKey(
    ShareInviteMonetaryAccountResponseSchema.annotate({
      description:
        'The ShareInviteBankResponse when the MonetaryAccount is accessed by the User via a share/connect.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  fulfillments: Schema.optionalKey(
    Schema.Array(FulfillmentSchema).annotate({
      description: 'The fulfillments for this MonetaryAccount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: Schema.optionalKey(
    RelationUserSchema.annotate({
      description:
        'The RelationUser when the MonetaryAccount is accessed by the User via a share/connect.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  co_owner_invite: Schema.optionalKey(
    CoOwnerInviteResponseSchema.annotate({
      description:
        'The CoOwnerInvite when the MonetaryAccount is accessed by the User via a CoOwnerInvite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  open_banking_account: Schema.optionalKey(
    OpenBankingAccountSchema.annotate({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  birdee_investment_portfolio: Schema.optionalKey(
    BirdeeInvestmentPortfolioSchema.annotate({
      description: 'The Birdee investment portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountLight: Schema.optionalKey(
    MonetaryAccountLightSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountBank: Schema.optionalKey(
    MonetaryAccountBankSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountExternal: Schema.optionalKey(
    MonetaryAccountExternalSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountInvestment: Schema.optionalKey(
    MonetaryAccountInvestmentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountJoint: Schema.optionalKey(
    MonetaryAccountJointSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountSavings: Schema.optionalKey(
    MonetaryAccountSavingsSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountSwitchService: Schema.optionalKey(
    MonetaryAccountSwitchServiceSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountExternalSavings: Schema.optionalKey(
    MonetaryAccountExternalSavingsSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountCard: Schema.optionalKey(
    MonetaryAccountCardSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'MonetaryAccount' })

export type MonetaryAccount = Schema.Schema.Type<typeof MonetaryAccountSchema>

export const CardReplacementSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the CardReplacement.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  address_main: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The user's main address.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  address_postal: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The user's postal address.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The original card that belongs to the CardReplacement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_new_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The new card that replaces the original card in the CardReplacement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardReplacement' })

export type CardReplacement = Schema.Schema.Type<typeof CardReplacementSchema>

export const CardListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the card's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the card's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'DEPRECATED. ID of the user who is owner of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_owner_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the user who is owner of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_holder_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the user who is holder of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product sub-type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  first_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first line of text on the card',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line of text on the card',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-status of the card. Can be NONE or REPLACED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expiry date of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's name on the card.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name on the card.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  primary_account_numbers: Schema.optionalKey(
    Schema.Array(CardPrimaryAccountNumberSchema).annotate({
      description: 'Array of PANs and their attributes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_account_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment account reference number associated with the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_limit_atm: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The ATM spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country_permission: Schema.optionalKey(
    Schema.Array(CardCountryPermissionSchema).annotate({
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account_ordered: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The monetary account this card was ordered on and the label user that owns the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account_current: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The monetary account that this card is currently linked to and the label user viewing it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account: Schema.optionalKey(
    MonetaryAccountSchema.annotate({
      description: 'Current monetary account (only for prepaid credit cards).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id_fallback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country that is domestic to the card. Defaults to country of residence of user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_shipment_tracking_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A tracking link provided by our shipment provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_card_eligible_for_free_replacement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this card is eligible for a free replacement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_replacement: Schema.optionalKey(
    CardReplacementSchema.annotate({
      description: 'The card replacement for this card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_generated_cvc2: Schema.optionalKey(
    CardGeneratedCvc2Schema.annotate({
      description: 'The generated CVC2 code for this card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_limited_edition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this card is a limited edition metal card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_metal_member_since_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date for the member since field on the black metal card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  company_employee_card: Schema.optionalKey(
    CompanyEmployeeCardSchema.annotate({
      description: 'Details of this card belonging to a company, if applicable.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardListing' })

export type CardListing = Schema.Schema.Type<typeof CardListingSchema>

export const CardNameListingSchema = Schema.Struct({
  possible_card_name_array: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "All possible variations (of suitable length) of user's legal name for the debit card.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardNameListing' })

export type CardNameListing = Schema.Schema.Type<typeof CardNameListingSchema>

export const CardReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the card's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the card's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'DEPRECATED. ID of the user who is owner of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_owner_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the user who is owner of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_holder_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the user who is holder of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The product sub-type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  first_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first line of text on the card',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line of text on the card',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub-status of the card. Can be NONE or REPLACED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Expiry date of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's name on the card.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name on the card.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  primary_account_numbers: Schema.optionalKey(
    Schema.Array(CardPrimaryAccountNumberSchema).annotate({
      description: 'Array of PANs and their attributes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_account_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment account reference number associated with the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_limit_atm: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The ATM spending limit for the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country_permission: Schema.optionalKey(
    Schema.Array(CardCountryPermissionSchema).annotate({
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account_ordered: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The monetary account this card was ordered on and the label user that owns the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account_current: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The monetary account that this card is currently linked to and the label user viewing it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account: Schema.optionalKey(
    MonetaryAccountSchema.annotate({
      description: 'Current monetary account (only for prepaid credit cards).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id_fallback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country that is domestic to the card. Defaults to country of residence of user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_shipment_tracking_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A tracking link provided by our shipment provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_card_eligible_for_free_replacement: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this card is eligible for a free replacement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_replacement: Schema.optionalKey(
    CardReplacementSchema.annotate({
      description: 'The card replacement for this card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_generated_cvc2: Schema.optionalKey(
    CardGeneratedCvc2Schema.annotate({
      description: 'The generated CVC2 code for this card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_limited_edition: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this card is a limited edition metal card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_metal_member_since_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date for the member since field on the black metal card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  company_employee_card: Schema.optionalKey(
    CompanyEmployeeCardSchema.annotate({
      description: 'Details of this card belonging to a company, if applicable.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardRead' })

export type CardRead = Schema.Schema.Type<typeof CardReadSchema>

export const CardReplaceSchema = Schema.Struct({
  name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  preferred_name_on_card: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's preferred name that can be put on the card.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  pin_code_assignment: Schema.optionalKey(
    Schema.Array(CardPinAssignmentSchema).annotate({
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line on the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'CardReplace' })

export type CardReplace = Schema.Schema.Type<typeof CardReplaceSchema>

export const CardReplaceCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardReplaceCreate' })

export type CardReplaceCreate = Schema.Schema.Type<typeof CardReplaceCreateSchema>

export const CardUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CardUpdate' })

export type CardUpdate = Schema.Schema.Type<typeof CardUpdateSchema>

export const PartnerPromotionCashbackSchema = Schema.Struct({
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public UUID of the cashback promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the cashback promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  promotion_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The promotion code used in signup to indicate the partner that referred the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_cashback_per_transaction_maximum: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The amount of cashback per transaction, will not be higher than the amount of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_transaction_maximum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of transactions that can be made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_transaction_minimum: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The minimum amount of a transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url_together: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to the Together page with FAQs about this promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  deeplink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The deeplink to the cashback promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  partner_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the partner.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  partner_avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The avatar of the partner.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  promotion_title_short: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The short title of the promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  promotion_title_long: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The long title of the promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  promotion_description: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The description of the promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PartnerPromotionCashback' })

export type PartnerPromotionCashback = Schema.Schema.Type<typeof PartnerPromotionCashbackSchema>

export const UserPartnerPromotionCashbackSchema = Schema.Struct({
  promotion_code: Schema.String.annotate({
    description:
      'The promotion code used in signup to indicate the partner that referred the user.',
    readOnly: false,
    writeOnly: true,
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the user partner promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_transaction_remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of transactions that are still eligible for this promotion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  partner_promotion: Schema.optionalKey(
    PartnerPromotionCashbackSchema.annotate({
      description: 'The promotion that the user signed up with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserPartnerPromotionCashback' })

export type UserPartnerPromotionCashback = Schema.Schema.Type<
  typeof UserPartnerPromotionCashbackSchema
>

export const CashbackPayoutItemSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the cashback payout item.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of cashback earned.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate_applied: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cashback rate.', readOnly: true, writeOnly: false }),
  ),
  transaction_category: Schema.optionalKey(
    AdditionalTransactionInformationCategorySchema.annotate({
      description: 'The transaction category that this cashback is for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_partner_promotion: Schema.optionalKey(
    UserPartnerPromotionCashbackSchema.annotate({
      description: 'The partner promotion that this cashback is for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CashbackPayoutItem' })

export type CashbackPayoutItem = Schema.Schema.Type<typeof CashbackPayoutItemSchema>

export const CertificateSchema = Schema.Struct({
  certificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A single certificate in the chain in .PEM format.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Certificate' })

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const CertificatePinnedSchema = Schema.Struct({
  certificate_chain: Schema.Array(CertificateSchema).annotate({
    description: 'The certificate chain in .PEM format.',
    readOnly: false,
    writeOnly: false,
  }),
}).annotate({ identifier: 'CertificatePinned' })

export type CertificatePinned = Schema.Schema.Type<typeof CertificatePinnedSchema>

export const CertificatePinnedCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id generated for the pinned certificate chain.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CertificatePinnedCreate' })

export type CertificatePinnedCreate = Schema.Schema.Type<typeof CertificatePinnedCreateSchema>

export const CertificatePinnedDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'CertificatePinnedDelete',
})

export type CertificatePinnedDelete = Schema.Schema.Type<typeof CertificatePinnedDeleteSchema>

export const CertificatePinnedListingSchema = Schema.Struct({
  certificate_chain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The certificate chain in .PEM format. Certificates are glued with newline characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id generated for the pinned certificate chain.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CertificatePinnedListing' })

export type CertificatePinnedListing = Schema.Schema.Type<typeof CertificatePinnedListingSchema>

export const CertificatePinnedReadSchema = Schema.Struct({
  certificate_chain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The certificate chain in .PEM format. Certificates are glued with newline characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id generated for the pinned certificate chain.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CertificatePinnedRead' })

export type CertificatePinnedRead = Schema.Schema.Type<typeof CertificatePinnedReadSchema>

export const UboSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the ultimate beneficiary owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date of birth of the ultimate beneficiary owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The nationality of the ultimate beneficiary owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Ubo' })

export type Ubo = Schema.Schema.Type<typeof UboSchema>

export const CompanyVatNumberSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The VAT identification number type.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the VAT identification number.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The VAT identification number number.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CompanyVatNumber' })

export type CompanyVatNumber = Schema.Schema.Type<typeof CompanyVatNumberSchema>

export const CompanySchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The company name.',
    readOnly: false,
    writeOnly: true,
  }),
  address_main: AddressSchema.annotate({
    description: "The company's main address.",
    readOnly: false,
    writeOnly: true,
  }),
  address_postal: AddressSchema.annotate({
    description: "The company's postal address.",
    readOnly: false,
    writeOnly: true,
  }),
  country: Schema.String.annotate({
    description: 'The country where the company is registered.',
    readOnly: false,
    writeOnly: true,
  }),
  ubo: Schema.optionalKey(
    Schema.Array(UboSchema).annotate({
      description:
        "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  legal_form: Schema.String.annotate({
    description: "The company's legal form.",
    readOnly: false,
    writeOnly: true,
  }),
  subscription_type: Schema.String.annotate({
    description: 'The subscription type for the company.',
    readOnly: false,
    writeOnly: true,
  }),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The public UUID of the company's avatar.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  vat_number: Schema.optionalKey(
    CompanyVatNumberSchema.annotate({
      description: 'DEPRECATED All the vat numbers of the company',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  vat_numbers: Schema.optionalKey(
    Schema.Array(CompanyVatNumberSchema).annotate({
      description: 'All the vat numbers of the company',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  signup_track_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of signup track the user is following.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'Company' })

export type Company = Schema.Schema.Type<typeof CompanySchema>

export const CompanyCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CompanyCreate' })

export type CompanyCreate = Schema.Schema.Type<typeof CompanyCreateSchema>

export const CompanyEmployeeCardReceiptSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the receipt.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CompanyEmployeeCardReceipt' })

export type CompanyEmployeeCardReceipt = Schema.Schema.Type<typeof CompanyEmployeeCardReceiptSchema>

export const NotificationFilterSchema = Schema.Struct({
  notification_delivery_method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  notification_target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilter' })

export type NotificationFilter = Schema.Schema.Type<typeof NotificationFilterSchema>

export const CustomerSchema = Schema.Struct({
  billing_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The primary billing account account's id.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  invoice_notification_preference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The preferred notification type for invoices.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the customer object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the customer object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Customer' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const CustomerLimitSchema = Schema.Struct({
  limit_monetary_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of monetary accounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_monetary_account_remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount of additional monetary accounts you can create.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_maestro: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of Maestro cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_mastercard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_wildcard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_wildcard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_replacement: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of free replacement cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_amount_monthly: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum amount a user is allowed to spend in a month.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  spent_amount_monthly: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount the user has spent in the last month.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CustomerLimit' })

export type CustomerLimit = Schema.Schema.Type<typeof CustomerLimitSchema>

export const TaxResidentSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the tax number.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  tax_number: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax number.', readOnly: false, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the tax number. Either CONFIRMED or UNCONFIRMED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the tax resident.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TaxResident' })

export type TaxResident = Schema.Schema.Type<typeof TaxResidentSchema>

export const UserCompanySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company name.', readOnly: false, writeOnly: false }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's public nick name.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The public UUID of the company's avatar.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  address_main: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's main address.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  address_postal: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's postal address.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country as an ISO 3166-1 alpha-2 country code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  ubo: Schema.optionalKey(
    Schema.Array(UboSchema).annotate({
      description:
        "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  legal_form: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's legal form.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The setting for the session timeout of the company in seconds.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit_without_confirmation_login: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount the company can pay in the session without asking for credentials.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the modified company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the company object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the company object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's display name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_of_business_entity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of business entity.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sector_of_industry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sector of industry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_bank_iban: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's other bank account IBAN, through which we verify it.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: "The company's avatar.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's shipping address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  version_terms_of_service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  directors: Schema.optionalKey(
    Schema.Array(LabelUserSchema).annotate({
      description: "The existing bunq aliases for the company's directors.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterSchema).annotate({
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  customer: Schema.optionalKey(
    CustomerSchema.annotate({
      description: 'The customer profile of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  customer_limit: Schema.optionalKey(
    CustomerLimitSchema.annotate({
      description: 'The customer limits of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  billing_contract: Schema.optionalKey(
    Schema.Array(BillingContractSubscriptionSchema).annotate({
      description: 'The subscription of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  deny_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user deny reason.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(RelationUserSchema).annotate({
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  tax_resident: Schema.optionalKey(
    Schema.Array(TaxResidentSchema).annotate({
      description: "The user's tax residence numbers for different countries.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserCompany' })

export type UserCompany = Schema.Schema.Type<typeof UserCompanySchema>

export const CompanyListingSchema = Schema.Struct({
  UserCompany: Schema.optionalKey(
    UserCompanySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'CompanyListing' })

export type CompanyListing = Schema.Schema.Type<typeof CompanyListingSchema>

export const CompanyReadSchema = Schema.Struct({
  UserCompany: Schema.optionalKey(
    UserCompanySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'CompanyRead' })

export type CompanyRead = Schema.Schema.Type<typeof CompanyReadSchema>

export const CompanyUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CompanyUpdate' })

export type CompanyUpdate = Schema.Schema.Type<typeof CompanyUpdateSchema>

export const ConfirmationOfFundsSchema = Schema.Struct({
  pointer_iban: PointerSchema.annotate({
    description: "The pointer (IBAN) of the account we're querying.",
    readOnly: false,
    writeOnly: true,
  }),
  amount: AmountSchema.annotate({
    description: 'The amount we want to check for.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'ConfirmationOfFunds' })

export type ConfirmationOfFunds = Schema.Schema.Type<typeof ConfirmationOfFundsSchema>

export const ConfirmationOfFundsCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ConfirmationOfFundsCreate' })

export type ConfirmationOfFundsCreate = Schema.Schema.Type<typeof ConfirmationOfFundsCreateSchema>

export const CurrencyCloudBeneficiarySchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the beneficiary.',
    readOnly: false,
    writeOnly: false,
  }),
  country: Schema.String.annotate({
    description: 'The country of the beneficiary.',
    readOnly: false,
    writeOnly: true,
  }),
  currency: Schema.String.annotate({
    description: 'The currency of the beneficiary.',
    readOnly: false,
    writeOnly: false,
  }),
  payment_type: Schema.String.annotate({
    description: 'The payment type this requirement is for.',
    readOnly: false,
    writeOnly: true,
  }),
  legal_entity_type: Schema.String.annotate({
    description: 'The legal entity type of the beneficiary.',
    readOnly: false,
    writeOnly: true,
  }),
  all_field: Schema.Array(Schema.String).annotate({
    description:
      'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'CurrencyCloudBeneficiary' })

export type CurrencyCloudBeneficiary = Schema.Schema.Type<typeof CurrencyCloudBeneficiarySchema>

export const CurrencyCloudBeneficiaryCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyCloudBeneficiaryCreate' })

export type CurrencyCloudBeneficiaryCreate = Schema.Schema.Type<
  typeof CurrencyCloudBeneficiaryCreateSchema
>

export const CurrencyCloudBeneficiaryListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the beneficiaries creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the beneficiaries last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number to display for the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  external_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external identifier of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyCloudBeneficiaryListing' })

export type CurrencyCloudBeneficiaryListing = Schema.Schema.Type<
  typeof CurrencyCloudBeneficiaryListingSchema
>

export const CurrencyCloudBeneficiaryReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the beneficiaries creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the beneficiaries last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number to display for the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  external_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external identifier of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyCloudBeneficiaryRead' })

export type CurrencyCloudBeneficiaryRead = Schema.Schema.Type<
  typeof CurrencyCloudBeneficiaryReadSchema
>

export const CurrencyCloudBeneficiaryRequirementFieldSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label to display for the field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  validation_expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expression to validate field input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  input_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of data to input. Determines the keyboard to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyCloudBeneficiaryRequirementField' })

export type CurrencyCloudBeneficiaryRequirementField = Schema.Schema.Type<
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema
>

export const CurrencyCloudBeneficiaryRequirementListingSchema = Schema.Struct({
  payment_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The payment type this requirement is for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  legal_entity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity type this requirement is for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_field: Schema.optionalKey(
    Schema.Array(CurrencyCloudBeneficiaryRequirementFieldSchema).annotate({
      description: 'The fields that are required.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyCloudBeneficiaryRequirementListing' })

export type CurrencyCloudBeneficiaryRequirementListing = Schema.Schema.Type<
  typeof CurrencyCloudBeneficiaryRequirementListingSchema
>

export const CurrencyCloudPaymentQuoteSchema = Schema.Struct({
  pointers: Schema.Array(PointerSchema).annotate({
    description: 'The points we want to know the fees for.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'CurrencyCloudPaymentQuote' })

export type CurrencyCloudPaymentQuote = Schema.Schema.Type<typeof CurrencyCloudPaymentQuoteSchema>

export const CurrencyCloudPaymentQuoteCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyCloudPaymentQuoteCreate' })

export type CurrencyCloudPaymentQuoteCreate = Schema.Schema.Type<
  typeof CurrencyCloudPaymentQuoteCreateSchema
>

export const CurrencyConversionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the conversion's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the conversion's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_delivery_expected: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expected delivery date of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the counter conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group uuid of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of this conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order type, buying or selling.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment associated with this conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversion' })

export type CurrencyConversion = Schema.Schema.Type<typeof CurrencyConversionSchema>

export const CurrencyConversionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the conversion's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the conversion's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_delivery_expected: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expected delivery date of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the counter conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group uuid of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of this conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order type, buying or selling.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment associated with this conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversionListing' })

export type CurrencyConversionListing = Schema.Schema.Type<typeof CurrencyConversionListingSchema>

export const CurrencyConversionQuoteSchema = Schema.Struct({
  amount: AmountSchema.annotate({
    description: 'The amount to convert.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_source: Schema.String.annotate({
    description: 'The currency we are converting.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_target: Schema.String.annotate({
    description: 'The currency we are converting towards.',
    readOnly: false,
    writeOnly: true,
  }),
  order_type: Schema.String.annotate({
    description: 'The type of the quote, SELL or BUY.',
    readOnly: false,
    writeOnly: true,
  }),
  counterparty_alias: PointerSchema.annotate({
    description: 'The Alias of the party we are transferring the money to.',
    readOnly: false,
    writeOnly: true,
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the quote.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversionQuote' })

export type CurrencyConversionQuote = Schema.Schema.Type<typeof CurrencyConversionQuoteSchema>

export const CurrencyConversionQuoteCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversionQuoteCreate' })

export type CurrencyConversionQuoteCreate = Schema.Schema.Type<
  typeof CurrencyConversionQuoteCreateSchema
>

export const CurrencyConversionQuoteReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the quote's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the quote's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount to convert.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount to convert to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The conversion rate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp for when this quote expires and the user should request a new one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversionQuoteRead' })

export type CurrencyConversionQuoteRead = Schema.Schema.Type<
  typeof CurrencyConversionQuoteReadSchema
>

export const CurrencyConversionQuoteUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversionQuoteUpdate' })

export type CurrencyConversionQuoteUpdate = Schema.Schema.Type<
  typeof CurrencyConversionQuoteUpdateSchema
>

export const CurrencyConversionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the conversion's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the conversion's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_delivery_expected: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expected delivery date of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the counter conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group uuid of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of this conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  order_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The order type, buying or selling.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_label_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counter monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The payment associated with this conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CurrencyConversionRead' })

export type CurrencyConversionRead = Schema.Schema.Type<typeof CurrencyConversionReadSchema>

export const CustomerLimitListingSchema = Schema.Struct({
  limit_monetary_account: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of monetary accounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_monetary_account_remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The amount of additional monetary accounts you can create.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_maestro: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of Maestro cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_mastercard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_wildcard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_wildcard: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_replacement: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The limit of free replacement cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_amount_monthly: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum amount a user is allowed to spend in a month.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  spent_amount_monthly: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount the user has spent in the last month.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'CustomerLimitListing' })

export type CustomerLimitListing = Schema.Schema.Type<typeof CustomerLimitListingSchema>

export const DeviceServerSchema = Schema.Struct({
  description: Schema.String.annotate({
    description:
      'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
    readOnly: false,
    writeOnly: false,
  }),
  secret: Schema.String.annotate({
    description: 'The API key. You can request an API key in the bunq app.',
    readOnly: false,
    writeOnly: true,
  }),
  permitted_ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'DeviceServer' })

export type DeviceServer = Schema.Schema.Type<typeof DeviceServerSchema>

export const DeviceListingSchema = Schema.Struct({
  DeviceServer: Schema.optionalKey(
    DeviceServerSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'DeviceListing' })

export type DeviceListing = Schema.Schema.Type<typeof DeviceListingSchema>

export const DeviceReadSchema = Schema.Struct({
  DeviceServer: Schema.optionalKey(
    DeviceServerSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'DeviceRead' })

export type DeviceRead = Schema.Schema.Type<typeof DeviceReadSchema>

export const DeviceServerCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the DeviceServer as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DeviceServerCreate' })

export type DeviceServerCreate = Schema.Schema.Type<typeof DeviceServerCreateSchema>

export const DeviceServerListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the DeviceServer as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the DeviceServer's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the DeviceServer's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ip address which was used to create the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DeviceServerListing' })

export type DeviceServerListing = Schema.Schema.Type<typeof DeviceServerListingSchema>

export const DeviceServerReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the DeviceServer as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the DeviceServer's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the DeviceServer's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ip address which was used to create the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DeviceServerRead' })

export type DeviceServerRead = Schema.Schema.Type<typeof DeviceServerReadSchema>

export const DraftPaymentEntrySchema = Schema.Struct({
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the DraftPayment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional data to be included with the Payment specific to the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The Attachments attached to the DraftPayment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the draft payment entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the DraftPayment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the draft payment entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPaymentEntry' })

export type DraftPaymentEntry = Schema.Schema.Type<typeof DraftPaymentEntrySchema>

export const ScheduleAnchorObjectSchema = Schema.Struct({
  Payment: Schema.optionalKey(
    PaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  PaymentBatch: Schema.optionalKey(
    PaymentBatchSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'ScheduleAnchorObject' })

export type ScheduleAnchorObject = Schema.Schema.Type<typeof ScheduleAnchorObjectSchema>

export const ScheduleSchema = Schema.Struct({
  time_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule start time (UTC).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule end time (UTC).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  recurrence_unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  recurrence_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    ScheduleAnchorObjectSchema.annotate({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Schedule' })

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const DraftPaymentSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the DraftPayment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  entries: Schema.Array(DraftPaymentEntrySchema).annotate({
    description:
      'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
    readOnly: false,
    writeOnly: false,
  }),
  previous_updated_timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  number_of_required_accepts: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
    readOnly: false,
    writeOnly: true,
  }),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details when creating or updating a scheduled payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPayment' })

export type DraftPayment = Schema.Schema.Type<typeof DraftPaymentSchema>

export const DraftPaymentAnchorObjectSchema = Schema.Struct({
  Payment: Schema.optionalKey(
    PaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  PaymentBatch: Schema.optionalKey(
    PaymentBatchSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'DraftPaymentAnchorObject' })

export type DraftPaymentAnchorObject = Schema.Schema.Type<typeof DraftPaymentAnchorObjectSchema>

export const DraftPaymentCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPaymentCreate' })

export type DraftPaymentCreate = Schema.Schema.Type<typeof DraftPaymentCreateSchema>

export const DraftPaymentResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status with which was responded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user that responded to the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPaymentResponse' })

export type DraftPaymentResponse = Schema.Schema.Type<typeof DraftPaymentResponseSchema>

export const DraftPaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the DraftPayment applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the User who created the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(DraftPaymentResponseSchema).annotate({
      description: 'All responses to this draft payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(DraftPaymentEntrySchema).annotate({
      description: 'The entries in the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    DraftPaymentAnchorObjectSchema.annotate({
      description:
        'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPaymentListing' })

export type DraftPaymentListing = Schema.Schema.Type<typeof DraftPaymentListingSchema>

export const DraftPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the DraftPayment applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the User who created the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  responses: Schema.optionalKey(
    Schema.Array(DraftPaymentResponseSchema).annotate({
      description: 'All responses to this draft payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  entries: Schema.optionalKey(
    Schema.Array(DraftPaymentEntrySchema).annotate({
      description: 'The entries in the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    DraftPaymentAnchorObjectSchema.annotate({
      description:
        'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPaymentRead' })

export type DraftPaymentRead = Schema.Schema.Type<typeof DraftPaymentReadSchema>

export const DraftPaymentUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'DraftPaymentUpdate' })

export type DraftPaymentUpdate = Schema.Schema.Type<typeof DraftPaymentUpdateSchema>

export const FeatureAnnouncementSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the event overview.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event overview title of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event overview subtitle of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the feature announcement so apps can override with their own stuff if desired',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'FeatureAnnouncement' })

export type FeatureAnnouncement = Schema.Schema.Type<typeof FeatureAnnouncementSchema>

export const IdealMerchantTransactionSchema = Schema.Struct({
  amount_requested: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount of money to add.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the issuer.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this ideal merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_guaranteed: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the transaction will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Name of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_authentication_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to visit to ',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purchase_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'purchase ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'transaction ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'IdealMerchantTransaction' })

export type IdealMerchantTransaction = Schema.Schema.Type<typeof IdealMerchantTransactionSchema>

export const InvoiceItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice item.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  billing_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The billing date of the item.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The price description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translated price description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  unit_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The unit item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  unit_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The unit item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The VAT tax fraction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items priced.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceItem' })

export type InvoiceItem = Schema.Schema.Type<typeof InvoiceItemSchema>

export const InvoiceItemGroupSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the type of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translated description of the type of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instance_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The unit item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The unit item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  item: Schema.optionalKey(
    Schema.Array(InvoiceItemSchema).annotate({
      description: 'The invoice items in the group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceItemGroup' })

export type InvoiceItemGroup = Schema.Schema.Type<typeof InvoiceItemGroupSchema>

export const InvoiceSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.String.annotate({
    description: 'The description provided by the admin.',
    readOnly: false,
    writeOnly: true,
  }),
  external_url: Schema.String.annotate({
    description: 'The external url provided by the admin.',
    readOnly: false,
    writeOnly: true,
  }),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category to display to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: Schema.optionalKey(
    Schema.Array(InvoiceItemGroupSchema).annotate({
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Invoice' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const SchedulePaymentEntrySchema = Schema.Struct({
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The Attachments attached to the Payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  allow_bunqto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not sending a bunq.to payment is allowed.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentEntry' })

export type SchedulePaymentEntry = Schema.Schema.Type<typeof SchedulePaymentEntrySchema>

export const SchedulePaymentSchema = Schema.Struct({
  payment: Schema.optionalKey(
    SchedulePaymentEntrySchema.annotate({
      description: 'The payment details.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule purpose.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePayment' })

export type SchedulePayment = Schema.Schema.Type<typeof SchedulePaymentSchema>

export const SchedulePaymentBatchSchema = Schema.Struct({
  payments: Schema.optionalKey(
    Schema.Array(SchedulePaymentEntrySchema).annotate({
      description: 'The payment details.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentBatch' })

export type SchedulePaymentBatch = Schema.Schema.Type<typeof SchedulePaymentBatchSchema>

export const ScheduleInstanceAnchorObjectSchema = Schema.Struct({
  Payment: Schema.optionalKey(
    PaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  PaymentBatch: Schema.optionalKey(
    PaymentBatchSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'ScheduleInstanceAnchorObject' })

export type ScheduleInstanceAnchorObject = Schema.Schema.Type<
  typeof ScheduleInstanceAnchorObjectSchema
>

export const ScheduleInstanceSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  time_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule start time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule end time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The message when the scheduled instance has run and failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_object: Schema.optionalKey(
    ScheduleAnchorObjectSchema.annotate({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_object: Schema.optionalKey(
    ScheduleInstanceAnchorObjectSchema.annotate({
      description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ScheduleInstance' })

export type ScheduleInstance = Schema.Schema.Type<typeof ScheduleInstanceSchema>

export const LabelCardSchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public UUID.', readOnly: true, writeOnly: false }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second line on the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date this card will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The owner of this card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'LabelCard' })

export type LabelCard = Schema.Schema.Type<typeof LabelCardSchema>

export const MasterCardActionReferenceSchema = Schema.Struct({
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardActionReference' })

export type MasterCardActionReference = Schema.Schema.Type<typeof MasterCardActionReferenceSchema>

export const MasterCardActionRefundSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of this refund. Can de REFUND or CHARGEBACK',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount to refund.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category of the refund, required for chargeback.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comment about the refund.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMasterCardActionRefundSchema).annotate({
      description: 'The Attachments to attach to the refund request.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  terms_and_conditions: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the refund.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the refund's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the refund's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_mastercard_action_event: Schema.optionalKey(
    Schema.Array(MasterCardActionReferenceSchema).annotate({
      description: 'The reference to the object this refund applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mastercard_action_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of mastercard action being refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: Schema.optionalKey(
    LabelCardSchema.annotate({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time the refund will take place.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  additional_information: Schema.optionalKey(
    AdditionalInformationSchema.annotate({
      description: 'All additional information provided by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the refund's current status.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the refund's current status, translated in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_together_url: Schema.optionalKey(
    Schema.String.annotate({
      description: "Together topic concerning the refund's current status.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardActionRefund' })

export type MasterCardActionRefund = Schema.Schema.Type<typeof MasterCardActionRefundSchema>

export const PointMutationSchema = Schema.Struct({
  number_of_point: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of points earned.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PointMutation' })

export type PointMutation = Schema.Schema.Type<typeof PointMutationSchema>

export const UserBlocklistMasterCardMerchantSchema = Schema.Struct({
  merchant_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The blocklisted merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier of the merchant we are blocklisting.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  mastercard_merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The blocklisted merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  external_merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Externally provided merchant identification.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the blocklist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the the blocklist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_hash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hash of the merchant we are blocklisting.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_avatar: Schema.optionalKey(
    AvatarSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'UserBlocklistMasterCardMerchant' })

export type UserBlocklistMasterCardMerchant = Schema.Schema.Type<
  typeof UserBlocklistMasterCardMerchantSchema
>

export const MasterCardActionReportSchema = Schema.Struct({
  mastercard_action_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of mastercard action being reported.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of mastercard action being reported.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of mastercard action being reported.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reported merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardActionReport' })

export type MasterCardActionReport = Schema.Schema.Type<typeof MasterCardActionReportSchema>

export const RequestResponseSchema = Schema.Struct({
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  currency_conversion_quote_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the Request Response.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Request Response was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund_requested: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refunded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_refund_requested: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user that requested the refund.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  registration_action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the latest event for the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_preferred_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the monetary account this user prefers to pay the request from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestResponse' })

export type RequestResponse = Schema.Schema.Type<typeof RequestResponseSchema>

export const WhitelistSchema = Schema.Struct({}).annotate({ identifier: 'Whitelist' })

export type Whitelist = Schema.Schema.Type<typeof WhitelistSchema>

export const WhitelistResultViewAnchoredObjectSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  requestResponse: Schema.optionalKey(
    RequestResponseSchema.annotate({
      description: 'The RequestResponse object',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draftPayment: Schema.optionalKey(
    DraftPaymentSchema.annotate({
      description: 'The DraftPayment object',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistResultViewAnchoredObject' })

export type WhitelistResultViewAnchoredObject = Schema.Schema.Type<
  typeof WhitelistResultViewAnchoredObjectSchema
>

export const WhitelistResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the WhitelistResult.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subStatus of the WhitelistResult.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The message when the whitelist result has failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  whitelist: Schema.optionalKey(
    WhitelistSchema.annotate({
      description: 'The corresponding whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    WhitelistResultViewAnchoredObjectSchema.annotate({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistResult' })

export type WhitelistResult = Schema.Schema.Type<typeof WhitelistResultSchema>

export const TransferwiseQuoteSchema = Schema.Struct({
  currency_source: Schema.String.annotate({
    description: 'The source currency.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_target: Schema.String.annotate({
    description: 'The target currency.',
    readOnly: false,
    writeOnly: true,
  }),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The source amount.', readOnly: false, writeOnly: false }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The target amount.', readOnly: false, writeOnly: false }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the quote's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the quote's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expiration timestamp of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quote id Transferwise needs.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_fee: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The fee amount.', readOnly: true, writeOnly: false }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rate.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated delivery time.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseQuote' })

export type TransferwiseQuote = Schema.Schema.Type<typeof TransferwiseQuoteSchema>

export const TransferwiseTransferSchema = Schema.Struct({
  monetary_account_id: Schema.String.annotate({
    description: 'The id of the monetary account the payment should be made from.',
    readOnly: false,
    writeOnly: true,
  }),
  recipient_id: Schema.String.annotate({
    description: 'The id of the target account.',
    readOnly: false,
    writeOnly: true,
  }),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
  ),
  status_transferwise: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status as Transferwise reports it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_transferwise_issue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The source amount.', readOnly: true, writeOnly: false }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The target amount.', readOnly: true, writeOnly: false }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pay_in_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Pay-In reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_delivery_estimate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated delivery time.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote: Schema.optionalKey(
    TransferwiseQuoteSchema.annotate({
      description: 'The quote details used to created the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseTransfer' })

export type TransferwiseTransfer = Schema.Schema.Type<typeof TransferwiseTransferSchema>

export const ShareInviteMonetaryAccountInquirySchema = Schema.Struct({
  counter_user_alias: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user to share with.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  access_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of access that is in place.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  share_detail: Schema.optionalKey(
    ShareDetailSchema.annotate({
      description:
        'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  relationship: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  share_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: "The label of the monetary account that's being shared.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who revoked the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the share applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountInquiry' })

export type ShareInviteMonetaryAccountInquiry = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountInquirySchema
>

export const SofortMerchantTransactionSchema = Schema.Struct({
  amount_requested: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount of money to add.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the issuer.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this sofort merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_guaranteed: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_authentication_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to visit to ',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The error message of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'transaction ID' of the Sofort transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SofortMerchantTransaction' })

export type SofortMerchantTransaction = Schema.Schema.Type<typeof SofortMerchantTransactionSchema>

type EventType = {
  id?: number
  created?: string
  updated?: string
  action?: string
  user_id?: string
  monetary_account_id?: string
  object?: Schema.Schema.Type<typeof EventObjectSchema>
  status?: string
  object_data_at_event?: Schema.Schema.Type<typeof EventObjectSchema>
  is_event_latest_for_object?: boolean
  is_event_reassignable?: boolean
}

export const EventSchema: Schema.Codec<EventType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    Schema.suspend(() => EventObjectSchema).annotate({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object_data_at_event: Schema.optionalKey(
    Schema.suspend(() => EventObjectSchema).annotate({
      description:
        'Fields of the external model which we have stored so we know what they were at the time of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_event_latest_for_object: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicator whether this is the latest event for the object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_event_reassignable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicator whether this is event can be reassigned to another Monetary Account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

type EventObjectType = {
  BunqMeTab?: Schema.Schema.Type<typeof BunqMeTabSchema>
  BunqMeTabResultResponse?: Schema.Schema.Type<typeof BunqMeTabResultResponseSchema>
  BunqMeFundraiserResult?: Schema.Schema.Type<typeof BunqMeFundraiserResultSchema>
  Card?: Schema.Schema.Type<typeof CardSchema>
  CardDebit?: Schema.Schema.Type<typeof CardDebitSchema>
  DraftPayment?: Schema.Schema.Type<typeof DraftPaymentSchema>
  FeatureAnnouncement?: Schema.Schema.Type<typeof FeatureAnnouncementSchema>
  IdealMerchantTransaction?: Schema.Schema.Type<typeof IdealMerchantTransactionSchema>
  Invoice?: Schema.Schema.Type<typeof InvoiceSchema>
  ScheduledPayment?: Schema.Schema.Type<typeof SchedulePaymentSchema>
  ScheduledPaymentBatch?: Schema.Schema.Type<typeof SchedulePaymentBatchSchema>
  ScheduledInstance?: Schema.Schema.Type<typeof ScheduleInstanceSchema>
  MasterCardAction?: Schema.Schema.Type<typeof MasterCardActionSchema>
  BankSwitchServiceNetherlandsIncomingPayment?: Schema.Schema.Type<
    typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
  >
  Payment?: Schema.Schema.Type<typeof PaymentSchema>
  PaymentBatch?: Schema.Schema.Type<typeof PaymentBatchSchema>
  RequestInquiryBatch?: Schema.Schema.Type<typeof RequestInquiryBatchSchema>
  RequestInquiry?: Schema.Schema.Type<typeof RequestInquirySchema>
  RequestResponse?: Schema.Schema.Type<typeof RequestResponseSchema>
  ShareInviteBankInquiry?: Schema.Schema.Type<typeof ShareInviteMonetaryAccountInquirySchema>
  ShareInviteBankResponse?: Schema.Schema.Type<typeof ShareInviteMonetaryAccountResponseSchema>
  SofortMerchantTransaction?: Schema.Schema.Type<typeof SofortMerchantTransactionSchema>
  TransferwisePayment?: Schema.Schema.Type<typeof TransferwiseTransferSchema>
}

export const EventObjectSchema: Schema.Codec<EventObjectType, unknown> = Schema.Struct({
  BunqMeTab: Schema.optionalKey(
    BunqMeTabSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  BunqMeTabResultResponse: Schema.optionalKey(
    BunqMeTabResultResponseSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  BunqMeFundraiserResult: Schema.optionalKey(
    BunqMeFundraiserResultSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  Card: Schema.optionalKey(
    CardSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  CardDebit: Schema.optionalKey(
    CardDebitSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  DraftPayment: Schema.optionalKey(
    DraftPaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  FeatureAnnouncement: Schema.optionalKey(
    FeatureAnnouncementSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  IdealMerchantTransaction: Schema.optionalKey(
    IdealMerchantTransactionSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  Invoice: Schema.optionalKey(
    InvoiceSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  ScheduledPayment: Schema.optionalKey(
    SchedulePaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  ScheduledPaymentBatch: Schema.optionalKey(
    SchedulePaymentBatchSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  ScheduledInstance: Schema.optionalKey(
    ScheduleInstanceSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MasterCardAction: Schema.optionalKey(
    Schema.suspend(() => MasterCardActionSchema).annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  BankSwitchServiceNetherlandsIncomingPayment: Schema.optionalKey(
    BankSwitchServiceNetherlandsIncomingPaymentSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  Payment: Schema.optionalKey(
    PaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  PaymentBatch: Schema.optionalKey(
    PaymentBatchSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  RequestInquiryBatch: Schema.optionalKey(
    Schema.suspend(() => RequestInquiryBatchSchema).annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  RequestInquiry: Schema.optionalKey(
    Schema.suspend(() => RequestInquirySchema).annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  RequestResponse: Schema.optionalKey(
    RequestResponseSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  ShareInviteBankInquiry: Schema.optionalKey(
    ShareInviteMonetaryAccountInquirySchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ShareInviteBankResponse: Schema.optionalKey(
    ShareInviteMonetaryAccountResponseSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  SofortMerchantTransaction: Schema.optionalKey(
    SofortMerchantTransactionSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  TransferwisePayment: Schema.optionalKey(
    TransferwiseTransferSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'EventObject' })

export type EventObject = Schema.Schema.Type<typeof EventObjectSchema>

type MasterCardActionType = {
  id?: number
  monetary_account_id?: number
  card_id?: number
  amount_local?: Schema.Schema.Type<typeof AmountSchema>
  amount_converted?: Schema.Schema.Type<typeof AmountSchema>
  amount_billing?: Schema.Schema.Type<typeof AmountSchema>
  amount_original_local?: Schema.Schema.Type<typeof AmountSchema>
  amount_original_billing?: Schema.Schema.Type<typeof AmountSchema>
  amount_fee?: Schema.Schema.Type<typeof AmountSchema>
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
  alias?: Schema.Schema.Type<typeof LabelMonetaryAccountSchema>
  counterparty_alias?: Schema.Schema.Type<typeof LabelMonetaryAccountSchema>
  label_card?: Schema.Schema.Type<typeof LabelCardSchema>
  merchant_id?: string
  token_status?: string
  reservation_expiry_time?: string
  clearing_expiry_time?: string
  applied_limit?: string
  secure_code_id?: number
  wallet_provider_id?: string
  request_reference_split_the_bill?: readonly Schema.Schema.Type<
    typeof RequestInquiryReferenceSchema
  >[]
  card_tokenization_event?: Schema.Schema.Type<typeof EventSchema>
  all_mastercard_action_refund?: readonly Schema.Schema.Type<typeof MasterCardActionRefundSchema>[]
  pos_card_presence?: string
  pos_card_holder_presence?: string
  eligible_whitelist_id?: number
  cashback_payout_item?: Schema.Schema.Type<typeof CashbackPayoutItemSchema>
  point_mutation?: Schema.Schema.Type<typeof PointMutationSchema>
  blacklist?: Schema.Schema.Type<typeof UserBlocklistMasterCardMerchantSchema>
  blocklist?: Schema.Schema.Type<typeof UserBlocklistMasterCardMerchantSchema>
  additional_authentication_status?: string
  pin_status?: string
  mastercard_action_report?: Schema.Schema.Type<typeof MasterCardActionReportSchema>
  merchant_category_code?: string
  company_employee_card_receipt?: Schema.Schema.Type<typeof CompanyEmployeeCardReceiptSchema>
}

export const MasterCardActionSchema: Schema.Codec<MasterCardActionType, unknown> = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MastercardAction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the card this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_local: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_converted: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The amount of the transaction in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_original_local: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The original amount in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_original_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The original amount in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_fee: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The fee amount as charged by the merchant, if applicable.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_authorisation_id_response: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_together_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of transaction that was delivered using the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pan_entry_mode_user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settlement_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The setlement status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maturity_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city where the message originates from as announced by the terminal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: Schema.optionalKey(
    LabelCardSchema.annotate({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identification string of the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a tokenisation action, this shows the status of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reservation_expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a reservation, the moment the reservation will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  applied_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secure_code_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The secure code id for this mastercard action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  wallet_provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_tokenization_event: Schema.optionalKey(
    Schema.suspend(() => EventSchema).annotate({
      description: 'The cardTokenization event awaiting acceptance by the user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_mastercard_action_refund: Schema.optionalKey(
    Schema.Array(MasterCardActionRefundSchema).annotate({
      description: 'A reference to the Refunds if they exist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_presence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Card Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_holder_presence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Card Holder Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cashback_payout_item: Schema.optionalKey(
    CashbackPayoutItemSchema.annotate({
      description: 'The cashback payout item for this action or null',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  point_mutation: Schema.optionalKey(
    PointMutationSchema.annotate({
      description: 'The point mutation for this action or null',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  blacklist: Schema.optionalKey(
    UserBlocklistMasterCardMerchantSchema.annotate({
      description: 'DEPRECATED. The blacklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  blocklist: Schema.optionalKey(
    UserBlocklistMasterCardMerchantSchema.annotate({
      description: 'The blocklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  additional_authentication_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the additional authentication performed (3ds) by the user for this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status checking the provided PIN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mastercard_action_report: Schema.optionalKey(
    MasterCardActionReportSchema.annotate({
      description: 'The report for this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_category_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
  ),
  company_employee_card_receipt: Schema.optionalKey(
    CompanyEmployeeCardReceiptSchema.annotate({
      description: 'The receipt the company employee has to provide for this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardAction' })

export type MasterCardAction = Schema.Schema.Type<typeof MasterCardActionSchema>

type RequestInquiryBatchType = {
  request_inquiries?: readonly Schema.Schema.Type<typeof RequestInquirySchema>[]
  status?: string
  total_amount_inquired?: Schema.Schema.Type<typeof AmountSchema>
  event_id?: number
  reference_split_the_bill?: Schema.Schema.Type<
    typeof RequestReferenceSplitTheBillAnchorObjectSchema
  >
}

export const RequestInquiryBatchSchema: Schema.Codec<RequestInquiryBatchType, unknown> =
  Schema.Struct({
    request_inquiries: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => RequestInquirySchema)).annotate({
        description: 'The list of requests that were made.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The status of the request.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    total_amount_inquired: Schema.optionalKey(
      AmountSchema.annotate({
        description: 'The total amount originally inquired for this batch.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    event_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    reference_split_the_bill: Schema.optionalKey(
      Schema.suspend(() => RequestReferenceSplitTheBillAnchorObjectSchema).annotate({
        description:
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  }).annotate({ identifier: 'RequestInquiryBatch' })

export type RequestInquiryBatch = Schema.Schema.Type<typeof RequestInquiryBatchSchema>

type RequestInquiryType = {
  amount_inquired?: Schema.Schema.Type<typeof AmountSchema>
  counterparty_alias?: Schema.Schema.Type<typeof LabelMonetaryAccountSchema>
  description?: string
  attachment?: readonly Schema.Schema.Type<typeof BunqIdSchema>[]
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
  amount_responded?: Schema.Schema.Type<typeof AmountSchema>
  user_alias_created?: Schema.Schema.Type<typeof LabelUserSchema>
  user_alias_revoked?: Schema.Schema.Type<typeof LabelUserSchema>
  batch_id?: number
  scheduled_id?: number
  bunqme_share_url?: string
  address_shipping?: Schema.Schema.Type<typeof AddressSchema>
  address_billing?: Schema.Schema.Type<typeof AddressSchema>
  geolocation?: Schema.Schema.Type<typeof GeolocationSchema>
  reference_split_the_bill?: Schema.Schema.Type<
    typeof RequestReferenceSplitTheBillAnchorObjectSchema
  >
}

export const RequestInquirySchema: Schema.Codec<RequestInquiryType, unknown> = Schema.Struct({
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the inquiry.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The attachments attached to the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  want_tip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  allow_amount_lower: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  allow_amount_higher: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  allow_bunqme: Schema.Boolean.annotate({
    description: 'Whether or not sending a bunq.me request is allowed.',
    readOnly: false,
    writeOnly: true,
  }),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The ID of the associated event if the request was made using 'split the bill'.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url that points to the bunq.me request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: Schema.optionalKey(
    Schema.suspend(() => RequestReferenceSplitTheBillAnchorObjectSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiry' })

export type RequestInquiry = Schema.Schema.Type<typeof RequestInquirySchema>

type RequestReferenceSplitTheBillAnchorObjectType = {
  BillingInvoice?: Schema.Schema.Type<typeof InvoiceSchema>
  DraftPayment?: Schema.Schema.Type<typeof DraftPaymentSchema>
  MasterCardAction?: Schema.Schema.Type<typeof MasterCardActionSchema>
  Payment?: Schema.Schema.Type<typeof PaymentSchema>
  PaymentBatch?: Schema.Schema.Type<typeof PaymentBatchSchema>
  RequestResponse?: Schema.Schema.Type<typeof RequestResponseSchema>
  ScheduleInstance?: Schema.Schema.Type<typeof ScheduleInstanceSchema>
  WhitelistResult?: Schema.Schema.Type<typeof WhitelistResultSchema>
  TransferwisePayment?: Schema.Schema.Type<typeof TransferwiseTransferSchema>
  CurrencyConversion?: Schema.Schema.Type<typeof CurrencyConversionSchema>
}

export const RequestReferenceSplitTheBillAnchorObjectSchema: Schema.Codec<
  RequestReferenceSplitTheBillAnchorObjectType,
  unknown
> = Schema.Struct({
  BillingInvoice: Schema.optionalKey(
    InvoiceSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  DraftPayment: Schema.optionalKey(
    DraftPaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MasterCardAction: Schema.optionalKey(
    Schema.suspend(() => MasterCardActionSchema).annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  Payment: Schema.optionalKey(
    PaymentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  PaymentBatch: Schema.optionalKey(
    PaymentBatchSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  RequestResponse: Schema.optionalKey(
    RequestResponseSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  ScheduleInstance: Schema.optionalKey(
    ScheduleInstanceSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  WhitelistResult: Schema.optionalKey(
    WhitelistResultSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  TransferwisePayment: Schema.optionalKey(
    TransferwiseTransferSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  CurrencyConversion: Schema.optionalKey(
    CurrencyConversionSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'RequestReferenceSplitTheBillAnchorObject' })

export type RequestReferenceSplitTheBillAnchorObject = Schema.Schema.Type<
  typeof RequestReferenceSplitTheBillAnchorObjectSchema
>

export const EventListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    EventObjectSchema.annotate({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'EventListing' })

export type EventListing = Schema.Schema.Type<typeof EventListingSchema>

export const EventReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    EventObjectSchema.annotate({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'EventRead' })

export type EventRead = Schema.Schema.Type<typeof EventReadSchema>

export const ExportAnnualOverviewSchema = Schema.Struct({
  year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The year for which the overview is.',
    readOnly: false,
    writeOnly: false,
  }),
}).annotate({ identifier: 'ExportAnnualOverview' })

export type ExportAnnualOverview = Schema.Schema.Type<typeof ExportAnnualOverviewSchema>

export const ExportAnnualOverviewContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'ExportAnnualOverviewContentListing',
})

export type ExportAnnualOverviewContentListing = Schema.Schema.Type<
  typeof ExportAnnualOverviewContentListingSchema
>

export const ExportAnnualOverviewCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the annual overview as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportAnnualOverviewCreate' })

export type ExportAnnualOverviewCreate = Schema.Schema.Type<typeof ExportAnnualOverviewCreateSchema>

export const ExportAnnualOverviewDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'ExportAnnualOverviewDelete',
})

export type ExportAnnualOverviewDelete = Schema.Schema.Type<typeof ExportAnnualOverviewDeleteSchema>

export const ExportAnnualOverviewListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the annual overview as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the annual overview 's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the annual overview 's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The year for which the overview is.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user to which this annual overview belongs.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportAnnualOverviewListing' })

export type ExportAnnualOverviewListing = Schema.Schema.Type<
  typeof ExportAnnualOverviewListingSchema
>

export const ExportAnnualOverviewReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the annual overview as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the annual overview 's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the annual overview 's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The year for which the overview is.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user to which this annual overview belongs.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportAnnualOverviewRead' })

export type ExportAnnualOverviewRead = Schema.Schema.Type<typeof ExportAnnualOverviewReadSchema>

export const ExportRibSchema = Schema.Struct({}).annotate({ identifier: 'ExportRib' })

export type ExportRib = Schema.Schema.Type<typeof ExportRibSchema>

export const ExportRibContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'ExportRibContentListing',
})

export type ExportRibContentListing = Schema.Schema.Type<typeof ExportRibContentListingSchema>

export const ExportRibCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the rib as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportRibCreate' })

export type ExportRibCreate = Schema.Schema.Type<typeof ExportRibCreateSchema>

export const ExportRibDeleteSchema = Schema.Struct({}).annotate({ identifier: 'ExportRibDelete' })

export type ExportRibDelete = Schema.Schema.Type<typeof ExportRibDeleteSchema>

export const ExportRibListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the rib as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the RIB's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the RIB's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportRibListing' })

export type ExportRibListing = Schema.Schema.Type<typeof ExportRibListingSchema>

export const ExportRibReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the rib as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the RIB's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the RIB's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportRibRead' })

export type ExportRibRead = Schema.Schema.Type<typeof ExportRibReadSchema>

export const ExportStatementSchema = Schema.Struct({
  statement_format: Schema.String.annotate({
    description: 'The format type of statement. Allowed values: MT940, CSV, PDF.',
    readOnly: false,
    writeOnly: false,
  }),
  date_start: Schema.String.annotate({
    description: 'The start date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  date_end: Schema.String.annotate({
    description: 'The end date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  include_attachment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'ExportStatement' })

export type ExportStatement = Schema.Schema.Type<typeof ExportStatementSchema>

export const ExportStatementCardContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementCardContentListing',
})

export type ExportStatementCardContentListing = Schema.Schema.Type<
  typeof ExportStatementCardContentListingSchema
>

export const ExportStatementCardCsvSchema = Schema.Struct({
  date_start: Schema.String.annotate({
    description: 'The start date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  date_end: Schema.String.annotate({
    description: 'The end date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  regional_format: Schema.String.annotate({
    description:
      'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
    readOnly: false,
    writeOnly: false,
  }),
}).annotate({ identifier: 'ExportStatementCardCsv' })

export type ExportStatementCardCsv = Schema.Schema.Type<typeof ExportStatementCardCsvSchema>

export const ExportStatementCardCsvCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardCsvCreate' })

export type ExportStatementCardCsvCreate = Schema.Schema.Type<
  typeof ExportStatementCardCsvCreateSchema
>

export const ExportStatementCardCsvDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementCardCsvDelete',
})

export type ExportStatementCardCsvDelete = Schema.Schema.Type<
  typeof ExportStatementCardCsvDeleteSchema
>

export const ExportStatementCardCsvListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardCsvListing' })

export type ExportStatementCardCsvListing = Schema.Schema.Type<
  typeof ExportStatementCardCsvListingSchema
>

export const ExportStatementCardCsvReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardCsvRead' })

export type ExportStatementCardCsvRead = Schema.Schema.Type<typeof ExportStatementCardCsvReadSchema>

export const ExportStatementCardListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardListing' })

export type ExportStatementCardListing = Schema.Schema.Type<typeof ExportStatementCardListingSchema>

export const ExportStatementCardPdfSchema = Schema.Struct({
  date_start: Schema.String.annotate({
    description: 'The start date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  date_end: Schema.String.annotate({
    description: 'The end date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
}).annotate({ identifier: 'ExportStatementCardPdf' })

export type ExportStatementCardPdf = Schema.Schema.Type<typeof ExportStatementCardPdfSchema>

export const ExportStatementCardPdfCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardPdfCreate' })

export type ExportStatementCardPdfCreate = Schema.Schema.Type<
  typeof ExportStatementCardPdfCreateSchema
>

export const ExportStatementCardPdfDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementCardPdfDelete',
})

export type ExportStatementCardPdfDelete = Schema.Schema.Type<
  typeof ExportStatementCardPdfDeleteSchema
>

export const ExportStatementCardPdfListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardPdfListing' })

export type ExportStatementCardPdfListing = Schema.Schema.Type<
  typeof ExportStatementCardPdfListingSchema
>

export const ExportStatementCardPdfReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardPdfRead' })

export type ExportStatementCardPdfRead = Schema.Schema.Type<typeof ExportStatementCardPdfReadSchema>

export const ExportStatementCardReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCardRead' })

export type ExportStatementCardRead = Schema.Schema.Type<typeof ExportStatementCardReadSchema>

export const ExportStatementContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementContentListing',
})

export type ExportStatementContentListing = Schema.Schema.Type<
  typeof ExportStatementContentListingSchema
>

export const ExportStatementCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementCreate' })

export type ExportStatementCreate = Schema.Schema.Type<typeof ExportStatementCreateSchema>

export const ExportStatementDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementDelete',
})

export type ExportStatementDelete = Schema.Schema.Type<typeof ExportStatementDeleteSchema>

export const ExportStatementListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  statement_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'MT940 Statement number. Unique per monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  statement_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The format of statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementListing' })

export type ExportStatementListing = Schema.Schema.Type<typeof ExportStatementListingSchema>

export const ExportStatementPaymentSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementPayment',
})

export type ExportStatementPayment = Schema.Schema.Type<typeof ExportStatementPaymentSchema>

export const ExportStatementPaymentContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'ExportStatementPaymentContentListing',
})

export type ExportStatementPaymentContentListing = Schema.Schema.Type<
  typeof ExportStatementPaymentContentListingSchema
>

export const ExportStatementPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementPaymentCreate' })

export type ExportStatementPaymentCreate = Schema.Schema.Type<
  typeof ExportStatementPaymentCreateSchema
>

export const ExportStatementPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the single payment statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementPaymentRead' })

export type ExportStatementPaymentRead = Schema.Schema.Type<typeof ExportStatementPaymentReadSchema>

export const ExportStatementReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  statement_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'MT940 Statement number. Unique per monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  statement_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The format of statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias_monetary_account: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ExportStatementRead' })

export type ExportStatementRead = Schema.Schema.Type<typeof ExportStatementReadSchema>

export const FeatureAnnouncementReadSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the event overview.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event overview title of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event overview subtitle of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the feature announcement so apps can override with their own stuff if desired',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'FeatureAnnouncementRead' })

export type FeatureAnnouncementRead = Schema.Schema.Type<typeof FeatureAnnouncementReadSchema>

export const HealthCheckResultEntrySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of HealthCheckResultEntry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the HealthCheckResultEntry',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'HealthCheckResultEntry' })

export type HealthCheckResultEntry = Schema.Schema.Type<typeof HealthCheckResultEntrySchema>

export const HealthCheckResultSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The result status of the health check.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  allEntry: Schema.optionalKey(
    Schema.Array(HealthCheckResultEntrySchema).annotate({
      description: 'The entries on which the current status is based.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'HealthCheckResult' })

export type HealthCheckResult = Schema.Schema.Type<typeof HealthCheckResultSchema>

export const HealthCheckListingSchema = Schema.Struct({
  HealthResult: Schema.optionalKey(
    HealthCheckResultSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'HealthCheckListing' })

export type HealthCheckListing = Schema.Schema.Type<typeof HealthCheckListingSchema>

export const IdealMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'IdealMerchantTransactionCreate' })

export type IdealMerchantTransactionCreate = Schema.Schema.Type<
  typeof IdealMerchantTransactionCreateSchema
>

export const IdealMerchantTransactionListingSchema = Schema.Struct({
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this ideal merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_guaranteed: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_requested: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the transaction will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Name of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_authentication_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to visit to ',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purchase_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'purchase ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'transaction ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'IdealMerchantTransactionListing' })

export type IdealMerchantTransactionListing = Schema.Schema.Type<
  typeof IdealMerchantTransactionListingSchema
>

export const IdealMerchantTransactionReadSchema = Schema.Struct({
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this ideal merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_guaranteed: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_requested: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the transaction will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Name of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_authentication_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to visit to ',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purchase_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'purchase ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_timestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'transaction ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'IdealMerchantTransactionRead' })

export type IdealMerchantTransactionRead = Schema.Schema.Type<
  typeof IdealMerchantTransactionReadSchema
>

export const InsightEventListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    EventObjectSchema.annotate({
      description: 'The details of the external object the event was created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InsightEventListing' })

export type InsightEventListing = Schema.Schema.Type<typeof InsightEventListingSchema>

export const InsightListingSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category.', readOnly: true, writeOnly: false }),
  ),
  category_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translated category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category_icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon of the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_total: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount of the transactions in the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_transactions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of the transactions in the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InsightListing' })

export type InsightListing = Schema.Schema.Type<typeof InsightListingSchema>

export const InsightPreferenceDateListingSchema = Schema.Struct({
  day_of_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The day of month at which budgeting/insights should start.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InsightPreferenceDateListing' })

export type InsightPreferenceDateListing = Schema.Schema.Type<
  typeof InsightPreferenceDateListingSchema
>

export const InstallationSchema = Schema.Struct({
  client_public_key: Schema.String.annotate({
    description:
      'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'Installation' })

export type Installation = Schema.Schema.Type<typeof InstallationSchema>

export const InstallationTokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the Token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the Token's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the Token's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InstallationToken' })

export type InstallationToken = Schema.Schema.Type<typeof InstallationTokenSchema>

export const InstallationServerPublicKeySchema = Schema.Struct({
  server_public_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InstallationServerPublicKey' })

export type InstallationServerPublicKey = Schema.Schema.Type<
  typeof InstallationServerPublicKeySchema
>

export const InstallationCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The Id object of the created Installation',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  Token: Schema.optionalKey(
    InstallationTokenSchema.annotate({
      description: 'The Token object of this Installation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ServerPublicKey: Schema.optionalKey(
    InstallationServerPublicKeySchema.annotate({
      description: 'The ServerPublicKey object of the created Installation',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InstallationCreate' })

export type InstallationCreate = Schema.Schema.Type<typeof InstallationCreateSchema>

export const InstallationListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InstallationListing' })

export type InstallationListing = Schema.Schema.Type<typeof InstallationListingSchema>

export const InstallationReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InstallationRead' })

export type InstallationRead = Schema.Schema.Type<typeof InstallationReadSchema>

export const InstallationServerPublicKeyListingSchema = Schema.Struct({
  server_public_key: Schema.optionalKey(
    Schema.String.annotate({
      description: "The server's public key for this Installation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InstallationServerPublicKeyListing' })

export type InstallationServerPublicKeyListing = Schema.Schema.Type<
  typeof InstallationServerPublicKeyListingSchema
>

export const InvoiceByUserListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: Schema.optionalKey(
    Schema.Array(InvoiceItemGroupSchema).annotate({
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceByUserListing' })

export type InvoiceByUserListing = Schema.Schema.Type<typeof InvoiceByUserListingSchema>

export const InvoiceByUserReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: Schema.optionalKey(
    Schema.Array(InvoiceItemGroupSchema).annotate({
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceByUserRead' })

export type InvoiceByUserRead = Schema.Schema.Type<typeof InvoiceByUserReadSchema>

export const InvoiceExportPdfSchema = Schema.Struct({}).annotate({ identifier: 'InvoiceExportPdf' })

export type InvoiceExportPdf = Schema.Schema.Type<typeof InvoiceExportPdfSchema>

export const InvoiceExportPdfContentListingSchema = Schema.Struct({}).annotate({
  identifier: 'InvoiceExportPdfContentListing',
})

export type InvoiceExportPdfContentListing = Schema.Schema.Type<
  typeof InvoiceExportPdfContentListingSchema
>

export const InvoiceExportPdfCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceExportPdfCreate' })

export type InvoiceExportPdfCreate = Schema.Schema.Type<typeof InvoiceExportPdfCreateSchema>

export const InvoiceExportPdfDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'InvoiceExportPdfDelete',
})

export type InvoiceExportPdfDelete = Schema.Schema.Type<typeof InvoiceExportPdfDeleteSchema>

export const InvoiceExportPdfReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice export model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice export's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice export's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the invoice export.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceExportPdfRead' })

export type InvoiceExportPdfRead = Schema.Schema.Type<typeof InvoiceExportPdfReadSchema>

export const InvoiceExportPdfUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceExportPdfUpdate' })

export type InvoiceExportPdfUpdate = Schema.Schema.Type<typeof InvoiceExportPdfUpdateSchema>

export const InvoiceListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category to display to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: Schema.optionalKey(
    Schema.Array(InvoiceItemGroupSchema).annotate({
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceListing' })

export type InvoiceListing = Schema.Schema.Type<typeof InvoiceListingSchema>

export const InvoiceReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The invoice status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category to display to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: Schema.optionalKey(
    Schema.Array(InvoiceItemGroupSchema).annotate({
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_inclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price including VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total discounted item price excluding VAT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The VAT on the total discounted item price.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The customer's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The label of the counterparty of the invoice. Includes user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'InvoiceRead' })

export type InvoiceRead = Schema.Schema.Type<typeof InvoiceReadSchema>

export const MasterCardActionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MastercardAction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the card this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_local: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_converted: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The amount of the transaction in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_original_local: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The original amount in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_original_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The original amount in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_fee: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The fee amount as charged by the merchant, if applicable.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_authorisation_id_response: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_together_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of transaction that was delivered using the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pan_entry_mode_user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settlement_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The setlement status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maturity_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city where the message originates from as announced by the terminal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: Schema.optionalKey(
    LabelCardSchema.annotate({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identification string of the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a tokenisation action, this shows the status of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reservation_expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a reservation, the moment the reservation will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  applied_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secure_code_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The secure code id for this mastercard action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  wallet_provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_tokenization_event: Schema.optionalKey(
    EventSchema.annotate({
      description: 'The cardTokenization event awaiting acceptance by the user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_mastercard_action_refund: Schema.optionalKey(
    Schema.Array(MasterCardActionRefundSchema).annotate({
      description: 'A reference to the Refunds if they exist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_presence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Card Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_holder_presence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Card Holder Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cashback_payout_item: Schema.optionalKey(
    CashbackPayoutItemSchema.annotate({
      description: 'The cashback payout item for this action or null',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  point_mutation: Schema.optionalKey(
    PointMutationSchema.annotate({
      description: 'The point mutation for this action or null',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  blacklist: Schema.optionalKey(
    UserBlocklistMasterCardMerchantSchema.annotate({
      description: 'DEPRECATED. The blacklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  blocklist: Schema.optionalKey(
    UserBlocklistMasterCardMerchantSchema.annotate({
      description: 'The blocklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  additional_authentication_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the additional authentication performed (3ds) by the user for this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status checking the provided PIN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mastercard_action_report: Schema.optionalKey(
    MasterCardActionReportSchema.annotate({
      description: 'The report for this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_category_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
  ),
  company_employee_card_receipt: Schema.optionalKey(
    CompanyEmployeeCardReceiptSchema.annotate({
      description: 'The receipt the company employee has to provide for this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardActionListing' })

export type MasterCardActionListing = Schema.Schema.Type<typeof MasterCardActionListingSchema>

export const MasterCardActionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MastercardAction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the card this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_local: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_converted: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the transaction in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The amount of the transaction in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_original_local: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The original amount in local currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_original_billing: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The original amount in the monetary account's currency.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_fee: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The fee amount as charged by the merchant, if applicable.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_authorisation_id_response: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_together_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of transaction that was delivered using the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pan_entry_mode_user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settlement_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The setlement status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maturity_date: Schema.optionalKey(
    Schema.String.annotate({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city where the message originates from as announced by the terminal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the account that this action is created for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: Schema.optionalKey(
    LabelCardSchema.annotate({
      description: 'The label of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identification string of the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a tokenisation action, this shows the status of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reservation_expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this is a reservation, the moment the reservation will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  applied_limit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secure_code_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The secure code id for this mastercard action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  wallet_provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_tokenization_event: Schema.optionalKey(
    EventSchema.annotate({
      description: 'The cardTokenization event awaiting acceptance by the user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_mastercard_action_refund: Schema.optionalKey(
    Schema.Array(MasterCardActionRefundSchema).annotate({
      description: 'A reference to the Refunds if they exist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_presence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Card Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_holder_presence: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Card Holder Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cashback_payout_item: Schema.optionalKey(
    CashbackPayoutItemSchema.annotate({
      description: 'The cashback payout item for this action or null',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  point_mutation: Schema.optionalKey(
    PointMutationSchema.annotate({
      description: 'The point mutation for this action or null',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  blacklist: Schema.optionalKey(
    UserBlocklistMasterCardMerchantSchema.annotate({
      description: 'DEPRECATED. The blacklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  blocklist: Schema.optionalKey(
    UserBlocklistMasterCardMerchantSchema.annotate({
      description: 'The blocklist enabled for the merchant of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  additional_authentication_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the additional authentication performed (3ds) by the user for this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status checking the provided PIN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mastercard_action_report: Schema.optionalKey(
    MasterCardActionReportSchema.annotate({
      description: 'The report for this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_category_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
  ),
  company_employee_card_receipt: Schema.optionalKey(
    CompanyEmployeeCardReceiptSchema.annotate({
      description: 'The receipt the company employee has to provide for this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardActionRead' })

export type MasterCardActionRead = Schema.Schema.Type<typeof MasterCardActionReadSchema>

export const MasterCardIdentityCheckChallengeRequestUserSchema = Schema.Struct({
  status: Schema.String.annotate({
    description:
      'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
    readOnly: false,
    writeOnly: false,
  }),
}).annotate({ identifier: 'MasterCardIdentityCheckChallengeRequestUser' })

export type MasterCardIdentityCheckChallengeRequestUser = Schema.Schema.Type<
  typeof MasterCardIdentityCheckChallengeRequestUserSchema
>

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = Schema.Struct({
  amount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The transaction amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the identity check expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the purchase. NULL if no description is given.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual explanation of the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: Schema.optionalKey(
    Schema.String.annotate({
      description: "Textual explanation of the decision in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url_merchant_app: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The return url for the merchant app after the challenge is accepted or rejected.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account label of the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the latest event for the identity check.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the card used for the authentication request of the identity check.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardIdentityCheckChallengeRequestUserRead' })

export type MasterCardIdentityCheckChallengeRequestUserRead = Schema.Schema.Type<
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema
>

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MasterCardIdentityCheckChallengeRequestUserUpdate' })

export type MasterCardIdentityCheckChallengeRequestUserUpdate = Schema.Schema.Type<
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema
>

export const MasterCardPaymentListingSchema = Schema.Struct({}).annotate({
  identifier: 'MasterCardPaymentListing',
})

export type MasterCardPaymentListing = Schema.Schema.Type<typeof MasterCardPaymentListingSchema>

export const MonetaryAccountBankCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountBankCreate' })

export type MonetaryAccountBankCreate = Schema.Schema.Type<typeof MonetaryAccountBankCreateSchema>

export const MonetaryAccountBankListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountBank's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountBank's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountBank's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountBankListing' })

export type MonetaryAccountBankListing = Schema.Schema.Type<typeof MonetaryAccountBankListingSchema>

export const MonetaryAccountBankReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountBank's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountBank's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountBank's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountBankRead' })

export type MonetaryAccountBankRead = Schema.Schema.Type<typeof MonetaryAccountBankReadSchema>

export const MonetaryAccountBankUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountBankUpdate' })

export type MonetaryAccountBankUpdate = Schema.Schema.Type<typeof MonetaryAccountBankUpdateSchema>

export const MonetaryAccountCardListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountCard's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountCard's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The daily spending limit Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_real: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current real balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountCard's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountCardListing' })

export type MonetaryAccountCardListing = Schema.Schema.Type<typeof MonetaryAccountCardListingSchema>

export const MonetaryAccountCardReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountCard's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountCard's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The daily spending limit Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_real: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current real balance Amount of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountCard's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountCard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountCardRead' })

export type MonetaryAccountCardRead = Schema.Schema.Type<typeof MonetaryAccountCardReadSchema>

export const MonetaryAccountCardUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountCardUpdate' })

export type MonetaryAccountCardUpdate = Schema.Schema.Type<typeof MonetaryAccountCardUpdateSchema>

export const MonetaryAccountExternalCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalCreate' })

export type MonetaryAccountExternalCreate = Schema.Schema.Type<
  typeof MonetaryAccountExternalCreateSchema
>

export const MonetaryAccountExternalListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternal's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternal's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountExternal's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external service the Monetary Account is connected with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  open_banking_account: Schema.optionalKey(
    OpenBankingAccountSchema.annotate({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalListing' })

export type MonetaryAccountExternalListing = Schema.Schema.Type<
  typeof MonetaryAccountExternalListingSchema
>

export const MonetaryAccountExternalReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternal's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternal's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountExternal's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external service the Monetary Account is connected with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  open_banking_account: Schema.optionalKey(
    OpenBankingAccountSchema.annotate({
      description: 'The open banking account for information about the external account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalRead' })

export type MonetaryAccountExternalRead = Schema.Schema.Type<
  typeof MonetaryAccountExternalReadSchema
>

export const MonetaryAccountExternalSavingsCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalSavingsCreate' })

export type MonetaryAccountExternalSavingsCreate = Schema.Schema.Type<
  typeof MonetaryAccountExternalSavingsCreateSchema
>

export const MonetaryAccountExternalSavingsListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountExternalSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal_progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_payment_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of payments that can be made from this savings account',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalSavingsListing' })

export type MonetaryAccountExternalSavingsListing = Schema.Schema.Type<
  typeof MonetaryAccountExternalSavingsListingSchema
>

export const MonetaryAccountExternalSavingsReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountExternalSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal_progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_payment_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of payments that can be made from this savings account',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalSavingsRead' })

export type MonetaryAccountExternalSavingsRead = Schema.Schema.Type<
  typeof MonetaryAccountExternalSavingsReadSchema
>

export const MonetaryAccountExternalSavingsUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalSavingsUpdate' })

export type MonetaryAccountExternalSavingsUpdate = Schema.Schema.Type<
  typeof MonetaryAccountExternalSavingsUpdateSchema
>

export const MonetaryAccountExternalUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountExternalUpdate' })

export type MonetaryAccountExternalUpdate = Schema.Schema.Type<
  typeof MonetaryAccountExternalUpdateSchema
>

export const MonetaryAccountJointCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountJointCreate' })

export type MonetaryAccountJointCreate = Schema.Schema.Type<typeof MonetaryAccountJointCreateSchema>

export const MonetaryAccountJointListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountJoint's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountJoint's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountJoint's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountJointListing' })

export type MonetaryAccountJointListing = Schema.Schema.Type<
  typeof MonetaryAccountJointListingSchema
>

export const MonetaryAccountJointReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountJoint's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountJoint's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  overdraft_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description: "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountJoint's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountJointRead' })

export type MonetaryAccountJointRead = Schema.Schema.Type<typeof MonetaryAccountJointReadSchema>

export const MonetaryAccountJointUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountJointUpdate' })

export type MonetaryAccountJointUpdate = Schema.Schema.Type<typeof MonetaryAccountJointUpdateSchema>

export const MonetaryAccountListingSchema = Schema.Struct({
  MonetaryAccountLight: Schema.optionalKey(
    MonetaryAccountLightSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountBank: Schema.optionalKey(
    MonetaryAccountBankSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountExternal: Schema.optionalKey(
    MonetaryAccountExternalSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountInvestment: Schema.optionalKey(
    MonetaryAccountInvestmentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountJoint: Schema.optionalKey(
    MonetaryAccountJointSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountSavings: Schema.optionalKey(
    MonetaryAccountSavingsSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountSwitchService: Schema.optionalKey(
    MonetaryAccountSwitchServiceSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountExternalSavings: Schema.optionalKey(
    MonetaryAccountExternalSavingsSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountCard: Schema.optionalKey(
    MonetaryAccountCardSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'MonetaryAccountListing' })

export type MonetaryAccountListing = Schema.Schema.Type<typeof MonetaryAccountListingSchema>

export const MonetaryAccountReadSchema = Schema.Struct({
  MonetaryAccountLight: Schema.optionalKey(
    MonetaryAccountLightSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountBank: Schema.optionalKey(
    MonetaryAccountBankSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountExternal: Schema.optionalKey(
    MonetaryAccountExternalSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountInvestment: Schema.optionalKey(
    MonetaryAccountInvestmentSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountJoint: Schema.optionalKey(
    MonetaryAccountJointSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountSavings: Schema.optionalKey(
    MonetaryAccountSavingsSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  MonetaryAccountSwitchService: Schema.optionalKey(
    MonetaryAccountSwitchServiceSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountExternalSavings: Schema.optionalKey(
    MonetaryAccountExternalSavingsSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  MonetaryAccountCard: Schema.optionalKey(
    MonetaryAccountCardSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'MonetaryAccountRead' })

export type MonetaryAccountRead = Schema.Schema.Type<typeof MonetaryAccountReadSchema>

export const MonetaryAccountSavingsCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSavingsCreate' })

export type MonetaryAccountSavingsCreate = Schema.Schema.Type<
  typeof MonetaryAccountSavingsCreateSchema
>

export const MonetaryAccountSavingsListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal_progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_payment_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of payments that can be made from this savings account',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSavingsListing' })

export type MonetaryAccountSavingsListing = Schema.Schema.Type<
  typeof MonetaryAccountSavingsListingSchema
>

export const MonetaryAccountSavingsReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the MonetaryAccountSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: 'The Avatar of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The current available balance Amount of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The Aliases for the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The MonetaryAccountSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: Schema.optionalKey(
    Schema.Array(CoOwnerSchema).annotate({
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the User who owns the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: Schema.optionalKey(
    MonetaryAccountProfileSchema.annotate({
      description: 'The profile of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: Schema.optionalKey(
    MonetaryAccountSettingSchema.annotate({
      description: 'The settings of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal_progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_payment_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of payments that can be made from this savings account',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSavingsRead' })

export type MonetaryAccountSavingsRead = Schema.Schema.Type<typeof MonetaryAccountSavingsReadSchema>

export const MonetaryAccountSavingsUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'MonetaryAccountSavingsUpdate' })

export type MonetaryAccountSavingsUpdate = Schema.Schema.Type<
  typeof MonetaryAccountSavingsUpdateSchema
>

export const NoteAttachmentAdyenCardTransactionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentAdyenCardTransaction' })

export type NoteAttachmentAdyenCardTransaction = Schema.Schema.Type<
  typeof NoteAttachmentAdyenCardTransactionSchema
>

export const NoteAttachmentAdyenCardTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentAdyenCardTransactionCreate' })

export type NoteAttachmentAdyenCardTransactionCreate = Schema.Schema.Type<
  typeof NoteAttachmentAdyenCardTransactionCreateSchema
>

export const NoteAttachmentAdyenCardTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentAdyenCardTransactionDelete',
})

export type NoteAttachmentAdyenCardTransactionDelete = Schema.Schema.Type<
  typeof NoteAttachmentAdyenCardTransactionDeleteSchema
>

export const NoteAttachmentAdyenCardTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentAdyenCardTransactionListing' })

export type NoteAttachmentAdyenCardTransactionListing = Schema.Schema.Type<
  typeof NoteAttachmentAdyenCardTransactionListingSchema
>

export const NoteAttachmentAdyenCardTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentAdyenCardTransactionRead' })

export type NoteAttachmentAdyenCardTransactionRead = Schema.Schema.Type<
  typeof NoteAttachmentAdyenCardTransactionReadSchema
>

export const NoteAttachmentAdyenCardTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentAdyenCardTransactionUpdate' })

export type NoteAttachmentAdyenCardTransactionUpdate = Schema.Schema.Type<
  typeof NoteAttachmentAdyenCardTransactionUpdateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment = Schema.Schema.Type<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate = Schema.Schema.Type<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = Schema.Struct(
  {},
).annotate({ identifier: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete = Schema.Schema.Type<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = Schema.Struct(
  {
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The id of the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Schema.optionalKey(
      Schema.String.annotate({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Schema.optionalKey(
      Schema.String.annotate({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Schema.optionalKey(
      LabelUserSchema.annotate({
        description: 'The label of the user who created this note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Schema.optionalKey(
      Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
).annotate({ identifier: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing = Schema.Schema.Type<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead = Schema.Schema.Type<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate' })

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate = Schema.Schema.Type<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteAttachmentBunqMeFundraiserResultSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentBunqMeFundraiserResult' })

export type NoteAttachmentBunqMeFundraiserResult = Schema.Schema.Type<
  typeof NoteAttachmentBunqMeFundraiserResultSchema
>

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBunqMeFundraiserResultCreate' })

export type NoteAttachmentBunqMeFundraiserResultCreate = Schema.Schema.Type<
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema
>

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentBunqMeFundraiserResultDelete',
})

export type NoteAttachmentBunqMeFundraiserResultDelete = Schema.Schema.Type<
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema
>

export const NoteAttachmentBunqMeFundraiserResultListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBunqMeFundraiserResultListing' })

export type NoteAttachmentBunqMeFundraiserResultListing = Schema.Schema.Type<
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema
>

export const NoteAttachmentBunqMeFundraiserResultReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBunqMeFundraiserResultRead' })

export type NoteAttachmentBunqMeFundraiserResultRead = Schema.Schema.Type<
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema
>

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentBunqMeFundraiserResultUpdate' })

export type NoteAttachmentBunqMeFundraiserResultUpdate = Schema.Schema.Type<
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema
>

export const NoteAttachmentDraftPaymentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentDraftPayment' })

export type NoteAttachmentDraftPayment = Schema.Schema.Type<typeof NoteAttachmentDraftPaymentSchema>

export const NoteAttachmentDraftPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentDraftPaymentCreate' })

export type NoteAttachmentDraftPaymentCreate = Schema.Schema.Type<
  typeof NoteAttachmentDraftPaymentCreateSchema
>

export const NoteAttachmentDraftPaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentDraftPaymentDelete',
})

export type NoteAttachmentDraftPaymentDelete = Schema.Schema.Type<
  typeof NoteAttachmentDraftPaymentDeleteSchema
>

export const NoteAttachmentDraftPaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentDraftPaymentListing' })

export type NoteAttachmentDraftPaymentListing = Schema.Schema.Type<
  typeof NoteAttachmentDraftPaymentListingSchema
>

export const NoteAttachmentDraftPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentDraftPaymentRead' })

export type NoteAttachmentDraftPaymentRead = Schema.Schema.Type<
  typeof NoteAttachmentDraftPaymentReadSchema
>

export const NoteAttachmentDraftPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentDraftPaymentUpdate' })

export type NoteAttachmentDraftPaymentUpdate = Schema.Schema.Type<
  typeof NoteAttachmentDraftPaymentUpdateSchema
>

export const NoteAttachmentIdealMerchantTransactionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentIdealMerchantTransaction' })

export type NoteAttachmentIdealMerchantTransaction = Schema.Schema.Type<
  typeof NoteAttachmentIdealMerchantTransactionSchema
>

export const NoteAttachmentIdealMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentIdealMerchantTransactionCreate' })

export type NoteAttachmentIdealMerchantTransactionCreate = Schema.Schema.Type<
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema
>

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentIdealMerchantTransactionDelete',
})

export type NoteAttachmentIdealMerchantTransactionDelete = Schema.Schema.Type<
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema
>

export const NoteAttachmentIdealMerchantTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentIdealMerchantTransactionListing' })

export type NoteAttachmentIdealMerchantTransactionListing = Schema.Schema.Type<
  typeof NoteAttachmentIdealMerchantTransactionListingSchema
>

export const NoteAttachmentIdealMerchantTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentIdealMerchantTransactionRead' })

export type NoteAttachmentIdealMerchantTransactionRead = Schema.Schema.Type<
  typeof NoteAttachmentIdealMerchantTransactionReadSchema
>

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentIdealMerchantTransactionUpdate' })

export type NoteAttachmentIdealMerchantTransactionUpdate = Schema.Schema.Type<
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema
>

export const NoteAttachmentMasterCardActionSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'Optional description of the attachment.',
    readOnly: false,
    writeOnly: false,
  }),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentMasterCardAction' })

export type NoteAttachmentMasterCardAction = Schema.Schema.Type<
  typeof NoteAttachmentMasterCardActionSchema
>

export const NoteAttachmentMasterCardActionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentMasterCardActionCreate' })

export type NoteAttachmentMasterCardActionCreate = Schema.Schema.Type<
  typeof NoteAttachmentMasterCardActionCreateSchema
>

export const NoteAttachmentMasterCardActionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentMasterCardActionDelete',
})

export type NoteAttachmentMasterCardActionDelete = Schema.Schema.Type<
  typeof NoteAttachmentMasterCardActionDeleteSchema
>

export const NoteAttachmentMasterCardActionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentMasterCardActionListing' })

export type NoteAttachmentMasterCardActionListing = Schema.Schema.Type<
  typeof NoteAttachmentMasterCardActionListingSchema
>

export const NoteAttachmentMasterCardActionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentMasterCardActionRead' })

export type NoteAttachmentMasterCardActionRead = Schema.Schema.Type<
  typeof NoteAttachmentMasterCardActionReadSchema
>

export const NoteAttachmentMasterCardActionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentMasterCardActionUpdate' })

export type NoteAttachmentMasterCardActionUpdate = Schema.Schema.Type<
  typeof NoteAttachmentMasterCardActionUpdateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentOpenBankingMerchantTransaction' })

export type NoteAttachmentOpenBankingMerchantTransaction = Schema.Schema.Type<
  typeof NoteAttachmentOpenBankingMerchantTransactionSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentOpenBankingMerchantTransactionCreate' })

export type NoteAttachmentOpenBankingMerchantTransactionCreate = Schema.Schema.Type<
  typeof NoteAttachmentOpenBankingMerchantTransactionCreateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentOpenBankingMerchantTransactionDelete',
})

export type NoteAttachmentOpenBankingMerchantTransactionDelete = Schema.Schema.Type<
  typeof NoteAttachmentOpenBankingMerchantTransactionDeleteSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentOpenBankingMerchantTransactionListing' })

export type NoteAttachmentOpenBankingMerchantTransactionListing = Schema.Schema.Type<
  typeof NoteAttachmentOpenBankingMerchantTransactionListingSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentOpenBankingMerchantTransactionRead' })

export type NoteAttachmentOpenBankingMerchantTransactionRead = Schema.Schema.Type<
  typeof NoteAttachmentOpenBankingMerchantTransactionReadSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentOpenBankingMerchantTransactionUpdate' })

export type NoteAttachmentOpenBankingMerchantTransactionUpdate = Schema.Schema.Type<
  typeof NoteAttachmentOpenBankingMerchantTransactionUpdateSchema
>

export const NoteAttachmentPaymentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentPayment' })

export type NoteAttachmentPayment = Schema.Schema.Type<typeof NoteAttachmentPaymentSchema>

export const NoteAttachmentPaymentBatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentPaymentBatch' })

export type NoteAttachmentPaymentBatch = Schema.Schema.Type<typeof NoteAttachmentPaymentBatchSchema>

export const NoteAttachmentPaymentBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentBatchCreate' })

export type NoteAttachmentPaymentBatchCreate = Schema.Schema.Type<
  typeof NoteAttachmentPaymentBatchCreateSchema
>

export const NoteAttachmentPaymentBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentPaymentBatchDelete',
})

export type NoteAttachmentPaymentBatchDelete = Schema.Schema.Type<
  typeof NoteAttachmentPaymentBatchDeleteSchema
>

export const NoteAttachmentPaymentBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentBatchListing' })

export type NoteAttachmentPaymentBatchListing = Schema.Schema.Type<
  typeof NoteAttachmentPaymentBatchListingSchema
>

export const NoteAttachmentPaymentBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentBatchRead' })

export type NoteAttachmentPaymentBatchRead = Schema.Schema.Type<
  typeof NoteAttachmentPaymentBatchReadSchema
>

export const NoteAttachmentPaymentBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentBatchUpdate' })

export type NoteAttachmentPaymentBatchUpdate = Schema.Schema.Type<
  typeof NoteAttachmentPaymentBatchUpdateSchema
>

export const NoteAttachmentPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentCreate' })

export type NoteAttachmentPaymentCreate = Schema.Schema.Type<
  typeof NoteAttachmentPaymentCreateSchema
>

export const NoteAttachmentPaymentDelayedSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentPaymentDelayed' })

export type NoteAttachmentPaymentDelayed = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDelayedSchema
>

export const NoteAttachmentPaymentDelayedCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentDelayedCreate' })

export type NoteAttachmentPaymentDelayedCreate = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDelayedCreateSchema
>

export const NoteAttachmentPaymentDelayedDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentPaymentDelayedDelete',
})

export type NoteAttachmentPaymentDelayedDelete = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDelayedDeleteSchema
>

export const NoteAttachmentPaymentDelayedListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentDelayedListing' })

export type NoteAttachmentPaymentDelayedListing = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDelayedListingSchema
>

export const NoteAttachmentPaymentDelayedReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentDelayedRead' })

export type NoteAttachmentPaymentDelayedRead = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDelayedReadSchema
>

export const NoteAttachmentPaymentDelayedUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentDelayedUpdate' })

export type NoteAttachmentPaymentDelayedUpdate = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDelayedUpdateSchema
>

export const NoteAttachmentPaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentPaymentDelete',
})

export type NoteAttachmentPaymentDelete = Schema.Schema.Type<
  typeof NoteAttachmentPaymentDeleteSchema
>

export const NoteAttachmentPaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentListing' })

export type NoteAttachmentPaymentListing = Schema.Schema.Type<
  typeof NoteAttachmentPaymentListingSchema
>

export const NoteAttachmentPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentRead' })

export type NoteAttachmentPaymentRead = Schema.Schema.Type<typeof NoteAttachmentPaymentReadSchema>

export const NoteAttachmentPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentPaymentUpdate' })

export type NoteAttachmentPaymentUpdate = Schema.Schema.Type<
  typeof NoteAttachmentPaymentUpdateSchema
>

export const NoteAttachmentRequestInquirySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentRequestInquiry' })

export type NoteAttachmentRequestInquiry = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquirySchema
>

export const NoteAttachmentRequestInquiryBatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryBatch' })

export type NoteAttachmentRequestInquiryBatch = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryBatchSchema
>

export const NoteAttachmentRequestInquiryBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryBatchCreate' })

export type NoteAttachmentRequestInquiryBatchCreate = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryBatchCreateSchema
>

export const NoteAttachmentRequestInquiryBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentRequestInquiryBatchDelete',
})

export type NoteAttachmentRequestInquiryBatchDelete = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema
>

export const NoteAttachmentRequestInquiryBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryBatchListing' })

export type NoteAttachmentRequestInquiryBatchListing = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryBatchListingSchema
>

export const NoteAttachmentRequestInquiryBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryBatchRead' })

export type NoteAttachmentRequestInquiryBatchRead = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryBatchReadSchema
>

export const NoteAttachmentRequestInquiryBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryBatchUpdate' })

export type NoteAttachmentRequestInquiryBatchUpdate = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema
>

export const NoteAttachmentRequestInquiryCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryCreate' })

export type NoteAttachmentRequestInquiryCreate = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryCreateSchema
>

export const NoteAttachmentRequestInquiryDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentRequestInquiryDelete',
})

export type NoteAttachmentRequestInquiryDelete = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryDeleteSchema
>

export const NoteAttachmentRequestInquiryListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryListing' })

export type NoteAttachmentRequestInquiryListing = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryListingSchema
>

export const NoteAttachmentRequestInquiryReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryRead' })

export type NoteAttachmentRequestInquiryRead = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryReadSchema
>

export const NoteAttachmentRequestInquiryUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestInquiryUpdate' })

export type NoteAttachmentRequestInquiryUpdate = Schema.Schema.Type<
  typeof NoteAttachmentRequestInquiryUpdateSchema
>

export const NoteAttachmentRequestResponseSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentRequestResponse' })

export type NoteAttachmentRequestResponse = Schema.Schema.Type<
  typeof NoteAttachmentRequestResponseSchema
>

export const NoteAttachmentRequestResponseCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestResponseCreate' })

export type NoteAttachmentRequestResponseCreate = Schema.Schema.Type<
  typeof NoteAttachmentRequestResponseCreateSchema
>

export const NoteAttachmentRequestResponseDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentRequestResponseDelete',
})

export type NoteAttachmentRequestResponseDelete = Schema.Schema.Type<
  typeof NoteAttachmentRequestResponseDeleteSchema
>

export const NoteAttachmentRequestResponseListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestResponseListing' })

export type NoteAttachmentRequestResponseListing = Schema.Schema.Type<
  typeof NoteAttachmentRequestResponseListingSchema
>

export const NoteAttachmentRequestResponseReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestResponseRead' })

export type NoteAttachmentRequestResponseRead = Schema.Schema.Type<
  typeof NoteAttachmentRequestResponseReadSchema
>

export const NoteAttachmentRequestResponseUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentRequestResponseUpdate' })

export type NoteAttachmentRequestResponseUpdate = Schema.Schema.Type<
  typeof NoteAttachmentRequestResponseUpdateSchema
>

export const NoteAttachmentScheduleInstanceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentScheduleInstance' })

export type NoteAttachmentScheduleInstance = Schema.Schema.Type<
  typeof NoteAttachmentScheduleInstanceSchema
>

export const NoteAttachmentScheduleInstanceCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleInstanceCreate' })

export type NoteAttachmentScheduleInstanceCreate = Schema.Schema.Type<
  typeof NoteAttachmentScheduleInstanceCreateSchema
>

export const NoteAttachmentScheduleInstanceDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentScheduleInstanceDelete',
})

export type NoteAttachmentScheduleInstanceDelete = Schema.Schema.Type<
  typeof NoteAttachmentScheduleInstanceDeleteSchema
>

export const NoteAttachmentScheduleInstanceListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleInstanceListing' })

export type NoteAttachmentScheduleInstanceListing = Schema.Schema.Type<
  typeof NoteAttachmentScheduleInstanceListingSchema
>

export const NoteAttachmentScheduleInstanceReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleInstanceRead' })

export type NoteAttachmentScheduleInstanceRead = Schema.Schema.Type<
  typeof NoteAttachmentScheduleInstanceReadSchema
>

export const NoteAttachmentScheduleInstanceUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleInstanceUpdate' })

export type NoteAttachmentScheduleInstanceUpdate = Schema.Schema.Type<
  typeof NoteAttachmentScheduleInstanceUpdateSchema
>

export const NoteAttachmentSchedulePaymentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentSchedulePayment' })

export type NoteAttachmentSchedulePayment = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentSchema
>

export const NoteAttachmentSchedulePaymentBatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentBatch' })

export type NoteAttachmentSchedulePaymentBatch = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentBatchSchema
>

export const NoteAttachmentSchedulePaymentBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentBatchCreate' })

export type NoteAttachmentSchedulePaymentBatchCreate = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema
>

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentSchedulePaymentBatchDelete',
})

export type NoteAttachmentSchedulePaymentBatchDelete = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema
>

export const NoteAttachmentSchedulePaymentBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentBatchListing' })

export type NoteAttachmentSchedulePaymentBatchListing = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentBatchListingSchema
>

export const NoteAttachmentSchedulePaymentBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentBatchRead' })

export type NoteAttachmentSchedulePaymentBatchRead = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentBatchReadSchema
>

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentBatchUpdate' })

export type NoteAttachmentSchedulePaymentBatchUpdate = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema
>

export const NoteAttachmentSchedulePaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentCreate' })

export type NoteAttachmentSchedulePaymentCreate = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentCreateSchema
>

export const NoteAttachmentSchedulePaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentSchedulePaymentDelete',
})

export type NoteAttachmentSchedulePaymentDelete = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentDeleteSchema
>

export const NoteAttachmentSchedulePaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentListing' })

export type NoteAttachmentSchedulePaymentListing = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentListingSchema
>

export const NoteAttachmentSchedulePaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentRead' })

export type NoteAttachmentSchedulePaymentRead = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentReadSchema
>

export const NoteAttachmentSchedulePaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSchedulePaymentUpdate' })

export type NoteAttachmentSchedulePaymentUpdate = Schema.Schema.Type<
  typeof NoteAttachmentSchedulePaymentUpdateSchema
>

export const NoteAttachmentScheduleRequestSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentScheduleRequest' })

export type NoteAttachmentScheduleRequest = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestSchema
>

export const NoteAttachmentScheduleRequestBatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestBatch' })

export type NoteAttachmentScheduleRequestBatch = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestBatchSchema
>

export const NoteAttachmentScheduleRequestBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestBatchCreate' })

export type NoteAttachmentScheduleRequestBatchCreate = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestBatchCreateSchema
>

export const NoteAttachmentScheduleRequestBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentScheduleRequestBatchDelete',
})

export type NoteAttachmentScheduleRequestBatchDelete = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestBatchDeleteSchema
>

export const NoteAttachmentScheduleRequestBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestBatchListing' })

export type NoteAttachmentScheduleRequestBatchListing = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestBatchListingSchema
>

export const NoteAttachmentScheduleRequestBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestBatchRead' })

export type NoteAttachmentScheduleRequestBatchRead = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestBatchReadSchema
>

export const NoteAttachmentScheduleRequestBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestBatchUpdate' })

export type NoteAttachmentScheduleRequestBatchUpdate = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestBatchUpdateSchema
>

export const NoteAttachmentScheduleRequestCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestCreate' })

export type NoteAttachmentScheduleRequestCreate = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestCreateSchema
>

export const NoteAttachmentScheduleRequestDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentScheduleRequestDelete',
})

export type NoteAttachmentScheduleRequestDelete = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestDeleteSchema
>

export const NoteAttachmentScheduleRequestListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestListing' })

export type NoteAttachmentScheduleRequestListing = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestListingSchema
>

export const NoteAttachmentScheduleRequestReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestRead' })

export type NoteAttachmentScheduleRequestRead = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestReadSchema
>

export const NoteAttachmentScheduleRequestUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentScheduleRequestUpdate' })

export type NoteAttachmentScheduleRequestUpdate = Schema.Schema.Type<
  typeof NoteAttachmentScheduleRequestUpdateSchema
>

export const NoteAttachmentSofortMerchantTransactionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentSofortMerchantTransaction' })

export type NoteAttachmentSofortMerchantTransaction = Schema.Schema.Type<
  typeof NoteAttachmentSofortMerchantTransactionSchema
>

export const NoteAttachmentSofortMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSofortMerchantTransactionCreate' })

export type NoteAttachmentSofortMerchantTransactionCreate = Schema.Schema.Type<
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema
>

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentSofortMerchantTransactionDelete',
})

export type NoteAttachmentSofortMerchantTransactionDelete = Schema.Schema.Type<
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema
>

export const NoteAttachmentSofortMerchantTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSofortMerchantTransactionListing' })

export type NoteAttachmentSofortMerchantTransactionListing = Schema.Schema.Type<
  typeof NoteAttachmentSofortMerchantTransactionListingSchema
>

export const NoteAttachmentSofortMerchantTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSofortMerchantTransactionRead' })

export type NoteAttachmentSofortMerchantTransactionRead = Schema.Schema.Type<
  typeof NoteAttachmentSofortMerchantTransactionReadSchema
>

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentSofortMerchantTransactionUpdate' })

export type NoteAttachmentSofortMerchantTransactionUpdate = Schema.Schema.Type<
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema
>

export const NoteAttachmentWhitelistResultSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  attachment_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NoteAttachmentWhitelistResult' })

export type NoteAttachmentWhitelistResult = Schema.Schema.Type<
  typeof NoteAttachmentWhitelistResultSchema
>

export const NoteAttachmentWhitelistResultCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentWhitelistResultCreate' })

export type NoteAttachmentWhitelistResultCreate = Schema.Schema.Type<
  typeof NoteAttachmentWhitelistResultCreateSchema
>

export const NoteAttachmentWhitelistResultDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteAttachmentWhitelistResultDelete',
})

export type NoteAttachmentWhitelistResultDelete = Schema.Schema.Type<
  typeof NoteAttachmentWhitelistResultDeleteSchema
>

export const NoteAttachmentWhitelistResultListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentWhitelistResultListing' })

export type NoteAttachmentWhitelistResultListing = Schema.Schema.Type<
  typeof NoteAttachmentWhitelistResultListingSchema
>

export const NoteAttachmentWhitelistResultReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentWhitelistResultRead' })

export type NoteAttachmentWhitelistResultRead = Schema.Schema.Type<
  typeof NoteAttachmentWhitelistResultReadSchema
>

export const NoteAttachmentWhitelistResultUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteAttachmentWhitelistResultUpdate' })

export type NoteAttachmentWhitelistResultUpdate = Schema.Schema.Type<
  typeof NoteAttachmentWhitelistResultUpdateSchema
>

export const NoteTextAdyenCardTransactionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextAdyenCardTransaction' })

export type NoteTextAdyenCardTransaction = Schema.Schema.Type<
  typeof NoteTextAdyenCardTransactionSchema
>

export const NoteTextAdyenCardTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextAdyenCardTransactionCreate' })

export type NoteTextAdyenCardTransactionCreate = Schema.Schema.Type<
  typeof NoteTextAdyenCardTransactionCreateSchema
>

export const NoteTextAdyenCardTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextAdyenCardTransactionDelete',
})

export type NoteTextAdyenCardTransactionDelete = Schema.Schema.Type<
  typeof NoteTextAdyenCardTransactionDeleteSchema
>

export const NoteTextAdyenCardTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextAdyenCardTransactionListing' })

export type NoteTextAdyenCardTransactionListing = Schema.Schema.Type<
  typeof NoteTextAdyenCardTransactionListingSchema
>

export const NoteTextAdyenCardTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextAdyenCardTransactionRead' })

export type NoteTextAdyenCardTransactionRead = Schema.Schema.Type<
  typeof NoteTextAdyenCardTransactionReadSchema
>

export const NoteTextAdyenCardTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextAdyenCardTransactionUpdate' })

export type NoteTextAdyenCardTransactionUpdate = Schema.Schema.Type<
  typeof NoteTextAdyenCardTransactionUpdateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBankSwitchServiceNetherlandsIncomingPayment' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPayment = Schema.Schema.Type<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate = Schema.Schema.Type<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = Schema.Struct(
  {},
).annotate({ identifier: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete = Schema.Schema.Type<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing = Schema.Schema.Type<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead = Schema.Schema.Type<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate' })

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate = Schema.Schema.Type<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteTextBunqMeFundraiserResultSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBunqMeFundraiserResult' })

export type NoteTextBunqMeFundraiserResult = Schema.Schema.Type<
  typeof NoteTextBunqMeFundraiserResultSchema
>

export const NoteTextBunqMeFundraiserResultCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBunqMeFundraiserResultCreate' })

export type NoteTextBunqMeFundraiserResultCreate = Schema.Schema.Type<
  typeof NoteTextBunqMeFundraiserResultCreateSchema
>

export const NoteTextBunqMeFundraiserResultDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextBunqMeFundraiserResultDelete',
})

export type NoteTextBunqMeFundraiserResultDelete = Schema.Schema.Type<
  typeof NoteTextBunqMeFundraiserResultDeleteSchema
>

export const NoteTextBunqMeFundraiserResultListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBunqMeFundraiserResultListing' })

export type NoteTextBunqMeFundraiserResultListing = Schema.Schema.Type<
  typeof NoteTextBunqMeFundraiserResultListingSchema
>

export const NoteTextBunqMeFundraiserResultReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBunqMeFundraiserResultRead' })

export type NoteTextBunqMeFundraiserResultRead = Schema.Schema.Type<
  typeof NoteTextBunqMeFundraiserResultReadSchema
>

export const NoteTextBunqMeFundraiserResultUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextBunqMeFundraiserResultUpdate' })

export type NoteTextBunqMeFundraiserResultUpdate = Schema.Schema.Type<
  typeof NoteTextBunqMeFundraiserResultUpdateSchema
>

export const NoteTextDraftPaymentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextDraftPayment' })

export type NoteTextDraftPayment = Schema.Schema.Type<typeof NoteTextDraftPaymentSchema>

export const NoteTextDraftPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextDraftPaymentCreate' })

export type NoteTextDraftPaymentCreate = Schema.Schema.Type<typeof NoteTextDraftPaymentCreateSchema>

export const NoteTextDraftPaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextDraftPaymentDelete',
})

export type NoteTextDraftPaymentDelete = Schema.Schema.Type<typeof NoteTextDraftPaymentDeleteSchema>

export const NoteTextDraftPaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextDraftPaymentListing' })

export type NoteTextDraftPaymentListing = Schema.Schema.Type<
  typeof NoteTextDraftPaymentListingSchema
>

export const NoteTextDraftPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextDraftPaymentRead' })

export type NoteTextDraftPaymentRead = Schema.Schema.Type<typeof NoteTextDraftPaymentReadSchema>

export const NoteTextDraftPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextDraftPaymentUpdate' })

export type NoteTextDraftPaymentUpdate = Schema.Schema.Type<typeof NoteTextDraftPaymentUpdateSchema>

export const NoteTextIdealMerchantTransactionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextIdealMerchantTransaction' })

export type NoteTextIdealMerchantTransaction = Schema.Schema.Type<
  typeof NoteTextIdealMerchantTransactionSchema
>

export const NoteTextIdealMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextIdealMerchantTransactionCreate' })

export type NoteTextIdealMerchantTransactionCreate = Schema.Schema.Type<
  typeof NoteTextIdealMerchantTransactionCreateSchema
>

export const NoteTextIdealMerchantTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextIdealMerchantTransactionDelete',
})

export type NoteTextIdealMerchantTransactionDelete = Schema.Schema.Type<
  typeof NoteTextIdealMerchantTransactionDeleteSchema
>

export const NoteTextIdealMerchantTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextIdealMerchantTransactionListing' })

export type NoteTextIdealMerchantTransactionListing = Schema.Schema.Type<
  typeof NoteTextIdealMerchantTransactionListingSchema
>

export const NoteTextIdealMerchantTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextIdealMerchantTransactionRead' })

export type NoteTextIdealMerchantTransactionRead = Schema.Schema.Type<
  typeof NoteTextIdealMerchantTransactionReadSchema
>

export const NoteTextIdealMerchantTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextIdealMerchantTransactionUpdate' })

export type NoteTextIdealMerchantTransactionUpdate = Schema.Schema.Type<
  typeof NoteTextIdealMerchantTransactionUpdateSchema
>

export const NoteTextMasterCardActionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextMasterCardAction' })

export type NoteTextMasterCardAction = Schema.Schema.Type<typeof NoteTextMasterCardActionSchema>

export const NoteTextMasterCardActionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextMasterCardActionCreate' })

export type NoteTextMasterCardActionCreate = Schema.Schema.Type<
  typeof NoteTextMasterCardActionCreateSchema
>

export const NoteTextMasterCardActionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextMasterCardActionDelete',
})

export type NoteTextMasterCardActionDelete = Schema.Schema.Type<
  typeof NoteTextMasterCardActionDeleteSchema
>

export const NoteTextMasterCardActionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextMasterCardActionListing' })

export type NoteTextMasterCardActionListing = Schema.Schema.Type<
  typeof NoteTextMasterCardActionListingSchema
>

export const NoteTextMasterCardActionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextMasterCardActionRead' })

export type NoteTextMasterCardActionRead = Schema.Schema.Type<
  typeof NoteTextMasterCardActionReadSchema
>

export const NoteTextMasterCardActionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextMasterCardActionUpdate' })

export type NoteTextMasterCardActionUpdate = Schema.Schema.Type<
  typeof NoteTextMasterCardActionUpdateSchema
>

export const NoteTextOpenBankingMerchantTransactionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextOpenBankingMerchantTransaction' })

export type NoteTextOpenBankingMerchantTransaction = Schema.Schema.Type<
  typeof NoteTextOpenBankingMerchantTransactionSchema
>

export const NoteTextOpenBankingMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextOpenBankingMerchantTransactionCreate' })

export type NoteTextOpenBankingMerchantTransactionCreate = Schema.Schema.Type<
  typeof NoteTextOpenBankingMerchantTransactionCreateSchema
>

export const NoteTextOpenBankingMerchantTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextOpenBankingMerchantTransactionDelete',
})

export type NoteTextOpenBankingMerchantTransactionDelete = Schema.Schema.Type<
  typeof NoteTextOpenBankingMerchantTransactionDeleteSchema
>

export const NoteTextOpenBankingMerchantTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextOpenBankingMerchantTransactionListing' })

export type NoteTextOpenBankingMerchantTransactionListing = Schema.Schema.Type<
  typeof NoteTextOpenBankingMerchantTransactionListingSchema
>

export const NoteTextOpenBankingMerchantTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextOpenBankingMerchantTransactionRead' })

export type NoteTextOpenBankingMerchantTransactionRead = Schema.Schema.Type<
  typeof NoteTextOpenBankingMerchantTransactionReadSchema
>

export const NoteTextOpenBankingMerchantTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextOpenBankingMerchantTransactionUpdate' })

export type NoteTextOpenBankingMerchantTransactionUpdate = Schema.Schema.Type<
  typeof NoteTextOpenBankingMerchantTransactionUpdateSchema
>

export const NoteTextPaymentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPayment' })

export type NoteTextPayment = Schema.Schema.Type<typeof NoteTextPaymentSchema>

export const NoteTextPaymentBatchSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentBatch' })

export type NoteTextPaymentBatch = Schema.Schema.Type<typeof NoteTextPaymentBatchSchema>

export const NoteTextPaymentBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentBatchCreate' })

export type NoteTextPaymentBatchCreate = Schema.Schema.Type<typeof NoteTextPaymentBatchCreateSchema>

export const NoteTextPaymentBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextPaymentBatchDelete',
})

export type NoteTextPaymentBatchDelete = Schema.Schema.Type<typeof NoteTextPaymentBatchDeleteSchema>

export const NoteTextPaymentBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentBatchListing' })

export type NoteTextPaymentBatchListing = Schema.Schema.Type<
  typeof NoteTextPaymentBatchListingSchema
>

export const NoteTextPaymentBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentBatchRead' })

export type NoteTextPaymentBatchRead = Schema.Schema.Type<typeof NoteTextPaymentBatchReadSchema>

export const NoteTextPaymentBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentBatchUpdate' })

export type NoteTextPaymentBatchUpdate = Schema.Schema.Type<typeof NoteTextPaymentBatchUpdateSchema>

export const NoteTextPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentCreate' })

export type NoteTextPaymentCreate = Schema.Schema.Type<typeof NoteTextPaymentCreateSchema>

export const NoteTextPaymentDelayedSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentDelayed' })

export type NoteTextPaymentDelayed = Schema.Schema.Type<typeof NoteTextPaymentDelayedSchema>

export const NoteTextPaymentDelayedCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentDelayedCreate' })

export type NoteTextPaymentDelayedCreate = Schema.Schema.Type<
  typeof NoteTextPaymentDelayedCreateSchema
>

export const NoteTextPaymentDelayedDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextPaymentDelayedDelete',
})

export type NoteTextPaymentDelayedDelete = Schema.Schema.Type<
  typeof NoteTextPaymentDelayedDeleteSchema
>

export const NoteTextPaymentDelayedListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentDelayedListing' })

export type NoteTextPaymentDelayedListing = Schema.Schema.Type<
  typeof NoteTextPaymentDelayedListingSchema
>

export const NoteTextPaymentDelayedReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentDelayedRead' })

export type NoteTextPaymentDelayedRead = Schema.Schema.Type<typeof NoteTextPaymentDelayedReadSchema>

export const NoteTextPaymentDelayedUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentDelayedUpdate' })

export type NoteTextPaymentDelayedUpdate = Schema.Schema.Type<
  typeof NoteTextPaymentDelayedUpdateSchema
>

export const NoteTextPaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextPaymentDelete',
})

export type NoteTextPaymentDelete = Schema.Schema.Type<typeof NoteTextPaymentDeleteSchema>

export const NoteTextPaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentListing' })

export type NoteTextPaymentListing = Schema.Schema.Type<typeof NoteTextPaymentListingSchema>

export const NoteTextPaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentRead' })

export type NoteTextPaymentRead = Schema.Schema.Type<typeof NoteTextPaymentReadSchema>

export const NoteTextPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextPaymentUpdate' })

export type NoteTextPaymentUpdate = Schema.Schema.Type<typeof NoteTextPaymentUpdateSchema>

export const NoteTextRequestInquirySchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiry' })

export type NoteTextRequestInquiry = Schema.Schema.Type<typeof NoteTextRequestInquirySchema>

export const NoteTextRequestInquiryBatchSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryBatch' })

export type NoteTextRequestInquiryBatch = Schema.Schema.Type<
  typeof NoteTextRequestInquiryBatchSchema
>

export const NoteTextRequestInquiryBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryBatchCreate' })

export type NoteTextRequestInquiryBatchCreate = Schema.Schema.Type<
  typeof NoteTextRequestInquiryBatchCreateSchema
>

export const NoteTextRequestInquiryBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextRequestInquiryBatchDelete',
})

export type NoteTextRequestInquiryBatchDelete = Schema.Schema.Type<
  typeof NoteTextRequestInquiryBatchDeleteSchema
>

export const NoteTextRequestInquiryBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryBatchListing' })

export type NoteTextRequestInquiryBatchListing = Schema.Schema.Type<
  typeof NoteTextRequestInquiryBatchListingSchema
>

export const NoteTextRequestInquiryBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryBatchRead' })

export type NoteTextRequestInquiryBatchRead = Schema.Schema.Type<
  typeof NoteTextRequestInquiryBatchReadSchema
>

export const NoteTextRequestInquiryBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryBatchUpdate' })

export type NoteTextRequestInquiryBatchUpdate = Schema.Schema.Type<
  typeof NoteTextRequestInquiryBatchUpdateSchema
>

export const NoteTextRequestInquiryCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryCreate' })

export type NoteTextRequestInquiryCreate = Schema.Schema.Type<
  typeof NoteTextRequestInquiryCreateSchema
>

export const NoteTextRequestInquiryDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextRequestInquiryDelete',
})

export type NoteTextRequestInquiryDelete = Schema.Schema.Type<
  typeof NoteTextRequestInquiryDeleteSchema
>

export const NoteTextRequestInquiryListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryListing' })

export type NoteTextRequestInquiryListing = Schema.Schema.Type<
  typeof NoteTextRequestInquiryListingSchema
>

export const NoteTextRequestInquiryReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryRead' })

export type NoteTextRequestInquiryRead = Schema.Schema.Type<typeof NoteTextRequestInquiryReadSchema>

export const NoteTextRequestInquiryUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestInquiryUpdate' })

export type NoteTextRequestInquiryUpdate = Schema.Schema.Type<
  typeof NoteTextRequestInquiryUpdateSchema
>

export const NoteTextRequestResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestResponse' })

export type NoteTextRequestResponse = Schema.Schema.Type<typeof NoteTextRequestResponseSchema>

export const NoteTextRequestResponseCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestResponseCreate' })

export type NoteTextRequestResponseCreate = Schema.Schema.Type<
  typeof NoteTextRequestResponseCreateSchema
>

export const NoteTextRequestResponseDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextRequestResponseDelete',
})

export type NoteTextRequestResponseDelete = Schema.Schema.Type<
  typeof NoteTextRequestResponseDeleteSchema
>

export const NoteTextRequestResponseListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestResponseListing' })

export type NoteTextRequestResponseListing = Schema.Schema.Type<
  typeof NoteTextRequestResponseListingSchema
>

export const NoteTextRequestResponseReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestResponseRead' })

export type NoteTextRequestResponseRead = Schema.Schema.Type<
  typeof NoteTextRequestResponseReadSchema
>

export const NoteTextRequestResponseUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextRequestResponseUpdate' })

export type NoteTextRequestResponseUpdate = Schema.Schema.Type<
  typeof NoteTextRequestResponseUpdateSchema
>

export const NoteTextScheduleInstanceSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleInstance' })

export type NoteTextScheduleInstance = Schema.Schema.Type<typeof NoteTextScheduleInstanceSchema>

export const NoteTextScheduleInstanceCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleInstanceCreate' })

export type NoteTextScheduleInstanceCreate = Schema.Schema.Type<
  typeof NoteTextScheduleInstanceCreateSchema
>

export const NoteTextScheduleInstanceDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextScheduleInstanceDelete',
})

export type NoteTextScheduleInstanceDelete = Schema.Schema.Type<
  typeof NoteTextScheduleInstanceDeleteSchema
>

export const NoteTextScheduleInstanceListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleInstanceListing' })

export type NoteTextScheduleInstanceListing = Schema.Schema.Type<
  typeof NoteTextScheduleInstanceListingSchema
>

export const NoteTextScheduleInstanceReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleInstanceRead' })

export type NoteTextScheduleInstanceRead = Schema.Schema.Type<
  typeof NoteTextScheduleInstanceReadSchema
>

export const NoteTextScheduleInstanceUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleInstanceUpdate' })

export type NoteTextScheduleInstanceUpdate = Schema.Schema.Type<
  typeof NoteTextScheduleInstanceUpdateSchema
>

export const NoteTextSchedulePaymentSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePayment' })

export type NoteTextSchedulePayment = Schema.Schema.Type<typeof NoteTextSchedulePaymentSchema>

export const NoteTextSchedulePaymentBatchSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentBatch' })

export type NoteTextSchedulePaymentBatch = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentBatchSchema
>

export const NoteTextSchedulePaymentBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentBatchCreate' })

export type NoteTextSchedulePaymentBatchCreate = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentBatchCreateSchema
>

export const NoteTextSchedulePaymentBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextSchedulePaymentBatchDelete',
})

export type NoteTextSchedulePaymentBatchDelete = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentBatchDeleteSchema
>

export const NoteTextSchedulePaymentBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentBatchListing' })

export type NoteTextSchedulePaymentBatchListing = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentBatchListingSchema
>

export const NoteTextSchedulePaymentBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentBatchRead' })

export type NoteTextSchedulePaymentBatchRead = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentBatchReadSchema
>

export const NoteTextSchedulePaymentBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentBatchUpdate' })

export type NoteTextSchedulePaymentBatchUpdate = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentBatchUpdateSchema
>

export const NoteTextSchedulePaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentCreate' })

export type NoteTextSchedulePaymentCreate = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentCreateSchema
>

export const NoteTextSchedulePaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextSchedulePaymentDelete',
})

export type NoteTextSchedulePaymentDelete = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentDeleteSchema
>

export const NoteTextSchedulePaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentListing' })

export type NoteTextSchedulePaymentListing = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentListingSchema
>

export const NoteTextSchedulePaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentRead' })

export type NoteTextSchedulePaymentRead = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentReadSchema
>

export const NoteTextSchedulePaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSchedulePaymentUpdate' })

export type NoteTextSchedulePaymentUpdate = Schema.Schema.Type<
  typeof NoteTextSchedulePaymentUpdateSchema
>

export const NoteTextScheduleRequestSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequest' })

export type NoteTextScheduleRequest = Schema.Schema.Type<typeof NoteTextScheduleRequestSchema>

export const NoteTextScheduleRequestBatchSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestBatch' })

export type NoteTextScheduleRequestBatch = Schema.Schema.Type<
  typeof NoteTextScheduleRequestBatchSchema
>

export const NoteTextScheduleRequestBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestBatchCreate' })

export type NoteTextScheduleRequestBatchCreate = Schema.Schema.Type<
  typeof NoteTextScheduleRequestBatchCreateSchema
>

export const NoteTextScheduleRequestBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextScheduleRequestBatchDelete',
})

export type NoteTextScheduleRequestBatchDelete = Schema.Schema.Type<
  typeof NoteTextScheduleRequestBatchDeleteSchema
>

export const NoteTextScheduleRequestBatchListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestBatchListing' })

export type NoteTextScheduleRequestBatchListing = Schema.Schema.Type<
  typeof NoteTextScheduleRequestBatchListingSchema
>

export const NoteTextScheduleRequestBatchReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestBatchRead' })

export type NoteTextScheduleRequestBatchRead = Schema.Schema.Type<
  typeof NoteTextScheduleRequestBatchReadSchema
>

export const NoteTextScheduleRequestBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestBatchUpdate' })

export type NoteTextScheduleRequestBatchUpdate = Schema.Schema.Type<
  typeof NoteTextScheduleRequestBatchUpdateSchema
>

export const NoteTextScheduleRequestCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestCreate' })

export type NoteTextScheduleRequestCreate = Schema.Schema.Type<
  typeof NoteTextScheduleRequestCreateSchema
>

export const NoteTextScheduleRequestDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextScheduleRequestDelete',
})

export type NoteTextScheduleRequestDelete = Schema.Schema.Type<
  typeof NoteTextScheduleRequestDeleteSchema
>

export const NoteTextScheduleRequestListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestListing' })

export type NoteTextScheduleRequestListing = Schema.Schema.Type<
  typeof NoteTextScheduleRequestListingSchema
>

export const NoteTextScheduleRequestReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestRead' })

export type NoteTextScheduleRequestRead = Schema.Schema.Type<
  typeof NoteTextScheduleRequestReadSchema
>

export const NoteTextScheduleRequestUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextScheduleRequestUpdate' })

export type NoteTextScheduleRequestUpdate = Schema.Schema.Type<
  typeof NoteTextScheduleRequestUpdateSchema
>

export const NoteTextSofortMerchantTransactionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSofortMerchantTransaction' })

export type NoteTextSofortMerchantTransaction = Schema.Schema.Type<
  typeof NoteTextSofortMerchantTransactionSchema
>

export const NoteTextSofortMerchantTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSofortMerchantTransactionCreate' })

export type NoteTextSofortMerchantTransactionCreate = Schema.Schema.Type<
  typeof NoteTextSofortMerchantTransactionCreateSchema
>

export const NoteTextSofortMerchantTransactionDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextSofortMerchantTransactionDelete',
})

export type NoteTextSofortMerchantTransactionDelete = Schema.Schema.Type<
  typeof NoteTextSofortMerchantTransactionDeleteSchema
>

export const NoteTextSofortMerchantTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSofortMerchantTransactionListing' })

export type NoteTextSofortMerchantTransactionListing = Schema.Schema.Type<
  typeof NoteTextSofortMerchantTransactionListingSchema
>

export const NoteTextSofortMerchantTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSofortMerchantTransactionRead' })

export type NoteTextSofortMerchantTransactionRead = Schema.Schema.Type<
  typeof NoteTextSofortMerchantTransactionReadSchema
>

export const NoteTextSofortMerchantTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextSofortMerchantTransactionUpdate' })

export type NoteTextSofortMerchantTransactionUpdate = Schema.Schema.Type<
  typeof NoteTextSofortMerchantTransactionUpdateSchema
>

export const NoteTextWhitelistResultSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextWhitelistResult' })

export type NoteTextWhitelistResult = Schema.Schema.Type<typeof NoteTextWhitelistResultSchema>

export const NoteTextWhitelistResultCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextWhitelistResultCreate' })

export type NoteTextWhitelistResultCreate = Schema.Schema.Type<
  typeof NoteTextWhitelistResultCreateSchema
>

export const NoteTextWhitelistResultDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'NoteTextWhitelistResultDelete',
})

export type NoteTextWhitelistResultDelete = Schema.Schema.Type<
  typeof NoteTextWhitelistResultDeleteSchema
>

export const NoteTextWhitelistResultListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextWhitelistResultListing' })

export type NoteTextWhitelistResultListing = Schema.Schema.Type<
  typeof NoteTextWhitelistResultListingSchema
>

export const NoteTextWhitelistResultReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user who created this note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The content of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextWhitelistResultRead' })

export type NoteTextWhitelistResultRead = Schema.Schema.Type<
  typeof NoteTextWhitelistResultReadSchema
>

export const NoteTextWhitelistResultUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NoteTextWhitelistResultUpdate' })

export type NoteTextWhitelistResultUpdate = Schema.Schema.Type<
  typeof NoteTextWhitelistResultUpdateSchema
>

type NotificationFilterEmailType = { notification_filters?: readonly NotificationFilterEmailType[] }

export const NotificationFilterEmailSchema: Schema.Codec<NotificationFilterEmailType, unknown> =
  Schema.Struct({
    notification_filters: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => NotificationFilterEmailSchema)).annotate({
        description:
          'The types of notifications that will result in a email notification for this user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  }).annotate({ identifier: 'NotificationFilterEmail' })

export type NotificationFilterEmail = Schema.Schema.Type<typeof NotificationFilterEmailSchema>

export const NotificationFilterEmailCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterEmailCreate' })

export type NotificationFilterEmailCreate = Schema.Schema.Type<
  typeof NotificationFilterEmailCreateSchema
>

export const NotificationFilterEmailListingSchema = Schema.Struct({
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterEmailSchema).annotate({
      description:
        'The types of notifications that will result in a email notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterEmailListing' })

export type NotificationFilterEmailListing = Schema.Schema.Type<
  typeof NotificationFilterEmailListingSchema
>

export const NotificationFilterFailureSchema = Schema.Struct({
  notification_filter_failed_ids: Schema.String.annotate({
    description: 'The IDs to retry.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'NotificationFilterFailure' })

export type NotificationFilterFailure = Schema.Schema.Type<typeof NotificationFilterFailureSchema>

export const NotificationFilterFailureCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterFailureCreate' })

export type NotificationFilterFailureCreate = Schema.Schema.Type<
  typeof NotificationFilterFailureCreateSchema
>

export const NotificationFilterFailureListingSchema = Schema.Struct({
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterSchema).annotate({
      description:
        'The types of notifications that will result in a url notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category of the failed notification.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event type of the failed notification.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The object id used to generate the body of the notification.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  exception_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The exception bunq encountered when processing the callback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  response_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The response code (or null) received from the endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterFailureListing' })

export type NotificationFilterFailureListing = Schema.Schema.Type<
  typeof NotificationFilterFailureListingSchema
>

type NotificationFilterPushType = { notification_filters?: readonly NotificationFilterPushType[] }

export const NotificationFilterPushSchema: Schema.Codec<NotificationFilterPushType, unknown> =
  Schema.Struct({
    notification_filters: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => NotificationFilterPushSchema)).annotate({
        description:
          'The types of notifications that will result in a push notification for this user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  }).annotate({ identifier: 'NotificationFilterPush' })

export type NotificationFilterPush = Schema.Schema.Type<typeof NotificationFilterPushSchema>

export const NotificationFilterPushCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterPushCreate' })

export type NotificationFilterPushCreate = Schema.Schema.Type<
  typeof NotificationFilterPushCreateSchema
>

export const NotificationFilterPushListingSchema = Schema.Struct({
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterPushSchema).annotate({
      description:
        'The types of notifications that will result in a push notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterPushListing' })

export type NotificationFilterPushListing = Schema.Schema.Type<
  typeof NotificationFilterPushListingSchema
>

type NotificationFilterUrlType = { notification_filters?: readonly NotificationFilterUrlType[] }

export const NotificationFilterUrlSchema: Schema.Codec<NotificationFilterUrlType, unknown> =
  Schema.Struct({
    notification_filters: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => NotificationFilterUrlSchema)).annotate({
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  }).annotate({ identifier: 'NotificationFilterUrl' })

export type NotificationFilterUrl = Schema.Schema.Type<typeof NotificationFilterUrlSchema>

export const NotificationFilterUrlCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterUrlCreate' })

export type NotificationFilterUrlCreate = Schema.Schema.Type<
  typeof NotificationFilterUrlCreateSchema
>

export const NotificationFilterUrlListingSchema = Schema.Struct({
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterUrlSchema).annotate({
      description:
        'The types of notifications that will result in a url notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterUrlListing' })

export type NotificationFilterUrlListing = Schema.Schema.Type<
  typeof NotificationFilterUrlListingSchema
>

export const NotificationFilterUrlMonetaryAccountSchema = Schema.Struct({
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterUrlSchema).annotate({
      description:
        'The types of notifications that will result in a url notification for this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterUrlMonetaryAccount' })

export type NotificationFilterUrlMonetaryAccount = Schema.Schema.Type<
  typeof NotificationFilterUrlMonetaryAccountSchema
>

export const NotificationFilterUrlMonetaryAccountCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterUrlMonetaryAccountCreate' })

export type NotificationFilterUrlMonetaryAccountCreate = Schema.Schema.Type<
  typeof NotificationFilterUrlMonetaryAccountCreateSchema
>

export const NotificationFilterUrlMonetaryAccountListingSchema = Schema.Struct({
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterUrlSchema).annotate({
      description:
        'The types of notifications that will result in a url notification for this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'NotificationFilterUrlMonetaryAccountListing' })

export type NotificationFilterUrlMonetaryAccountListing = Schema.Schema.Type<
  typeof NotificationFilterUrlMonetaryAccountListingSchema
>

export const OauthCallbackUrlSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The URL for this callback.',
    readOnly: false,
    writeOnly: false,
  }),
}).annotate({ identifier: 'OauthCallbackUrl' })

export type OauthCallbackUrl = Schema.Schema.Type<typeof OauthCallbackUrlSchema>

export const OauthCallbackUrlCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthCallbackUrlCreate' })

export type OauthCallbackUrlCreate = Schema.Schema.Type<typeof OauthCallbackUrlCreateSchema>

export const OauthCallbackUrlDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'OauthCallbackUrlDelete',
})

export type OauthCallbackUrlDelete = Schema.Schema.Type<typeof OauthCallbackUrlDeleteSchema>

export const OauthCallbackUrlListingSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for this callback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthCallbackUrlListing' })

export type OauthCallbackUrlListing = Schema.Schema.Type<typeof OauthCallbackUrlListingSchema>

export const OauthCallbackUrlReadSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for this callback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthCallbackUrlRead' })

export type OauthCallbackUrlRead = Schema.Schema.Type<typeof OauthCallbackUrlReadSchema>

export const OauthCallbackUrlUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthCallbackUrlUpdate' })

export type OauthCallbackUrlUpdate = Schema.Schema.Type<typeof OauthCallbackUrlUpdateSchema>

export const OauthClientSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthClient' })

export type OauthClient = Schema.Schema.Type<typeof OauthClientSchema>

export const OauthClientCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthClientCreate' })

export type OauthClientCreate = Schema.Schema.Type<typeof OauthClientCreateSchema>

export const OauthClientListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the client.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Client ID associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secret associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  callback_url: Schema.optionalKey(
    Schema.Array(OauthCallbackUrlSchema).annotate({
      description: 'The callback URLs which are bound to this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthClientListing' })

export type OauthClientListing = Schema.Schema.Type<typeof OauthClientListingSchema>

export const OauthClientReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the client.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name of this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Client ID associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secret associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  callback_url: Schema.optionalKey(
    Schema.Array(OauthCallbackUrlSchema).annotate({
      description: 'The callback URLs which are bound to this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthClientRead' })

export type OauthClientRead = Schema.Schema.Type<typeof OauthClientReadSchema>

export const OauthClientUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'OauthClientUpdate' })

export type OauthClientUpdate = Schema.Schema.Type<typeof OauthClientUpdateSchema>

export const PaymentAutoAllocateDefinitionSchema = Schema.Struct({
  type: Schema.String.annotate({
    description: 'The type of definition.',
    readOnly: false,
    writeOnly: true,
  }),
  counterparty_alias: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'The alias of the party we are allocating the money to.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount to allocate.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  fraction: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The percentage of the triggering payment's amount to allocate.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocateDefinition.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateDefinition' })

export type PaymentAutoAllocateDefinition = Schema.Schema.Type<
  typeof PaymentAutoAllocateDefinitionSchema
>

export const PaymentAutoAllocateSchema = Schema.Struct({
  payment_id: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The payment that should be used to define the triggers for the payment auto allocate.',
    readOnly: false,
    writeOnly: true,
  }),
  type: Schema.String.annotate({
    description: 'Whether a payment should be sorted ONCE or RECURRING.',
    readOnly: false,
    writeOnly: false,
  }),
  definition: Schema.Array(PaymentAutoAllocateDefinitionSchema).annotate({
    description: 'The definition of how the money should be allocated.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'PaymentAutoAllocate' })

export type PaymentAutoAllocate = Schema.Schema.Type<typeof PaymentAutoAllocateSchema>

export const PaymentAutoAllocateCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateCreate' })

export type PaymentAutoAllocateCreate = Schema.Schema.Type<typeof PaymentAutoAllocateCreateSchema>

export const PaymentAutoAllocateDefinitionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocateDefinition.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'The alias of the party we are allocating the money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description for the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount to allocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  fraction: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The percentage of the triggering payment's amount to allocate.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateDefinitionListing' })

export type PaymentAutoAllocateDefinitionListing = Schema.Schema.Type<
  typeof PaymentAutoAllocateDefinitionListingSchema
>

export const PaymentAutoAllocateDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'PaymentAutoAllocateDelete',
})

export type PaymentAutoAllocateDelete = Schema.Schema.Type<typeof PaymentAutoAllocateDeleteSchema>

export const PaymentAutoAllocateInstanceListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocateInstance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the payment auto allocate this instance belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The error message, if the payment auto allocating failed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_batch: Schema.optionalKey(
    PaymentBatchSchema.annotate({
      description: 'The payment batch allocating all the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the payment that triggered the allocating of the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_ginmon_transaction_order: Schema.optionalKey(
    Schema.Array(GinmonTransactionSchema).annotate({
      description: 'All Ginmon transaction orders executed with this instance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateInstanceListing' })

export type PaymentAutoAllocateInstanceListing = Schema.Schema.Type<
  typeof PaymentAutoAllocateInstanceListingSchema
>

export const PaymentAutoAllocateInstanceReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocateInstance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the payment auto allocate this instance belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The error message, if the payment auto allocating failed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_batch: Schema.optionalKey(
    PaymentBatchSchema.annotate({
      description: 'The payment batch allocating all the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the payment that triggered the allocating of the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_ginmon_transaction_order: Schema.optionalKey(
    Schema.Array(GinmonTransactionSchema).annotate({
      description: 'All Ginmon transaction orders executed with this instance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateInstanceRead' })

export type PaymentAutoAllocateInstanceRead = Schema.Schema.Type<
  typeof PaymentAutoAllocateInstanceReadSchema
>

export const PaymentAutoAllocateListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocate was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocate was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type.', readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  trigger_amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount on which this payment auto allocate will be triggered.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'DEPRECATED: superseded by `payment_original` and `payment_latest`',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_original: Schema.optionalKey(
    PaymentSchema.annotate({
      description:
        'The payment that was used to define the triggers for this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_latest: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The latest payment allocated using this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateListing' })

export type PaymentAutoAllocateListing = Schema.Schema.Type<typeof PaymentAutoAllocateListingSchema>

export const PaymentAutoAllocateReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentAutoAllocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocate was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the PaymentAutoAllocate was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type.', readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  trigger_amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount on which this payment auto allocate will be triggered.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'DEPRECATED: superseded by `payment_original` and `payment_latest`',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_original: Schema.optionalKey(
    PaymentSchema.annotate({
      description:
        'The payment that was used to define the triggers for this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_latest: Schema.optionalKey(
    PaymentSchema.annotate({
      description: 'The latest payment allocated using this payment auto allocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateRead' })

export type PaymentAutoAllocateRead = Schema.Schema.Type<typeof PaymentAutoAllocateReadSchema>

export const PaymentAutoAllocateUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateUpdate' })

export type PaymentAutoAllocateUpdate = Schema.Schema.Type<typeof PaymentAutoAllocateUpdateSchema>

export const PaymentAutoAllocateUserListingSchema = Schema.Struct({
  PaymentAutoAllocate: Schema.optionalKey(
    PaymentAutoAllocateSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'PaymentAutoAllocateUserListing' })

export type PaymentAutoAllocateUserListing = Schema.Schema.Type<
  typeof PaymentAutoAllocateUserListingSchema
>

export const PaymentBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentBatchCreate' })

export type PaymentBatchCreate = Schema.Schema.Type<typeof PaymentBatchCreateSchema>

export const PaymentBatchListingSchema = Schema.Struct({
  payments: Schema.optionalKey(
    PaymentBatchAnchoredPaymentSchema.annotate({
      description: 'The list of mutations that were made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentBatchListing' })

export type PaymentBatchListing = Schema.Schema.Type<typeof PaymentBatchListingSchema>

export const PaymentBatchReadSchema = Schema.Struct({
  payments: Schema.optionalKey(
    PaymentBatchAnchoredPaymentSchema.annotate({
      description: 'The list of mutations that were made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentBatchRead' })

export type PaymentBatchRead = Schema.Schema.Type<typeof PaymentBatchReadSchema>

export const PaymentBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentBatchUpdate' })

export type PaymentBatchUpdate = Schema.Schema.Type<typeof PaymentBatchUpdateSchema>

export const PaymentCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentCreate' })

export type PaymentCreate = Schema.Schema.Type<typeof PaymentCreateSchema>

export const PaymentListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_arrival_expected: Schema.optionalKey(
    PaymentArrivalExpectedSchema.annotate({
      description: 'Information about the expected arrival of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When bunq.to payment is about to expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the bunq.to payment was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The Attachments attached to the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentBatch if this Payment was part of one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the JobScheduled if the Payment was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'A shipping Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'A billing Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the Payment was done from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_after_mutation: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The new balance of the monetary account after the mutation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_instance: Schema.optionalKey(
    PaymentAutoAllocateInstanceSchema.annotate({
      description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_suspended_outgoing: Schema.optionalKey(
    PaymentSuspendedOutgoingSchema.annotate({
      description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_fee: Schema.optionalKey(
    PaymentFeeSchema.annotate({
      description: 'Incurred fee for the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentListing' })

export type PaymentListing = Schema.Schema.Type<typeof PaymentListingSchema>

export const PaymentReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_arrival_expected: Schema.optionalKey(
    PaymentArrivalExpectedSchema.annotate({
      description: 'Information about the expected arrival of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sub status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When bunq.to payment is about to expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the bunq.to payment was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentMonetaryAccountPaymentSchema).annotate({
      description: 'The Attachments attached to the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the PaymentBatch if this Payment was part of one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the JobScheduled if the Payment was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'A shipping Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description: 'A billing Address provided with the Payment, currently unused.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the Payment was done from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_after_mutation: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The new balance of the monetary account after the mutation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_instance: Schema.optionalKey(
    PaymentAutoAllocateInstanceSchema.annotate({
      description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_suspended_outgoing: Schema.optionalKey(
    PaymentSuspendedOutgoingSchema.annotate({
      description: 'A reference to the PaymentSuspendedOutgoing if it exists.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_fee: Schema.optionalKey(
    PaymentFeeSchema.annotate({
      description: 'Incurred fee for the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentRead' })

export type PaymentRead = Schema.Schema.Type<typeof PaymentReadSchema>

export const PaymentServiceProviderCredentialSchema = Schema.Struct({
  client_payment_service_provider_certificate: Schema.String.annotate({
    description: 'Payment Services Directive 2 compatible QSEAL certificate',
    readOnly: false,
    writeOnly: true,
  }),
  client_payment_service_provider_certificate_chain: Schema.String.annotate({
    description: 'Intermediate and root certificate belonging to the provided certificate.',
    readOnly: false,
    writeOnly: true,
  }),
  client_public_key_signature: Schema.String.annotate({
    description:
      'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'PaymentServiceProviderCredential' })

export type PaymentServiceProviderCredential = Schema.Schema.Type<
  typeof PaymentServiceProviderCredentialSchema
>

export const PaymentServiceProviderCredentialCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderCredentialCreate' })

export type PaymentServiceProviderCredentialCreate = Schema.Schema.Type<
  typeof PaymentServiceProviderCredentialCreateSchema
>

export const PermittedDeviceSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The IP address of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PermittedDevice' })

export type PermittedDevice = Schema.Schema.Type<typeof PermittedDeviceSchema>

export const PaymentServiceProviderCredentialReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the credential object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the credential object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status is PENDING_FIRST_USE: the value of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  permitted_device: Schema.optionalKey(
    PermittedDeviceSchema.annotate({
      description:
        'When the status is ACTIVE: the details of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderCredentialRead' })

export type PaymentServiceProviderCredentialRead = Schema.Schema.Type<
  typeof PaymentServiceProviderCredentialReadSchema
>

export const PaymentServiceProviderDraftPaymentSchema = Schema.Struct({
  sender_iban: Schema.String.annotate({
    description: 'The IBAN of the sender.',
    readOnly: false,
    writeOnly: false,
  }),
  sender_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the sender.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  counterparty_iban: Schema.String.annotate({
    description: 'The IBAN of the counterparty.',
    readOnly: false,
    writeOnly: true,
  }),
  counterparty_name: Schema.String.annotate({
    description: 'The name of the counterparty.',
    readOnly: false,
    writeOnly: true,
  }),
  description: Schema.String.annotate({
    description: 'Description of the payment.',
    readOnly: false,
    writeOnly: true,
  }),
  amount: AmountSchema.annotate({
    description: 'The Amount to transfer with the Payment. Must be bigger than 0.',
    readOnly: false,
    writeOnly: false,
  }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderDraftPayment' })

export type PaymentServiceProviderDraftPayment = Schema.Schema.Type<
  typeof PaymentServiceProviderDraftPaymentSchema
>

export const PaymentServiceProviderDraftPaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderDraftPaymentCreate' })

export type PaymentServiceProviderDraftPaymentCreate = Schema.Schema.Type<
  typeof PaymentServiceProviderDraftPaymentCreateSchema
>

export const PaymentServiceProviderDraftPaymentListingSchema = Schema.Struct({
  sender_iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  receiver_iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the draft payment',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the draft payment',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderDraftPaymentListing' })

export type PaymentServiceProviderDraftPaymentListing = Schema.Schema.Type<
  typeof PaymentServiceProviderDraftPaymentListingSchema
>

export const PaymentServiceProviderDraftPaymentReadSchema = Schema.Struct({
  sender_iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  receiver_iban: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount of the draft payment',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the draft payment',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderDraftPaymentRead' })

export type PaymentServiceProviderDraftPaymentRead = Schema.Schema.Type<
  typeof PaymentServiceProviderDraftPaymentReadSchema
>

export const PaymentServiceProviderDraftPaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderDraftPaymentUpdate' })

export type PaymentServiceProviderDraftPaymentUpdate = Schema.Schema.Type<
  typeof PaymentServiceProviderDraftPaymentUpdateSchema
>

export const PaymentServiceProviderIssuerTransactionSchema = Schema.Struct({
  counterparty_alias: PointerSchema.annotate({
    description: 'The counter party this transaction should be sent to.',
    readOnly: false,
    writeOnly: false,
  }),
  amount: AmountSchema.annotate({
    description: 'The money amount of this transaction',
    readOnly: false,
    writeOnly: false,
  }),
  description: Schema.String.annotate({
    description:
      'The description of this transaction, to be shown to the user and to the counter party.',
    readOnly: false,
    writeOnly: false,
  }),
  url_redirect: Schema.String.annotate({
    description:
      'The url to which the user should be redirected once the transaction is accepted or rejected.',
    readOnly: false,
    writeOnly: false,
  }),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the transaction. Can only be used for cancelling the transaction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderIssuerTransaction' })

export type PaymentServiceProviderIssuerTransaction = Schema.Schema.Type<
  typeof PaymentServiceProviderIssuerTransactionSchema
>

export const PaymentServiceProviderIssuerTransactionCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderIssuerTransactionCreate' })

export type PaymentServiceProviderIssuerTransactionCreate = Schema.Schema.Type<
  typeof PaymentServiceProviderIssuerTransactionCreateSchema
>

export const PaymentServiceProviderIssuerTransactionListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time this transaction was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time this transaction was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public uuid used to identify this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The counter party this transaction should be sent to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The money amount of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of this transaction, to be shown to the user and to the counter party.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url_redirect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url to which the user should be redirected once the transaction is accepted or rejected.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the transaction. Can only be used for cancelling the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account this transaction is made from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderIssuerTransactionListing' })

export type PaymentServiceProviderIssuerTransactionListing = Schema.Schema.Type<
  typeof PaymentServiceProviderIssuerTransactionListingSchema
>

export const PaymentServiceProviderIssuerTransactionReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time this transaction was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time this transaction was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public uuid used to identify this transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The counter party this transaction should be sent to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The money amount of this transaction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of this transaction, to be shown to the user and to the counter party.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url_redirect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The url to which the user should be redirected once the transaction is accepted or rejected.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the transaction. Can only be used for cancelling the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account this transaction is made from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderIssuerTransactionRead' })

export type PaymentServiceProviderIssuerTransactionRead = Schema.Schema.Type<
  typeof PaymentServiceProviderIssuerTransactionReadSchema
>

export const PaymentServiceProviderIssuerTransactionUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PaymentServiceProviderIssuerTransactionUpdate' })

export type PaymentServiceProviderIssuerTransactionUpdate = Schema.Schema.Type<
  typeof PaymentServiceProviderIssuerTransactionUpdateSchema
>

export const PermittedIpSchema = Schema.Struct({
  ip: Schema.String.annotate({ description: 'The IP address.', readOnly: false, writeOnly: false }),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PermittedIp' })

export type PermittedIp = Schema.Schema.Type<typeof PermittedIpSchema>

export const PermittedIpCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PermittedIpCreate' })

export type PermittedIpCreate = Schema.Schema.Type<typeof PermittedIpCreateSchema>

export const PermittedIpListingSchema = Schema.Struct({
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP address.', readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PermittedIpListing' })

export type PermittedIpListing = Schema.Schema.Type<typeof PermittedIpListingSchema>

export const PermittedIpReadSchema = Schema.Struct({
  ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The IP address.', readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PermittedIpRead' })

export type PermittedIpRead = Schema.Schema.Type<typeof PermittedIpReadSchema>

export const PermittedIpUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'PermittedIpUpdate' })

export type PermittedIpUpdate = Schema.Schema.Type<typeof PermittedIpUpdateSchema>

export const RequestInquiryBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryBatchCreate' })

export type RequestInquiryBatchCreate = Schema.Schema.Type<typeof RequestInquiryBatchCreateSchema>

export const RequestInquiryBatchListingSchema = Schema.Struct({
  request_inquiries: Schema.optionalKey(
    Schema.Array(RequestInquirySchema).annotate({
      description: 'The list of requests that were made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount originally inquired for this batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: Schema.optionalKey(
    RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryBatchListing' })

export type RequestInquiryBatchListing = Schema.Schema.Type<typeof RequestInquiryBatchListingSchema>

export const RequestInquiryBatchReadSchema = Schema.Struct({
  request_inquiries: Schema.optionalKey(
    Schema.Array(RequestInquirySchema).annotate({
      description: 'The list of requests that were made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The total amount originally inquired for this batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: Schema.optionalKey(
    RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryBatchRead' })

export type RequestInquiryBatchRead = Schema.Schema.Type<typeof RequestInquiryBatchReadSchema>

export const RequestInquiryBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryBatchUpdate' })

export type RequestInquiryBatchUpdate = Schema.Schema.Type<typeof RequestInquiryBatchUpdateSchema>

export const RequestInquiryCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryCreate' })

export type RequestInquiryCreate = Schema.Schema.Type<typeof RequestInquiryCreateSchema>

export const RequestInquiryListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the inquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The attachments attached to the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url that points to the bunq.me request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: Schema.optionalKey(
    RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryListing' })

export type RequestInquiryListing = Schema.Schema.Type<typeof RequestInquiryListingSchema>

export const RequestInquiryReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the inquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The attachments attached to the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_share_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url that points to the bunq.me request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: Schema.optionalKey(
    RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryRead' })

export type RequestInquiryRead = Schema.Schema.Type<typeof RequestInquiryReadSchema>

export const RequestInquiryUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the payment request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The responded amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description:
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the inquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(BunqIdSchema).annotate({
      description: 'The attachments attached to the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The geolocation where the payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: Schema.optionalKey(
    RequestReferenceSplitTheBillAnchorObjectSchema.annotate({
      description:
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestInquiryUpdate' })

export type RequestInquiryUpdate = Schema.Schema.Type<typeof RequestInquiryUpdateSchema>

export const RequestResponseListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the Request Response.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Request Response was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund_requested: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refunded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_refund_requested: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user that requested the refund.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  registration_action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the latest event for the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_preferred_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the monetary account this user prefers to pay the request from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestResponseListing' })

export type RequestResponseListing = Schema.Schema.Type<typeof RequestResponseListingSchema>

export const RequestResponseReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the Request Response.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Request Response was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund_requested: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refunded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_refund_requested: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user that requested the refund.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  registration_action: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the latest event for the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_preferred_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the monetary account this user prefers to pay the request from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestResponseRead' })

export type RequestResponseRead = Schema.Schema.Type<typeof RequestResponseReadSchema>

export const RequestResponseUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'RequestResponseUpdate' })

export type RequestResponseUpdate = Schema.Schema.Type<typeof RequestResponseUpdateSchema>

export const SandboxUserCompanySchema = Schema.Struct({}).annotate({
  identifier: 'SandboxUserCompany',
})

export type SandboxUserCompany = Schema.Schema.Type<typeof SandboxUserCompanySchema>

export const SandboxUserCompanyCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SandboxUserCompanyCreate' })

export type SandboxUserCompanyCreate = Schema.Schema.Type<typeof SandboxUserCompanyCreateSchema>

export const SandboxUserPersonSchema = Schema.Struct({}).annotate({
  identifier: 'SandboxUserPerson',
})

export type SandboxUserPerson = Schema.Schema.Type<typeof SandboxUserPersonSchema>

export const SandboxUserPersonCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SandboxUserPersonCreate' })

export type SandboxUserPersonCreate = Schema.Schema.Type<typeof SandboxUserPersonCreateSchema>

export const ScheduleInstanceListingSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule start time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule end time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The message when the scheduled instance has run and failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_object: Schema.optionalKey(
    ScheduleAnchorObjectSchema.annotate({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_object: Schema.optionalKey(
    ScheduleInstanceAnchorObjectSchema.annotate({
      description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ScheduleInstanceListing' })

export type ScheduleInstanceListing = Schema.Schema.Type<typeof ScheduleInstanceListingSchema>

export const ScheduleInstanceReadSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule start time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule end time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The message when the scheduled instance has run and failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_object: Schema.optionalKey(
    ScheduleAnchorObjectSchema.annotate({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_object: Schema.optionalKey(
    ScheduleInstanceAnchorObjectSchema.annotate({
      description: 'The result object of this schedule instance. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: Schema.optionalKey(
    Schema.Array(RequestInquiryReferenceSchema).annotate({
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ScheduleInstanceRead' })

export type ScheduleInstanceRead = Schema.Schema.Type<typeof ScheduleInstanceReadSchema>

export const ScheduleInstanceUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ScheduleInstanceUpdate' })

export type ScheduleInstanceUpdate = Schema.Schema.Type<typeof ScheduleInstanceUpdateSchema>

export const ScheduleListingSchema = Schema.Struct({
  time_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule start time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule end time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  recurrence_unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  recurrence_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    ScheduleAnchorObjectSchema.annotate({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ScheduleListing' })

export type ScheduleListing = Schema.Schema.Type<typeof ScheduleListingSchema>

export const SchedulePaymentBatchCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentBatchCreate' })

export type SchedulePaymentBatchCreate = Schema.Schema.Type<typeof SchedulePaymentBatchCreateSchema>

export const SchedulePaymentBatchDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'SchedulePaymentBatchDelete',
})

export type SchedulePaymentBatchDelete = Schema.Schema.Type<typeof SchedulePaymentBatchDeleteSchema>

export const SchedulePaymentBatchReadSchema = Schema.Struct({
  payments: Schema.optionalKey(
    Schema.Array(SchedulePaymentEntrySchema).annotate({
      description: 'The payment details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentBatchRead' })

export type SchedulePaymentBatchRead = Schema.Schema.Type<typeof SchedulePaymentBatchReadSchema>

export const SchedulePaymentBatchUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentBatchUpdate' })

export type SchedulePaymentBatchUpdate = Schema.Schema.Type<typeof SchedulePaymentBatchUpdateSchema>

export const SchedulePaymentCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentCreate' })

export type SchedulePaymentCreate = Schema.Schema.Type<typeof SchedulePaymentCreateSchema>

export const SchedulePaymentDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'SchedulePaymentDelete',
})

export type SchedulePaymentDelete = Schema.Schema.Type<typeof SchedulePaymentDeleteSchema>

export const SchedulePaymentListingSchema = Schema.Struct({
  payment: Schema.optionalKey(
    SchedulePaymentEntrySchema.annotate({
      description: 'The payment details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule purpose.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentListing' })

export type SchedulePaymentListing = Schema.Schema.Type<typeof SchedulePaymentListingSchema>

export const SchedulePaymentReadSchema = Schema.Struct({
  payment: Schema.optionalKey(
    SchedulePaymentEntrySchema.annotate({
      description: 'The payment details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purpose: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule purpose.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentRead' })

export type SchedulePaymentRead = Schema.Schema.Type<typeof SchedulePaymentReadSchema>

export const SchedulePaymentUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SchedulePaymentUpdate' })

export type SchedulePaymentUpdate = Schema.Schema.Type<typeof SchedulePaymentUpdateSchema>

export const ScheduleReadSchema = Schema.Struct({
  time_start: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule start time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule end time (UTC).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  recurrence_unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  recurrence_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: Schema.optionalKey(
    ScheduleAnchorObjectSchema.annotate({
      description: 'The scheduled object. (Payment, PaymentBatch)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ScheduleRead' })

export type ScheduleRead = Schema.Schema.Type<typeof ScheduleReadSchema>

export const ScheduleUserListingSchema = Schema.Struct({}).annotate({
  identifier: 'ScheduleUserListing',
})

export type ScheduleUserListing = Schema.Schema.Type<typeof ScheduleUserListingSchema>

export const ServerErrorSchema = Schema.Struct({}).annotate({ identifier: 'ServerError' })

export type ServerError = Schema.Schema.Type<typeof ServerErrorSchema>

export const ServerErrorCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ServerErrorCreate' })

export type ServerErrorCreate = Schema.Schema.Type<typeof ServerErrorCreateSchema>

export const SessionDeleteSchema = Schema.Struct({}).annotate({ identifier: 'SessionDelete' })

export type SessionDelete = Schema.Schema.Type<typeof SessionDeleteSchema>

export const SessionServerSchema = Schema.Struct({
  secret: Schema.String.annotate({
    description:
      'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'SessionServer' })

export type SessionServer = Schema.Schema.Type<typeof SessionServerSchema>

export const SessionServerTokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the Token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SessionServerToken' })

export type SessionServerToken = Schema.Schema.Type<typeof SessionServerTokenSchema>

export const UserPersonSchema = Schema.Struct({
  subscription_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subscription type the user should start on.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's first name.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's middle name.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's last name.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public nick name for the person.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  address_main: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The person's main address.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  address_postal: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The person's postal address.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The public UUID of the user's avatar.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  tax_resident: Schema.optionalKey(
    Schema.Array(TaxResidentSchema).annotate({
      description: "The user's tax residence numbers for different countries.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  document_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of identification document the person registered with.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identification document number the person registered with.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_country_of_issuance: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The country which issued the identification document the person registered with.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_front_attachment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The reference to the uploaded picture/scan of the front side of the identification document.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_back_attachment_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The reference to the uploaded picture/scan of the back side of the identification document.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's date of birth. Accepts ISO8601 date formats.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  all_nationality: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "All of the person's nationalities.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  legal_guardian_alias: Schema.optionalKey(
    PointerSchema.annotate({
      description: 'The legal guardian of the user. Required for minors.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit_without_confirmation_login: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount the user can pay in the session without asking for credentials.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for the person.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  signup_track_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of signup track the user is following.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the modified person object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the person object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the person object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  legal_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's legal name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The person's shipping address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  place_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's place of birth.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({ description: "The user's avatar.", readOnly: true, writeOnly: false }),
  ),
  version_terms_of_service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterSchema).annotate({
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(RelationUserSchema).annotate({
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserPerson' })

export type UserPerson = Schema.Schema.Type<typeof UserPersonSchema>

export const UserPaymentServiceProviderSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the user object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the user object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  certificate_distinguished_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The distinguished name from the certificate used to identify this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({ description: "The user's avatar.", readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user sub-status. Can be: NONE',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The providers's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public nick name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserPaymentServiceProvider' })

export type UserPaymentServiceProvider = Schema.Schema.Type<typeof UserPaymentServiceProviderSchema>

export const UserApiKeyAnchoredUserSchema = Schema.Struct({
  UserPerson: Schema.optionalKey(
    UserPersonSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserCompany: Schema.optionalKey(
    UserCompanySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserPaymentServiceProvider: Schema.optionalKey(
    UserPaymentServiceProviderSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserApiKeyAnchoredUser' })

export type UserApiKeyAnchoredUser = Schema.Schema.Type<typeof UserApiKeyAnchoredUserSchema>

export const UserApiKeySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the user object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the user object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  requested_by_user: Schema.optionalKey(
    UserApiKeyAnchoredUserSchema.annotate({
      description: 'The user who requested access.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  granted_by_user: Schema.optionalKey(
    UserApiKeyAnchoredUserSchema.annotate({
      description: 'The user who granted access.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserApiKey' })

export type UserApiKey = Schema.Schema.Type<typeof UserApiKeySchema>

export const SessionServerCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The Id object of the created Session.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  Token: Schema.optionalKey(
    SessionServerTokenSchema.annotate({
      description: 'The token object of this Session.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  UserCompany: Schema.optionalKey(
    UserCompanySchema.annotate({
      description: 'The UserCompany object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  UserPerson: Schema.optionalKey(
    UserPersonSchema.annotate({
      description: 'The UserPerson object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  UserApiKey: Schema.optionalKey(
    UserApiKeySchema.annotate({
      description: 'The UserApiKey object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  UserPaymentServiceProvider: Schema.optionalKey(
    UserPaymentServiceProviderSchema.annotate({
      description: 'The UserPaymentServiceProvider object that is logged in with this Session.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SessionServerCreate' })

export type SessionServerCreate = Schema.Schema.Type<typeof SessionServerCreateSchema>

export const ShareInviteMonetaryAccountInquiryCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountInquiryCreate' })

export type ShareInviteMonetaryAccountInquiryCreate = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountInquiryCreateSchema
>

export const ShareInviteMonetaryAccountInquiryListingSchema = Schema.Struct({
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: "The label of the monetary account that's being shared.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who revoked the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_user_alias: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user to share with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the share applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  access_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of access that is in place.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relationship: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountInquiryListing' })

export type ShareInviteMonetaryAccountInquiryListing = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountInquiryListingSchema
>

export const ShareInviteMonetaryAccountInquiryReadSchema = Schema.Struct({
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: "The label of the monetary account that's being shared.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_revoked: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who revoked the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_user_alias: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user to share with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the share applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  access_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of access that is in place.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relationship: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountInquiryRead' })

export type ShareInviteMonetaryAccountInquiryRead = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountInquiryReadSchema
>

export const ShareInviteMonetaryAccountInquiryUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountInquiryUpdate' })

export type ShareInviteMonetaryAccountInquiryUpdate = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema
>

export const ShareInviteMonetaryAccountResponseListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the ShareInviteBankResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the ShareInviteBankResponse creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the ShareInviteBankResponse last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account and user who created the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_cancelled: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who cancelled the share if it has been revoked or rejected.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the draft share invite bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share_detail: Schema.optionalKey(
    ShareDetailSchema.annotate({
      description: 'The share details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  access_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: Schema.optionalKey(
    RelationUserSchema.annotate({
      description: 'All of the relation users towards this MA.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The share type, either STANDARD or MUTUAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expiration date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of this share. It is basically the monetary account description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountResponseListing' })

export type ShareInviteMonetaryAccountResponseListing = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountResponseListingSchema
>

export const ShareInviteMonetaryAccountResponseReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the ShareInviteBankResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the ShareInviteBankResponse creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of the ShareInviteBankResponse last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The monetary account and user who created the share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_cancelled: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who cancelled the share if it has been revoked or rejected.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the draft share invite bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share_detail: Schema.optionalKey(
    ShareDetailSchema.annotate({
      description: 'The share details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  access_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: Schema.optionalKey(
    RelationUserSchema.annotate({
      description: 'All of the relation users towards this MA.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  share_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The share type, either STANDARD or MUTUAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  start_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The start date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expiration date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of this share. It is basically the monetary account description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountResponseRead' })

export type ShareInviteMonetaryAccountResponseRead = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountResponseReadSchema
>

export const ShareInviteMonetaryAccountResponseUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'ShareInviteMonetaryAccountResponseUpdate' })

export type ShareInviteMonetaryAccountResponseUpdate = Schema.Schema.Type<
  typeof ShareInviteMonetaryAccountResponseUpdateSchema
>

export const SofortMerchantTransactionListingSchema = Schema.Struct({
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this sofort merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_guaranteed: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_requested: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_authentication_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to visit to ',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The error message of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'transaction ID' of the Sofort transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SofortMerchantTransactionListing' })

export type SofortMerchantTransactionListing = Schema.Schema.Type<
  typeof SofortMerchantTransactionListingSchema
>

export const SofortMerchantTransactionReadSchema = Schema.Struct({
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the monetary account this sofort merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account to add money to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The alias of the monetary account the money comes from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_guaranteed: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'In case of a successful transaction, the amount of money that will be transferred.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_requested: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested amount of money to add.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The BIC of the issuer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer_authentication_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to visit to ',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: Schema.optionalKey(
    Schema.Array(ErrorSchema).annotate({
      description: 'The error message of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The 'transaction ID' of the Sofort transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'SofortMerchantTransactionRead' })

export type SofortMerchantTransactionRead = Schema.Schema.Type<
  typeof SofortMerchantTransactionReadSchema
>

export const TokenQrRequestIdealSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The token passed from a site or read from a QR code.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'TokenQrRequestIdeal' })

export type TokenQrRequestIdeal = Schema.Schema.Type<typeof TokenQrRequestIdealSchema>

export const TokenQrRequestIdealCreateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_inquired: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The requested Amount.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_responded: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The Amount the RequestResponse was accepted with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the created RequestResponse. Can only be PENDING.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The shipping address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_billing: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'The billing address provided by the accepting user if an address was requested.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: 'The Geolocation where the RequestResponse was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the RequestResponse. Can be only be IDEAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subtype of the RequestResponse. Can be only be NONE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TokenQrRequestIdealCreate' })

export type TokenQrRequestIdealCreate = Schema.Schema.Type<typeof TokenQrRequestIdealCreateSchema>

export const TokenQrRequestSofortSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The token passed from a site or read from a QR code.',
    readOnly: false,
    writeOnly: true,
  }),
}).annotate({ identifier: 'TokenQrRequestSofort' })

export type TokenQrRequestSofort = Schema.Schema.Type<typeof TokenQrRequestSofortSchema>

export const TokenQrRequestSofortCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TokenQrRequestSofortCreate' })

export type TokenQrRequestSofortCreate = Schema.Schema.Type<typeof TokenQrRequestSofortCreateSchema>

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The parameter key.', readOnly: true, writeOnly: false }),
  ),
  parameter_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The parameter label.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Shows whether the parameter is required or not.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseRequirementFieldGroupValidationAsyncParams' })

export type TransferwiseRequirementFieldGroupValidationAsyncParams = Schema.Schema.Type<
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema
>

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to be used to validate user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  params: Schema.optionalKey(
    TransferwiseRequirementFieldGroupValidationAsyncParamsSchema.annotate({
      description: 'The parameters to send when validating user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseRequirementFieldGroupValidationAsync' })

export type TransferwiseRequirementFieldGroupValidationAsync = Schema.Schema.Type<
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema
>

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The key.', readOnly: true, writeOnly: false }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The label.', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'TransferwiseRequirementFieldGroupValuesAllowed' })

export type TransferwiseRequirementFieldGroupValuesAllowed = Schema.Schema.Type<
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema
>

export const TransferwiseRequirementFieldGroupSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The key of the field. This is the value to send as input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The field\'s input type: "text", "select" or "radio".',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The field name.', readOnly: true, writeOnly: false }),
  ),
  refresh_requirements_on_change: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the field is required.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formatting mask to guide user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  example: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An example value for this field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  min_length: Schema.optionalKey(
    Schema.String.annotate({
      description: "The minimum length of the field's value.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  max_length: Schema.optionalKey(
    Schema.String.annotate({
      description: "The maximum length of the field's value.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  validation_regexp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A regular expression which may be used to validate the user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  validation_async: Schema.optionalKey(
    TransferwiseRequirementFieldGroupValidationAsyncSchema.annotate({
      description: 'Details of an endpoint which may be used to validate the user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  values_allowed: Schema.optionalKey(
    TransferwiseRequirementFieldGroupValuesAllowedSchema.annotate({
      description: 'Shows which values are allowed for fields of type "select" or "radio".',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseRequirementFieldGroup' })

export type TransferwiseRequirementFieldGroup = Schema.Schema.Type<
  typeof TransferwiseRequirementFieldGroupSchema
>

export const TransferwiseRequirementFieldSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The name of the required field.',
    readOnly: false,
    writeOnly: true,
  }),
  value: Schema.String.annotate({
    description: 'The value of the required field.',
    readOnly: false,
    writeOnly: true,
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The descriptive label of the field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: Schema.optionalKey(
    TransferwiseRequirementFieldGroupSchema.annotate({
      description: 'The field group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseRequirementField' })

export type TransferwiseRequirementField = Schema.Schema.Type<
  typeof TransferwiseRequirementFieldSchema
>

export const TransferwiseAccountQuoteSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the receiving account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  name_account_holder: Schema.String.annotate({
    description: 'The name of the account holder.',
    readOnly: false,
    writeOnly: false,
  }),
  type: Schema.String.annotate({
    description:
      'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
    readOnly: false,
    writeOnly: true,
  }),
  detail: Schema.optionalKey(
    Schema.Array(TransferwiseRequirementFieldSchema).annotate({
      description:
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'TransferwiseAccountQuote' })

export type TransferwiseAccountQuote = Schema.Schema.Type<typeof TransferwiseAccountQuoteSchema>

export const TransferwiseAccountQuoteCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseAccountQuoteCreate' })

export type TransferwiseAccountQuoteCreate = Schema.Schema.Type<
  typeof TransferwiseAccountQuoteCreateSchema
>

export const TransferwiseAccountQuoteDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'TransferwiseAccountQuoteDelete',
})

export type TransferwiseAccountQuoteDelete = Schema.Schema.Type<
  typeof TransferwiseAccountQuoteDeleteSchema
>

export const TransferwiseAccountQuoteListingSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Transferwise's id of the account.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name_account_holder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the account holder.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bank_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The bank code.', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'TransferwiseAccountQuoteListing' })

export type TransferwiseAccountQuoteListing = Schema.Schema.Type<
  typeof TransferwiseAccountQuoteListingSchema
>

export const TransferwiseAccountQuoteReadSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Transferwise's id of the account.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name_account_holder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the account holder.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  account_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The account number.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bank_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The bank code.', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'TransferwiseAccountQuoteRead' })

export type TransferwiseAccountQuoteRead = Schema.Schema.Type<
  typeof TransferwiseAccountQuoteReadSchema
>

export const TransferwiseAccountRequirementSchema = Schema.Struct({
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country of the receiving account.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  name_account_holder: Schema.String.annotate({
    description: 'The name of the account holder.',
    readOnly: false,
    writeOnly: true,
  }),
  type: Schema.String.annotate({
    description:
      'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
    readOnly: false,
    writeOnly: false,
  }),
  detail: Schema.optionalKey(
    Schema.Array(TransferwiseRequirementFieldSchema).annotate({
      description:
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'TransferwiseAccountRequirement' })

export type TransferwiseAccountRequirement = Schema.Schema.Type<
  typeof TransferwiseAccountRequirementSchema
>

export const TransferwiseAccountRequirementCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseAccountRequirementCreate' })

export type TransferwiseAccountRequirementCreate = Schema.Schema.Type<
  typeof TransferwiseAccountRequirementCreateSchema
>

export const TransferwiseAccountRequirementListingSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A possible recipient account type.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label of the possible recipient account type to show to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(TransferwiseRequirementFieldSchema).annotate({
      description: 'The fields which the user needs to fill.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseAccountRequirementListing' })

export type TransferwiseAccountRequirementListing = Schema.Schema.Type<
  typeof TransferwiseAccountRequirementListingSchema
>

export const TransferwiseCurrencyListingSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code.', readOnly: true, writeOnly: false }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency name.', readOnly: true, writeOnly: false }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country code associated with the currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseCurrencyListing' })

export type TransferwiseCurrencyListing = Schema.Schema.Type<
  typeof TransferwiseCurrencyListingSchema
>

export const TransferwiseQuoteCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseQuoteCreate' })

export type TransferwiseQuoteCreate = Schema.Schema.Type<typeof TransferwiseQuoteCreateSchema>

export const TransferwiseQuoteReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the quote's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the quote's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The expiration timestamp of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quote id Transferwise needs.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The source amount.', readOnly: true, writeOnly: false }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The target amount.', readOnly: true, writeOnly: false }),
  ),
  amount_fee: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The fee amount.', readOnly: true, writeOnly: false }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rate.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated delivery time.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseQuoteRead' })

export type TransferwiseQuoteRead = Schema.Schema.Type<typeof TransferwiseQuoteReadSchema>

export const TransferwiseQuoteTemporarySchema = Schema.Struct({
  currency_source: Schema.String.annotate({
    description: 'The source currency.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_target: Schema.String.annotate({
    description: 'The target currency.',
    readOnly: false,
    writeOnly: true,
  }),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The source amount. Required if target amount is left empty.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The target amount. Required if source amount is left empty.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseQuoteTemporary' })

export type TransferwiseQuoteTemporary = Schema.Schema.Type<typeof TransferwiseQuoteTemporarySchema>

export const TransferwiseQuoteTemporaryCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseQuoteTemporaryCreate' })

export type TransferwiseQuoteTemporaryCreate = Schema.Schema.Type<
  typeof TransferwiseQuoteTemporaryCreateSchema
>

export const TransferwiseQuoteTemporaryReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The expiration timestamp of the quote. Will always be null for temporary quotes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The quote id Transferwise needs. Will always be null for temporary quotes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The source amount.', readOnly: true, writeOnly: false }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The target amount.', readOnly: true, writeOnly: false }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rate.', readOnly: true, writeOnly: false }),
  ),
}).annotate({ identifier: 'TransferwiseQuoteTemporaryRead' })

export type TransferwiseQuoteTemporaryRead = Schema.Schema.Type<
  typeof TransferwiseQuoteTemporaryReadSchema
>

export const TransferwiseTransferCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseTransferCreate' })

export type TransferwiseTransferCreate = Schema.Schema.Type<typeof TransferwiseTransferCreateSchema>

export const TransferwiseTransferListingSchema = Schema.Struct({
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
  ),
  status_transferwise: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status as Transferwise reports it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_transferwise_issue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The source amount.', readOnly: true, writeOnly: false }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The target amount.', readOnly: true, writeOnly: false }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pay_in_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Pay-In reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_delivery_estimate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated delivery time.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote: Schema.optionalKey(
    TransferwiseQuoteSchema.annotate({
      description: 'The quote details used to created the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseTransferListing' })

export type TransferwiseTransferListing = Schema.Schema.Type<
  typeof TransferwiseTransferListingSchema
>

export const TransferwiseTransferReadSchema = Schema.Struct({
  alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description:
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
  ),
  status_transferwise: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status as Transferwise reports it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_transferwise_issue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_source: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The source amount.', readOnly: true, writeOnly: false }),
  ),
  amount_target: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The target amount.', readOnly: true, writeOnly: false }),
  ),
  rate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pay_in_reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Pay-In reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_delivery_estimate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The estimated delivery time.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote: Schema.optionalKey(
    TransferwiseQuoteSchema.annotate({
      description: 'The quote details used to created the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseTransferRead' })

export type TransferwiseTransferRead = Schema.Schema.Type<typeof TransferwiseTransferReadSchema>

export const TransferwiseTransferRequirementSchema = Schema.Struct({
  recipient_id: Schema.String.annotate({
    description: 'The id of the target account.',
    readOnly: false,
    writeOnly: true,
  }),
  detail: Schema.optionalKey(
    Schema.Array(TransferwiseRequirementFieldSchema).annotate({
      description:
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'TransferwiseTransferRequirement' })

export type TransferwiseTransferRequirement = Schema.Schema.Type<
  typeof TransferwiseTransferRequirementSchema
>

export const TransferwiseTransferRequirementCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseTransferRequirementCreate' })

export type TransferwiseTransferRequirementCreate = Schema.Schema.Type<
  typeof TransferwiseTransferRequirementCreateSchema
>

export const TransferwiseUserSchema = Schema.Struct({
  oauth_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
}).annotate({ identifier: 'TransferwiseUser' })

export type TransferwiseUser = Schema.Schema.Type<typeof TransferwiseUserSchema>

export const TransferwiseUserCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseUserCreate' })

export type TransferwiseUserCreate = Schema.Schema.Type<typeof TransferwiseUserCreateSchema>

export const TransferwiseUserListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the TransferwiseUser.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the TransferwiseUser's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the TransferwiseUser's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name the user is registered with at TransferWise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email the user is registered with at TransferWise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The source of the user at TransferWise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TransferwiseUserListing' })

export type TransferwiseUserListing = Schema.Schema.Type<typeof TransferwiseUserListingSchema>

export const TreeProgressListingSchema = Schema.Struct({
  number_of_tree: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of trees this user and all users have planted.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  progress_tree_next: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The progress towards the next tree.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url_invite_profile: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the invite profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The label of the user the progress belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'TreeProgressListing' })

export type TreeProgressListing = Schema.Schema.Type<typeof TreeProgressListingSchema>

export const UserCompanyNameListingSchema = Schema.Struct({
  name_array: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All known (trade) names for a user company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserCompanyNameListing' })

export type UserCompanyNameListing = Schema.Schema.Type<typeof UserCompanyNameListingSchema>

export const UserCompanyReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the modified company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the company object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the company object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The company name.', readOnly: true, writeOnly: false }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's display name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's public nick name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  legal_form: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's legal form.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_of_business_entity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of business entity.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sector_of_industry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The sector of industry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_bank_iban: Schema.optionalKey(
    Schema.String.annotate({
      description: "The company's other bank account IBAN, through which we verify it.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({
      description: "The company's avatar.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_main: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's main address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_postal: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's postal address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The company's shipping address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  version_terms_of_service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  directors: Schema.optionalKey(
    Schema.Array(LabelUserSchema).annotate({
      description: "The existing bunq aliases for the company's directors.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country as an ISO 3166-1 alpha-2 country code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ubo: Schema.optionalKey(
    Schema.Array(UboSchema).annotate({
      description:
        "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The setting for the session timeout of the company in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit_without_confirmation_login: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount the company can pay in the session without asking for credentials.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterSchema).annotate({
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  customer: Schema.optionalKey(
    CustomerSchema.annotate({
      description: 'The customer profile of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  customer_limit: Schema.optionalKey(
    CustomerLimitSchema.annotate({
      description: 'The customer limits of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  billing_contract: Schema.optionalKey(
    Schema.Array(BillingContractSubscriptionSchema).annotate({
      description: 'The subscription of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  deny_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user deny reason.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(RelationUserSchema).annotate({
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  tax_resident: Schema.optionalKey(
    Schema.Array(TaxResidentSchema).annotate({
      description: "The user's tax residence numbers for different countries.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserCompanyRead' })

export type UserCompanyRead = Schema.Schema.Type<typeof UserCompanyReadSchema>

export const UserCompanyUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the modified company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserCompanyUpdate' })

export type UserCompanyUpdate = Schema.Schema.Type<typeof UserCompanyUpdateSchema>

export const UserCredentialPasswordIpListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the credential object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the credential object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status is PENDING_FIRST_USE: the value of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  permitted_device: Schema.optionalKey(
    PermittedDeviceSchema.annotate({
      description:
        'When the status is ACTIVE: the details of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserCredentialPasswordIpListing' })

export type UserCredentialPasswordIpListing = Schema.Schema.Type<
  typeof UserCredentialPasswordIpListingSchema
>

export const UserCredentialPasswordIpReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the credential object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the credential object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'When the status is PENDING_FIRST_USE: the value of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  permitted_device: Schema.optionalKey(
    PermittedDeviceSchema.annotate({
      description:
        'When the status is ACTIVE: the details of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserCredentialPasswordIpRead' })

export type UserCredentialPasswordIpRead = Schema.Schema.Type<
  typeof UserCredentialPasswordIpReadSchema
>

export const UserLegalNameListingSchema = Schema.Struct({
  legal_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'All legal names that can be used by the user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserLegalNameListing' })

export type UserLegalNameListing = Schema.Schema.Type<typeof UserLegalNameListingSchema>

export const UserListingSchema = Schema.Struct({
  UserPerson: Schema.optionalKey(
    UserPersonSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserCompany: Schema.optionalKey(
    UserCompanySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserApiKey: Schema.optionalKey(
    UserApiKeySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserPaymentServiceProvider: Schema.optionalKey(
    UserPaymentServiceProviderSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserListing' })

export type UserListing = Schema.Schema.Type<typeof UserListingSchema>

export const UserPaymentServiceProviderReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the user object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the user object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  certificate_distinguished_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The distinguished name from the certificate used to identify this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({ description: "The user's avatar.", readOnly: true, writeOnly: false }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user sub-status. Can be: NONE',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The providers's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public nick name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserPaymentServiceProviderRead' })

export type UserPaymentServiceProviderRead = Schema.Schema.Type<
  typeof UserPaymentServiceProviderReadSchema
>

export const UserPersonReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the modified person object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the person object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of the person object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's first name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's middle name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's last name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  legal_name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's legal name.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The display name for the person.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The public nick name for the person.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  alias: Schema.optionalKey(
    Schema.Array(PointerSchema).annotate({
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  tax_resident: Schema.optionalKey(
    Schema.Array(TaxResidentSchema).annotate({
      description: "The user's tax residence numbers for different countries.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_main: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The person's main address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_postal: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The person's postal address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  address_shipping: Schema.optionalKey(
    AddressSchema.annotate({
      description: "The person's shipping address.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's date of birth. Accepts ISO8601 date formats.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  place_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's place of birth.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country_of_birth: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  nationality: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_nationality: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "All of the person's nationalities.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  gender: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: Schema.optionalKey(
    AvatarSchema.annotate({ description: "The user's avatar.", readOnly: true, writeOnly: false }),
  ),
  version_terms_of_service: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit_without_confirmation_login: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The amount the user can pay in the session without asking for credentials.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  notification_filters: Schema.optionalKey(
    Schema.Array(NotificationFilterSchema).annotate({
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relations: Schema.optionalKey(
    Schema.Array(RelationUserSchema).annotate({
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserPersonRead' })

export type UserPersonRead = Schema.Schema.Type<typeof UserPersonReadSchema>

export const UserPersonUpdateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the modified person object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserPersonUpdate' })

export type UserPersonUpdate = Schema.Schema.Type<typeof UserPersonUpdateSchema>

export const UserReadSchema = Schema.Struct({
  UserPerson: Schema.optionalKey(
    UserPersonSchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserCompany: Schema.optionalKey(
    UserCompanySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserApiKey: Schema.optionalKey(
    UserApiKeySchema.annotate({ description: '', readOnly: true, writeOnly: false }),
  ),
  UserPaymentServiceProvider: Schema.optionalKey(
    UserPaymentServiceProviderSchema.annotate({
      description: '',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'UserRead' })

export type UserRead = Schema.Schema.Type<typeof UserReadSchema>

export const WhitelistSddListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddListing' })

export type WhitelistSddListing = Schema.Schema.Type<typeof WhitelistSddListingSchema>

export const WhitelistSddMonetaryAccountPayingListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddMonetaryAccountPayingListing' })

export type WhitelistSddMonetaryAccountPayingListing = Schema.Schema.Type<
  typeof WhitelistSddMonetaryAccountPayingListingSchema
>

export const WhitelistSddMonetaryAccountPayingReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddMonetaryAccountPayingRead' })

export type WhitelistSddMonetaryAccountPayingRead = Schema.Schema.Type<
  typeof WhitelistSddMonetaryAccountPayingReadSchema
>

export const WhitelistSddOneOffSchema = Schema.Struct({
  monetary_account_paying_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the monetary account of which you want to pay from.',
    readOnly: false,
    writeOnly: false,
  }),
  request_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the request for which you want to whitelist the originating SDD.',
    readOnly: false,
    writeOnly: true,
  }),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_payment: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddOneOff' })

export type WhitelistSddOneOff = Schema.Schema.Type<typeof WhitelistSddOneOffSchema>

export const WhitelistSddOneOffCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddOneOffCreate' })

export type WhitelistSddOneOffCreate = Schema.Schema.Type<typeof WhitelistSddOneOffCreateSchema>

export const WhitelistSddOneOffDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'WhitelistSddOneOffDelete',
})

export type WhitelistSddOneOffDelete = Schema.Schema.Type<typeof WhitelistSddOneOffDeleteSchema>

export const WhitelistSddOneOffListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_payment: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of routing for this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddOneOffListing' })

export type WhitelistSddOneOffListing = Schema.Schema.Type<typeof WhitelistSddOneOffListingSchema>

export const WhitelistSddOneOffReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_payment: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of routing for this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddOneOffRead' })

export type WhitelistSddOneOffRead = Schema.Schema.Type<typeof WhitelistSddOneOffReadSchema>

export const WhitelistSddOneOffUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddOneOffUpdate' })

export type WhitelistSddOneOffUpdate = Schema.Schema.Type<typeof WhitelistSddOneOffUpdateSchema>

export const WhitelistSddReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddRead' })

export type WhitelistSddRead = Schema.Schema.Type<typeof WhitelistSddReadSchema>

export const WhitelistSddRecurringSchema = Schema.Struct({
  monetary_account_paying_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the monetary account of which you want to pay from.',
    readOnly: false,
    writeOnly: false,
  }),
  request_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'ID of the request for which you want to whitelist the originating SDD.',
    readOnly: false,
    writeOnly: true,
  }),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_payment: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddRecurring' })

export type WhitelistSddRecurring = Schema.Schema.Type<typeof WhitelistSddRecurringSchema>

export const WhitelistSddRecurringCreateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddRecurringCreate' })

export type WhitelistSddRecurringCreate = Schema.Schema.Type<
  typeof WhitelistSddRecurringCreateSchema
>

export const WhitelistSddRecurringDeleteSchema = Schema.Struct({}).annotate({
  identifier: 'WhitelistSddRecurringDelete',
})

export type WhitelistSddRecurringDelete = Schema.Schema.Type<
  typeof WhitelistSddRecurringDeleteSchema
>

export const WhitelistSddRecurringListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_payment: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of routing for this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddRecurringListing' })

export type WhitelistSddRecurringListing = Schema.Schema.Type<
  typeof WhitelistSddRecurringListingSchema
>

export const WhitelistSddRecurringReadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_incoming_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: Schema.optionalKey(
    LabelMonetaryAccountSchema.annotate({
      description: 'The account to which payments will be paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The monthly maximum amount that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_payment: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The maximum amount per payment that can be deducted from the target account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: Schema.optionalKey(
    LabelUserSchema.annotate({
      description: 'The user who created the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  routing_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of routing for this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddRecurringRead' })

export type WhitelistSddRecurringRead = Schema.Schema.Type<typeof WhitelistSddRecurringReadSchema>

export const WhitelistSddRecurringUpdateSchema = Schema.Struct({
  Id: Schema.optionalKey(
    BunqIdSchema.annotate({
      description: 'The id of the created item',
      readOnly: true,
      writeOnly: false,
    }),
  ),
}).annotate({ identifier: 'WhitelistSddRecurringUpdate' })

export type WhitelistSddRecurringUpdate = Schema.Schema.Type<
  typeof WhitelistSddRecurringUpdateSchema
>

export const CacheControlParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UserAgentParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqLanguageParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqRegionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqClientRequestIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqGeolocationParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqClientSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqClientAuthenticationParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const XBunqAttachmentDescriptionParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)

export const XBunqClientRequestIdHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqClientResponseIdHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XBunqServerSignatureHeaderSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const GenericErrorResponse = {
  description: 'This is how the error response looks like for 4XX response codes',
  headers: {
    'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
    'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
    'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
  },
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(Schema.Struct({ Error: Schema.optionalKey(ErrorSchema) })),
      ),
    },
  },
}
