import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AttachmentMasterCardActionRefundSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the attached Attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentMasterCardActionRefund' }),
)

export type AttachmentMasterCardActionRefund = v.InferOutput<
  typeof AttachmentMasterCardActionRefundSchema
>

export const AdditionalInformationSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMasterCardActionRefundSchema),
        v.description('The Attachments to attach to the refund request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category of the refund, required for chargeback.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      comment: v.pipe(
        v.string(),
        v.description('Comment about the refund.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description('The reason to refund, required for chargeback.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      terms_and_conditions: v.pipe(
        v.string(),
        v.description('Proof that the user acknowledged the terms and conditions for chargebacks.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AdditionalInformation' }),
)

export type AdditionalInformation = v.InferOutput<typeof AdditionalInformationSchema>

export const AddressSchema = v.pipe(
  v.partial(
    v.object({
      city: v.pipe(
        v.string(),
        v.description('The city.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country as an ISO 3166-1 alpha-2 country code.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      extra: v.pipe(
        v.string(),
        v.description('The apartment, building or other extra information for addresses.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      house_number: v.pipe(
        v.string(),
        v.description('The house number.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      is_user_address_updated: v.pipe(
        v.boolean(),
        v.description('To show whether user created or updated her address for app event listing.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mailbox_name: v.pipe(
        v.string(),
        v.description('The name on the mailbox (only used for Postal addresses).'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      po_box: v.pipe(
        v.string(),
        v.description('The PO box.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      postal_code: v.pipe(
        v.string(),
        v.description('The postal code.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      province: v.pipe(
        v.string(),
        v.description('The province according to local standard.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      street: v.pipe(
        v.string(),
        v.description('The street.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const AmountSchema = v.pipe(
  v.partial(
    v.object({
      currency: v.pipe(
        v.string(),
        v.description('The currency of the amount. It is an ISO 4217 formatted currency code.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The amount formatted to two decimal places.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const AttachmentUrlSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The file type of attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL where the attachment can be downloaded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentUrl' }),
)

export type AttachmentUrl = v.InferOutput<typeof AttachmentUrlSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      content_type: v.pipe(
        v.string(),
        v.description("The content type of the attachment's file."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      urls: v.pipe(
        v.array(AttachmentUrlSchema),
        v.description('The URLs where the file can be downloaded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttachmentConversationContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'AttachmentConversationContentListing' }),
)

export type AttachmentConversationContentListing = v.InferOutput<
  typeof AttachmentConversationContentListingSchema
>

export const AttachmentMonetaryAccountSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'AttachmentMonetaryAccount' }),
)

export type AttachmentMonetaryAccount = v.InferOutput<typeof AttachmentMonetaryAccountSchema>

export const AttachmentMonetaryAccountContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'AttachmentMonetaryAccountContentListing' }),
)

export type AttachmentMonetaryAccountContentListing = v.InferOutput<
  typeof AttachmentMonetaryAccountContentListingSchema
>

export const AttachmentMonetaryAccountCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the attachment created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentMonetaryAccountCreate' }),
)

export type AttachmentMonetaryAccountCreate = v.InferOutput<
  typeof AttachmentMonetaryAccountCreateSchema
>

export const AttachmentMonetaryAccountPaymentSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the attached Attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount this Attachment is attached from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentMonetaryAccountPayment' }),
)

export type AttachmentMonetaryAccountPayment = v.InferOutput<
  typeof AttachmentMonetaryAccountPaymentSchema
>

export const AttachmentPublicSchema = v.pipe(v.object({}), v.metadata({ ref: 'AttachmentPublic' }))

export type AttachmentPublic = v.InferOutput<typeof AttachmentPublicSchema>

export const AttachmentPublicContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'AttachmentPublicContentListing' }),
)

export type AttachmentPublicContentListing = v.InferOutput<
  typeof AttachmentPublicContentListingSchema
>

export const BunqIdSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('An integer ID of an object. Unique per object type.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqId' }),
)

export type BunqId = v.InferOutput<typeof BunqIdSchema>

export const AttachmentPublicCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentPublicCreate' }),
)

export type AttachmentPublicCreate = v.InferOutput<typeof AttachmentPublicCreateSchema>

export const AttachmentPublicReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        AttachmentSchema,
        v.description('The attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the attachment's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the attachment's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The UUID of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentPublicRead' }),
)

export type AttachmentPublicRead = v.InferOutput<typeof AttachmentPublicReadSchema>

export const AttachmentUserContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'AttachmentUserContentListing' }),
)

export type AttachmentUserContentListing = v.InferOutput<typeof AttachmentUserContentListingSchema>

export const AttachmentUserReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        AttachmentSchema,
        v.description('The attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the attachment's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the attachment's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AttachmentUserRead' }),
)

export type AttachmentUserRead = v.InferOutput<typeof AttachmentUserReadSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      attachment_public_uuid: v.pipe(
        v.string(),
        v.description('The public UUID of the public attachment containing the image.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      content_type: v.pipe(
        v.string(),
        v.description('The content-type as a MIME filetype.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      height: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The image height in pixels.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      width: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The image width in pixels.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const AvatarSchema = v.pipe(
  v.partial(
    v.object({
      anchor_uuid: v.pipe(
        v.string(),
        v.description('The public UUID of object this avatar is anchored to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      image: v.pipe(
        v.array(ImageSchema),
        v.description('The actual image information of this avatar.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      style: v.pipe(
        v.string(),
        v.description('The style (if applicable) for this Avatar.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The public UUID of the avatar.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Avatar' }),
)

export type Avatar = v.InferOutput<typeof AvatarSchema>

export const AvatarCreateSchema = v.pipe(
  v.partial(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.description('The UUID of the created avatar.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AvatarCreate' }),
)

export type AvatarCreate = v.InferOutput<typeof AvatarCreateSchema>

export const AvatarReadSchema = v.pipe(
  v.partial(
    v.object({
      image: v.pipe(
        v.array(ImageSchema),
        v.description('The content type of the image.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The UUID of the created avatar.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'AvatarRead' }),
)

export type AvatarRead = v.InferOutput<typeof AvatarReadSchema>

export const PointerSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The alias name.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      service: v.pipe(
        v.string(),
        v.description('The pointer service. Only required for external counterparties.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The alias value.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Pointer' }),
)

export type Pointer = v.InferOutput<typeof PointerSchema>

export const LabelUserSchema = v.pipe(
  v.partial(
    v.object({
      avatar: v.pipe(
        AvatarSchema,
        v.description('The current avatar of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the user. 000 stands for "unknown"'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The name to be displayed for this user, as it was given on the request.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description('The current nickname of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The public UUID of the label-user.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'LabelUser' }),
)

export type LabelUser = v.InferOutput<typeof LabelUserSchema>

export const LabelMonetaryAccountSchema = v.pipe(
  v.partial(
    v.object({
      avatar: v.pipe(
        AvatarSchema,
        v.description('The avatar of the monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunq_me: v.pipe(
        PointerSchema,
        v.description('Bunq.me pointer with type and value.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The name to display with this monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      iban: v.pipe(
        v.string(),
        v.description('The IBAN of the monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      is_light: v.pipe(
        v.boolean(),
        v.description('Whether or not the monetary account is light.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user: v.pipe(
        LabelUserSchema,
        v.description('The user this monetary account belongs to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_category_code: v.pipe(
        v.string(),
        v.description('The merchant category code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      swift_account_number: v.pipe(
        v.string(),
        v.description('The account number used for a SWIFT payment. May or may not be an IBAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      swift_bic: v.pipe(
        v.string(),
        v.description('The BIC used for a SWIFT payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transferwise_account_number: v.pipe(
        v.string(),
        v.description(
          'The account number used for a Transferwise payment. May or may not be an IBAN.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transferwise_bank_code: v.pipe(
        v.string(),
        v.description('The bank code used for a Transferwise payment. May or may not be a BIC.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'LabelMonetaryAccount' }),
)

export type LabelMonetaryAccount = v.InferOutput<typeof LabelMonetaryAccountSchema>

export const BankSwitchServiceNetherlandsIncomingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the monetary of this switch service.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        AttachmentSchema,
        v.description('Reference to the bank transfer form for this switch-service.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description("The IBAN alias that's displayed for this switch service."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the switch service.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The sub status of the switch service.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The timestamp when the switch service ends.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start_actual: v.pipe(
        v.string(),
        v.description('The timestamp when the switch service actually starts.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start_desired: v.pipe(
        v.string(),
        v.description('The timestamp when the switch service desired to be start.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias: v.pipe(
        LabelUserSchema,
        v.description('The label of the user creator of this switch service.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BankSwitchServiceNetherlandsIncoming' }),
)

export type BankSwitchServiceNetherlandsIncoming = v.InferOutput<
  typeof BankSwitchServiceNetherlandsIncomingSchema
>

export const GeolocationSchema = v.pipe(
  v.partial(
    v.object({
      altitude: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The altitude for a geolocation restriction.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      latitude: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The latitude for a geolocation restriction.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      longitude: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The longitude for a geolocation restriction.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      radius: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The radius for a geolocation restriction.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Geolocation' }),
)

export type Geolocation = v.InferOutput<typeof GeolocationSchema>

export const ErrorSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        error_description: v.pipe(v.string(), v.description('The error description in English.')),
        error_description_translated: v.pipe(
          v.string(),
          v.description("The error description translated to the user's language."),
        ),
      }),
    ),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const RequestInquiryReferenceSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the request inquiry (batch).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryReference' }),
)

export type RequestInquiryReference = v.InferOutput<typeof RequestInquiryReferenceSchema>

type PaymentType = {
  address_billing?: v.InferOutput<typeof AddressSchema> | undefined
  address_shipping?: v.InferOutput<typeof AddressSchema> | undefined
  alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  allow_bunqto?: boolean | undefined
  amount?: v.InferOutput<typeof AmountSchema> | undefined
  attachment?: v.InferOutput<typeof AttachmentMonetaryAccountPaymentSchema>[] | undefined
  balance_after_mutation?: v.InferOutput<typeof AmountSchema> | undefined
  batch_id?: number | undefined
  bunqto_expiry?: string | undefined
  bunqto_share_url?: string | undefined
  bunqto_status?: string | undefined
  bunqto_sub_status?: string | undefined
  bunqto_time_responded?: string | undefined
  counterparty_alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  created?: string | undefined
  description?: string | undefined
  geolocation?: v.InferOutput<typeof GeolocationSchema> | undefined
  id?: number | undefined
  merchant_reference?: string | undefined
  monetary_account_id?: number | undefined
  payment_auto_allocate_instance?:
    | v.InferOutput<typeof PaymentAutoAllocateInstanceSchema>
    | undefined
  request_reference_split_the_bill?:
    | v.InferOutput<typeof RequestInquiryReferenceSchema>[]
    | undefined
  scheduled_id?: number | undefined
  sub_type?: string | undefined
  type?: string | undefined
  updated?: string | undefined
}

export const PaymentSchema: v.GenericSchema<PaymentType> = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description('A billing Address provided with the Payment, currently unused.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description('A shipping Address provided with the Payment, currently unused.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      allow_bunqto: v.pipe(
        v.boolean(),
        v.description('Whether or not sending a bunq.to payment is allowed.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description(
          'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The Attachments attached to the Payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      balance_after_mutation: v.pipe(
        AmountSchema,
        v.description('The new balance of the monetary account after the mutation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      batch_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentBatch if this Payment was part of one.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_expiry: v.pipe(
        v.string(),
        v.description('When bunq.to payment is about to expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_share_url: v.pipe(
        v.string(),
        v.description('The status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_status: v.pipe(
        v.string(),
        v.description('The status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_sub_status: v.pipe(
        v.string(),
        v.description('The sub status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the bunq.to payment was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the Payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the Payment was done from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created Payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description('Optional data included with the Payment specific to the merchant.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_auto_allocate_instance: v.pipe(
        v.lazy(() => PaymentAutoAllocateInstanceSchema),
        v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the JobScheduled if the Payment was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Payment' }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

type PaymentAutoAllocateInstanceType = {
  created?: string | undefined
  error_message?: v.InferOutput<typeof ErrorSchema>[] | undefined
  id?: number | undefined
  payment_auto_allocate_id?: number | undefined
  payment_batch?: v.InferOutput<typeof PaymentBatchSchema> | undefined
  payment_id?: number | undefined
  status?: string | undefined
  updated?: string | undefined
}

export const PaymentAutoAllocateInstanceSchema: v.GenericSchema<PaymentAutoAllocateInstanceType> =
  v.pipe(
    v.partial(
      v.object({
        created: v.pipe(
          v.string(),
          v.description('The timestamp when the PaymentAutoAllocateInstance was created.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        error_message: v.pipe(
          v.array(ErrorSchema),
          v.description('The error message, if the payment auto allocating failed.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the PaymentAutoAllocateInstance.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        payment_auto_allocate_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the payment auto allocate this instance belongs to.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        payment_batch: v.pipe(
          v.lazy(() => PaymentBatchSchema),
          v.description('The payment batch allocating all the payments.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        payment_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the payment that triggered the allocating of the payments.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        status: v.pipe(
          v.string(),
          v.description('The status of the payment auto allocate instance. SUCCEEDED or FAILED.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
        updated: v.pipe(
          v.string(),
          v.description('The timestamp when the PaymentAutoAllocateInstance was last updated.'),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      }),
    ),
    v.metadata({ ref: 'PaymentAutoAllocateInstance' }),
  )

export type PaymentAutoAllocateInstance = v.InferOutput<typeof PaymentAutoAllocateInstanceSchema>

type PaymentBatchType = {
  payments?: v.InferOutput<typeof PaymentBatchAnchoredPaymentSchema> | undefined
}

export const PaymentBatchSchema: v.GenericSchema<PaymentBatchType> = v.pipe(
  v.partial(
    v.object({
      payments: v.pipe(
        v.lazy(() => PaymentBatchAnchoredPaymentSchema),
        v.description('The list of mutations that were made.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentBatch' }),
)

export type PaymentBatch = v.InferOutput<typeof PaymentBatchSchema>

type PaymentBatchAnchoredPaymentType = {
  Payment?: v.InferOutput<typeof PaymentSchema>[] | undefined
}

export const PaymentBatchAnchoredPaymentSchema: v.GenericSchema<PaymentBatchAnchoredPaymentType> =
  v.pipe(
    v.partial(
      v.object({
        Payment: v.pipe(
          v.array(v.lazy(() => PaymentSchema)),
          v.description(''),
          v.metadata({ readOnly: true, writeOnly: false }),
        ),
      }),
    ),
    v.metadata({ ref: 'PaymentBatchAnchoredPayment' }),
  )

export type PaymentBatchAnchoredPayment = v.InferOutput<typeof PaymentBatchAnchoredPaymentSchema>

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = v.pipe(
  v.partial(
    v.object({
      bank_switch_service: v.pipe(
        BankSwitchServiceNetherlandsIncomingSchema,
        v.description('The bank switch service details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment made using bank switch service.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BankSwitchServiceNetherlandsIncomingPayment' }),
)

export type BankSwitchServiceNetherlandsIncomingPayment = v.InferOutput<
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      bank_switch_service: v.pipe(
        BankSwitchServiceNetherlandsIncomingSchema,
        v.description('The bank switch service details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment made using bank switch service.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BankSwitchServiceNetherlandsIncomingPaymentRead' }),
)

export type BankSwitchServiceNetherlandsIncomingPaymentRead = v.InferOutput<
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const BillingContractSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      contract_date_end: v.pipe(
        v.string(),
        v.description('The date until when the billing contract is valid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      contract_date_start: v.pipe(
        v.string(),
        v.description('The date from when the billing contract is valid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      contract_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the billing contract.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the billing contract was made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the billing contract.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The subscription status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subscription substatus.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      subscription_type: v.pipe(
        v.string(),
        v.description(
          'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      subscription_type_downgrade: v.pipe(
        v.string(),
        v.description(
          'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the billing contract was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BillingContractSubscription' }),
)

export type BillingContractSubscription = v.InferOutput<typeof BillingContractSubscriptionSchema>

export const BillingContractSubscriptionListingSchema = v.pipe(
  v.partial(
    v.object({
      contract_date_end: v.pipe(
        v.string(),
        v.description('The date until when the billing contract is valid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      contract_date_start: v.pipe(
        v.string(),
        v.description('The date from when the billing contract is valid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      contract_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the billing contract.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the billing contract was made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the billing contract.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The subscription status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subscription substatus.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      subscription_type: v.pipe(
        v.string(),
        v.description(
          'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      subscription_type_downgrade: v.pipe(
        v.string(),
        v.description(
          'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the billing contract was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BillingContractSubscriptionListing' }),
)

export type BillingContractSubscriptionListing = v.InferOutput<
  typeof BillingContractSubscriptionListingSchema
>

export const BirdeePortfolioAllocationSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description('Monetary amount of the financial instrument in the portfolio.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_asset_class: v.pipe(
        v.string(),
        v.description('Asset Class of the instrument.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_asset_class_name: v.pipe(
        v.string(),
        v.description('Name of the asset class.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_currency: v.pipe(
        v.string(),
        v.description('Currency of the instrument.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_isin: v.pipe(
        v.string(),
        v.description('ISIN code of the instrument.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_key_information_document_uri: v.pipe(
        v.string(),
        v.description('Key Information Document of the instrument.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_name: v.pipe(
        v.string(),
        v.description('Name of the instrument.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      instrument_region_name: v.pipe(
        v.string(),
        v.description('Name of the geographical region covered by the instrument'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      price: v.pipe(
        v.string(),
        v.description('Unit price of the financial instrument.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      quantity: v.pipe(
        v.string(),
        v.description('Quantity of the financial instrument in the portfolio.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      weight: v.pipe(
        v.string(),
        v.description('Weight of the financial instrument in the model portfolio.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BirdeePortfolioAllocation' }),
)

export type BirdeePortfolioAllocation = v.InferOutput<typeof BirdeePortfolioAllocationSchema>

export const BirdeeInvestmentPortfolioBalanceSchema = v.pipe(
  v.partial(
    v.object({
      amount_available: v.pipe(
        AmountSchema,
        v.description(
          'The current valuation of the portfolio, minus any amount pending withdrawal.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_deposit_pending: v.pipe(
        AmountSchema,
        v.description("The amount that's sent to Birdee, but pending investment on the portfolio."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_deposit_total: v.pipe(
        AmountSchema,
        v.description('The total amount deposited.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_fee_total: v.pipe(
        AmountSchema,
        v.description('The total fee amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_profit: v.pipe(
        AmountSchema,
        v.description(
          'The difference between the netto deposited amount and the current valuation.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_withdrawal_pending: v.pipe(
        AmountSchema,
        v.description("The amount that's sent to Birdee, but pending withdrawal."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_withdrawal_total: v.pipe(
        AmountSchema,
        v.description('The total amount withdrawn.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BirdeeInvestmentPortfolioBalance' }),
)

export type BirdeeInvestmentPortfolioBalance = v.InferOutput<
  typeof BirdeeInvestmentPortfolioBalanceSchema
>

export const BirdeeInvestmentPortfolioGoalSchema = v.pipe(
  v.partial(
    v.object({
      amount_target: v.pipe(
        AmountSchema,
        v.description('The investment goal amount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The investment goal end time.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BirdeeInvestmentPortfolioGoal' }),
)

export type BirdeeInvestmentPortfolioGoal = v.InferOutput<
  typeof BirdeeInvestmentPortfolioGoalSchema
>

export const BirdeeInvestmentPortfolioSchema = v.pipe(
  v.partial(
    v.object({
      allocations: v.pipe(
        v.array(BirdeePortfolioAllocationSchema),
        v.description('The allocations of the investment portfolio.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        BirdeeInvestmentPortfolioBalanceSchema,
        v.description('The investment portfolio balance.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      goal: v.pipe(
        BirdeeInvestmentPortfolioGoalSchema,
        v.description('The investment goal.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      investment_theme: v.pipe(
        v.string(),
        v.description('The investment theme.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name associated with the investment portfolio.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      number_of_strategy_change_annual_maximum: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of strategy changes in a year.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      number_of_strategy_change_annual_used: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of strategy changes used.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      risk_profile_type: v.pipe(
        v.string(),
        v.description('The type of risk profile associated with the portfolio.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status of the portfolio.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BirdeeInvestmentPortfolio' }),
)

export type BirdeeInvestmentPortfolio = v.InferOutput<typeof BirdeeInvestmentPortfolioSchema>

export const BunqMeFundraiserProfileSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        AttachmentPublicSchema,
        v.description('The attachment attached to the fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      color: v.pipe(
        v.string(),
        v.description('The color chosen for the bunq.me fundraiser profile in hexadecimal format.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invite_profile_name: v.pipe(
        v.string(),
        v.description('Provided if the user has enabled their invite link.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pointer: v.pipe(
        PointerSchema,
        v.description(
          'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description('The URL which the user is sent to when a payment is completed.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeFundraiserProfile' }),
)

export type BunqMeFundraiserProfile = v.InferOutput<typeof BunqMeFundraiserProfileSchema>

export const BunqMeFundraiserProfileUserListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        AttachmentPublicSchema,
        v.description('The attachment used for the background of the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      color: v.pipe(
        v.string(),
        v.description('The color chosen for the bunq.me fundraiser profile in hexadecimal format.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the monetary account on which you want to receive bunq.me payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      owner_user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the user owning the profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pointer: v.pipe(
        PointerSchema,
        v.description(
          'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description('The URL which the user is sent to when a payment is completed.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeFundraiserProfileUserListing' }),
)

export type BunqMeFundraiserProfileUserListing = v.InferOutput<
  typeof BunqMeFundraiserProfileUserListingSchema
>

export const BunqMeFundraiserProfileUserReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        AttachmentPublicSchema,
        v.description('The attachment used for the background of the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      color: v.pipe(
        v.string(),
        v.description('The color chosen for the bunq.me fundraiser profile in hexadecimal format.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the monetary account on which you want to receive bunq.me payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      owner_user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the user owning the profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pointer: v.pipe(
        PointerSchema,
        v.description(
          'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description('The URL which the user is sent to when a payment is completed.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeFundraiserProfileUserRead' }),
)

export type BunqMeFundraiserProfileUserRead = v.InferOutput<
  typeof BunqMeFundraiserProfileUserReadSchema
>

export const BunqMeFundraiserResultSchema = v.pipe(
  v.partial(
    v.object({
      bunqme_fundraiser_profile: v.pipe(
        BunqMeFundraiserProfileSchema,
        v.description('The bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payments: v.pipe(
        v.array(PaymentSchema),
        v.description('The list of payments, paid to the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeFundraiserResult' }),
)

export type BunqMeFundraiserResult = v.InferOutput<typeof BunqMeFundraiserResultSchema>

export const BunqMeFundraiserResultReadSchema = v.pipe(
  v.partial(
    v.object({
      bunqme_fundraiser_profile: v.pipe(
        BunqMeFundraiserProfileSchema,
        v.description('The bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payments: v.pipe(
        v.array(PaymentSchema),
        v.description('The list of payments, paid to the bunq.me fundraiser profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeFundraiserResultRead' }),
)

export type BunqMeFundraiserResultRead = v.InferOutput<typeof BunqMeFundraiserResultReadSchema>

export const BunqMeMerchantAvailableSchema = v.pipe(
  v.partial(
    v.object({
      available: v.pipe(
        v.boolean(),
        v.description('Whether or not the merchant is available for the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_type: v.pipe(
        v.string(),
        v.description('A merchant type supported by bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeMerchantAvailable' }),
)

export type BunqMeMerchantAvailable = v.InferOutput<typeof BunqMeMerchantAvailableSchema>

export const BunqMeTabEntrySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested Amount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for the bunq.me. Maximum 9000 characters.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      invite_profile_name: v.pipe(
        v.string(),
        v.description('Provided if the user has enabled their invite link.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_available: v.pipe(
        v.array(BunqMeMerchantAvailableSchema),
        v.description('List of available merchants.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description('The URL which the user is sent to when a payment is completed.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The uuid of the bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabEntry' }),
)

export type BunqMeTabEntry = v.InferOutput<typeof BunqMeTabEntrySchema>

export const BunqMeTabSchema = v.pipe(
  v.object({
    bunqme_tab_entry: v.pipe(
      BunqMeTabEntrySchema,
      v.description('The bunq.me entry containing the payment information.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'BunqMeTab' }),
)

export type BunqMeTab = v.InferOutput<typeof BunqMeTabSchema>

export const BunqMeTabCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabCreate' }),
)

export type BunqMeTabCreate = v.InferOutput<typeof BunqMeTabCreateSchema>

export const BunqMeTabResultInquirySchema = v.pipe(
  v.partial(
    v.object({
      bunq_me_tab_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment made for the Tab.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabResultInquiry' }),
)

export type BunqMeTabResultInquiry = v.InferOutput<typeof BunqMeTabResultInquirySchema>

export const BunqMeTabListingSchema = v.pipe(
  v.partial(
    v.object({
      alias_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_tab_entries: v.pipe(
        v.array(BunqMeTabEntrySchema),
        v.description('The bunq.me tab entries attached to this bunq.me Tab.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_tab_entry: v.pipe(
        BunqMeTabEntrySchema,
        v.description('The bunq.me entry containing the payment information.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_tab_share_url: v.pipe(
        v.string(),
        v.description('The url that points to the bunq.me page.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the bunq.me was sent from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      result_inquiries: v.pipe(
        v.array(BunqMeTabResultInquirySchema),
        v.description('The list of bunq.me result Inquiries successfully made and paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the bunq.me expired or will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the bunq.me Tab. Should be BUNQ_ME'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabListing' }),
)

export type BunqMeTabListing = v.InferOutput<typeof BunqMeTabListingSchema>

export const BunqMeTabReadSchema = v.pipe(
  v.partial(
    v.object({
      alias_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_tab_entries: v.pipe(
        v.array(BunqMeTabEntrySchema),
        v.description('The bunq.me tab entries attached to this bunq.me Tab.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_tab_entry: v.pipe(
        BunqMeTabEntrySchema,
        v.description('The bunq.me entry containing the payment information.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_tab_share_url: v.pipe(
        v.string(),
        v.description('The url that points to the bunq.me page.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created bunq.me.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the bunq.me was sent from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      result_inquiries: v.pipe(
        v.array(BunqMeTabResultInquirySchema),
        v.description('The list of bunq.me result Inquiries successfully made and paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the bunq.me expired or will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the bunq.me Tab. Should be BUNQ_ME'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the bunq.me was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabRead' }),
)

export type BunqMeTabRead = v.InferOutput<typeof BunqMeTabReadSchema>

export const BunqMeTabResultResponseSchema = v.pipe(
  v.partial(
    v.object({
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment made for the bunq.me tab.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabResultResponse' }),
)

export type BunqMeTabResultResponse = v.InferOutput<typeof BunqMeTabResultResponseSchema>

export const BunqMeTabResultResponseReadSchema = v.pipe(
  v.partial(
    v.object({
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment made for the bunq.me tab.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabResultResponseRead' }),
)

export type BunqMeTabResultResponseRead = v.InferOutput<typeof BunqMeTabResultResponseReadSchema>

export const BunqMeTabUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'BunqMeTabUpdate' }),
)

export type BunqMeTabUpdate = v.InferOutput<typeof BunqMeTabUpdateSchema>

export const CardCountryPermissionSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('The country to allow transactions in (e.g. NL, DE).'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('Expiry time of this rule.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the card country permission entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardCountryPermission' }),
)

export type CardCountryPermission = v.InferOutput<typeof CardCountryPermissionSchema>

export const CardPinAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the monetary account to assign to this pin for the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      pin_code: v.pipe(
        v.string(),
        v.description('The 4 digit PIN to be assigned to this account.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      routing_type: v.pipe(
        v.string(),
        v.description('Routing type. Can be MANUAL or AUTOMATIC'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      type: v.pipe(
        v.string(),
        v.description('PIN type. Can be PRIMARY, SECONDARY or TERTIARY'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardPinAssignment' }),
)

export type CardPinAssignment = v.InferOutput<typeof CardPinAssignmentSchema>

export const CardPrimaryAccountNumberSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description for this PAN.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      four_digit: v.pipe(
        v.string(),
        v.description('The last four digits of the PAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID for this Virtual PAN.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the monetary account to assign to this PAN, only for Online Cards.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status for this PAN, only for Online Cards.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The UUID for this Virtual PAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardPrimaryAccountNumber' }),
)

export type CardPrimaryAccountNumber = v.InferOutput<typeof CardPrimaryAccountNumberSchema>

export const CardSchema = v.pipe(
  v.partial(
    v.object({
      activation_code: v.pipe(
        v.string(),
        v.description(
          'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      card_limit: v.pipe(
        AmountSchema,
        v.description('The spending limit for the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      card_limit_atm: v.pipe(
        AmountSchema,
        v.description('The ATM spending limit for the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      country_permission: v.pipe(
        v.array(CardCountryPermissionSchema),
        v.description('The countries for which to grant (temporary) permissions to use the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      monetary_account_id_fallback: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      order_status: v.pipe(
        v.string(),
        v.description(
          'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      pin_code: v.pipe(
        v.string(),
        v.description('The plaintext pin code. Requests require encryption to be enabled.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      pin_code_assignment: v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      primary_account_numbers: v.pipe(
        v.array(CardPrimaryAccountNumberSchema),
        v.description('Array of PANs and their attributes.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardBatchEntrySchema = v.pipe(
  v.object({
    card_limit: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The spending limit for the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    card_limit_atm: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The ATM spending limit for the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    country_permission: v.optional(
      v.pipe(
        v.array(CardCountryPermissionSchema),
        v.description('The countries for which to grant (temporary) permissions to use the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the card that needs to be updated.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    monetary_account_id_fallback: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'CardBatchEntry' }),
)

export type CardBatchEntry = v.InferOutput<typeof CardBatchEntrySchema>

export const CardBatchSchema = v.pipe(
  v.object({
    cards: v.pipe(
      v.array(CardBatchEntrySchema),
      v.description('The cards that need to be updated.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'CardBatch' }),
)

export type CardBatch = v.InferOutput<typeof CardBatchSchema>

export const CardBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      updated_card_ids: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the cards that have been updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardBatchCreate' }),
)

export type CardBatchCreate = v.InferOutput<typeof CardBatchCreateSchema>

export const CardBatchReplaceEntrySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the card that needs to be replaced.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    name_on_card: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    pin_code_assignment: v.optional(
      v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    second_line: v.optional(
      v.pipe(
        v.string(),
        v.description('The second line on the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'CardBatchReplaceEntry' }),
)

export type CardBatchReplaceEntry = v.InferOutput<typeof CardBatchReplaceEntrySchema>

export const CardBatchReplaceSchema = v.pipe(
  v.object({
    cards: v.pipe(
      v.array(CardBatchReplaceEntrySchema),
      v.description('The cards that need to be replaced.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'CardBatchReplace' }),
)

export type CardBatchReplace = v.InferOutput<typeof CardBatchReplaceSchema>

export const CardBatchReplaceCreateSchema = v.pipe(
  v.partial(
    v.object({
      updated_card_ids: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the cards that have been replaced.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardBatchReplaceCreate' }),
)

export type CardBatchReplaceCreate = v.InferOutput<typeof CardBatchReplaceCreateSchema>

export const CardCreditSchema = v.pipe(
  v.object({
    alias: v.optional(
      v.pipe(
        PointerSchema,
        v.description(
          'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    monetary_account_id_fallback: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    name_on_card: v.pipe(
      v.string(),
      v.description(
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    order_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    pin_code_assignment: v.optional(
      v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    preferred_name_on_card: v.optional(
      v.pipe(
        v.string(),
        v.description("The user's preferred name that can be put on the card."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    product_type: v.pipe(
      v.string(),
      v.description('The product type of the card to order.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description(
        'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of card to order. Can be MASTERCARD.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CardCredit' }),
)

export type CardCredit = v.InferOutput<typeof CardCreditSchema>

export const CardCreditCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardCreditCreate' }),
)

export type CardCreditCreate = v.InferOutput<typeof CardCreditCreateSchema>

export const CardDebitSchema = v.pipe(
  v.object({
    alias: v.optional(
      v.pipe(
        PointerSchema,
        v.description(
          'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    monetary_account_id_fallback: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    name_on_card: v.pipe(
      v.string(),
      v.description(
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    order_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    pin_code_assignment: v.optional(
      v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    preferred_name_on_card: v.optional(
      v.pipe(
        v.string(),
        v.description("The user's preferred name that can be put on the card."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    product_type: v.pipe(
      v.string(),
      v.description('The product type of the card to order.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description(
        'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of card to order. Can be MAESTRO or MASTERCARD.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CardDebit' }),
)

export type CardDebit = v.InferOutput<typeof CardDebitSchema>

export const CardDebitCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardDebitCreate' }),
)

export type CardDebitCreate = v.InferOutput<typeof CardDebitCreateSchema>

export const CardGeneratedCvc2Schema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardGeneratedCvc2' }),
)

export type CardGeneratedCvc2 = v.InferOutput<typeof CardGeneratedCvc2Schema>

export const CardGeneratedCvc2CreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardGeneratedCvc2Create' }),
)

export type CardGeneratedCvc2Create = v.InferOutput<typeof CardGeneratedCvc2CreateSchema>

export const CardGeneratedCvc2ListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the cvc code's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      cvc2: v.pipe(
        v.string(),
        v.description('The cvc2 code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('Expiry time of the cvc2.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the cvc code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the cvc code's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardGeneratedCvc2Listing' }),
)

export type CardGeneratedCvc2Listing = v.InferOutput<typeof CardGeneratedCvc2ListingSchema>

export const CardGeneratedCvc2ReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the cvc code's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      cvc2: v.pipe(
        v.string(),
        v.description('The cvc2 code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('Expiry time of the cvc2.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the cvc code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the cvc code's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardGeneratedCvc2Read' }),
)

export type CardGeneratedCvc2Read = v.InferOutput<typeof CardGeneratedCvc2ReadSchema>

export const CardGeneratedCvc2UpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardGeneratedCvc2Update' }),
)

export type CardGeneratedCvc2Update = v.InferOutput<typeof CardGeneratedCvc2UpdateSchema>

export const CardListingSchema = v.pipe(
  v.partial(
    v.object({
      card_limit: v.pipe(
        AmountSchema,
        v.description('The spending limit for the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_limit_atm: v.pipe(
        AmountSchema,
        v.description('The ATM spending limit for the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_shipment_tracking_url: v.pipe(
        v.string(),
        v.description('A tracking link provided by our shipment provider.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description(
          'The country that is domestic to the card. Defaults to country of residence of user.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country_permission: v.pipe(
        v.array(CardCountryPermissionSchema),
        v.description('The countries for which to grant (temporary) permissions to use the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the card's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_date: v.pipe(
        v.string(),
        v.description('Expiry date of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_monetary_account_current: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The monetary account that this card is currently linked to and the label user viewing it.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_monetary_account_ordered: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The monetary account this card was ordered on and the label user that owns the card.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id_fallback: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name_on_card: v.pipe(
        v.string(),
        v.description("The user's name on the card."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      order_status: v.pipe(
        v.string(),
        v.description(
          'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_account_reference: v.pipe(
        v.string(),
        v.description('The payment account reference number associated with the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pin_code_assignment: v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      primary_account_numbers: v.pipe(
        v.array(CardPrimaryAccountNumberSchema),
        v.description('Array of PANs and their attributes.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description('The public UUID of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      second_line: v.pipe(
        v.string(),
        v.description('The second line of text on the card'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The sub-status of the card. Can be NONE or REPLACED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description('The sub-type of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the card. Can be MAESTRO, MASTERCARD.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the card's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the user who is owner of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardListing' }),
)

export type CardListing = v.InferOutput<typeof CardListingSchema>

export const CardNameListingSchema = v.pipe(
  v.partial(
    v.object({
      possible_card_name_array: v.pipe(
        v.array(v.string()),
        v.description(
          "All possible variations (of suitable length) of user's legal name for the debit card.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardNameListing' }),
)

export type CardNameListing = v.InferOutput<typeof CardNameListingSchema>

export const CardReadSchema = v.pipe(
  v.partial(
    v.object({
      card_limit: v.pipe(
        AmountSchema,
        v.description('The spending limit for the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_limit_atm: v.pipe(
        AmountSchema,
        v.description('The ATM spending limit for the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_shipment_tracking_url: v.pipe(
        v.string(),
        v.description('A tracking link provided by our shipment provider.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description(
          'The country that is domestic to the card. Defaults to country of residence of user.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country_permission: v.pipe(
        v.array(CardCountryPermissionSchema),
        v.description('The countries for which to grant (temporary) permissions to use the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the card's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_date: v.pipe(
        v.string(),
        v.description('Expiry date of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_monetary_account_current: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The monetary account that this card is currently linked to and the label user viewing it.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_monetary_account_ordered: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The monetary account this card was ordered on and the label user that owns the card.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id_fallback: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name_on_card: v.pipe(
        v.string(),
        v.description("The user's name on the card."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      order_status: v.pipe(
        v.string(),
        v.description(
          'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_account_reference: v.pipe(
        v.string(),
        v.description('The payment account reference number associated with the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pin_code_assignment: v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      primary_account_numbers: v.pipe(
        v.array(CardPrimaryAccountNumberSchema),
        v.description('Array of PANs and their attributes.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description('The public UUID of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      second_line: v.pipe(
        v.string(),
        v.description('The second line of text on the card'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The sub-status of the card. Can be NONE or REPLACED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description('The sub-type of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the card. Can be MAESTRO, MASTERCARD.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the card's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('ID of the user who is owner of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardRead' }),
)

export type CardRead = v.InferOutput<typeof CardReadSchema>

export const CardReplaceSchema = v.pipe(
  v.partial(
    v.object({
      name_on_card: v.pipe(
        v.string(),
        v.description(
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      pin_code_assignment: v.pipe(
        v.array(CardPinAssignmentSchema),
        v.description('Array of Types, PINs, account IDs assigned to the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      preferred_name_on_card: v.pipe(
        v.string(),
        v.description("The user's preferred name that can be put on the card."),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      second_line: v.pipe(
        v.string(),
        v.description('The second line on the card.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardReplace' }),
)

export type CardReplace = v.InferOutput<typeof CardReplaceSchema>

export const CardReplaceCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardReplaceCreate' }),
)

export type CardReplaceCreate = v.InferOutput<typeof CardReplaceCreateSchema>

export const CardUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CardUpdate' }),
)

export type CardUpdate = v.InferOutput<typeof CardUpdateSchema>

export const CertificateSchema = v.pipe(
  v.partial(
    v.object({
      certificate: v.pipe(
        v.string(),
        v.description('A single certificate in the chain in .PEM format.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Certificate' }),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const CertificatePinnedSchema = v.pipe(
  v.object({
    certificate_chain: v.pipe(
      v.array(CertificateSchema),
      v.description('The certificate chain in .PEM format.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'CertificatePinned' }),
)

export type CertificatePinned = v.InferOutput<typeof CertificatePinnedSchema>

export const CertificatePinnedCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id generated for the pinned certificate chain.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CertificatePinnedCreate' }),
)

export type CertificatePinnedCreate = v.InferOutput<typeof CertificatePinnedCreateSchema>

export const CertificatePinnedDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'CertificatePinnedDelete' }),
)

export type CertificatePinnedDelete = v.InferOutput<typeof CertificatePinnedDeleteSchema>

export const CertificatePinnedListingSchema = v.pipe(
  v.partial(
    v.object({
      certificate_chain: v.pipe(
        v.string(),
        v.description(
          'The certificate chain in .PEM format. Certificates are glued with newline characters.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id generated for the pinned certificate chain.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CertificatePinnedListing' }),
)

export type CertificatePinnedListing = v.InferOutput<typeof CertificatePinnedListingSchema>

export const CertificatePinnedReadSchema = v.pipe(
  v.partial(
    v.object({
      certificate_chain: v.pipe(
        v.string(),
        v.description(
          'The certificate chain in .PEM format. Certificates are glued with newline characters.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id generated for the pinned certificate chain.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CertificatePinnedRead' }),
)

export type CertificatePinnedRead = v.InferOutput<typeof CertificatePinnedReadSchema>

export const CoOwnerSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelUserSchema,
        v.description('The Alias of the co-owner.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('Can be: ACCEPTED, REJECTED, PENDING or REVOKED'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CoOwner' }),
)

export type CoOwner = v.InferOutput<typeof CoOwnerSchema>

export const UboSchema = v.pipe(
  v.partial(
    v.object({
      date_of_birth: v.pipe(
        v.string(),
        v.description('The date of birth of the ultimate beneficiary owner.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the ultimate beneficiary owner.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      nationality: v.pipe(
        v.string(),
        v.description('The nationality of the ultimate beneficiary owner.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Ubo' }),
)

export type Ubo = v.InferOutput<typeof UboSchema>

export const CompanyVatNumberSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('The country of the VAT identification number.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The VAT identification number number.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CompanyVatNumber' }),
)

export type CompanyVatNumber = v.InferOutput<typeof CompanyVatNumberSchema>

export const CompanySchema = v.pipe(
  v.object({
    address_main: v.pipe(
      AddressSchema,
      v.description("The company's main address."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    address_postal: v.pipe(
      AddressSchema,
      v.description("The company's postal address."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    avatar_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description("The public UUID of the company's avatar."),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    chamber_of_commerce_number: v.optional(
      v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country where the company is registered.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    legal_form: v.pipe(
      v.string(),
      v.description("The company's legal form."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The company name.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    signup_track_type: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of signup track the user is following.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    subscription_type: v.pipe(
      v.string(),
      v.description('The subscription type for the company.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    ubo: v.optional(
      v.pipe(
        v.array(UboSchema),
        v.description(
          "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    vat_number: v.optional(
      v.pipe(
        CompanyVatNumberSchema,
        v.description('All the vat numbers of the company'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'Company' }),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const CompanyCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CompanyCreate' }),
)

export type CompanyCreate = v.InferOutput<typeof CompanyCreateSchema>

export const CustomerSchema = v.pipe(
  v.partial(
    v.object({
      billing_account_id: v.pipe(
        v.string(),
        v.description("The primary billing account account's id."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the customer object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_notification_preference: v.pipe(
        v.string(),
        v.description('The preferred notification type for invoices.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the customer object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CustomerLimitSchema = v.pipe(
  v.partial(
    v.object({
      limit_amount_monthly: v.pipe(
        AmountSchema,
        v.description('The maximum amount a user is allowed to spend in a month.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_debit_maestro: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of Maestro cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_debit_mastercard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of MasterCard cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_debit_wildcard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_replacement: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of free replacement cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_wildcard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of wildcards, e.g. Maestro or MasterCard cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_monetary_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of monetary accounts.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_monetary_account_remaining: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount of additional monetary accounts you can create.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      spent_amount_monthly: v.pipe(
        AmountSchema,
        v.description('The amount the user has spent in the last month.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerLimit' }),
)

export type CustomerLimit = v.InferOutput<typeof CustomerLimitSchema>

export const NotificationFilterSchema = v.pipe(
  v.partial(
    v.object({
      category: v.pipe(
        v.string(),
        v.description(
          'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      notification_delivery_method: v.pipe(
        v.string(),
        v.description(
          'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      notification_target: v.pipe(
        v.string(),
        v.description(
          'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilter' }),
)

export type NotificationFilter = v.InferOutput<typeof NotificationFilterSchema>

export const RelationUserSchema = v.pipe(
  v.partial(
    v.object({
      counter_label_user: v.pipe(
        LabelUserSchema,
        v.description("The counter user's label."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_user_id: v.pipe(
        v.string(),
        v.description("The counter user's ID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_user_status: v.pipe(
        v.string(),
        v.description('The account status of a user'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user: v.pipe(
        LabelUserSchema,
        v.description("The user's label."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relationship: v.pipe(
        v.string(),
        v.description('The requested relation type.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description("The request's status, only for UPDATE."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description("The user's ID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_status: v.pipe(
        v.string(),
        v.description('The account status of a user'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RelationUser' }),
)

export type RelationUser = v.InferOutput<typeof RelationUserSchema>

export const TaxResidentSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('The country of the tax number.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the tax number. Either CONFIRMED or UNCONFIRMED.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      tax_number: v.pipe(
        v.string(),
        v.description('The tax number.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TaxResident' }),
)

export type TaxResident = v.InferOutput<typeof TaxResidentSchema>

export const UserCompanySchema = v.pipe(
  v.partial(
    v.object({
      address_main: v.pipe(
        AddressSchema,
        v.description("The company's main address."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      address_postal: v.pipe(
        AddressSchema,
        v.description("The company's postal address."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The aliases of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description("The company's avatar."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar_uuid: v.pipe(
        v.string(),
        v.description("The public UUID of the company's avatar."),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      billing_contract: v.pipe(
        v.array(BillingContractSubscriptionSchema),
        v.description('The subscription of the company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      chamber_of_commerce_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      counter_bank_iban: v.pipe(
        v.string(),
        v.description("The company's other bank account IBAN, through which we verify it."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country as an ISO 3166-1 alpha-2 country code.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the company object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      customer: v.pipe(
        CustomerSchema,
        v.description('The customer profile of the company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      customer_limit: v.pipe(
        CustomerLimitSchema,
        v.description('The customer limits of the company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit_without_confirmation_login: v.pipe(
        AmountSchema,
        v.description(
          'The amount the company can pay in the session without asking for credentials.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      deny_reason: v.pipe(
        v.string(),
        v.description('The user deny reason.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      directors: v.pipe(
        v.array(LabelUserSchema),
        v.description("The existing bunq aliases for the company's directors."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description("The company's display name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the modified company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      legal_form: v.pipe(
        v.string(),
        v.description("The company's legal form."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The company name.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      notification_filters: v.pipe(
        v.array(NotificationFilterSchema),
        v.description(
          'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description("The company's public nick name."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The company's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      relations: v.pipe(
        v.array(RelationUserSchema),
        v.description('The relations for this user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sector_of_industry: v.pipe(
        v.string(),
        v.description('The sector of industry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      session_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The setting for the session timeout of the company in seconds.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      tax_resident: v.pipe(
        v.array(TaxResidentSchema),
        v.description("The user's tax residence numbers for different countries."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type_of_business_entity: v.pipe(
        v.string(),
        v.description('The type of business entity.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ubo: v.pipe(
        v.array(UboSchema),
        v.description(
          "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the company object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      version_terms_of_service: v.pipe(
        v.string(),
        v.description('The version of the terms of service accepted by the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCompany' }),
)

export type UserCompany = v.InferOutput<typeof UserCompanySchema>

export const CompanyListingSchema = v.pipe(
  v.partial(
    v.object({
      UserCompany: v.pipe(
        UserCompanySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CompanyListing' }),
)

export type CompanyListing = v.InferOutput<typeof CompanyListingSchema>

export const CompanyReadSchema = v.pipe(
  v.partial(
    v.object({
      UserCompany: v.pipe(
        UserCompanySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CompanyRead' }),
)

export type CompanyRead = v.InferOutput<typeof CompanyReadSchema>

export const CompanyUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CompanyUpdate' }),
)

export type CompanyUpdate = v.InferOutput<typeof CompanyUpdateSchema>

export const ConfirmationOfFundsSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description('The amount we want to check for.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    pointer_iban: v.pipe(
      PointerSchema,
      v.description("The pointer (IBAN) of the account we're querying."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'ConfirmationOfFunds' }),
)

export type ConfirmationOfFunds = v.InferOutput<typeof ConfirmationOfFundsSchema>

export const ConfirmationOfFundsCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ConfirmationOfFundsCreate' }),
)

export type ConfirmationOfFundsCreate = v.InferOutput<typeof ConfirmationOfFundsCreateSchema>

export const CurrencyCloudBeneficiarySchema = v.pipe(
  v.object({
    all_field: v.pipe(
      v.array(v.string()),
      v.description(
        'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country of the beneficiary.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the beneficiary.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    legal_entity_type: v.pipe(
      v.string(),
      v.description('The legal entity type of the beneficiary.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the beneficiary.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    payment_type: v.pipe(
      v.string(),
      v.description('The payment type this requirement is for.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'CurrencyCloudBeneficiary' }),
)

export type CurrencyCloudBeneficiary = v.InferOutput<typeof CurrencyCloudBeneficiarySchema>

export const CurrencyCloudBeneficiaryCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyCloudBeneficiaryCreate' }),
)

export type CurrencyCloudBeneficiaryCreate = v.InferOutput<
  typeof CurrencyCloudBeneficiaryCreateSchema
>

export const CurrencyCloudBeneficiaryListingSchema = v.pipe(
  v.partial(
    v.object({
      account_number: v.pipe(
        v.string(),
        v.description('The account number to display for the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp of the beneficiaries creation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The currency of the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      external_identifier: v.pipe(
        v.string(),
        v.description('The external identifier of the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp of the beneficiaries last update.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyCloudBeneficiaryListing' }),
)

export type CurrencyCloudBeneficiaryListing = v.InferOutput<
  typeof CurrencyCloudBeneficiaryListingSchema
>

export const CurrencyCloudBeneficiaryReadSchema = v.pipe(
  v.partial(
    v.object({
      account_number: v.pipe(
        v.string(),
        v.description('The account number to display for the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp of the beneficiaries creation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The currency of the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      external_identifier: v.pipe(
        v.string(),
        v.description('The external identifier of the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the beneficiary.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp of the beneficiaries last update.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyCloudBeneficiaryRead' }),
)

export type CurrencyCloudBeneficiaryRead = v.InferOutput<typeof CurrencyCloudBeneficiaryReadSchema>

export const CurrencyCloudBeneficiaryRequirementFieldSchema = v.pipe(
  v.partial(
    v.object({
      input_type: v.pipe(
        v.string(),
        v.description('The type of data to input. Determines the keyboard to display.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label to display for the field.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the field.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      validation_expression: v.pipe(
        v.string(),
        v.description('The expression to validate field input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyCloudBeneficiaryRequirementField' }),
)

export type CurrencyCloudBeneficiaryRequirementField = v.InferOutput<
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema
>

export const CurrencyCloudBeneficiaryRequirementListingSchema = v.pipe(
  v.partial(
    v.object({
      all_field: v.pipe(
        v.array(CurrencyCloudBeneficiaryRequirementFieldSchema),
        v.description('The fields that are required.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      legal_entity_type: v.pipe(
        v.string(),
        v.description('The entity type this requirement is for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_type: v.pipe(
        v.string(),
        v.description('The payment type this requirement is for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyCloudBeneficiaryRequirementListing' }),
)

export type CurrencyCloudBeneficiaryRequirementListing = v.InferOutput<
  typeof CurrencyCloudBeneficiaryRequirementListingSchema
>

export const CurrencyCloudPaymentQuoteSchema = v.pipe(
  v.object({
    pointers: v.pipe(
      v.array(PointerSchema),
      v.description('The points we want to know the fees for.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'CurrencyCloudPaymentQuote' }),
)

export type CurrencyCloudPaymentQuote = v.InferOutput<typeof CurrencyCloudPaymentQuoteSchema>

export const CurrencyCloudPaymentQuoteCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyCloudPaymentQuoteCreate' }),
)

export type CurrencyCloudPaymentQuoteCreate = v.InferOutput<
  typeof CurrencyCloudPaymentQuoteCreateSchema
>

export const CurrencyConversionListingSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_amount: v.pipe(
        AmountSchema,
        v.description('The amount of the counter conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_label_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counter monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the conversion's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_delivery_expected: v.pipe(
        v.string(),
        v.description('The expected delivery date of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      group_uuid: v.pipe(
        v.string(),
        v.description('The group uuid of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment associated with this conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The rate of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of this conversion in the pair.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the conversion's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyConversionListing' }),
)

export type CurrencyConversionListing = v.InferOutput<typeof CurrencyConversionListingSchema>

export const CurrencyConversionQuoteSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description('The amount to convert.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    counterparty_alias: v.pipe(
      PointerSchema,
      v.description('The Alias of the party we are transferring the money to.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    currency_source: v.pipe(
      v.string(),
      v.description('The currency we are converting.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    currency_target: v.pipe(
      v.string(),
      v.description('The currency we are converting towards.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The status of the quote.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'CurrencyConversionQuote' }),
)

export type CurrencyConversionQuote = v.InferOutput<typeof CurrencyConversionQuoteSchema>

export const CurrencyConversionQuoteCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyConversionQuoteCreate' }),
)

export type CurrencyConversionQuoteCreate = v.InferOutput<
  typeof CurrencyConversionQuoteCreateSchema
>

export const CurrencyConversionQuoteReadSchema = v.pipe(
  v.partial(
    v.object({
      amount_source: v.pipe(
        AmountSchema,
        v.description('The amount to convert.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_target: v.pipe(
        AmountSchema,
        v.description('The amount to convert to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the quote's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The conversion rate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description(
          'Timestamp for when this quote expires and the user should request a new one.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the quote's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyConversionQuoteRead' }),
)

export type CurrencyConversionQuoteRead = v.InferOutput<typeof CurrencyConversionQuoteReadSchema>

export const CurrencyConversionQuoteUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyConversionQuoteUpdate' }),
)

export type CurrencyConversionQuoteUpdate = v.InferOutput<
  typeof CurrencyConversionQuoteUpdateSchema
>

export const CurrencyConversionReadSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_amount: v.pipe(
        AmountSchema,
        v.description('The amount of the counter conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_label_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counter monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the conversion's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_delivery_expected: v.pipe(
        v.string(),
        v.description('The expected delivery date of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      group_uuid: v.pipe(
        v.string(),
        v.description('The group uuid of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description('The payment associated with this conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The rate of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the conversion.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of this conversion in the pair.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the conversion's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CurrencyConversionRead' }),
)

export type CurrencyConversionRead = v.InferOutput<typeof CurrencyConversionReadSchema>

export const CustomerLimitListingSchema = v.pipe(
  v.partial(
    v.object({
      limit_amount_monthly: v.pipe(
        AmountSchema,
        v.description('The maximum amount a user is allowed to spend in a month.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_debit_maestro: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of Maestro cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_debit_mastercard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of MasterCard cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_debit_wildcard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_replacement: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of free replacement cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_card_wildcard: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of wildcards, e.g. Maestro or MasterCard cards.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_monetary_account: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The limit of monetary accounts.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      limit_monetary_account_remaining: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The amount of additional monetary accounts you can create.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      spent_amount_monthly: v.pipe(
        AmountSchema,
        v.description('The amount the user has spent in the last month.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomerLimitListing' }),
)

export type CustomerLimitListing = v.InferOutput<typeof CustomerLimitListingSchema>

export const DeviceServerSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    permitted_ips: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    secret: v.pipe(
      v.string(),
      v.description('The API key. You can request an API key in the bunq app.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'DeviceServer' }),
)

export type DeviceServer = v.InferOutput<typeof DeviceServerSchema>

export const DeviceListingSchema = v.pipe(
  v.partial(
    v.object({
      DeviceServer: v.pipe(
        DeviceServerSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceListing' }),
)

export type DeviceListing = v.InferOutput<typeof DeviceListingSchema>

export const DeviceReadSchema = v.pipe(
  v.partial(
    v.object({
      DeviceServer: v.pipe(
        DeviceServerSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceRead' }),
)

export type DeviceRead = v.InferOutput<typeof DeviceReadSchema>

export const DeviceServerCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the DeviceServer as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceServerCreate' }),
)

export type DeviceServerCreate = v.InferOutput<typeof DeviceServerCreateSchema>

export const DeviceServerListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the DeviceServer's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the DeviceServer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the DeviceServer as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('The ip address which was used to create the DeviceServer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the DeviceServer's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceServerListing' }),
)

export type DeviceServerListing = v.InferOutput<typeof DeviceServerListingSchema>

export const DeviceServerReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the DeviceServer's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the DeviceServer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the DeviceServer as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('The ip address which was used to create the DeviceServer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the DeviceServer's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DeviceServerRead' }),
)

export type DeviceServerRead = v.InferOutput<typeof DeviceServerReadSchema>

export const DraftPaymentEntrySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the DraftPayment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The Attachments attached to the DraftPayment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the DraftPayment.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the draft payment entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description('Optional data to be included with the Payment specific to the merchant.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the draft payment entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentEntry' }),
)

export type DraftPaymentEntry = v.InferOutput<typeof DraftPaymentEntrySchema>

export const ScheduleAnchorObjectSchema = v.pipe(
  v.partial(
    v.object({
      Payment: v.pipe(
        PaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      PaymentBatch: v.pipe(
        PaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleAnchorObject' }),
)

export type ScheduleAnchorObject = v.InferOutput<typeof ScheduleAnchorObjectSchema>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        ScheduleAnchorObjectSchema,
        v.description('The scheduled object. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      recurrence_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      recurrence_unit: v.pipe(
        v.string(),
        v.description(
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The schedule end time (UTC).'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      time_start: v.pipe(
        v.string(),
        v.description('The schedule start time (UTC).'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Schedule' }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const DraftPaymentSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(DraftPaymentEntrySchema),
      v.description(
        'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    number_of_required_accepts: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    previous_updated_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    schedule: v.optional(
      v.pipe(
        ScheduleSchema,
        v.description('The schedule details when creating or updating a scheduled payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The status of the DraftPayment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'DraftPayment' }),
)

export type DraftPayment = v.InferOutput<typeof DraftPaymentSchema>

export const DraftPaymentAnchorObjectSchema = v.pipe(
  v.partial(
    v.object({
      Payment: v.pipe(
        PaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      PaymentBatch: v.pipe(
        PaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentAnchorObject' }),
)

export type DraftPaymentAnchorObject = v.InferOutput<typeof DraftPaymentAnchorObjectSchema>

export const DraftPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created DrafPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentCreate' }),
)

export type DraftPaymentCreate = v.InferOutput<typeof DraftPaymentCreateSchema>

export const DraftPaymentResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.string(),
        v.description('The status with which was responded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user that responded to the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentResponse' }),
)

export type DraftPaymentResponse = v.InferOutput<typeof DraftPaymentResponseSchema>

export const DraftPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(DraftPaymentEntrySchema),
        v.description('The entries in the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created DrafPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the DraftPayment applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      object: v.pipe(
        DraftPaymentAnchorObjectSchema,
        v.description(
          'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      responses: v.pipe(
        v.array(DraftPaymentResponseSchema),
        v.description('All responses to this draft payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The label of the User who created the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentListing' }),
)

export type DraftPaymentListing = v.InferOutput<typeof DraftPaymentListingSchema>

export const DraftPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(
        v.array(DraftPaymentEntrySchema),
        v.description('The entries in the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created DrafPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the DraftPayment applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      object: v.pipe(
        DraftPaymentAnchorObjectSchema,
        v.description(
          'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      responses: v.pipe(
        v.array(DraftPaymentResponseSchema),
        v.description('All responses to this draft payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The label of the User who created the DraftPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentRead' }),
)

export type DraftPaymentRead = v.InferOutput<typeof DraftPaymentReadSchema>

export const DraftPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created DrafPayment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'DraftPaymentUpdate' }),
)

export type DraftPaymentUpdate = v.InferOutput<typeof DraftPaymentUpdateSchema>

export const FeatureAnnouncementSchema = v.pipe(
  v.partial(
    v.object({
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the event overview.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_title: v.pipe(
        v.string(),
        v.description('The event overview subtitle of the feature display'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The event overview title of the feature display'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the feature announcement so apps can override with their own stuff if desired',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'FeatureAnnouncement' }),
)

export type FeatureAnnouncement = v.InferOutput<typeof FeatureAnnouncementSchema>

export const IdealMerchantTransactionSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account to add money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_guaranteed: v.pipe(
        AmountSchema,
        v.description(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_requested: v.pipe(
        AmountSchema,
        v.description('The requested amount of money to add.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account the money comes from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiration: v.pipe(
        v.string(),
        v.description('When the transaction will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer: v.pipe(
        v.string(),
        v.description('The BIC of the issuer.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      issuer_authentication_url: v.pipe(
        v.string(),
        v.description('The URL to visit to '),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_name: v.pipe(
        v.string(),
        v.description('The Name of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this ideal merchant transaction links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      purchase_identifier: v.pipe(
        v.string(),
        v.description("The 'purchase ID' of the iDEAL transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_timestamp: v.pipe(
        v.string(),
        v.description('When the status was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transaction_identifier: v.pipe(
        v.string(),
        v.description("The 'transaction ID' of the iDEAL transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'IdealMerchantTransaction' }),
)

export type IdealMerchantTransaction = v.InferOutput<typeof IdealMerchantTransactionSchema>

export const InvoiceItemSchema = v.pipe(
  v.partial(
    v.object({
      billing_date: v.pipe(
        v.string(),
        v.description('The billing date of the item.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the invoice item.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of items priced.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type_description: v.pipe(
        v.string(),
        v.description('The price description.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type_description_translated: v.pipe(
        v.string(),
        v.description('The translated price description.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      unit_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The unit item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      unit_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The unit item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      vat: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The VAT tax fraction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvoiceItem' }),
)

export type InvoiceItem = v.InferOutput<typeof InvoiceItemSchema>

export const InvoiceItemGroupSchema = v.pipe(
  v.partial(
    v.object({
      instance_description: v.pipe(
        v.string(),
        v.description('The identifier of the invoice item group.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      item: v.pipe(
        v.array(InvoiceItemSchema),
        v.description('The invoice items in the group.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      product_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The unit item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      product_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The unit item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the invoice item group.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type_description: v.pipe(
        v.string(),
        v.description('The description of the type of the invoice item group.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type_description_translated: v.pipe(
        v.string(),
        v.description('The translated description of the type of the invoice item group.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvoiceItemGroup' }),
)

export type InvoiceItemGroup = v.InferOutput<typeof InvoiceItemGroupSchema>

export const InvoiceSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        AddressSchema,
        v.description("The customer's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    alias: v.optional(
      v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The label that's displayed to the counterparty with the invoice. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    category: v.optional(
      v.pipe(
        v.string(),
        v.description('The category to display to the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    chamber_of_commerce_number: v.optional(
      v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    counterparty_address: v.optional(
      v.pipe(
        AddressSchema,
        v.description("The company's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    counterparty_alias: v.optional(
      v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counterparty of the invoice. Includes user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description provided by the admin.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    external_url: v.pipe(
      v.string(),
      v.description('The external url provided by the admin.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    group: v.optional(
      v.pipe(
        v.array(InvoiceItemGroupSchema),
        v.description('The invoice item groups.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the invoice object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    invoice_date: v.optional(
      v.pipe(
        v.string(),
        v.description('The invoice date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    invoice_number: v.optional(
      v.pipe(
        v.string(),
        v.description('The invoice number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    request_reference_split_the_bill: v.optional(
      v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The invoice status.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    total_vat: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The VAT on the total discounted item price.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    total_vat_exclusive: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The total discounted item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    total_vat_inclusive: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The total discounted item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    vat_number: v.optional(
      v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'Invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const LabelCardSchema = v.pipe(
  v.partial(
    v.object({
      expiry_date: v.pipe(
        v.string(),
        v.description('The date this card will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user: v.pipe(
        LabelUserSchema,
        v.description('The owner of this card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      second_line: v.pipe(
        v.string(),
        v.description('The second line on the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The public UUID.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'LabelCard' }),
)

export type LabelCard = v.InferOutput<typeof LabelCardSchema>

export const MasterCardActionReferenceSchema = v.pipe(
  v.partial(
    v.object({
      event_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the event.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardActionReference' }),
)

export type MasterCardActionReference = v.InferOutput<typeof MasterCardActionReferenceSchema>

export const MasterCardActionRefundSchema = v.pipe(
  v.partial(
    v.object({
      additional_information: v.pipe(
        AdditionalInformationSchema,
        v.description('All additional information provided by the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the account that this action is created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description('The amount to refund.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMasterCardActionRefundSchema),
        v.description('The Attachments to attach to the refund request.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category of the refund, required for chargeback.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      comment: v.pipe(
        v.string(),
        v.description('Comment about the refund.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the refund's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for this transaction to display.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the refund.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_card: v.pipe(
        LabelCardSchema,
        v.description('The label of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mastercard_action_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of mastercard action being refunded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      reference_mastercard_action_event: v.pipe(
        v.array(MasterCardActionReferenceSchema),
        v.description('The reference to the object this refund applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_description: v.pipe(
        v.string(),
        v.description("Description of the refund's current status."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_description_translated: v.pipe(
        v.string(),
        v.description("Description of the refund's current status, translated in user's language."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_together_url: v.pipe(
        v.string(),
        v.description("Together topic concerning the refund's current status."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      terms_and_conditions: v.pipe(
        v.string(),
        v.description('Proof that the user acknowledged the terms and conditions for chargebacks.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      time_refund: v.pipe(
        v.string(),
        v.description('The time the refund will take place.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of this refund. Can de REFUND or CHARGEBACK'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the refund's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardActionRefund' }),
)

export type MasterCardActionRefund = v.InferOutput<typeof MasterCardActionRefundSchema>

export const MasterCardActionSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the account that this action is created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_mastercard_action_refund: v.pipe(
        v.array(MasterCardActionRefundSchema),
        v.description('A reference to the Refunds if they exist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_billing: v.pipe(
        AmountSchema,
        v.description("The amount of the transaction in the monetary account's currency."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_converted: v.pipe(
        AmountSchema,
        v.description('The amount of the transaction in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_fee: v.pipe(
        AmountSchema,
        v.description('The fee amount as charged by the merchant, if applicable.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_local: v.pipe(
        AmountSchema,
        v.description('The amount of the transaction in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_original_billing: v.pipe(
        AmountSchema,
        v.description("The original amount in the monetary account's currency."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_original_local: v.pipe(
        AmountSchema,
        v.description('The original amount in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      applied_limit: v.pipe(
        v.string(),
        v.description(
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      authorisation_status: v.pipe(
        v.string(),
        v.description('The status in the authorisation process.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      authorisation_type: v.pipe(
        v.string(),
        v.description('The type of transaction that was delivered using the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_authorisation_id_response: v.pipe(
        v.string(),
        v.description(
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the card this action links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      city: v.pipe(
        v.string(),
        v.description('The city where the message originates from as announced by the terminal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      clearing_expiry_time: v.pipe(
        v.string(),
        v.description(
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      clearing_status: v.pipe(
        v.string(),
        v.description(
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision: v.pipe(
        v.string(),
        v.description('Why the transaction was denied, if it was denied, or just ALLOWED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_description: v.pipe(
        v.string(),
        v.description('Empty if allowed, otherwise a textual explanation of why it was denied.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_description_translated: v.pipe(
        v.string(),
        v.description(
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_together_url: v.pipe(
        v.string(),
        v.description(
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for this transaction to display.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MastercardAction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_card: v.pipe(
        LabelCardSchema,
        v.description('The label of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maturity_date: v.pipe(
        v.string(),
        v.description('The maturity date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this action links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pan_entry_mode_user: v.pipe(
        v.string(),
        v.description(
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_status: v.pipe(
        v.string(),
        v.description(
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pos_card_holder_presence: v.pipe(
        v.string(),
        v.description('The Card Holder Presence type of the POS.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pos_card_presence: v.pipe(
        v.string(),
        v.description('The Card Presence type of the POS.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reservation_expiry_time: v.pipe(
        v.string(),
        v.description('If this is a reservation, the moment the reservation will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      secure_code_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The secure code id for this mastercard action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settlement_status: v.pipe(
        v.string(),
        v.description('The setlement status in the authorisation process.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token_status: v.pipe(
        v.string(),
        v.description('If this is a tokenisation action, this shows the status of the token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      wallet_provider_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardAction' }),
)

export type MasterCardAction = v.InferOutput<typeof MasterCardActionSchema>

export const RequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested Amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The Amount the RequestResponse was accepted with.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentSchema),
        v.description('The Attachments attached to the RequestResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the Request Response was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description(
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      event_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the latest event for the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the RequestResponse was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the Request Response.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestResponse must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse expired or will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_refund_requested: v.pipe(
        v.string(),
        v.description(
          'The timestamp of when a refund request for the RequestResponse was claimed.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_refunded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was refunded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_refund_requested: v.pipe(
        LabelUserSchema,
        v.description('The label of the user that requested the refund.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestResponse' }),
)

export type RequestResponse = v.InferOutput<typeof RequestResponseSchema>

export const ScheduleInstanceAnchorObjectSchema = v.pipe(
  v.partial(
    v.object({
      Payment: v.pipe(
        PaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      PaymentBatch: v.pipe(
        PaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleInstanceAnchorObject' }),
)

export type ScheduleInstanceAnchorObject = v.InferOutput<typeof ScheduleInstanceAnchorObjectSchema>

export const ScheduleInstanceSchema = v.pipe(
  v.partial(
    v.object({
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'The message when the scheduled instance has run and failed due to user error.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      result_object: v.pipe(
        ScheduleInstanceAnchorObjectSchema,
        v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_object: v.pipe(
        ScheduleAnchorObjectSchema,
        v.description('The scheduled object. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The schedule end time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start: v.pipe(
        v.string(),
        v.description('The schedule start time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleInstance' }),
)

export type ScheduleInstance = v.InferOutput<typeof ScheduleInstanceSchema>

export const TransferwiseQuoteSchema = v.pipe(
  v.object({
    amount_fee: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The fee amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    amount_source: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The source amount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    amount_target: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The target amount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the quote's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    currency_source: v.pipe(
      v.string(),
      v.description('The source currency.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    currency_target: v.pipe(
      v.string(),
      v.description('The target currency.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    quote_id: v.optional(
      v.pipe(
        v.string(),
        v.description('The quote id Transferwise needs.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    rate: v.optional(
      v.pipe(
        v.string(),
        v.description('The rate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    time_delivery_estimate: v.optional(
      v.pipe(
        v.string(),
        v.description('The estimated delivery time.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    time_expiry: v.optional(
      v.pipe(
        v.string(),
        v.description('The expiration timestamp of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the quote's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'TransferwiseQuote' }),
)

export type TransferwiseQuote = v.InferOutput<typeof TransferwiseQuoteSchema>

export const TransferwiseTransferSchema = v.pipe(
  v.object({
    alias: v.optional(
      v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    amount_source: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The source amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    amount_target: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The target amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    counterparty_alias: v.optional(
      v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    monetary_account_id: v.pipe(
      v.string(),
      v.description('The id of the monetary account the payment should be made from.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    pay_in_reference: v.optional(
      v.pipe(
        v.string(),
        v.description('The Pay-In reference of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    quote: v.optional(
      v.pipe(
        TransferwiseQuoteSchema,
        v.description('The quote details used to created the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    rate: v.optional(
      v.pipe(
        v.string(),
        v.description('The rate of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    recipient_id: v.pipe(
      v.string(),
      v.description('The id of the target account.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    reference: v.optional(
      v.pipe(
        v.string(),
        v.description('The reference of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    status_transferwise: v.optional(
      v.pipe(
        v.string(),
        v.description('The status as Transferwise reports it.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    status_transferwise_issue: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    sub_status: v.optional(
      v.pipe(
        v.string(),
        v.description('The subStatus.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    time_delivery_estimate: v.optional(
      v.pipe(
        v.string(),
        v.description('The estimated delivery time.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'TransferwiseTransfer' }),
)

export type TransferwiseTransfer = v.InferOutput<typeof TransferwiseTransferSchema>

export const WhitelistResultViewAnchoredObjectSchema = v.pipe(
  v.partial(
    v.object({
      draftPayment: v.pipe(
        DraftPaymentSchema,
        v.description('The DraftPayment object'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      requestResponse: v.pipe(
        RequestResponseSchema,
        v.description('The RequestResponse object'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistResultViewAnchoredObject' }),
)

export type WhitelistResultViewAnchoredObject = v.InferOutput<
  typeof WhitelistResultViewAnchoredObjectSchema
>

export const WhitelistSchema = v.pipe(v.object({}), v.metadata({ ref: 'Whitelist' }))

export type Whitelist = v.InferOutput<typeof WhitelistSchema>

export const WhitelistResultSchema = v.pipe(
  v.partial(
    v.object({
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The message when the whitelist result has failed due to user error.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      object: v.pipe(
        WhitelistResultViewAnchoredObjectSchema,
        v.description('The details of the external object the event was created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the WhitelistResult.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the WhitelistResult.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      whitelist: v.pipe(
        WhitelistSchema,
        v.description('The corresponding whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistResult' }),
)

export type WhitelistResult = v.InferOutput<typeof WhitelistResultSchema>

export const RequestReferenceSplitTheBillAnchorObjectSchema = v.pipe(
  v.partial(
    v.object({
      BillingInvoice: v.pipe(
        InvoiceSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      DraftPayment: v.pipe(
        DraftPaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MasterCardAction: v.pipe(
        MasterCardActionSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Payment: v.pipe(
        PaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      PaymentBatch: v.pipe(
        PaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RequestResponse: v.pipe(
        RequestResponseSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ScheduleInstance: v.pipe(
        ScheduleInstanceSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      TransferwisePayment: v.pipe(
        TransferwiseTransferSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      WhitelistResult: v.pipe(
        WhitelistResultSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestReferenceSplitTheBillAnchorObject' }),
)

export type RequestReferenceSplitTheBillAnchorObject = v.InferOutput<
  typeof RequestReferenceSplitTheBillAnchorObjectSchema
>

export const RequestInquirySchema = v.pipe(
  v.object({
    address_billing: v.optional(
      v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    address_shipping: v.optional(
      v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    allow_amount_higher: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    allow_amount_lower: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    allow_bunqme: v.pipe(
      v.boolean(),
      v.description('Whether or not sending a bunq.me request is allowed.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    amount_inquired: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The requested amount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    amount_responded: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The responded amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    attachment: v.optional(
      v.pipe(
        v.array(BunqIdSchema),
        v.description('The attachments attached to the payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    batch_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the batch if the request was part of a batch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    bunqme_share_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The url that points to the bunq.me request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    counterparty_alias: v.optional(
      v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the inquiry.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    event_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The ID of the associated event if the request was made using 'split the bill'.",
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    geolocation: v.optional(
      v.pipe(
        GeolocationSchema,
        v.description('The geolocation where the payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created RequestInquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    merchant_reference: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    minimum_age: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestInquiry must have.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    monetary_account_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the request response applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reference_split_the_bill: v.optional(
      v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    require_address: v.optional(
      v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    scheduled_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the scheduled job if the request was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description('The status of the request.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    time_expiry: v.optional(
      v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request expired.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    time_responded: v.optional(
      v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    user_alias_created: v.optional(
      v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    user_alias_revoked: v.optional(
      v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    want_tip: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
  }),
  v.metadata({ ref: 'RequestInquiry' }),
)

export type RequestInquiry = v.InferOutput<typeof RequestInquirySchema>

export const RequestInquiryBatchSchema = v.pipe(
  v.partial(
    v.object({
      event_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The ID of the associated event if the request batch was made using 'split the bill'.",
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      reference_split_the_bill: v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_inquiries: v.pipe(
        v.array(RequestInquirySchema),
        v.description('The list of requests that were made.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the request.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      total_amount_inquired: v.pipe(
        AmountSchema,
        v.description('The total amount originally inquired for this batch.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryBatch' }),
)

export type RequestInquiryBatch = v.InferOutput<typeof RequestInquiryBatchSchema>

export const RewardRecipientSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardRecipient' }),
)

export type RewardRecipient = v.InferOutput<typeof RewardRecipientSchema>

export const RewardSenderSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardSender' }),
)

export type RewardSender = v.InferOutput<typeof RewardSenderSchema>

export const SchedulePaymentEntrySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      allow_bunqto: v.pipe(
        v.boolean(),
        v.description('Whether or not sending a bunq.to payment is allowed.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description(
          'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The Attachments attached to the Payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description('Optional data included with the Payment specific to the merchant.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentEntry' }),
)

export type SchedulePaymentEntry = v.InferOutput<typeof SchedulePaymentEntrySchema>

export const SchedulePaymentSchema = v.pipe(
  v.partial(
    v.object({
      payment: v.pipe(
        SchedulePaymentEntrySchema,
        v.description('The payment details.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePayment' }),
)

export type SchedulePayment = v.InferOutput<typeof SchedulePaymentSchema>

export const SchedulePaymentBatchSchema = v.pipe(
  v.partial(
    v.object({
      payments: v.pipe(
        v.array(SchedulePaymentEntrySchema),
        v.description('The payment details.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentBatch' }),
)

export type SchedulePaymentBatch = v.InferOutput<typeof SchedulePaymentBatchSchema>

export const ShareDetailDraftPaymentSchema = v.pipe(
  v.partial(
    v.object({
      make_draft_payments: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to make draft payments from the shared account.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_balance: v.pipe(
        v.boolean(),
        v.description('If set to true, the invited user will be able to view the account balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_new_events: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_old_events: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to view events from before the share was active.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareDetailDraftPayment' }),
)

export type ShareDetailDraftPayment = v.InferOutput<typeof ShareDetailDraftPaymentSchema>

export const ShareDetailPaymentSchema = v.pipe(
  v.partial(
    v.object({
      make_draft_payments: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to make draft payments from the shared account.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      make_payments: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to make payments from the shared account.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_balance: v.pipe(
        v.boolean(),
        v.description('If set to true, the invited user will be able to view the account balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_new_events: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_old_events: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to view events from before the share was active.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareDetailPayment' }),
)

export type ShareDetailPayment = v.InferOutput<typeof ShareDetailPaymentSchema>

export const ShareDetailReadOnlySchema = v.pipe(
  v.partial(
    v.object({
      view_balance: v.pipe(
        v.boolean(),
        v.description('If set to true, the invited user will be able to view the account balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_new_events: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      view_old_events: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the invited user will be able to view events from before the share was active.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareDetailReadOnly' }),
)

export type ShareDetailReadOnly = v.InferOutput<typeof ShareDetailReadOnlySchema>

export const ShareDetailSchema = v.pipe(
  v.partial(
    v.object({
      draft_payment: v.pipe(
        ShareDetailDraftPaymentSchema,
        v.description(
          "The share details for a draft payment share. In the response 'draft_payment' is replaced by 'ShareDetailDraftPayment'.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      payment: v.pipe(
        ShareDetailPaymentSchema,
        v.description(
          "The share details for a payment share. In the response 'payment' is replaced by 'ShareDetailPayment'.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      read_only: v.pipe(
        ShareDetailReadOnlySchema,
        v.description(
          "The share details for viewing a share. In the response 'read_only' is replaced by 'ShareDetailReadOnly'.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareDetail' }),
)

export type ShareDetail = v.InferOutput<typeof ShareDetailSchema>

export const ShareInviteMonetaryAccountInquirySchema = v.pipe(
  v.partial(
    v.object({
      access_type: v.pipe(
        v.string(),
        v.description('Type of access that is in place.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description("The label of the monetary account that's being shared."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_user_alias: v.pipe(
        LabelUserSchema,
        v.description('The label of the user to share with.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      draft_share_invite_bank_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the newly created share invite.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the share applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relationship: v.pipe(
        v.string(),
        v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      share_detail: v.pipe(
        ShareDetailSchema,
        v.description(
          'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      share_type: v.pipe(
        v.string(),
        v.description(
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('DEPRECATED: USE `access_type` INSTEAD | The start date of this share.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_revoked: v.pipe(
        LabelUserSchema,
        v.description('The user who revoked the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountInquiry' }),
)

export type ShareInviteMonetaryAccountInquiry = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquirySchema
>

export const ShareInviteMonetaryAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      access_type: v.pipe(
        v.string(),
        v.description(
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      counter_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account and user who created the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp of the ShareInviteBankResponse creation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of this share. It is basically the monetary account description.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      draft_share_invite_bank_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the draft share invite bank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('The expiration date of this share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the ShareInviteBankResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relation_user: v.pipe(
        RelationUserSchema,
        v.description('All of the relation users towards this MA.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      share_detail: v.pipe(
        ShareDetailSchema,
        v.description('The share details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      share_type: v.pipe(
        v.string(),
        v.description('The share type, either STANDARD or MUTUAL.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('The start date of this share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp of the ShareInviteBankResponse last update.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_cancelled: v.pipe(
        LabelUserSchema,
        v.description('The user who cancelled the share if it has been revoked or rejected.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountResponse' }),
)

export type ShareInviteMonetaryAccountResponse = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseSchema
>

export const SofortMerchantTransactionSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account to add money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_guaranteed: v.pipe(
        AmountSchema,
        v.description(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_requested: v.pipe(
        AmountSchema,
        v.description('The requested amount of money to add.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account the money comes from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The error message of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer: v.pipe(
        v.string(),
        v.description('The BIC of the issuer.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      issuer_authentication_url: v.pipe(
        v.string(),
        v.description('The URL to visit to '),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this sofort merchant transaction links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transaction_identifier: v.pipe(
        v.string(),
        v.description("The 'transaction ID' of the Sofort transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SofortMerchantTransaction' }),
)

export type SofortMerchantTransaction = v.InferOutput<typeof SofortMerchantTransactionSchema>

export const EventObjectSchema = v.pipe(
  v.partial(
    v.object({
      BankSwitchServiceNetherlandsIncomingPayment: v.pipe(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      BunqMeFundraiserResult: v.pipe(
        BunqMeFundraiserResultSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      BunqMeTab: v.pipe(
        BunqMeTabSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      BunqMeTabResultResponse: v.pipe(
        BunqMeTabResultResponseSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Card: v.pipe(CardSchema, v.description(''), v.metadata({ readOnly: true, writeOnly: false })),
      CardDebit: v.pipe(
        CardDebitSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      DraftPayment: v.pipe(
        DraftPaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      FeatureAnnouncement: v.pipe(
        FeatureAnnouncementSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      IdealMerchantTransaction: v.pipe(
        IdealMerchantTransactionSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Invoice: v.pipe(
        InvoiceSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MasterCardAction: v.pipe(
        MasterCardActionSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Payment: v.pipe(
        PaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      PaymentBatch: v.pipe(
        PaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RequestInquiry: v.pipe(
        RequestInquirySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RequestInquiryBatch: v.pipe(
        RequestInquiryBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RequestResponse: v.pipe(
        RequestResponseSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RewardRecipient: v.pipe(
        RewardRecipientSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RewardSender: v.pipe(
        RewardSenderSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ScheduledInstance: v.pipe(
        ScheduleInstanceSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ScheduledPayment: v.pipe(
        SchedulePaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ScheduledPaymentBatch: v.pipe(
        SchedulePaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ShareInviteBankInquiry: v.pipe(
        ShareInviteMonetaryAccountInquirySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ShareInviteBankResponse: v.pipe(
        ShareInviteMonetaryAccountResponseSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      SofortMerchantTransaction: v.pipe(
        SofortMerchantTransactionSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      TransferwisePayment: v.pipe(
        TransferwiseTransferSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventObject' }),
)

export type EventObject = v.InferOutput<typeof EventObjectSchema>

export const EventListingSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description('The performed action. Can be: CREATE or UPDATE.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the event's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the event.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.string(),
        v.description(
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      object: v.pipe(
        EventObjectSchema,
        v.description('The details of the external object the event was created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the event's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The id of the user the event applied to (if it was a user event).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventListing' }),
)

export type EventListing = v.InferOutput<typeof EventListingSchema>

export const EventReadSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description('The performed action. Can be: CREATE or UPDATE.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the event's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the event.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.string(),
        v.description(
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      object: v.pipe(
        EventObjectSchema,
        v.description('The details of the external object the event was created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the event's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The id of the user the event applied to (if it was a user event).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventRead' }),
)

export type EventRead = v.InferOutput<typeof EventReadSchema>

export const ExportAnnualOverviewSchema = v.pipe(
  v.object({
    year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The year for which the overview is.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'ExportAnnualOverview' }),
)

export type ExportAnnualOverview = v.InferOutput<typeof ExportAnnualOverviewSchema>

export const ExportAnnualOverviewContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportAnnualOverviewContentListing' }),
)

export type ExportAnnualOverviewContentListing = v.InferOutput<
  typeof ExportAnnualOverviewContentListingSchema
>

export const ExportAnnualOverviewCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the annual overview as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportAnnualOverviewCreate' }),
)

export type ExportAnnualOverviewCreate = v.InferOutput<typeof ExportAnnualOverviewCreateSchema>

export const ExportAnnualOverviewDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportAnnualOverviewDelete' }),
)

export type ExportAnnualOverviewDelete = v.InferOutput<typeof ExportAnnualOverviewDeleteSchema>

export const ExportAnnualOverviewListingSchema = v.pipe(
  v.partial(
    v.object({
      alias_user: v.pipe(
        LabelUserSchema,
        v.description('The user to which this annual overview belongs.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the annual overview 's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the annual overview as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the annual overview 's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The year for which the overview is.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportAnnualOverviewListing' }),
)

export type ExportAnnualOverviewListing = v.InferOutput<typeof ExportAnnualOverviewListingSchema>

export const ExportAnnualOverviewReadSchema = v.pipe(
  v.partial(
    v.object({
      alias_user: v.pipe(
        LabelUserSchema,
        v.description('The user to which this annual overview belongs.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the annual overview 's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the annual overview as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the annual overview 's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The year for which the overview is.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportAnnualOverviewRead' }),
)

export type ExportAnnualOverviewRead = v.InferOutput<typeof ExportAnnualOverviewReadSchema>

export const ExportRibSchema = v.pipe(v.object({}), v.metadata({ ref: 'ExportRib' }))

export type ExportRib = v.InferOutput<typeof ExportRibSchema>

export const ExportRibContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportRibContentListing' }),
)

export type ExportRibContentListing = v.InferOutput<typeof ExportRibContentListingSchema>

export const ExportRibCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the rib as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportRibCreate' }),
)

export type ExportRibCreate = v.InferOutput<typeof ExportRibCreateSchema>

export const ExportRibDeleteSchema = v.pipe(v.object({}), v.metadata({ ref: 'ExportRibDelete' }))

export type ExportRibDelete = v.InferOutput<typeof ExportRibDeleteSchema>

export const ExportRibListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the RIB's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the rib as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the RIB's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportRibListing' }),
)

export type ExportRibListing = v.InferOutput<typeof ExportRibListingSchema>

export const ExportRibReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the RIB's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the rib as created on the server.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the RIB's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportRibRead' }),
)

export type ExportRibRead = v.InferOutput<typeof ExportRibReadSchema>

export const ExportStatementSchema = v.pipe(
  v.object({
    date_end: v.pipe(
      v.string(),
      v.description('The end date for making statements.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The start date for making statements.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    include_attachment: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    regional_format: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    statement_format: v.pipe(
      v.string(),
      v.description('The format type of statement. Allowed values: MT940, CSV, PDF.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'ExportStatement' }),
)

export type ExportStatement = v.InferOutput<typeof ExportStatementSchema>

export const ExportStatementCardContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementCardContentListing' }),
)

export type ExportStatementCardContentListing = v.InferOutput<
  typeof ExportStatementCardContentListingSchema
>

export const ExportStatementCardCsvSchema = v.pipe(
  v.object({
    date_end: v.pipe(
      v.string(),
      v.description('The end date for making statements.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The start date for making statements.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description(
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'ExportStatementCardCsv' }),
)

export type ExportStatementCardCsv = v.InferOutput<typeof ExportStatementCardCsvSchema>

export const ExportStatementCardCsvCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardCsvCreate' }),
)

export type ExportStatementCardCsvCreate = v.InferOutput<typeof ExportStatementCardCsvCreateSchema>

export const ExportStatementCardCsvDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementCardCsvDelete' }),
)

export type ExportStatementCardCsvDelete = v.InferOutput<typeof ExportStatementCardCsvDeleteSchema>

export const ExportStatementCardCsvListingSchema = v.pipe(
  v.partial(
    v.object({
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The card for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      regional_format: v.pipe(
        v.string(),
        v.description('The regional format of a CSV statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardCsvListing' }),
)

export type ExportStatementCardCsvListing = v.InferOutput<
  typeof ExportStatementCardCsvListingSchema
>

export const ExportStatementCardCsvReadSchema = v.pipe(
  v.partial(
    v.object({
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The card for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      regional_format: v.pipe(
        v.string(),
        v.description('The regional format of a CSV statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardCsvRead' }),
)

export type ExportStatementCardCsvRead = v.InferOutput<typeof ExportStatementCardCsvReadSchema>

export const ExportStatementCardListingSchema = v.pipe(
  v.partial(
    v.object({
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The card for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      regional_format: v.pipe(
        v.string(),
        v.description('The regional format of a CSV statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardListing' }),
)

export type ExportStatementCardListing = v.InferOutput<typeof ExportStatementCardListingSchema>

export const ExportStatementCardPdfSchema = v.pipe(
  v.object({
    date_end: v.pipe(
      v.string(),
      v.description('The end date for making statements.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The start date for making statements.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'ExportStatementCardPdf' }),
)

export type ExportStatementCardPdf = v.InferOutput<typeof ExportStatementCardPdfSchema>

export const ExportStatementCardPdfCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardPdfCreate' }),
)

export type ExportStatementCardPdfCreate = v.InferOutput<typeof ExportStatementCardPdfCreateSchema>

export const ExportStatementCardPdfDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementCardPdfDelete' }),
)

export type ExportStatementCardPdfDelete = v.InferOutput<typeof ExportStatementCardPdfDeleteSchema>

export const ExportStatementCardPdfListingSchema = v.pipe(
  v.partial(
    v.object({
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The card for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardPdfListing' }),
)

export type ExportStatementCardPdfListing = v.InferOutput<
  typeof ExportStatementCardPdfListingSchema
>

export const ExportStatementCardPdfReadSchema = v.pipe(
  v.partial(
    v.object({
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The card for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardPdfRead' }),
)

export type ExportStatementCardPdfRead = v.InferOutput<typeof ExportStatementCardPdfReadSchema>

export const ExportStatementCardReadSchema = v.pipe(
  v.partial(
    v.object({
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The card for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      regional_format: v.pipe(
        v.string(),
        v.description('The regional format of a CSV statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCardRead' }),
)

export type ExportStatementCardRead = v.InferOutput<typeof ExportStatementCardReadSchema>

export const ExportStatementContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementContentListing' }),
)

export type ExportStatementContentListing = v.InferOutput<
  typeof ExportStatementContentListingSchema
>

export const ExportStatementCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementCreate' }),
)

export type ExportStatementCreate = v.InferOutput<typeof ExportStatementCreateSchema>

export const ExportStatementDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementDelete' }),
)

export type ExportStatementDelete = v.InferOutput<typeof ExportStatementDeleteSchema>

export const ExportStatementListingSchema = v.pipe(
  v.partial(
    v.object({
      alias_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      regional_format: v.pipe(
        v.string(),
        v.description('The regional format of a CSV statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      statement_format: v.pipe(
        v.string(),
        v.description('The format of statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      statement_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('MT940 Statement number. Unique per monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementListing' }),
)

export type ExportStatementListing = v.InferOutput<typeof ExportStatementListingSchema>

export const ExportStatementPaymentSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementPayment' }),
)

export type ExportStatementPayment = v.InferOutput<typeof ExportStatementPaymentSchema>

export const ExportStatementPaymentContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ExportStatementPaymentContentListing' }),
)

export type ExportStatementPaymentContentListing = v.InferOutput<
  typeof ExportStatementPaymentContentListingSchema
>

export const ExportStatementPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementPaymentCreate' }),
)

export type ExportStatementPaymentCreate = v.InferOutput<typeof ExportStatementPaymentCreateSchema>

export const ExportStatementPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the single payment statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementPaymentRead' }),
)

export type ExportStatementPaymentRead = v.InferOutput<typeof ExportStatementPaymentReadSchema>

export const ExportStatementReadSchema = v.pipe(
  v.partial(
    v.object({
      alias_monetary_account: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account for which this statement was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_end: v.pipe(
        v.string(),
        v.description('The date until which statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_start: v.pipe(
        v.string(),
        v.description('The date from when this statement shows transactions.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the customer statement model.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      regional_format: v.pipe(
        v.string(),
        v.description('The regional format of a CSV statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      statement_format: v.pipe(
        v.string(),
        v.description('The format of statement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      statement_number: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('MT940 Statement number. Unique per monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the export.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the statement model's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ExportStatementRead' }),
)

export type ExportStatementRead = v.InferOutput<typeof ExportStatementReadSchema>

export const FeatureAnnouncementReadSchema = v.pipe(
  v.partial(
    v.object({
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the event overview.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_title: v.pipe(
        v.string(),
        v.description('The event overview subtitle of the feature display'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      title: v.pipe(
        v.string(),
        v.description('The event overview title of the feature display'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the feature announcement so apps can override with their own stuff if desired',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'FeatureAnnouncementRead' }),
)

export type FeatureAnnouncementRead = v.InferOutput<typeof FeatureAnnouncementReadSchema>

export const IdealMerchantTransactionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'IdealMerchantTransactionCreate' }),
)

export type IdealMerchantTransactionCreate = v.InferOutput<
  typeof IdealMerchantTransactionCreateSchema
>

export const IdealMerchantTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account to add money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_guaranteed: v.pipe(
        AmountSchema,
        v.description(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_requested: v.pipe(
        AmountSchema,
        v.description('The requested amount of money to add.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account the money comes from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiration: v.pipe(
        v.string(),
        v.description('When the transaction will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer: v.pipe(
        v.string(),
        v.description('The BIC of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_authentication_url: v.pipe(
        v.string(),
        v.description('The URL to visit to '),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_name: v.pipe(
        v.string(),
        v.description('The Name of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this ideal merchant transaction links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      purchase_identifier: v.pipe(
        v.string(),
        v.description("The 'purchase ID' of the iDEAL transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_timestamp: v.pipe(
        v.string(),
        v.description('When the status was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transaction_identifier: v.pipe(
        v.string(),
        v.description("The 'transaction ID' of the iDEAL transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'IdealMerchantTransactionListing' }),
)

export type IdealMerchantTransactionListing = v.InferOutput<
  typeof IdealMerchantTransactionListingSchema
>

export const IdealMerchantTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account to add money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_guaranteed: v.pipe(
        AmountSchema,
        v.description(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_requested: v.pipe(
        AmountSchema,
        v.description('The requested amount of money to add.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account the money comes from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiration: v.pipe(
        v.string(),
        v.description('When the transaction will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer: v.pipe(
        v.string(),
        v.description('The BIC of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_authentication_url: v.pipe(
        v.string(),
        v.description('The URL to visit to '),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_name: v.pipe(
        v.string(),
        v.description('The Name of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this ideal merchant transaction links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      purchase_identifier: v.pipe(
        v.string(),
        v.description("The 'purchase ID' of the iDEAL transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_timestamp: v.pipe(
        v.string(),
        v.description('When the status was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transaction_identifier: v.pipe(
        v.string(),
        v.description("The 'transaction ID' of the iDEAL transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'IdealMerchantTransactionRead' }),
)

export type IdealMerchantTransactionRead = v.InferOutput<typeof IdealMerchantTransactionReadSchema>

export const InsightEventListingSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.string(),
        v.description('The performed action. Can be: CREATE or UPDATE.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the event's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the event.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.string(),
        v.description(
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      object: v.pipe(
        EventObjectSchema,
        v.description('The details of the external object the event was created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the event's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.string(),
        v.description('The id of the user the event applied to (if it was a user event).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InsightEventListing' }),
)

export type InsightEventListing = v.InferOutput<typeof InsightEventListingSchema>

export const InsightListingSchema = v.pipe(
  v.partial(
    v.object({
      amount_total: v.pipe(
        AmountSchema,
        v.description('The total amount of the transactions in the category.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      category_translated: v.pipe(
        v.string(),
        v.description('The translated category.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      number_of_transactions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of the transactions in the category.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InsightListing' }),
)

export type InsightListing = v.InferOutput<typeof InsightListingSchema>

export const InsightPreferenceDateListingSchema = v.pipe(
  v.partial(
    v.object({
      day_of_month: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The day of month at which budgeting/insights should start.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InsightPreferenceDateListing' }),
)

export type InsightPreferenceDateListing = v.InferOutput<typeof InsightPreferenceDateListingSchema>

export const InstallationSchema = v.pipe(
  v.object({
    client_public_key: v.pipe(
      v.string(),
      v.description(
        'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'Installation' }),
)

export type Installation = v.InferOutput<typeof InstallationSchema>

export const InstallationServerPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      server_public_key: v.pipe(
        v.string(),
        v.description(
          'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallationServerPublicKey' }),
)

export type InstallationServerPublicKey = v.InferOutput<typeof InstallationServerPublicKeySchema>

export const InstallationTokenSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the Token's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the Token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the Token's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallationToken' }),
)

export type InstallationToken = v.InferOutput<typeof InstallationTokenSchema>

export const InstallationCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The Id object of the created Installation'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ServerPublicKey: v.pipe(
        InstallationServerPublicKeySchema,
        v.description('The ServerPublicKey object of the created Installation'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Token: v.pipe(
        InstallationTokenSchema,
        v.description('The Token object of this Installation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallationCreate' }),
)

export type InstallationCreate = v.InferOutput<typeof InstallationCreateSchema>

export const InstallationListingSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallationListing' }),
)

export type InstallationListing = v.InferOutput<typeof InstallationListingSchema>

export const InstallationReadSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallationRead' }),
)

export type InstallationRead = v.InferOutput<typeof InstallationReadSchema>

export const InstallationServerPublicKeyListingSchema = v.pipe(
  v.partial(
    v.object({
      server_public_key: v.pipe(
        v.string(),
        v.description("The server's public key for this Installation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallationServerPublicKeyListing' }),
)

export type InstallationServerPublicKeyListing = v.InferOutput<
  typeof InstallationServerPublicKeyListingSchema
>

export const InvoiceByUserListingSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        AddressSchema,
        v.description("The customer's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The label that's displayed to the counterparty with the invoice. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      chamber_of_commerce_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_address: v.pipe(
        AddressSchema,
        v.description("The company's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counterparty of the invoice. Includes user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      group: v.pipe(
        v.array(InvoiceItemGroupSchema),
        v.description('The invoice item groups.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the invoice object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_date: v.pipe(
        v.string(),
        v.description('The invoice date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_number: v.pipe(
        v.string(),
        v.description('The invoice number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The invoice status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat: v.pipe(
        AmountSchema,
        v.description('The VAT on the total discounted item price.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      vat_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvoiceByUserListing' }),
)

export type InvoiceByUserListing = v.InferOutput<typeof InvoiceByUserListingSchema>

export const InvoiceByUserReadSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        AddressSchema,
        v.description("The customer's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The label that's displayed to the counterparty with the invoice. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      chamber_of_commerce_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_address: v.pipe(
        AddressSchema,
        v.description("The company's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counterparty of the invoice. Includes user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      group: v.pipe(
        v.array(InvoiceItemGroupSchema),
        v.description('The invoice item groups.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the invoice object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_date: v.pipe(
        v.string(),
        v.description('The invoice date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_number: v.pipe(
        v.string(),
        v.description('The invoice number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The invoice status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat: v.pipe(
        AmountSchema,
        v.description('The VAT on the total discounted item price.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      vat_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvoiceByUserRead' }),
)

export type InvoiceByUserRead = v.InferOutput<typeof InvoiceByUserReadSchema>

export const InvoiceExportPdfContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'InvoiceExportPdfContentListing' }),
)

export type InvoiceExportPdfContentListing = v.InferOutput<
  typeof InvoiceExportPdfContentListingSchema
>

export const InvoiceListingSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        AddressSchema,
        v.description("The customer's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The label that's displayed to the counterparty with the invoice. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category to display to the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      chamber_of_commerce_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_address: v.pipe(
        AddressSchema,
        v.description("The company's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counterparty of the invoice. Includes user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      group: v.pipe(
        v.array(InvoiceItemGroupSchema),
        v.description('The invoice item groups.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the invoice object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_date: v.pipe(
        v.string(),
        v.description('The invoice date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_number: v.pipe(
        v.string(),
        v.description('The invoice number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The invoice status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat: v.pipe(
        AmountSchema,
        v.description('The VAT on the total discounted item price.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      vat_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvoiceListing' }),
)

export type InvoiceListing = v.InferOutput<typeof InvoiceListingSchema>

export const InvoiceReadSchema = v.pipe(
  v.partial(
    v.object({
      address: v.pipe(
        AddressSchema,
        v.description("The customer's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The label that's displayed to the counterparty with the invoice. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category to display to the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      chamber_of_commerce_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_address: v.pipe(
        AddressSchema,
        v.description("The company's address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The label of the counterparty of the invoice. Includes user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      group: v.pipe(
        v.array(InvoiceItemGroupSchema),
        v.description('The invoice item groups.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the invoice object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_date: v.pipe(
        v.string(),
        v.description('The invoice date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invoice_number: v.pipe(
        v.string(),
        v.description('The invoice number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The invoice status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat: v.pipe(
        AmountSchema,
        v.description('The VAT on the total discounted item price.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_exclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price excluding VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_vat_inclusive: v.pipe(
        AmountSchema,
        v.description('The total discounted item price including VAT.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the invoice object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      vat_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'InvoiceRead' }),
)

export type InvoiceRead = v.InferOutput<typeof InvoiceReadSchema>

export const IssuerSchema = v.pipe(
  v.partial(
    v.object({
      bic: v.pipe(
        v.string(),
        v.description('The BIC code.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the bank.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'Issuer' }),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const MasterCardActionListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the account that this action is created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_mastercard_action_refund: v.pipe(
        v.array(MasterCardActionRefundSchema),
        v.description('A reference to the Refunds if they exist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_billing: v.pipe(
        AmountSchema,
        v.description("The amount of the transaction in the monetary account's currency."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_converted: v.pipe(
        AmountSchema,
        v.description('The amount of the transaction in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_fee: v.pipe(
        AmountSchema,
        v.description('The fee amount as charged by the merchant, if applicable.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_local: v.pipe(
        AmountSchema,
        v.description('The amount of the transaction in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_original_billing: v.pipe(
        AmountSchema,
        v.description("The original amount in the monetary account's currency."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_original_local: v.pipe(
        AmountSchema,
        v.description('The original amount in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      applied_limit: v.pipe(
        v.string(),
        v.description(
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      authorisation_status: v.pipe(
        v.string(),
        v.description('The status in the authorisation process.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      authorisation_type: v.pipe(
        v.string(),
        v.description('The type of transaction that was delivered using the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_authorisation_id_response: v.pipe(
        v.string(),
        v.description(
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the card this action links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      city: v.pipe(
        v.string(),
        v.description('The city where the message originates from as announced by the terminal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      clearing_expiry_time: v.pipe(
        v.string(),
        v.description(
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      clearing_status: v.pipe(
        v.string(),
        v.description(
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision: v.pipe(
        v.string(),
        v.description('Why the transaction was denied, if it was denied, or just ALLOWED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_description: v.pipe(
        v.string(),
        v.description('Empty if allowed, otherwise a textual explanation of why it was denied.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_description_translated: v.pipe(
        v.string(),
        v.description(
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_together_url: v.pipe(
        v.string(),
        v.description(
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for this transaction to display.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MastercardAction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_card: v.pipe(
        LabelCardSchema,
        v.description('The label of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maturity_date: v.pipe(
        v.string(),
        v.description('The maturity date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this action links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pan_entry_mode_user: v.pipe(
        v.string(),
        v.description(
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_status: v.pipe(
        v.string(),
        v.description(
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pos_card_holder_presence: v.pipe(
        v.string(),
        v.description('The Card Holder Presence type of the POS.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pos_card_presence: v.pipe(
        v.string(),
        v.description('The Card Presence type of the POS.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reservation_expiry_time: v.pipe(
        v.string(),
        v.description('If this is a reservation, the moment the reservation will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      secure_code_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The secure code id for this mastercard action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settlement_status: v.pipe(
        v.string(),
        v.description('The setlement status in the authorisation process.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token_status: v.pipe(
        v.string(),
        v.description('If this is a tokenisation action, this shows the status of the token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      wallet_provider_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardActionListing' }),
)

export type MasterCardActionListing = v.InferOutput<typeof MasterCardActionListingSchema>

export const MasterCardActionReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the account that this action is created for.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_mastercard_action_refund: v.pipe(
        v.array(MasterCardActionRefundSchema),
        v.description('A reference to the Refunds if they exist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_billing: v.pipe(
        AmountSchema,
        v.description("The amount of the transaction in the monetary account's currency."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_converted: v.pipe(
        AmountSchema,
        v.description('The amount of the transaction in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_fee: v.pipe(
        AmountSchema,
        v.description('The fee amount as charged by the merchant, if applicable.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_local: v.pipe(
        AmountSchema,
        v.description('The amount of the transaction in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_original_billing: v.pipe(
        AmountSchema,
        v.description("The original amount in the monetary account's currency."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_original_local: v.pipe(
        AmountSchema,
        v.description('The original amount in local currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      applied_limit: v.pipe(
        v.string(),
        v.description(
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      authorisation_status: v.pipe(
        v.string(),
        v.description('The status in the authorisation process.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      authorisation_type: v.pipe(
        v.string(),
        v.description('The type of transaction that was delivered using the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_authorisation_id_response: v.pipe(
        v.string(),
        v.description(
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      card_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the card this action links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      city: v.pipe(
        v.string(),
        v.description('The city where the message originates from as announced by the terminal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      clearing_expiry_time: v.pipe(
        v.string(),
        v.description(
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      clearing_status: v.pipe(
        v.string(),
        v.description(
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision: v.pipe(
        v.string(),
        v.description('Why the transaction was denied, if it was denied, or just ALLOWED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_description: v.pipe(
        v.string(),
        v.description('Empty if allowed, otherwise a textual explanation of why it was denied.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_description_translated: v.pipe(
        v.string(),
        v.description(
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      decision_together_url: v.pipe(
        v.string(),
        v.description(
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for this transaction to display.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MastercardAction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_card: v.pipe(
        LabelCardSchema,
        v.description('The label of the card.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maturity_date: v.pipe(
        v.string(),
        v.description('The maturity date.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this action links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pan_entry_mode_user: v.pipe(
        v.string(),
        v.description(
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_status: v.pipe(
        v.string(),
        v.description(
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pos_card_holder_presence: v.pipe(
        v.string(),
        v.description('The Card Holder Presence type of the POS.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pos_card_presence: v.pipe(
        v.string(),
        v.description('The Card Presence type of the POS.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reservation_expiry_time: v.pipe(
        v.string(),
        v.description('If this is a reservation, the moment the reservation will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      secure_code_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The secure code id for this mastercard action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settlement_status: v.pipe(
        v.string(),
        v.description('The setlement status in the authorisation process.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token_status: v.pipe(
        v.string(),
        v.description('If this is a tokenisation action, this shows the status of the token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      wallet_provider_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardActionRead' }),
)

export type MasterCardActionRead = v.InferOutput<typeof MasterCardActionReadSchema>

export const MasterCardIdentityCheckChallengeRequestUserSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'MasterCardIdentityCheckChallengeRequestUser' }),
)

export type MasterCardIdentityCheckChallengeRequestUser = v.InferOutput<
  typeof MasterCardIdentityCheckChallengeRequestUserSchema
>

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description('The transaction amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account label of the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the purchase. NULL if no description is given.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      event_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the latest event for the identity check.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('When the identity check expires.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardIdentityCheckChallengeRequestUserRead' }),
)

export type MasterCardIdentityCheckChallengeRequestUserRead = v.InferOutput<
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema
>

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MasterCardIdentityCheckChallengeRequestUserUpdate' }),
)

export type MasterCardIdentityCheckChallengeRequestUserUpdate = v.InferOutput<
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema
>

export const MasterCardPaymentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'MasterCardPaymentListing' }),
)

export type MasterCardPaymentListing = v.InferOutput<typeof MasterCardPaymentListingSchema>

export const MonetaryAccountSettingSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(
        v.string(),
        v.description('The color chosen for the MonetaryAccount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      default_avatar_status: v.pipe(
        v.string(),
        v.description(
          'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      icon: v.pipe(
        v.string(),
        v.description('The icon chosen for the MonetaryAccount.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      restriction_chat: v.pipe(
        v.string(),
        v.description('The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sdd_expiration_action: v.pipe(
        v.string(),
        v.description(
          'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountSetting' }),
)

export type MonetaryAccountSetting = v.InferOutput<typeof MonetaryAccountSettingSchema>

export const MonetaryAccountBankSchema = v.pipe(
  v.object({
    avatar_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description('The UUID of the Avatar of the MonetaryAccountBank.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    country_iban: v.optional(
      v.pipe(
        v.string(),
        v.description('The country of the monetary account IBAN.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountBank. Defaults to 'bunq account'."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    display_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    setting: v.optional(
      v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountBank.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    sub_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'MonetaryAccountBank' }),
)

export type MonetaryAccountBank = v.InferOutput<typeof MonetaryAccountBankSchema>

export const MonetaryAccountBankCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountBankCreate' }),
)

export type MonetaryAccountBankCreate = v.InferOutput<typeof MonetaryAccountBankCreateSchema>

export const MonetaryAccountProfileDrainSchema = v.pipe(
  v.partial(
    v.object({
      balance_preferred: v.pipe(
        AmountSchema,
        v.description('The goal balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      balance_threshold_high: v.pipe(
        AmountSchema,
        v.description('The high threshold balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      savings_account_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The savings monetary account.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the profile.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountProfileDrain' }),
)

export type MonetaryAccountProfileDrain = v.InferOutput<typeof MonetaryAccountProfileDrainSchema>

export const MonetaryAccountProfileFillSchema = v.pipe(
  v.partial(
    v.object({
      balance_preferred: v.pipe(
        AmountSchema,
        v.description('The goal balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      balance_threshold_low: v.pipe(
        AmountSchema,
        v.description('The low threshold balance.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      issuer: v.pipe(
        IssuerSchema,
        v.description('The bank the fill is supposed to happen from, with BIC and bank name.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      method_fill: v.pipe(
        v.string(),
        v.description(
          'The method used to fill the monetary account. Currently only iDEAL is supported, and it is the default one.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the profile.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountProfileFill' }),
)

export type MonetaryAccountProfileFill = v.InferOutput<typeof MonetaryAccountProfileFillSchema>

export const MonetaryAccountProfileSchema = v.pipe(
  v.partial(
    v.object({
      profile_drain: v.pipe(
        MonetaryAccountProfileDrainSchema,
        v.description('The profile settings for moving excesses to a savings account'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      profile_fill: v.pipe(
        MonetaryAccountProfileFillSchema,
        v.description('The profile settings for triggering the fill of a monetary account.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountProfile' }),
)

export type MonetaryAccountProfile = v.InferOutput<typeof MonetaryAccountProfileSchema>

export const MonetaryAccountBankListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountBank's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountBank. Defaults to 'bunq account'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountBank can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountBank's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountBank's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountBankListing' }),
)

export type MonetaryAccountBankListing = v.InferOutput<typeof MonetaryAccountBankListingSchema>

export const MonetaryAccountBankReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountBank's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountBank. Defaults to 'bunq account'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountBank can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountBank's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountBank's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountBank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountBankRead' }),
)

export type MonetaryAccountBankRead = v.InferOutput<typeof MonetaryAccountBankReadSchema>

export const MonetaryAccountBankUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountBankUpdate' }),
)

export type MonetaryAccountBankUpdate = v.InferOutput<typeof MonetaryAccountBankUpdateSchema>

export const MonetaryAccountExternalSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar_uuid: v.pipe(
        v.string(),
        v.description('The UUID of the Avatar of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountExternal's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountExternal can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountExternal's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountExternal's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountExternal' }),
)

export type MonetaryAccountExternal = v.InferOutput<typeof MonetaryAccountExternalSchema>

export const MonetaryAccountExternalListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountExternal's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountExternal can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountExternal's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountExternal's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountExternalListing' }),
)

export type MonetaryAccountExternalListing = v.InferOutput<
  typeof MonetaryAccountExternalListingSchema
>

export const MonetaryAccountExternalReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountExternal's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountExternal can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountExternal's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountExternal's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountExternal.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountExternalRead' }),
)

export type MonetaryAccountExternalRead = v.InferOutput<typeof MonetaryAccountExternalReadSchema>

export const MonetaryAccountInvestmentSchema = v.pipe(
  v.object({
    alias: v.optional(
      v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    all_auto_save_id: v.optional(
      v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    avatar: v.optional(
      v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    avatar_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description('The UUID of the Avatar of the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    balance: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    birdee_investment_portfolio: v.optional(
      v.pipe(
        BirdeeInvestmentPortfolioSchema,
        v.description('The Birdee investment portfolio.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountInvestment's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    daily_limit: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountInvestment. Defaults to 1000 EUR. Currency must match the MonetaryAccountInvestment's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    display_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The legal name of the user / company using this monetary account.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    monetary_account_profile: v.optional(
      v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    provider: v.pipe(
      v.string(),
      v.description('The provider of the investment service.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    public_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description("The MonetaryAccountInvestment's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    setting: v.optional(
      v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    sub_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountInvestment's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountInvestment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'MonetaryAccountInvestment' }),
)

export type MonetaryAccountInvestment = v.InferOutput<typeof MonetaryAccountInvestmentSchema>

export const MonetaryAccountJointSchema = v.pipe(
  v.object({
    alias: v.optional(
      v.pipe(
        v.array(PointerSchema),
        v.description(
          'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description('The UUID of the Avatar of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountJoint. Defaults to 'bunq account'."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    overdraft_limit: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          "The maximum Amount the MonetaryAccountJoint can be 'in the red'. Must be 0 EUR or omitted.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    setting: v.optional(
      v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    sub_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'MonetaryAccountJoint' }),
)

export type MonetaryAccountJoint = v.InferOutput<typeof MonetaryAccountJointSchema>

export const MonetaryAccountJointCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountJointCreate' }),
)

export type MonetaryAccountJointCreate = v.InferOutput<typeof MonetaryAccountJointCreateSchema>

export const MonetaryAccountJointListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_co_owner: v.pipe(
        v.array(CoOwnerSchema),
        v.description('The users the account will be joint with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountJoint's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountJoint. Defaults to 'bunq account'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountJoint can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountJoint's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountJoint's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountJointListing' }),
)

export type MonetaryAccountJointListing = v.InferOutput<typeof MonetaryAccountJointListingSchema>

export const MonetaryAccountJointReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_co_owner: v.pipe(
        v.array(CoOwnerSchema),
        v.description('The users the account will be joint with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountJoint's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountJoint. Defaults to 'bunq account'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description("The maximum Amount the MonetaryAccountJoint can be 'in the red'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountJoint's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountJoint's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountJoint.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountJointRead' }),
)

export type MonetaryAccountJointRead = v.InferOutput<typeof MonetaryAccountJointReadSchema>

export const MonetaryAccountJointUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountJointUpdate' }),
)

export type MonetaryAccountJointUpdate = v.InferOutput<typeof MonetaryAccountJointUpdateSchema>

export const MonetaryAccountLightSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountLight.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountLight.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar_uuid: v.pipe(
        v.string(),
        v.description('The UUID of the Avatar of the MonetaryAccountLight.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountLight.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance_maximum: v.pipe(
        AmountSchema,
        v.description('The maximum balance Amount of the MonetaryAccountLight.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      budget_month_maximum: v.pipe(
        AmountSchema,
        v.description('The total amount of the monthly budget.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      budget_month_used: v.pipe(
        AmountSchema,
        v.description('The amount of the monthly budget used.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      budget_withdrawal_year_maximum: v.pipe(
        AmountSchema,
        v.description('The total amount of the yearly withdrawal budget.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      budget_withdrawal_year_used: v.pipe(
        AmountSchema,
        v.description('The amount of the yearly withdrawal budget used.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      budget_year_maximum: v.pipe(
        AmountSchema,
        v.description('The total amount of the yearly budget.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      budget_year_used: v.pipe(
        AmountSchema,
        v.description('The amount of the yearly budget used.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountLight's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountLight. Defaults to 1000 EUR. Currency must match the MonetaryAccountLight's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountLight. Defaults to 'bunq account'."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountLight.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountLight's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountLight.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountLight's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountLight.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountLight' }),
)

export type MonetaryAccountLight = v.InferOutput<typeof MonetaryAccountLightSchema>

export const MonetaryAccountSavingsSchema = v.pipe(
  v.object({
    all_co_owner: v.optional(
      v.pipe(
        v.array(CoOwnerSchema),
        v.description('The users the account will be joint with.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    avatar_uuid: v.optional(
      v.pipe(
        v.string(),
        v.description('The UUID of the Avatar of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountSavings. Defaults to 'bunq account'."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    reason_description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    savings_goal: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The Savings Goal set for this MonetaryAccountSavings.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    setting: v.optional(
      v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    sub_status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'MonetaryAccountSavings' }),
)

export type MonetaryAccountSavings = v.InferOutput<typeof MonetaryAccountSavingsSchema>

export const MonetaryAccountListingSchema = v.pipe(
  v.partial(
    v.object({
      MonetaryAccountBank: v.pipe(
        MonetaryAccountBankSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountExternal: v.pipe(
        MonetaryAccountExternalSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountInvestment: v.pipe(
        MonetaryAccountInvestmentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountJoint: v.pipe(
        MonetaryAccountJointSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountLight: v.pipe(
        MonetaryAccountLightSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountSavings: v.pipe(
        MonetaryAccountSavingsSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountListing' }),
)

export type MonetaryAccountListing = v.InferOutput<typeof MonetaryAccountListingSchema>

export const MonetaryAccountReadSchema = v.pipe(
  v.partial(
    v.object({
      MonetaryAccountBank: v.pipe(
        MonetaryAccountBankSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountExternal: v.pipe(
        MonetaryAccountExternalSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountInvestment: v.pipe(
        MonetaryAccountInvestmentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountJoint: v.pipe(
        MonetaryAccountJointSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountLight: v.pipe(
        MonetaryAccountLightSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MonetaryAccountSavings: v.pipe(
        MonetaryAccountSavingsSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountRead' }),
)

export type MonetaryAccountRead = v.InferOutput<typeof MonetaryAccountReadSchema>

export const MonetaryAccountSavingsCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountSavingsCreate' }),
)

export type MonetaryAccountSavingsCreate = v.InferOutput<typeof MonetaryAccountSavingsCreateSchema>

export const MonetaryAccountSavingsListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_co_owner: v.pipe(
        v.array(CoOwnerSchema),
        v.description('The users the account will be joint with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountSavings's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountSavings. Defaults to 'bunq account'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description(
          "The maximum Amount the MonetaryAccountSavings can be 'in the red'. Must be 0 EUR or omitted.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountSavings's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      savings_goal: v.pipe(
        AmountSchema,
        v.description('The Savings Goal set for this MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      savings_goal_progress: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountSavings's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountSavingsListing' }),
)

export type MonetaryAccountSavingsListing = v.InferOutput<
  typeof MonetaryAccountSavingsListingSchema
>

export const MonetaryAccountSavingsReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The Aliases for the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_auto_save_id: v.pipe(
        v.array(BunqIdSchema),
        v.description('The ids of the AutoSave.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_co_owner: v.pipe(
        v.array(CoOwnerSchema),
        v.description('The users the account will be joint with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description('The Avatar of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The current available balance Amount of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountSavings's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description(
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit: v.pipe(
        AmountSchema,
        v.description(
          "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description("The description of the MonetaryAccountSavings. Defaults to 'bunq account'."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_profile: v.pipe(
        MonetaryAccountProfileSchema,
        v.description('The profile of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      overdraft_limit: v.pipe(
        AmountSchema,
        v.description(
          "The maximum Amount the MonetaryAccountSavings can be 'in the red'. Must be 0 EUR or omitted.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The MonetaryAccountSavings's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reason_description: v.pipe(
        v.string(),
        v.description(
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      savings_goal: v.pipe(
        AmountSchema,
        v.description('The Savings Goal set for this MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      savings_goal_progress: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      setting: v.pipe(
        MonetaryAccountSettingSchema,
        v.description('The settings of the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the MonetaryAccountSavings's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the User who owns the MonetaryAccountSavings.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountSavingsRead' }),
)

export type MonetaryAccountSavingsRead = v.InferOutput<typeof MonetaryAccountSavingsReadSchema>

export const MonetaryAccountSavingsUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'MonetaryAccountSavingsUpdate' }),
)

export type MonetaryAccountSavingsUpdate = v.InferOutput<typeof MonetaryAccountSavingsUpdateSchema>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment' }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate' }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete' }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing' }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead' }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate' }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteAttachmentBunqMeFundraiserResultSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentBunqMeFundraiserResult' }),
)

export type NoteAttachmentBunqMeFundraiserResult = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultSchema
>

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBunqMeFundraiserResultCreate' }),
)

export type NoteAttachmentBunqMeFundraiserResultCreate = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema
>

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentBunqMeFundraiserResultDelete' }),
)

export type NoteAttachmentBunqMeFundraiserResultDelete = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema
>

export const NoteAttachmentBunqMeFundraiserResultListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBunqMeFundraiserResultListing' }),
)

export type NoteAttachmentBunqMeFundraiserResultListing = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema
>

export const NoteAttachmentBunqMeFundraiserResultReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBunqMeFundraiserResultRead' }),
)

export type NoteAttachmentBunqMeFundraiserResultRead = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema
>

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentBunqMeFundraiserResultUpdate' }),
)

export type NoteAttachmentBunqMeFundraiserResultUpdate = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema
>

export const NoteAttachmentDraftPaymentSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentDraftPayment' }),
)

export type NoteAttachmentDraftPayment = v.InferOutput<typeof NoteAttachmentDraftPaymentSchema>

export const NoteAttachmentDraftPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentDraftPaymentCreate' }),
)

export type NoteAttachmentDraftPaymentCreate = v.InferOutput<
  typeof NoteAttachmentDraftPaymentCreateSchema
>

export const NoteAttachmentDraftPaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentDraftPaymentDelete' }),
)

export type NoteAttachmentDraftPaymentDelete = v.InferOutput<
  typeof NoteAttachmentDraftPaymentDeleteSchema
>

export const NoteAttachmentDraftPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentDraftPaymentListing' }),
)

export type NoteAttachmentDraftPaymentListing = v.InferOutput<
  typeof NoteAttachmentDraftPaymentListingSchema
>

export const NoteAttachmentDraftPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentDraftPaymentRead' }),
)

export type NoteAttachmentDraftPaymentRead = v.InferOutput<
  typeof NoteAttachmentDraftPaymentReadSchema
>

export const NoteAttachmentDraftPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentDraftPaymentUpdate' }),
)

export type NoteAttachmentDraftPaymentUpdate = v.InferOutput<
  typeof NoteAttachmentDraftPaymentUpdateSchema
>

export const NoteAttachmentIdealMerchantTransactionSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentIdealMerchantTransaction' }),
)

export type NoteAttachmentIdealMerchantTransaction = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionSchema
>

export const NoteAttachmentIdealMerchantTransactionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentIdealMerchantTransactionCreate' }),
)

export type NoteAttachmentIdealMerchantTransactionCreate = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema
>

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentIdealMerchantTransactionDelete' }),
)

export type NoteAttachmentIdealMerchantTransactionDelete = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema
>

export const NoteAttachmentIdealMerchantTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentIdealMerchantTransactionListing' }),
)

export type NoteAttachmentIdealMerchantTransactionListing = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionListingSchema
>

export const NoteAttachmentIdealMerchantTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentIdealMerchantTransactionRead' }),
)

export type NoteAttachmentIdealMerchantTransactionRead = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionReadSchema
>

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentIdealMerchantTransactionUpdate' }),
)

export type NoteAttachmentIdealMerchantTransactionUpdate = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema
>

export const NoteAttachmentMasterCardActionSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentMasterCardAction' }),
)

export type NoteAttachmentMasterCardAction = v.InferOutput<
  typeof NoteAttachmentMasterCardActionSchema
>

export const NoteAttachmentMasterCardActionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentMasterCardActionCreate' }),
)

export type NoteAttachmentMasterCardActionCreate = v.InferOutput<
  typeof NoteAttachmentMasterCardActionCreateSchema
>

export const NoteAttachmentMasterCardActionDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentMasterCardActionDelete' }),
)

export type NoteAttachmentMasterCardActionDelete = v.InferOutput<
  typeof NoteAttachmentMasterCardActionDeleteSchema
>

export const NoteAttachmentMasterCardActionListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentMasterCardActionListing' }),
)

export type NoteAttachmentMasterCardActionListing = v.InferOutput<
  typeof NoteAttachmentMasterCardActionListingSchema
>

export const NoteAttachmentMasterCardActionReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentMasterCardActionRead' }),
)

export type NoteAttachmentMasterCardActionRead = v.InferOutput<
  typeof NoteAttachmentMasterCardActionReadSchema
>

export const NoteAttachmentMasterCardActionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentMasterCardActionUpdate' }),
)

export type NoteAttachmentMasterCardActionUpdate = v.InferOutput<
  typeof NoteAttachmentMasterCardActionUpdateSchema
>

export const NoteAttachmentPaymentSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentPayment' }),
)

export type NoteAttachmentPayment = v.InferOutput<typeof NoteAttachmentPaymentSchema>

export const NoteAttachmentPaymentBatchSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentPaymentBatch' }),
)

export type NoteAttachmentPaymentBatch = v.InferOutput<typeof NoteAttachmentPaymentBatchSchema>

export const NoteAttachmentPaymentBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentBatchCreate' }),
)

export type NoteAttachmentPaymentBatchCreate = v.InferOutput<
  typeof NoteAttachmentPaymentBatchCreateSchema
>

export const NoteAttachmentPaymentBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentPaymentBatchDelete' }),
)

export type NoteAttachmentPaymentBatchDelete = v.InferOutput<
  typeof NoteAttachmentPaymentBatchDeleteSchema
>

export const NoteAttachmentPaymentBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentBatchListing' }),
)

export type NoteAttachmentPaymentBatchListing = v.InferOutput<
  typeof NoteAttachmentPaymentBatchListingSchema
>

export const NoteAttachmentPaymentBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentBatchRead' }),
)

export type NoteAttachmentPaymentBatchRead = v.InferOutput<
  typeof NoteAttachmentPaymentBatchReadSchema
>

export const NoteAttachmentPaymentBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentBatchUpdate' }),
)

export type NoteAttachmentPaymentBatchUpdate = v.InferOutput<
  typeof NoteAttachmentPaymentBatchUpdateSchema
>

export const NoteAttachmentPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentCreate' }),
)

export type NoteAttachmentPaymentCreate = v.InferOutput<typeof NoteAttachmentPaymentCreateSchema>

export const NoteAttachmentPaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentPaymentDelete' }),
)

export type NoteAttachmentPaymentDelete = v.InferOutput<typeof NoteAttachmentPaymentDeleteSchema>

export const NoteAttachmentPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentListing' }),
)

export type NoteAttachmentPaymentListing = v.InferOutput<typeof NoteAttachmentPaymentListingSchema>

export const NoteAttachmentPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentRead' }),
)

export type NoteAttachmentPaymentRead = v.InferOutput<typeof NoteAttachmentPaymentReadSchema>

export const NoteAttachmentPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentPaymentUpdate' }),
)

export type NoteAttachmentPaymentUpdate = v.InferOutput<typeof NoteAttachmentPaymentUpdateSchema>

export const NoteAttachmentRequestInquirySchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentRequestInquiry' }),
)

export type NoteAttachmentRequestInquiry = v.InferOutput<typeof NoteAttachmentRequestInquirySchema>

export const NoteAttachmentRequestInquiryBatchSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryBatch' }),
)

export type NoteAttachmentRequestInquiryBatch = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchSchema
>

export const NoteAttachmentRequestInquiryBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryBatchCreate' }),
)

export type NoteAttachmentRequestInquiryBatchCreate = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchCreateSchema
>

export const NoteAttachmentRequestInquiryBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryBatchDelete' }),
)

export type NoteAttachmentRequestInquiryBatchDelete = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema
>

export const NoteAttachmentRequestInquiryBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryBatchListing' }),
)

export type NoteAttachmentRequestInquiryBatchListing = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchListingSchema
>

export const NoteAttachmentRequestInquiryBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryBatchRead' }),
)

export type NoteAttachmentRequestInquiryBatchRead = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchReadSchema
>

export const NoteAttachmentRequestInquiryBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryBatchUpdate' }),
)

export type NoteAttachmentRequestInquiryBatchUpdate = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema
>

export const NoteAttachmentRequestInquiryCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryCreate' }),
)

export type NoteAttachmentRequestInquiryCreate = v.InferOutput<
  typeof NoteAttachmentRequestInquiryCreateSchema
>

export const NoteAttachmentRequestInquiryDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryDelete' }),
)

export type NoteAttachmentRequestInquiryDelete = v.InferOutput<
  typeof NoteAttachmentRequestInquiryDeleteSchema
>

export const NoteAttachmentRequestInquiryListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryListing' }),
)

export type NoteAttachmentRequestInquiryListing = v.InferOutput<
  typeof NoteAttachmentRequestInquiryListingSchema
>

export const NoteAttachmentRequestInquiryReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryRead' }),
)

export type NoteAttachmentRequestInquiryRead = v.InferOutput<
  typeof NoteAttachmentRequestInquiryReadSchema
>

export const NoteAttachmentRequestInquiryUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestInquiryUpdate' }),
)

export type NoteAttachmentRequestInquiryUpdate = v.InferOutput<
  typeof NoteAttachmentRequestInquiryUpdateSchema
>

export const NoteAttachmentRequestResponseSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentRequestResponse' }),
)

export type NoteAttachmentRequestResponse = v.InferOutput<
  typeof NoteAttachmentRequestResponseSchema
>

export const NoteAttachmentRequestResponseCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestResponseCreate' }),
)

export type NoteAttachmentRequestResponseCreate = v.InferOutput<
  typeof NoteAttachmentRequestResponseCreateSchema
>

export const NoteAttachmentRequestResponseDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentRequestResponseDelete' }),
)

export type NoteAttachmentRequestResponseDelete = v.InferOutput<
  typeof NoteAttachmentRequestResponseDeleteSchema
>

export const NoteAttachmentRequestResponseListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestResponseListing' }),
)

export type NoteAttachmentRequestResponseListing = v.InferOutput<
  typeof NoteAttachmentRequestResponseListingSchema
>

export const NoteAttachmentRequestResponseReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestResponseRead' }),
)

export type NoteAttachmentRequestResponseRead = v.InferOutput<
  typeof NoteAttachmentRequestResponseReadSchema
>

export const NoteAttachmentRequestResponseUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentRequestResponseUpdate' }),
)

export type NoteAttachmentRequestResponseUpdate = v.InferOutput<
  typeof NoteAttachmentRequestResponseUpdateSchema
>

export const NoteAttachmentScheduleInstanceSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentScheduleInstance' }),
)

export type NoteAttachmentScheduleInstance = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceSchema
>

export const NoteAttachmentScheduleInstanceCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentScheduleInstanceCreate' }),
)

export type NoteAttachmentScheduleInstanceCreate = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceCreateSchema
>

export const NoteAttachmentScheduleInstanceDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentScheduleInstanceDelete' }),
)

export type NoteAttachmentScheduleInstanceDelete = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceDeleteSchema
>

export const NoteAttachmentScheduleInstanceListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentScheduleInstanceListing' }),
)

export type NoteAttachmentScheduleInstanceListing = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceListingSchema
>

export const NoteAttachmentScheduleInstanceReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentScheduleInstanceRead' }),
)

export type NoteAttachmentScheduleInstanceRead = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceReadSchema
>

export const NoteAttachmentScheduleInstanceUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentScheduleInstanceUpdate' }),
)

export type NoteAttachmentScheduleInstanceUpdate = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceUpdateSchema
>

export const NoteAttachmentSchedulePaymentSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentSchedulePayment' }),
)

export type NoteAttachmentSchedulePayment = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentSchema
>

export const NoteAttachmentSchedulePaymentBatchSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentBatch' }),
)

export type NoteAttachmentSchedulePaymentBatch = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchSchema
>

export const NoteAttachmentSchedulePaymentBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentBatchCreate' }),
)

export type NoteAttachmentSchedulePaymentBatchCreate = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema
>

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentBatchDelete' }),
)

export type NoteAttachmentSchedulePaymentBatchDelete = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema
>

export const NoteAttachmentSchedulePaymentBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentBatchListing' }),
)

export type NoteAttachmentSchedulePaymentBatchListing = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchListingSchema
>

export const NoteAttachmentSchedulePaymentBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentBatchRead' }),
)

export type NoteAttachmentSchedulePaymentBatchRead = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchReadSchema
>

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentBatchUpdate' }),
)

export type NoteAttachmentSchedulePaymentBatchUpdate = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema
>

export const NoteAttachmentSchedulePaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentCreate' }),
)

export type NoteAttachmentSchedulePaymentCreate = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentCreateSchema
>

export const NoteAttachmentSchedulePaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentDelete' }),
)

export type NoteAttachmentSchedulePaymentDelete = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentDeleteSchema
>

export const NoteAttachmentSchedulePaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentListing' }),
)

export type NoteAttachmentSchedulePaymentListing = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentListingSchema
>

export const NoteAttachmentSchedulePaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentRead' }),
)

export type NoteAttachmentSchedulePaymentRead = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentReadSchema
>

export const NoteAttachmentSchedulePaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSchedulePaymentUpdate' }),
)

export type NoteAttachmentSchedulePaymentUpdate = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentUpdateSchema
>

export const NoteAttachmentSofortMerchantTransactionSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentSofortMerchantTransaction' }),
)

export type NoteAttachmentSofortMerchantTransaction = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionSchema
>

export const NoteAttachmentSofortMerchantTransactionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSofortMerchantTransactionCreate' }),
)

export type NoteAttachmentSofortMerchantTransactionCreate = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema
>

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentSofortMerchantTransactionDelete' }),
)

export type NoteAttachmentSofortMerchantTransactionDelete = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema
>

export const NoteAttachmentSofortMerchantTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSofortMerchantTransactionListing' }),
)

export type NoteAttachmentSofortMerchantTransactionListing = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionListingSchema
>

export const NoteAttachmentSofortMerchantTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSofortMerchantTransactionRead' }),
)

export type NoteAttachmentSofortMerchantTransactionRead = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionReadSchema
>

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentSofortMerchantTransactionUpdate' }),
)

export type NoteAttachmentSofortMerchantTransactionUpdate = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema
>

export const NoteAttachmentWhitelistResultSchema = v.pipe(
  v.object({
    attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The reference to the uploaded file to attach to this note.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'NoteAttachmentWhitelistResult' }),
)

export type NoteAttachmentWhitelistResult = v.InferOutput<
  typeof NoteAttachmentWhitelistResultSchema
>

export const NoteAttachmentWhitelistResultCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentWhitelistResultCreate' }),
)

export type NoteAttachmentWhitelistResultCreate = v.InferOutput<
  typeof NoteAttachmentWhitelistResultCreateSchema
>

export const NoteAttachmentWhitelistResultDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteAttachmentWhitelistResultDelete' }),
)

export type NoteAttachmentWhitelistResultDelete = v.InferOutput<
  typeof NoteAttachmentWhitelistResultDeleteSchema
>

export const NoteAttachmentWhitelistResultListingSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentWhitelistResultListing' }),
)

export type NoteAttachmentWhitelistResultListing = v.InferOutput<
  typeof NoteAttachmentWhitelistResultListingSchema
>

export const NoteAttachmentWhitelistResultReadSchema = v.pipe(
  v.partial(
    v.object({
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The attachment attached to the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Optional description of the attachment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentWhitelistResultRead' }),
)

export type NoteAttachmentWhitelistResultRead = v.InferOutput<
  typeof NoteAttachmentWhitelistResultReadSchema
>

export const NoteAttachmentWhitelistResultUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteAttachmentWhitelistResultUpdate' }),
)

export type NoteAttachmentWhitelistResultUpdate = v.InferOutput<
  typeof NoteAttachmentWhitelistResultUpdateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPayment' }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPayment = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate' }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete' }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing' }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead' }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate' }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteTextBunqMeFundraiserResultSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBunqMeFundraiserResult' }),
)

export type NoteTextBunqMeFundraiserResult = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultSchema
>

export const NoteTextBunqMeFundraiserResultCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBunqMeFundraiserResultCreate' }),
)

export type NoteTextBunqMeFundraiserResultCreate = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultCreateSchema
>

export const NoteTextBunqMeFundraiserResultDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextBunqMeFundraiserResultDelete' }),
)

export type NoteTextBunqMeFundraiserResultDelete = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultDeleteSchema
>

export const NoteTextBunqMeFundraiserResultListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBunqMeFundraiserResultListing' }),
)

export type NoteTextBunqMeFundraiserResultListing = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultListingSchema
>

export const NoteTextBunqMeFundraiserResultReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBunqMeFundraiserResultRead' }),
)

export type NoteTextBunqMeFundraiserResultRead = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultReadSchema
>

export const NoteTextBunqMeFundraiserResultUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextBunqMeFundraiserResultUpdate' }),
)

export type NoteTextBunqMeFundraiserResultUpdate = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultUpdateSchema
>

export const NoteTextDraftPaymentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextDraftPayment' }),
)

export type NoteTextDraftPayment = v.InferOutput<typeof NoteTextDraftPaymentSchema>

export const NoteTextDraftPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextDraftPaymentCreate' }),
)

export type NoteTextDraftPaymentCreate = v.InferOutput<typeof NoteTextDraftPaymentCreateSchema>

export const NoteTextDraftPaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextDraftPaymentDelete' }),
)

export type NoteTextDraftPaymentDelete = v.InferOutput<typeof NoteTextDraftPaymentDeleteSchema>

export const NoteTextDraftPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextDraftPaymentListing' }),
)

export type NoteTextDraftPaymentListing = v.InferOutput<typeof NoteTextDraftPaymentListingSchema>

export const NoteTextDraftPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextDraftPaymentRead' }),
)

export type NoteTextDraftPaymentRead = v.InferOutput<typeof NoteTextDraftPaymentReadSchema>

export const NoteTextDraftPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextDraftPaymentUpdate' }),
)

export type NoteTextDraftPaymentUpdate = v.InferOutput<typeof NoteTextDraftPaymentUpdateSchema>

export const NoteTextIdealMerchantTransactionSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextIdealMerchantTransaction' }),
)

export type NoteTextIdealMerchantTransaction = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionSchema
>

export const NoteTextIdealMerchantTransactionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextIdealMerchantTransactionCreate' }),
)

export type NoteTextIdealMerchantTransactionCreate = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionCreateSchema
>

export const NoteTextIdealMerchantTransactionDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextIdealMerchantTransactionDelete' }),
)

export type NoteTextIdealMerchantTransactionDelete = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionDeleteSchema
>

export const NoteTextIdealMerchantTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextIdealMerchantTransactionListing' }),
)

export type NoteTextIdealMerchantTransactionListing = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionListingSchema
>

export const NoteTextIdealMerchantTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextIdealMerchantTransactionRead' }),
)

export type NoteTextIdealMerchantTransactionRead = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionReadSchema
>

export const NoteTextIdealMerchantTransactionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextIdealMerchantTransactionUpdate' }),
)

export type NoteTextIdealMerchantTransactionUpdate = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionUpdateSchema
>

export const NoteTextMasterCardActionSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextMasterCardAction' }),
)

export type NoteTextMasterCardAction = v.InferOutput<typeof NoteTextMasterCardActionSchema>

export const NoteTextMasterCardActionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextMasterCardActionCreate' }),
)

export type NoteTextMasterCardActionCreate = v.InferOutput<
  typeof NoteTextMasterCardActionCreateSchema
>

export const NoteTextMasterCardActionDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextMasterCardActionDelete' }),
)

export type NoteTextMasterCardActionDelete = v.InferOutput<
  typeof NoteTextMasterCardActionDeleteSchema
>

export const NoteTextMasterCardActionListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextMasterCardActionListing' }),
)

export type NoteTextMasterCardActionListing = v.InferOutput<
  typeof NoteTextMasterCardActionListingSchema
>

export const NoteTextMasterCardActionReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextMasterCardActionRead' }),
)

export type NoteTextMasterCardActionRead = v.InferOutput<typeof NoteTextMasterCardActionReadSchema>

export const NoteTextMasterCardActionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextMasterCardActionUpdate' }),
)

export type NoteTextMasterCardActionUpdate = v.InferOutput<
  typeof NoteTextMasterCardActionUpdateSchema
>

export const NoteTextPaymentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPayment' }),
)

export type NoteTextPayment = v.InferOutput<typeof NoteTextPaymentSchema>

export const NoteTextPaymentBatchSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentBatch' }),
)

export type NoteTextPaymentBatch = v.InferOutput<typeof NoteTextPaymentBatchSchema>

export const NoteTextPaymentBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentBatchCreate' }),
)

export type NoteTextPaymentBatchCreate = v.InferOutput<typeof NoteTextPaymentBatchCreateSchema>

export const NoteTextPaymentBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextPaymentBatchDelete' }),
)

export type NoteTextPaymentBatchDelete = v.InferOutput<typeof NoteTextPaymentBatchDeleteSchema>

export const NoteTextPaymentBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentBatchListing' }),
)

export type NoteTextPaymentBatchListing = v.InferOutput<typeof NoteTextPaymentBatchListingSchema>

export const NoteTextPaymentBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentBatchRead' }),
)

export type NoteTextPaymentBatchRead = v.InferOutput<typeof NoteTextPaymentBatchReadSchema>

export const NoteTextPaymentBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentBatchUpdate' }),
)

export type NoteTextPaymentBatchUpdate = v.InferOutput<typeof NoteTextPaymentBatchUpdateSchema>

export const NoteTextPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentCreate' }),
)

export type NoteTextPaymentCreate = v.InferOutput<typeof NoteTextPaymentCreateSchema>

export const NoteTextPaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextPaymentDelete' }),
)

export type NoteTextPaymentDelete = v.InferOutput<typeof NoteTextPaymentDeleteSchema>

export const NoteTextPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentListing' }),
)

export type NoteTextPaymentListing = v.InferOutput<typeof NoteTextPaymentListingSchema>

export const NoteTextPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentRead' }),
)

export type NoteTextPaymentRead = v.InferOutput<typeof NoteTextPaymentReadSchema>

export const NoteTextPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextPaymentUpdate' }),
)

export type NoteTextPaymentUpdate = v.InferOutput<typeof NoteTextPaymentUpdateSchema>

export const NoteTextRequestInquirySchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiry' }),
)

export type NoteTextRequestInquiry = v.InferOutput<typeof NoteTextRequestInquirySchema>

export const NoteTextRequestInquiryBatchSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryBatch' }),
)

export type NoteTextRequestInquiryBatch = v.InferOutput<typeof NoteTextRequestInquiryBatchSchema>

export const NoteTextRequestInquiryBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryBatchCreate' }),
)

export type NoteTextRequestInquiryBatchCreate = v.InferOutput<
  typeof NoteTextRequestInquiryBatchCreateSchema
>

export const NoteTextRequestInquiryBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextRequestInquiryBatchDelete' }),
)

export type NoteTextRequestInquiryBatchDelete = v.InferOutput<
  typeof NoteTextRequestInquiryBatchDeleteSchema
>

export const NoteTextRequestInquiryBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryBatchListing' }),
)

export type NoteTextRequestInquiryBatchListing = v.InferOutput<
  typeof NoteTextRequestInquiryBatchListingSchema
>

export const NoteTextRequestInquiryBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryBatchRead' }),
)

export type NoteTextRequestInquiryBatchRead = v.InferOutput<
  typeof NoteTextRequestInquiryBatchReadSchema
>

export const NoteTextRequestInquiryBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryBatchUpdate' }),
)

export type NoteTextRequestInquiryBatchUpdate = v.InferOutput<
  typeof NoteTextRequestInquiryBatchUpdateSchema
>

export const NoteTextRequestInquiryCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryCreate' }),
)

export type NoteTextRequestInquiryCreate = v.InferOutput<typeof NoteTextRequestInquiryCreateSchema>

export const NoteTextRequestInquiryDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextRequestInquiryDelete' }),
)

export type NoteTextRequestInquiryDelete = v.InferOutput<typeof NoteTextRequestInquiryDeleteSchema>

export const NoteTextRequestInquiryListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryListing' }),
)

export type NoteTextRequestInquiryListing = v.InferOutput<
  typeof NoteTextRequestInquiryListingSchema
>

export const NoteTextRequestInquiryReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryRead' }),
)

export type NoteTextRequestInquiryRead = v.InferOutput<typeof NoteTextRequestInquiryReadSchema>

export const NoteTextRequestInquiryUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestInquiryUpdate' }),
)

export type NoteTextRequestInquiryUpdate = v.InferOutput<typeof NoteTextRequestInquiryUpdateSchema>

export const NoteTextRequestResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestResponse' }),
)

export type NoteTextRequestResponse = v.InferOutput<typeof NoteTextRequestResponseSchema>

export const NoteTextRequestResponseCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestResponseCreate' }),
)

export type NoteTextRequestResponseCreate = v.InferOutput<
  typeof NoteTextRequestResponseCreateSchema
>

export const NoteTextRequestResponseDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextRequestResponseDelete' }),
)

export type NoteTextRequestResponseDelete = v.InferOutput<
  typeof NoteTextRequestResponseDeleteSchema
>

export const NoteTextRequestResponseListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestResponseListing' }),
)

export type NoteTextRequestResponseListing = v.InferOutput<
  typeof NoteTextRequestResponseListingSchema
>

export const NoteTextRequestResponseReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestResponseRead' }),
)

export type NoteTextRequestResponseRead = v.InferOutput<typeof NoteTextRequestResponseReadSchema>

export const NoteTextRequestResponseUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextRequestResponseUpdate' }),
)

export type NoteTextRequestResponseUpdate = v.InferOutput<
  typeof NoteTextRequestResponseUpdateSchema
>

export const NoteTextScheduleInstanceSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextScheduleInstance' }),
)

export type NoteTextScheduleInstance = v.InferOutput<typeof NoteTextScheduleInstanceSchema>

export const NoteTextScheduleInstanceCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextScheduleInstanceCreate' }),
)

export type NoteTextScheduleInstanceCreate = v.InferOutput<
  typeof NoteTextScheduleInstanceCreateSchema
>

export const NoteTextScheduleInstanceDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextScheduleInstanceDelete' }),
)

export type NoteTextScheduleInstanceDelete = v.InferOutput<
  typeof NoteTextScheduleInstanceDeleteSchema
>

export const NoteTextScheduleInstanceListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextScheduleInstanceListing' }),
)

export type NoteTextScheduleInstanceListing = v.InferOutput<
  typeof NoteTextScheduleInstanceListingSchema
>

export const NoteTextScheduleInstanceReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextScheduleInstanceRead' }),
)

export type NoteTextScheduleInstanceRead = v.InferOutput<typeof NoteTextScheduleInstanceReadSchema>

export const NoteTextScheduleInstanceUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextScheduleInstanceUpdate' }),
)

export type NoteTextScheduleInstanceUpdate = v.InferOutput<
  typeof NoteTextScheduleInstanceUpdateSchema
>

export const NoteTextSchedulePaymentSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePayment' }),
)

export type NoteTextSchedulePayment = v.InferOutput<typeof NoteTextSchedulePaymentSchema>

export const NoteTextSchedulePaymentBatchSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentBatch' }),
)

export type NoteTextSchedulePaymentBatch = v.InferOutput<typeof NoteTextSchedulePaymentBatchSchema>

export const NoteTextSchedulePaymentBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentBatchCreate' }),
)

export type NoteTextSchedulePaymentBatchCreate = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchCreateSchema
>

export const NoteTextSchedulePaymentBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextSchedulePaymentBatchDelete' }),
)

export type NoteTextSchedulePaymentBatchDelete = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchDeleteSchema
>

export const NoteTextSchedulePaymentBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentBatchListing' }),
)

export type NoteTextSchedulePaymentBatchListing = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchListingSchema
>

export const NoteTextSchedulePaymentBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentBatchRead' }),
)

export type NoteTextSchedulePaymentBatchRead = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchReadSchema
>

export const NoteTextSchedulePaymentBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentBatchUpdate' }),
)

export type NoteTextSchedulePaymentBatchUpdate = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchUpdateSchema
>

export const NoteTextSchedulePaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentCreate' }),
)

export type NoteTextSchedulePaymentCreate = v.InferOutput<
  typeof NoteTextSchedulePaymentCreateSchema
>

export const NoteTextSchedulePaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextSchedulePaymentDelete' }),
)

export type NoteTextSchedulePaymentDelete = v.InferOutput<
  typeof NoteTextSchedulePaymentDeleteSchema
>

export const NoteTextSchedulePaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentListing' }),
)

export type NoteTextSchedulePaymentListing = v.InferOutput<
  typeof NoteTextSchedulePaymentListingSchema
>

export const NoteTextSchedulePaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentRead' }),
)

export type NoteTextSchedulePaymentRead = v.InferOutput<typeof NoteTextSchedulePaymentReadSchema>

export const NoteTextSchedulePaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSchedulePaymentUpdate' }),
)

export type NoteTextSchedulePaymentUpdate = v.InferOutput<
  typeof NoteTextSchedulePaymentUpdateSchema
>

export const NoteTextSofortMerchantTransactionSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSofortMerchantTransaction' }),
)

export type NoteTextSofortMerchantTransaction = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionSchema
>

export const NoteTextSofortMerchantTransactionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSofortMerchantTransactionCreate' }),
)

export type NoteTextSofortMerchantTransactionCreate = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionCreateSchema
>

export const NoteTextSofortMerchantTransactionDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextSofortMerchantTransactionDelete' }),
)

export type NoteTextSofortMerchantTransactionDelete = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionDeleteSchema
>

export const NoteTextSofortMerchantTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSofortMerchantTransactionListing' }),
)

export type NoteTextSofortMerchantTransactionListing = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionListingSchema
>

export const NoteTextSofortMerchantTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSofortMerchantTransactionRead' }),
)

export type NoteTextSofortMerchantTransactionRead = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionReadSchema
>

export const NoteTextSofortMerchantTransactionUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextSofortMerchantTransactionUpdate' }),
)

export type NoteTextSofortMerchantTransactionUpdate = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionUpdateSchema
>

export const NoteTextWhitelistResultSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextWhitelistResult' }),
)

export type NoteTextWhitelistResult = v.InferOutput<typeof NoteTextWhitelistResultSchema>

export const NoteTextWhitelistResultCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextWhitelistResultCreate' }),
)

export type NoteTextWhitelistResultCreate = v.InferOutput<
  typeof NoteTextWhitelistResultCreateSchema
>

export const NoteTextWhitelistResultDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'NoteTextWhitelistResultDelete' }),
)

export type NoteTextWhitelistResultDelete = v.InferOutput<
  typeof NoteTextWhitelistResultDeleteSchema
>

export const NoteTextWhitelistResultListingSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextWhitelistResultListing' }),
)

export type NoteTextWhitelistResultListing = v.InferOutput<
  typeof NoteTextWhitelistResultListingSchema
>

export const NoteTextWhitelistResultReadSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label_user_creator: v.pipe(
        LabelUserSchema,
        v.description('The label of the user who created this note.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextWhitelistResultRead' }),
)

export type NoteTextWhitelistResultRead = v.InferOutput<typeof NoteTextWhitelistResultReadSchema>

export const NoteTextWhitelistResultUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NoteTextWhitelistResultUpdate' }),
)

export type NoteTextWhitelistResultUpdate = v.InferOutput<
  typeof NoteTextWhitelistResultUpdateSchema
>

type NotificationFilterEmailType = {
  notification_filters?: NotificationFilterEmailType[] | undefined
}

export const NotificationFilterEmailSchema: v.GenericSchema<NotificationFilterEmailType> = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(v.lazy(() => NotificationFilterEmailSchema)),
        v.description(
          'The types of notifications that will result in a email notification for this user.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterEmail' }),
)

export type NotificationFilterEmail = v.InferOutput<typeof NotificationFilterEmailSchema>

export const NotificationFilterEmailCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterEmailCreate' }),
)

export type NotificationFilterEmailCreate = v.InferOutput<
  typeof NotificationFilterEmailCreateSchema
>

export const NotificationFilterEmailListingSchema = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(NotificationFilterEmailSchema),
        v.description(
          'The types of notifications that will result in a email notification for this user.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterEmailListing' }),
)

export type NotificationFilterEmailListing = v.InferOutput<
  typeof NotificationFilterEmailListingSchema
>

type NotificationFilterPushType = {
  notification_filters?: NotificationFilterPushType[] | undefined
}

export const NotificationFilterPushSchema: v.GenericSchema<NotificationFilterPushType> = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(v.lazy(() => NotificationFilterPushSchema)),
        v.description(
          'The types of notifications that will result in a push notification for this user.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterPush' }),
)

export type NotificationFilterPush = v.InferOutput<typeof NotificationFilterPushSchema>

export const NotificationFilterPushCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterPushCreate' }),
)

export type NotificationFilterPushCreate = v.InferOutput<typeof NotificationFilterPushCreateSchema>

export const NotificationFilterPushListingSchema = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(NotificationFilterPushSchema),
        v.description(
          'The types of notifications that will result in a push notification for this user.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterPushListing' }),
)

export type NotificationFilterPushListing = v.InferOutput<
  typeof NotificationFilterPushListingSchema
>

type NotificationFilterUrlType = { notification_filters?: NotificationFilterUrlType[] | undefined }

export const NotificationFilterUrlSchema: v.GenericSchema<NotificationFilterUrlType> = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(v.lazy(() => NotificationFilterUrlSchema)),
        v.description(
          'The types of notifications that will result in a url notification for this user.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterUrl' }),
)

export type NotificationFilterUrl = v.InferOutput<typeof NotificationFilterUrlSchema>

export const NotificationFilterUrlCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterUrlCreate' }),
)

export type NotificationFilterUrlCreate = v.InferOutput<typeof NotificationFilterUrlCreateSchema>

export const NotificationFilterUrlListingSchema = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(NotificationFilterUrlSchema),
        v.description(
          'The types of notifications that will result in a url notification for this user.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterUrlListing' }),
)

export type NotificationFilterUrlListing = v.InferOutput<typeof NotificationFilterUrlListingSchema>

export const NotificationFilterUrlMonetaryAccountSchema = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(NotificationFilterUrlSchema),
        v.description(
          'The types of notifications that will result in a url notification for this monetary account.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterUrlMonetaryAccount' }),
)

export type NotificationFilterUrlMonetaryAccount = v.InferOutput<
  typeof NotificationFilterUrlMonetaryAccountSchema
>

export const NotificationFilterUrlMonetaryAccountCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterUrlMonetaryAccountCreate' }),
)

export type NotificationFilterUrlMonetaryAccountCreate = v.InferOutput<
  typeof NotificationFilterUrlMonetaryAccountCreateSchema
>

export const NotificationFilterUrlMonetaryAccountListingSchema = v.pipe(
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(NotificationFilterUrlSchema),
        v.description(
          'The types of notifications that will result in a url notification for this monetary account.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'NotificationFilterUrlMonetaryAccountListing' }),
)

export type NotificationFilterUrlMonetaryAccountListing = v.InferOutput<
  typeof NotificationFilterUrlMonetaryAccountListingSchema
>

export const OauthCallbackUrlSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The URL for this callback.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'OauthCallbackUrl' }),
)

export type OauthCallbackUrl = v.InferOutput<typeof OauthCallbackUrlSchema>

export const OauthCallbackUrlCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthCallbackUrlCreate' }),
)

export type OauthCallbackUrlCreate = v.InferOutput<typeof OauthCallbackUrlCreateSchema>

export const OauthCallbackUrlDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'OauthCallbackUrlDelete' }),
)

export type OauthCallbackUrlDelete = v.InferOutput<typeof OauthCallbackUrlDeleteSchema>

export const OauthCallbackUrlListingSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('The URL for this callback.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthCallbackUrlListing' }),
)

export type OauthCallbackUrlListing = v.InferOutput<typeof OauthCallbackUrlListingSchema>

export const OauthCallbackUrlReadSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('The URL for this callback.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthCallbackUrlRead' }),
)

export type OauthCallbackUrlRead = v.InferOutput<typeof OauthCallbackUrlReadSchema>

export const OauthCallbackUrlUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthCallbackUrlUpdate' }),
)

export type OauthCallbackUrlUpdate = v.InferOutput<typeof OauthCallbackUrlUpdateSchema>

export const OauthClientSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.string(),
        v.description('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthClient' }),
)

export type OauthClient = v.InferOutput<typeof OauthClientSchema>

export const OauthClientCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthClientCreate' }),
)

export type OauthClientCreate = v.InferOutput<typeof OauthClientCreateSchema>

export const OauthClientListingSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.array(OauthCallbackUrlSchema),
        v.description('The callback URLs which are bound to this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      client_id: v.pipe(
        v.string(),
        v.description('The Client ID associated with this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name of this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the client.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      secret: v.pipe(
        v.string(),
        v.description('Secret associated with this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthClientListing' }),
)

export type OauthClientListing = v.InferOutput<typeof OauthClientListingSchema>

export const OauthClientReadSchema = v.pipe(
  v.partial(
    v.object({
      callback_url: v.pipe(
        v.array(OauthCallbackUrlSchema),
        v.description('The callback URLs which are bound to this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      client_id: v.pipe(
        v.string(),
        v.description('The Client ID associated with this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name of this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the client.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      secret: v.pipe(
        v.string(),
        v.description('Secret associated with this Oauth Client'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthClientRead' }),
)

export type OauthClientRead = v.InferOutput<typeof OauthClientReadSchema>

export const OauthClientUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'OauthClientUpdate' }),
)

export type OauthClientUpdate = v.InferOutput<typeof OauthClientUpdateSchema>

export const PaymentAutoAllocateDefinitionSchema = v.pipe(
  v.object({
    amount: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The amount to allocate.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    counterparty_alias: v.optional(
      v.pipe(
        PointerSchema,
        v.description('The alias of the party we are allocating the money to.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateDefinition was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description for the payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    fraction: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The percentage of the triggering payment's amount to allocate."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocateDefinition.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of definition.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    updated: v.optional(
      v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateDefinition was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentAutoAllocateDefinition' }),
)

export type PaymentAutoAllocateDefinition = v.InferOutput<
  typeof PaymentAutoAllocateDefinitionSchema
>

export const PaymentAutoAllocateSchema = v.pipe(
  v.object({
    definition: v.pipe(
      v.array(PaymentAutoAllocateDefinitionSchema),
      v.description('The definition of how the money should be allocated.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    payment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The payment that should be used to define the triggers for the payment auto allocate.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Whether a payment should be sorted ONCE or RECURRING.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'PaymentAutoAllocate' }),
)

export type PaymentAutoAllocate = v.InferOutput<typeof PaymentAutoAllocateSchema>

export const PaymentAutoAllocateCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateCreate' }),
)

export type PaymentAutoAllocateCreate = v.InferOutput<typeof PaymentAutoAllocateCreateSchema>

export const PaymentAutoAllocateDefinitionListingSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('The amount to allocate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        PointerSchema,
        v.description('The alias of the party we are allocating the money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateDefinition was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description for the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      fraction: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The percentage of the triggering payment's amount to allocate."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocateDefinition.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateDefinition was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateDefinitionListing' }),
)

export type PaymentAutoAllocateDefinitionListing = v.InferOutput<
  typeof PaymentAutoAllocateDefinitionListingSchema
>

export const PaymentAutoAllocateDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'PaymentAutoAllocateDelete' }),
)

export type PaymentAutoAllocateDelete = v.InferOutput<typeof PaymentAutoAllocateDeleteSchema>

export const PaymentAutoAllocateInstanceListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateInstance was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The error message, if the payment auto allocating failed.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocateInstance.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_auto_allocate_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the payment auto allocate this instance belongs to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_batch: v.pipe(
        PaymentBatchSchema,
        v.description('The payment batch allocating all the payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the payment that triggered the allocating of the payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the payment auto allocate instance. SUCCEEDED or FAILED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateInstance was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateInstanceListing' }),
)

export type PaymentAutoAllocateInstanceListing = v.InferOutput<
  typeof PaymentAutoAllocateInstanceListingSchema
>

export const PaymentAutoAllocateInstanceReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateInstance was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The error message, if the payment auto allocating failed.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocateInstance.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_auto_allocate_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the payment auto allocate this instance belongs to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_batch: v.pipe(
        PaymentBatchSchema,
        v.description('The payment batch allocating all the payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the payment that triggered the allocating of the payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the payment auto allocate instance. SUCCEEDED or FAILED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateInstance was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateInstanceRead' }),
)

export type PaymentAutoAllocateInstanceRead = v.InferOutput<
  typeof PaymentAutoAllocateInstanceReadSchema
>

export const PaymentAutoAllocateListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocate was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description(
          'The payment that was used to define the triggers for this payment auto allocate.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      trigger_amount: v.pipe(
        AmountSchema,
        v.description('The amount on which this payment auto allocate will be triggered.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocate was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateListing' }),
)

export type PaymentAutoAllocateListing = v.InferOutput<typeof PaymentAutoAllocateListingSchema>

export const PaymentAutoAllocateReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocate was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment: v.pipe(
        PaymentSchema,
        v.description(
          'The payment that was used to define the triggers for this payment auto allocate.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      trigger_amount: v.pipe(
        AmountSchema,
        v.description('The amount on which this payment auto allocate will be triggered.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocate was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateRead' }),
)

export type PaymentAutoAllocateRead = v.InferOutput<typeof PaymentAutoAllocateReadSchema>

export const PaymentAutoAllocateUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateUpdate' }),
)

export type PaymentAutoAllocateUpdate = v.InferOutput<typeof PaymentAutoAllocateUpdateSchema>

export const PaymentAutoAllocateUserListingSchema = v.pipe(
  v.partial(
    v.object({
      PaymentAutoAllocate: v.pipe(
        PaymentAutoAllocateSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentAutoAllocateUserListing' }),
)

export type PaymentAutoAllocateUserListing = v.InferOutput<
  typeof PaymentAutoAllocateUserListingSchema
>

export const PaymentBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentBatchCreate' }),
)

export type PaymentBatchCreate = v.InferOutput<typeof PaymentBatchCreateSchema>

export const PaymentBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      payments: v.pipe(
        PaymentBatchAnchoredPaymentSchema,
        v.description('The list of mutations that were made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentBatchListing' }),
)

export type PaymentBatchListing = v.InferOutput<typeof PaymentBatchListingSchema>

export const PaymentBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      payments: v.pipe(
        PaymentBatchAnchoredPaymentSchema,
        v.description('The list of mutations that were made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentBatchRead' }),
)

export type PaymentBatchRead = v.InferOutput<typeof PaymentBatchReadSchema>

export const PaymentBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentBatchUpdate' }),
)

export type PaymentBatchUpdate = v.InferOutput<typeof PaymentBatchUpdateSchema>

export const PaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created Payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentCreate' }),
)

export type PaymentCreate = v.InferOutput<typeof PaymentCreateSchema>

export const PaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description('A billing Address provided with the Payment, currently unused.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description('A shipping Address provided with the Payment, currently unused.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description(
          'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The Attachments attached to the Payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance_after_mutation: v.pipe(
        AmountSchema,
        v.description('The new balance of the monetary account after the mutation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      batch_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentBatch if this Payment was part of one.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_expiry: v.pipe(
        v.string(),
        v.description('When bunq.to payment is about to expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_share_url: v.pipe(
        v.string(),
        v.description('The status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_status: v.pipe(
        v.string(),
        v.description('The status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_sub_status: v.pipe(
        v.string(),
        v.description('The sub status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the bunq.to payment was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the Payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the Payment was done from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created Payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description('Optional data included with the Payment specific to the merchant.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_auto_allocate_instance: v.pipe(
        PaymentAutoAllocateInstanceSchema,
        v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the JobScheduled if the Payment was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentListing' }),
)

export type PaymentListing = v.InferOutput<typeof PaymentListingSchema>

export const PaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description('A billing Address provided with the Payment, currently unused.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description('A shipping Address provided with the Payment, currently unused.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description(
          'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The Attachments attached to the Payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      balance_after_mutation: v.pipe(
        AmountSchema,
        v.description('The new balance of the monetary account after the mutation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      batch_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentBatch if this Payment was part of one.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_expiry: v.pipe(
        v.string(),
        v.description('When bunq.to payment is about to expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_share_url: v.pipe(
        v.string(),
        v.description('The status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_status: v.pipe(
        v.string(),
        v.description('The status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_sub_status: v.pipe(
        v.string(),
        v.description('The sub status of the bunq.to payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqto_time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the bunq.to payment was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the Payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the Payment was done from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created Payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description('Optional data included with the Payment specific to the merchant.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_auto_allocate_instance: v.pipe(
        PaymentAutoAllocateInstanceSchema,
        v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the JobScheduled if the Payment was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentRead' }),
)

export type PaymentRead = v.InferOutput<typeof PaymentReadSchema>

export const PaymentServiceProviderCredentialSchema = v.pipe(
  v.object({
    client_payment_service_provider_certificate: v.pipe(
      v.string(),
      v.description('Payment Services Directive 2 compatible QSEAL certificate'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    client_payment_service_provider_certificate_chain: v.pipe(
      v.string(),
      v.description('Intermediate and root certificate belonging to the provided certificate.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    client_public_key_signature: v.pipe(
      v.string(),
      v.description(
        'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'PaymentServiceProviderCredential' }),
)

export type PaymentServiceProviderCredential = v.InferOutput<
  typeof PaymentServiceProviderCredentialSchema
>

export const PaymentServiceProviderCredentialCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentServiceProviderCredentialCreate' }),
)

export type PaymentServiceProviderCredentialCreate = v.InferOutput<
  typeof PaymentServiceProviderCredentialCreateSchema
>

export const PermittedDeviceSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description of the device that may use the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ip: v.pipe(
        v.string(),
        v.description('The IP address of the device that may use the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PermittedDevice' }),
)

export type PermittedDevice = v.InferOutput<typeof PermittedDeviceSchema>

export const PaymentServiceProviderCredentialReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the credential object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('When the status is PENDING_FIRST_USE: when the credential expires.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      permitted_device: v.pipe(
        PermittedDeviceSchema,
        v.description(
          'When the status is ACTIVE: the details of the device that may use the credential.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token_value: v.pipe(
        v.string(),
        v.description('When the status is PENDING_FIRST_USE: the value of the token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the credential object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentServiceProviderCredentialRead' }),
)

export type PaymentServiceProviderCredentialRead = v.InferOutput<
  typeof PaymentServiceProviderCredentialReadSchema
>

export const PaymentServiceProviderDraftPaymentSchema = v.pipe(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description('The Amount to transfer with the Payment. Must be bigger than 0.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    counterparty_iban: v.pipe(
      v.string(),
      v.description('The IBAN of the counterparty.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    counterparty_name: v.pipe(
      v.string(),
      v.description('The name of the counterparty.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description of the payment.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    sender_iban: v.pipe(
      v.string(),
      v.description('The IBAN of the sender.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sender_name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the sender.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'PaymentServiceProviderDraftPayment' }),
)

export type PaymentServiceProviderDraftPayment = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentSchema
>

export const PaymentServiceProviderDraftPaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentServiceProviderDraftPaymentCreate' }),
)

export type PaymentServiceProviderDraftPaymentCreate = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentCreateSchema
>

export const PaymentServiceProviderDraftPaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the draft payment'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      receiver_iban: v.pipe(
        v.string(),
        v.description('The sender IBAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sender_iban: v.pipe(
        v.string(),
        v.description('The sender IBAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the draft payment'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentServiceProviderDraftPaymentListing' }),
)

export type PaymentServiceProviderDraftPaymentListing = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentListingSchema
>

export const PaymentServiceProviderDraftPaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the draft payment'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      receiver_iban: v.pipe(
        v.string(),
        v.description('The sender IBAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sender_iban: v.pipe(
        v.string(),
        v.description('The sender IBAN.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the draft payment'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentServiceProviderDraftPaymentRead' }),
)

export type PaymentServiceProviderDraftPaymentRead = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentReadSchema
>

export const PaymentServiceProviderDraftPaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PaymentServiceProviderDraftPaymentUpdate' }),
)

export type PaymentServiceProviderDraftPaymentUpdate = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentUpdateSchema
>

export const PermittedIpSchema = v.pipe(
  v.object({
    ip: v.pipe(
      v.string(),
      v.description('The IP address.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
  }),
  v.metadata({ ref: 'PermittedIp' }),
)

export type PermittedIp = v.InferOutput<typeof PermittedIpSchema>

export const PermittedIpCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PermittedIpCreate' }),
)

export type PermittedIpCreate = v.InferOutput<typeof PermittedIpCreateSchema>

export const PermittedIpListingSchema = v.pipe(
  v.partial(
    v.object({
      ip: v.pipe(
        v.string(),
        v.description('The IP address.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PermittedIpListing' }),
)

export type PermittedIpListing = v.InferOutput<typeof PermittedIpListingSchema>

export const PermittedIpReadSchema = v.pipe(
  v.partial(
    v.object({
      ip: v.pipe(
        v.string(),
        v.description('The IP address.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PermittedIpRead' }),
)

export type PermittedIpRead = v.InferOutput<typeof PermittedIpReadSchema>

export const PermittedIpUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'PermittedIpUpdate' }),
)

export type PermittedIpUpdate = v.InferOutput<typeof PermittedIpUpdateSchema>

export const PlacePhotoLookupContentListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'PlacePhotoLookupContentListing' }),
)

export type PlacePhotoLookupContentListing = v.InferOutput<
  typeof PlacePhotoLookupContentListingSchema
>

export const RegistryMembershipSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount of the user who belongs to this RegistryMembership.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      auto_add_card_transaction: v.pipe(
        v.string(),
        v.description(
          'The setting for for adding automatically card transactions to the registry.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      balance: v.pipe(
        AmountSchema,
        v.description('The balance of this RegistryMembership.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      invitor: v.pipe(
        LabelUserSchema,
        v.description('The label of the user that sent the invite.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      registry_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The registry id.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      registry_title: v.pipe(
        v.string(),
        v.description('The registry title.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the RegistryMembership.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      status_settlement: v.pipe(
        v.string(),
        v.description('The status of the settlement of the Registry. Can be PENDING or SETTLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_amount_spent: v.pipe(
        AmountSchema,
        v.description('The total amount spent of this RegistryMembership.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('The UUID of the membership.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RegistryMembership' }),
)

export type RegistryMembership = v.InferOutput<typeof RegistryMembershipSchema>

export const RegistrySettlementSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'RegistrySettlement' }),
)

export type RegistrySettlement = v.InferOutput<typeof RegistrySettlementSchema>

export const RegistrySettlementCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RegistrySettlementCreate' }),
)

export type RegistrySettlementCreate = v.InferOutput<typeof RegistrySettlementCreateSchema>

export const RegistrySettlementItemSchema = v.pipe(
  v.partial(
    v.object({
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the RegistrySettlementItem.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      membership_paying: v.pipe(
        RegistryMembershipSchema,
        v.description('The membership of the user that has to pay.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      membership_receiving: v.pipe(
        RegistryMembershipSchema,
        v.description('The membership of the user that will receive money.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      paying_user_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The LabelMonetaryAccount of the user that has to pay the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      receiving_user_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The LabelMonetaryAccount of the user that will receive the amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RegistrySettlementItem' }),
)

export type RegistrySettlementItem = v.InferOutput<typeof RegistrySettlementItemSchema>

export const RegistrySettlementListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the RegistrySettlement's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the RegistrySettlement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      items: v.pipe(
        v.array(RegistrySettlementItemSchema),
        v.description('List of RegistrySettlementItems'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      membership_settled: v.pipe(
        RegistryMembershipSchema,
        v.description('The membership of the user that has settled the registry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      number_of_entries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The number of RegistryEntry's associated with this RegistrySettlement."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settled_by_alias: v.pipe(
        RegistryMembershipSchema,
        v.description('The membership of the user that settled the Registry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settlement_time: v.pipe(
        v.string(),
        v.description("The timestamp of the Registry's settlement."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_amount_spent: v.pipe(
        AmountSchema,
        v.description('The total amount spent for the RegistrySettlement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the RegistrySettlement's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RegistrySettlementListing' }),
)

export type RegistrySettlementListing = v.InferOutput<typeof RegistrySettlementListingSchema>

export const RegistrySettlementReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the RegistrySettlement's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the RegistrySettlement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      items: v.pipe(
        v.array(RegistrySettlementItemSchema),
        v.description('List of RegistrySettlementItems'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      membership_settled: v.pipe(
        RegistryMembershipSchema,
        v.description('The membership of the user that has settled the registry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      number_of_entries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The number of RegistryEntry's associated with this RegistrySettlement."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settled_by_alias: v.pipe(
        RegistryMembershipSchema,
        v.description('The membership of the user that settled the Registry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      settlement_time: v.pipe(
        v.string(),
        v.description("The timestamp of the Registry's settlement."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_amount_spent: v.pipe(
        AmountSchema,
        v.description('The total amount spent for the RegistrySettlement.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the RegistrySettlement's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RegistrySettlementRead' }),
)

export type RegistrySettlementRead = v.InferOutput<typeof RegistrySettlementReadSchema>

export const RequestInquiryBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryBatchCreate' }),
)

export type RequestInquiryBatchCreate = v.InferOutput<typeof RequestInquiryBatchCreateSchema>

export const RequestInquiryBatchListingSchema = v.pipe(
  v.partial(
    v.object({
      reference_split_the_bill: v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_inquiries: v.pipe(
        v.array(RequestInquirySchema),
        v.description('The list of requests that were made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_amount_inquired: v.pipe(
        AmountSchema,
        v.description('The total amount originally inquired for this batch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryBatchListing' }),
)

export type RequestInquiryBatchListing = v.InferOutput<typeof RequestInquiryBatchListingSchema>

export const RequestInquiryBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      reference_split_the_bill: v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_inquiries: v.pipe(
        v.array(RequestInquirySchema),
        v.description('The list of requests that were made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      total_amount_inquired: v.pipe(
        AmountSchema,
        v.description('The total amount originally inquired for this batch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryBatchRead' }),
)

export type RequestInquiryBatchRead = v.InferOutput<typeof RequestInquiryBatchReadSchema>

export const RequestInquiryBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryBatchUpdate' }),
)

export type RequestInquiryBatchUpdate = v.InferOutput<typeof RequestInquiryBatchUpdateSchema>

export const RequestInquiryCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created RequestInquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryCreate' }),
)

export type RequestInquiryCreate = v.InferOutput<typeof RequestInquiryCreateSchema>

export const RequestInquiryListingSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The responded amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(BunqIdSchema),
        v.description('The attachments attached to the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      batch_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the batch if the request was part of a batch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_share_url: v.pipe(
        v.string(),
        v.description('The url that points to the bunq.me request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the inquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The geolocation where the payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created RequestInquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestInquiry must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the request response applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference_split_the_bill: v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the scheduled job if the request was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request expired.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_revoked: v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryListing' }),
)

export type RequestInquiryListing = v.InferOutput<typeof RequestInquiryListingSchema>

export const RequestInquiryReadSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The responded amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(BunqIdSchema),
        v.description('The attachments attached to the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      batch_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the batch if the request was part of a batch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bunqme_share_url: v.pipe(
        v.string(),
        v.description('The url that points to the bunq.me request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the inquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The geolocation where the payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the created RequestInquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestInquiry must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the request response applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference_split_the_bill: v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the scheduled job if the request was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request expired.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_revoked: v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryRead' }),
)

export type RequestInquiryRead = v.InferOutput<typeof RequestInquiryReadSchema>

export const RequestInquiryUpdateSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The responded amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(BunqIdSchema),
        v.description('The attachments attached to the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      batch_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the batch if the request was part of a batch.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('The description of the inquiry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The geolocation where the payment was done.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the payment request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description(
          "The client's custom reference that was attached to the request and the mutation.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestInquiry must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the request response applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference_split_the_bill: v.pipe(
        RequestReferenceSplitTheBillAnchorObjectSchema,
        v.description(
          'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the scheduled job if the request was scheduled.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request expired.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the payment request was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the payment request's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_revoked: v.pipe(
        LabelUserSchema,
        v.description(
          "The label that's displayed to the counterparty with the mutation. Includes user.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestInquiryUpdate' }),
)

export type RequestInquiryUpdate = v.InferOutput<typeof RequestInquiryUpdateSchema>

export const RequestResponseListingSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested Amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The Amount the RequestResponse was accepted with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentSchema),
        v.description('The Attachments attached to the RequestResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the Request Response was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description(
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      event_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the latest event for the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the RequestResponse was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the Request Response.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestResponse must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse expired or will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_refund_requested: v.pipe(
        v.string(),
        v.description(
          'The timestamp of when a refund request for the RequestResponse was claimed.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_refunded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was refunded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_refund_requested: v.pipe(
        LabelUserSchema,
        v.description('The label of the user that requested the refund.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestResponseListing' }),
)

export type RequestResponseListing = v.InferOutput<typeof RequestResponseListingSchema>

export const RequestResponseReadSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested Amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The Amount the RequestResponse was accepted with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentSchema),
        v.description('The Attachments attached to the RequestResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the Request Response was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description(
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      event_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the latest event for the request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the RequestResponse was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the Request Response.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestResponse must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description(
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse expired or will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_refund_requested: v.pipe(
        v.string(),
        v.description(
          'The timestamp of when a refund request for the RequestResponse was claimed.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_refunded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was refunded.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description(
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_refund_requested: v.pipe(
        LabelUserSchema,
        v.description('The label of the user that requested the refund.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestResponseRead' }),
)

export type RequestResponseRead = v.InferOutput<typeof RequestResponseReadSchema>

export const RequestResponseUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RequestResponseUpdate' }),
)

export type RequestResponseUpdate = v.InferOutput<typeof RequestResponseUpdateSchema>

export const RewardListingSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardListing' }),
)

export type RewardListing = v.InferOutput<typeof RewardListingSchema>

export const RewardReadSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardRead' }),
)

export type RewardRead = v.InferOutput<typeof RewardReadSchema>

export const RewardRecipientListingSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardRecipientListing' }),
)

export type RewardRecipientListing = v.InferOutput<typeof RewardRecipientListingSchema>

export const RewardRecipientReadSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardRecipientRead' }),
)

export type RewardRecipientRead = v.InferOutput<typeof RewardRecipientReadSchema>

export const RewardSenderListingSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardSenderListing' }),
)

export type RewardSenderListing = v.InferOutput<typeof RewardSenderListingSchema>

export const RewardSenderReadSchema = v.pipe(
  v.partial(
    v.object({
      amount_reward: v.pipe(
        AmountSchema,
        v.description('The amount that will be/was awarded as reward for the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelUserSchema,
        v.description('The alias of the other user eligible for the reward award.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The time the reward was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the reward.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the reward was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'RewardSenderRead' }),
)

export type RewardSenderRead = v.InferOutput<typeof RewardSenderReadSchema>

export const SandboxUserCompanySchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'SandboxUserCompany' }),
)

export type SandboxUserCompany = v.InferOutput<typeof SandboxUserCompanySchema>

export const SandboxUserCompanyCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SandboxUserCompanyCreate' }),
)

export type SandboxUserCompanyCreate = v.InferOutput<typeof SandboxUserCompanyCreateSchema>

export const SandboxUserPersonSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'SandboxUserPerson' }),
)

export type SandboxUserPerson = v.InferOutput<typeof SandboxUserPersonSchema>

export const SandboxUserPersonCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SandboxUserPersonCreate' }),
)

export type SandboxUserPersonCreate = v.InferOutput<typeof SandboxUserPersonCreateSchema>

export const ScheduleInstanceListingSchema = v.pipe(
  v.partial(
    v.object({
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'The message when the scheduled instance has run and failed due to user error.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      result_object: v.pipe(
        ScheduleInstanceAnchorObjectSchema,
        v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_object: v.pipe(
        ScheduleAnchorObjectSchema,
        v.description('The scheduled object. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The schedule end time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start: v.pipe(
        v.string(),
        v.description('The schedule start time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleInstanceListing' }),
)

export type ScheduleInstanceListing = v.InferOutput<typeof ScheduleInstanceListingSchema>

export const ScheduleInstanceReadSchema = v.pipe(
  v.partial(
    v.object({
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description(
          'The message when the scheduled instance has run and failed due to user error.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      request_reference_split_the_bill: v.pipe(
        v.array(RequestInquiryReferenceSchema),
        v.description(
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      result_object: v.pipe(
        ScheduleInstanceAnchorObjectSchema,
        v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      scheduled_object: v.pipe(
        ScheduleAnchorObjectSchema,
        v.description('The scheduled object. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The schedule end time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start: v.pipe(
        v.string(),
        v.description('The schedule start time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleInstanceRead' }),
)

export type ScheduleInstanceRead = v.InferOutput<typeof ScheduleInstanceReadSchema>

export const ScheduleInstanceUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleInstanceUpdate' }),
)

export type ScheduleInstanceUpdate = v.InferOutput<typeof ScheduleInstanceUpdateSchema>

export const ScheduleListingSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        ScheduleAnchorObjectSchema,
        v.description('The scheduled object. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      recurrence_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      recurrence_unit: v.pipe(
        v.string(),
        v.description(
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The schedule end time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start: v.pipe(
        v.string(),
        v.description('The schedule start time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleListing' }),
)

export type ScheduleListing = v.InferOutput<typeof ScheduleListingSchema>

export const SchedulePaymentBatchCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentBatchCreate' }),
)

export type SchedulePaymentBatchCreate = v.InferOutput<typeof SchedulePaymentBatchCreateSchema>

export const SchedulePaymentBatchDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'SchedulePaymentBatchDelete' }),
)

export type SchedulePaymentBatchDelete = v.InferOutput<typeof SchedulePaymentBatchDeleteSchema>

export const SchedulePaymentBatchReadSchema = v.pipe(
  v.partial(
    v.object({
      payments: v.pipe(
        v.array(SchedulePaymentEntrySchema),
        v.description('The payment details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentBatchRead' }),
)

export type SchedulePaymentBatchRead = v.InferOutput<typeof SchedulePaymentBatchReadSchema>

export const SchedulePaymentBatchUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentBatchUpdate' }),
)

export type SchedulePaymentBatchUpdate = v.InferOutput<typeof SchedulePaymentBatchUpdateSchema>

export const SchedulePaymentCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentCreate' }),
)

export type SchedulePaymentCreate = v.InferOutput<typeof SchedulePaymentCreateSchema>

export const SchedulePaymentDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'SchedulePaymentDelete' }),
)

export type SchedulePaymentDelete = v.InferOutput<typeof SchedulePaymentDeleteSchema>

export const SchedulePaymentListingSchema = v.pipe(
  v.partial(
    v.object({
      payment: v.pipe(
        SchedulePaymentEntrySchema,
        v.description('The payment details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentListing' }),
)

export type SchedulePaymentListing = v.InferOutput<typeof SchedulePaymentListingSchema>

export const SchedulePaymentReadSchema = v.pipe(
  v.partial(
    v.object({
      payment: v.pipe(
        SchedulePaymentEntrySchema,
        v.description('The payment details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentRead' }),
)

export type SchedulePaymentRead = v.InferOutput<typeof SchedulePaymentReadSchema>

export const SchedulePaymentUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SchedulePaymentUpdate' }),
)

export type SchedulePaymentUpdate = v.InferOutput<typeof SchedulePaymentUpdateSchema>

export const ScheduleReadSchema = v.pipe(
  v.partial(
    v.object({
      object: v.pipe(
        ScheduleAnchorObjectSchema,
        v.description('The scheduled object. (Payment, PaymentBatch)'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      recurrence_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      recurrence_unit: v.pipe(
        v.string(),
        v.description(
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_end: v.pipe(
        v.string(),
        v.description('The schedule end time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_start: v.pipe(
        v.string(),
        v.description('The schedule start time (UTC).'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ScheduleRead' }),
)

export type ScheduleRead = v.InferOutput<typeof ScheduleReadSchema>

export const ScheduleUserListingSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'ScheduleUserListing' }),
)

export type ScheduleUserListing = v.InferOutput<typeof ScheduleUserListingSchema>

export const ServerErrorSchema = v.pipe(v.object({}), v.metadata({ ref: 'ServerError' }))

export type ServerError = v.InferOutput<typeof ServerErrorSchema>

export const ServerErrorCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ServerErrorCreate' }),
)

export type ServerErrorCreate = v.InferOutput<typeof ServerErrorCreateSchema>

export const SessionDeleteSchema = v.pipe(v.object({}), v.metadata({ ref: 'SessionDelete' }))

export type SessionDelete = v.InferOutput<typeof SessionDeleteSchema>

export const SessionServerSchema = v.pipe(
  v.object({
    secret: v.pipe(
      v.string(),
      v.description(
        'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'SessionServer' }),
)

export type SessionServer = v.InferOutput<typeof SessionServerSchema>

export const SessionServerTokenSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the Token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SessionServerToken' }),
)

export type SessionServerToken = v.InferOutput<typeof SessionServerTokenSchema>

export const UserPaymentServiceProviderSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The aliases of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description("The user's avatar."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      certificate_distinguished_name: v.pipe(
        v.string(),
        v.description('The distinguished name from the certificate used to identify this user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the user object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name for the provider.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description('The public nick name for the provider.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The providers's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      session_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The setting for the session timeout of the user in seconds.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The user sub-status. Can be: NONE'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the user object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserPaymentServiceProvider' }),
)

export type UserPaymentServiceProvider = v.InferOutput<typeof UserPaymentServiceProviderSchema>

export const UserPersonSchema = v.pipe(
  v.partial(
    v.object({
      address_main: v.pipe(
        AddressSchema,
        v.description("The person's main address."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      address_postal: v.pipe(
        AddressSchema,
        v.description("The person's postal address."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The aliases of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description("The user's avatar."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar_uuid: v.pipe(
        v.string(),
        v.description("The public UUID of the user's avatar."),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      country_of_birth: v.pipe(
        v.string(),
        v.description(
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the person object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit_without_confirmation_login: v.pipe(
        AmountSchema,
        v.description('The amount the user can pay in the session without asking for credentials.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      date_of_birth: v.pipe(
        v.string(),
        v.description("The person's date of birth. Accepts ISO8601 date formats."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name for the person.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      document_back_attachment_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The reference to the uploaded picture/scan of the back side of the identification document.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      document_country_of_issuance: v.pipe(
        v.string(),
        v.description(
          'The country which issued the identification document the person registered with.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      document_front_attachment_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The reference to the uploaded picture/scan of the front side of the identification document.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      document_number: v.pipe(
        v.string(),
        v.description('The identification document number the person registered with.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      document_type: v.pipe(
        v.string(),
        v.description('The type of identification document the person registered with.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description("The person's first name."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      gender: v.pipe(
        v.string(),
        v.description("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the modified person object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description("The person's last name."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      legal_guardian_alias: v.pipe(
        PointerSchema,
        v.description('The legal guardian of the user. Required for minors.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      legal_name: v.pipe(
        v.string(),
        v.description("The person's legal name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      middle_name: v.pipe(
        v.string(),
        v.description("The person's middle name."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      nationality: v.pipe(
        v.string(),
        v.description("The person's nationality. Formatted as a SO 3166-1 alpha-2 country code."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      notification_filters: v.pipe(
        v.array(NotificationFilterSchema),
        v.description(
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      place_of_birth: v.pipe(
        v.string(),
        v.description("The person's place of birth."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description('The public nick name for the person.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The person's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      relations: v.pipe(
        v.array(RelationUserSchema),
        v.description('The relations for this user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      session_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The setting for the session timeout of the user in seconds.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      signup_track_type: v.pipe(
        v.string(),
        v.description('The type of signup track the user is following.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      subscription_type: v.pipe(
        v.string(),
        v.description('The subscription type the user should start on.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
      tax_resident: v.pipe(
        v.array(TaxResidentSchema),
        v.description("The user's tax residence numbers for different countries."),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the person object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      version_terms_of_service: v.pipe(
        v.string(),
        v.description('The version of the terms of service accepted by the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserPerson' }),
)

export type UserPerson = v.InferOutput<typeof UserPersonSchema>

export const UserApiKeyAnchoredUserSchema = v.pipe(
  v.partial(
    v.object({
      UserCompany: v.pipe(
        UserCompanySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPaymentServiceProvider: v.pipe(
        UserPaymentServiceProviderSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPerson: v.pipe(
        UserPersonSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserApiKeyAnchoredUser' }),
)

export type UserApiKeyAnchoredUser = v.InferOutput<typeof UserApiKeyAnchoredUserSchema>

export const UserApiKeySchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the user object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      granted_by_user: v.pipe(
        UserApiKeyAnchoredUserSchema,
        v.description('The user who granted access.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      requested_by_user: v.pipe(
        UserApiKeyAnchoredUserSchema,
        v.description('The user who requested access.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the user object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserApiKey' }),
)

export type UserApiKey = v.InferOutput<typeof UserApiKeySchema>

export const SessionServerCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The Id object of the created Session.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Token: v.pipe(
        SessionServerTokenSchema,
        v.description('The token object of this Session.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserApiKey: v.pipe(
        UserApiKeySchema,
        v.description('The UserApiKey object that is logged in with this Session.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserCompany: v.pipe(
        UserCompanySchema,
        v.description('The UserCompany object that is logged in with this Session.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPaymentServiceProvider: v.pipe(
        UserPaymentServiceProviderSchema,
        v.description('The UserPaymentServiceProvider object that is logged in with this Session.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPerson: v.pipe(
        UserPersonSchema,
        v.description('The UserPerson object that is logged in with this Session.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SessionServerCreate' }),
)

export type SessionServerCreate = v.InferOutput<typeof SessionServerCreateSchema>

export const ShareInviteMonetaryAccountInquiryCreateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the newly created share invite.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountInquiryCreate' }),
)

export type ShareInviteMonetaryAccountInquiryCreate = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryCreateSchema
>

export const ShareInviteMonetaryAccountInquiryListingSchema = v.pipe(
  v.partial(
    v.object({
      access_type: v.pipe(
        v.string(),
        v.description('Type of access that is in place.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description("The label of the monetary account that's being shared."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_user_alias: v.pipe(
        LabelUserSchema,
        v.description('The label of the user to share with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the newly created share invite.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the share applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relationship: v.pipe(
        v.string(),
        v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_revoked: v.pipe(
        LabelUserSchema,
        v.description('The user who revoked the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountInquiryListing' }),
)

export type ShareInviteMonetaryAccountInquiryListing = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryListingSchema
>

export const ShareInviteMonetaryAccountInquiryReadSchema = v.pipe(
  v.partial(
    v.object({
      access_type: v.pipe(
        v.string(),
        v.description('Type of access that is in place.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description("The label of the monetary account that's being shared."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_user_alias: v.pipe(
        LabelUserSchema,
        v.description('The label of the user to share with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the newly created share invite.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account the share applies to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relationship: v.pipe(
        v.string(),
        v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_revoked: v.pipe(
        LabelUserSchema,
        v.description('The user who revoked the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountInquiryRead' }),
)

export type ShareInviteMonetaryAccountInquiryRead = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryReadSchema
>

export const ShareInviteMonetaryAccountInquiryUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountInquiryUpdate' }),
)

export type ShareInviteMonetaryAccountInquiryUpdate = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema
>

export const ShareInviteMonetaryAccountResponseListingSchema = v.pipe(
  v.partial(
    v.object({
      access_type: v.pipe(
        v.string(),
        v.description(
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account and user who created the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp of the ShareInviteBankResponse creation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of this share. It is basically the monetary account description.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      draft_share_invite_bank_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the draft share invite bank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('The expiration date of this share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the ShareInviteBankResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relation_user: v.pipe(
        RelationUserSchema,
        v.description('All of the relation users towards this MA.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      share_detail: v.pipe(
        ShareDetailSchema,
        v.description('The share details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      share_type: v.pipe(
        v.string(),
        v.description('The share type, either STANDARD or MUTUAL.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('The start date of this share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp of the ShareInviteBankResponse last update.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_cancelled: v.pipe(
        LabelUserSchema,
        v.description('The user who cancelled the share if it has been revoked or rejected.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountResponseListing' }),
)

export type ShareInviteMonetaryAccountResponseListing = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseListingSchema
>

export const ShareInviteMonetaryAccountResponseReadSchema = v.pipe(
  v.partial(
    v.object({
      access_type: v.pipe(
        v.string(),
        v.description(
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The monetary account and user who created the share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp of the ShareInviteBankResponse creation.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description of this share. It is basically the monetary account description.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      draft_share_invite_bank_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the draft share invite bank.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      end_date: v.pipe(
        v.string(),
        v.description('The expiration date of this share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the ShareInviteBankResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relation_user: v.pipe(
        RelationUserSchema,
        v.description('All of the relation users towards this MA.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      share_detail: v.pipe(
        ShareDetailSchema,
        v.description('The share details.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      share_type: v.pipe(
        v.string(),
        v.description('The share type, either STANDARD or MUTUAL.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      start_date: v.pipe(
        v.string(),
        v.description('The start date of this share.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp of the ShareInviteBankResponse last update.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_cancelled: v.pipe(
        LabelUserSchema,
        v.description('The user who cancelled the share if it has been revoked or rejected.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountResponseRead' }),
)

export type ShareInviteMonetaryAccountResponseRead = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseReadSchema
>

export const ShareInviteMonetaryAccountResponseUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'ShareInviteMonetaryAccountResponseUpdate' }),
)

export type ShareInviteMonetaryAccountResponseUpdate = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseUpdateSchema
>

export const SofortMerchantTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account to add money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_guaranteed: v.pipe(
        AmountSchema,
        v.description(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_requested: v.pipe(
        AmountSchema,
        v.description('The requested amount of money to add.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account the money comes from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The error message of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer: v.pipe(
        v.string(),
        v.description('The BIC of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_authentication_url: v.pipe(
        v.string(),
        v.description('The URL to visit to '),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this sofort merchant transaction links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transaction_identifier: v.pipe(
        v.string(),
        v.description("The 'transaction ID' of the Sofort transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SofortMerchantTransactionListing' }),
)

export type SofortMerchantTransactionListing = v.InferOutput<
  typeof SofortMerchantTransactionListingSchema
>

export const SofortMerchantTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account to add money to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_guaranteed: v.pipe(
        AmountSchema,
        v.description(
          'In case of a successful transaction, the amount of money that will be transferred.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_requested: v.pipe(
        AmountSchema,
        v.description('The requested amount of money to add.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The alias of the monetary account the money comes from.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The error message of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer: v.pipe(
        v.string(),
        v.description('The BIC of the issuer.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      issuer_authentication_url: v.pipe(
        v.string(),
        v.description('The URL to visit to '),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the monetary account this sofort merchant transaction links to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      transaction_identifier: v.pipe(
        v.string(),
        v.description("The 'transaction ID' of the Sofort transaction."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'SofortMerchantTransactionRead' }),
)

export type SofortMerchantTransactionRead = v.InferOutput<
  typeof SofortMerchantTransactionReadSchema
>

export const TokenQrRequestIdealSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('The token passed from a site or read from a QR code.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TokenQrRequestIdeal' }),
)

export type TokenQrRequestIdeal = v.InferOutput<typeof TokenQrRequestIdealSchema>

export const TokenQrRequestIdealCreateSchema = v.pipe(
  v.partial(
    v.object({
      address_billing: v.pipe(
        AddressSchema,
        v.description(
          'The billing address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_shipping: v.pipe(
        AddressSchema,
        v.description(
          'The shipping address provided by the accepting user if an address was requested.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_inquired: v.pipe(
        AmountSchema,
        v.description('The requested Amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_responded: v.pipe(
        AmountSchema,
        v.description('The Amount the RequestResponse was accepted with.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentSchema),
        v.description('The Attachments attached to the RequestResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      eligible_whitelist_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The whitelist id for this action or null.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      geolocation: v.pipe(
        GeolocationSchema,
        v.description('The Geolocation where the RequestResponse was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the RequestResponse.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      minimum_age: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The minimum age the user accepting the RequestResponse must have.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      redirect_url: v.pipe(
        v.string(),
        v.description(
          'The URL which the user is sent to after accepting or rejecting the Request.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      require_address: v.pipe(
        v.string(),
        v.description('Whether or not an address must be provided on accept.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the created RequestResponse. Can only be PENDING.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_type: v.pipe(
        v.string(),
        v.description('The subtype of the RequestResponse. Can be only be NONE.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse expired or will expire.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_responded: v.pipe(
        v.string(),
        v.description('The timestamp of when the RequestResponse was responded to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the RequestResponse. Can be only be IDEAL.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TokenQrRequestIdealCreate' }),
)

export type TokenQrRequestIdealCreate = v.InferOutput<typeof TokenQrRequestIdealCreateSchema>

export const TokenQrRequestSofortSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('The token passed from a site or read from a QR code.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TokenQrRequestSofort' }),
)

export type TokenQrRequestSofort = v.InferOutput<typeof TokenQrRequestSofortSchema>

export const TokenQrRequestSofortCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TokenQrRequestSofortCreate' }),
)

export type TokenQrRequestSofortCreate = v.InferOutput<typeof TokenQrRequestSofortCreateSchema>

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The parameter key.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      parameter_name: v.pipe(
        v.string(),
        v.description('The parameter label.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Shows whether the parameter is required or not.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseRequirementFieldGroupValidationAsyncParams' }),
)

export type TransferwiseRequirementFieldGroupValidationAsyncParams = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema
>

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = v.pipe(
  v.partial(
    v.object({
      params: v.pipe(
        TransferwiseRequirementFieldGroupValidationAsyncParamsSchema,
        v.description('The parameters to send when validating user input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The url to be used to validate user input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseRequirementFieldGroupValidationAsync' }),
)

export type TransferwiseRequirementFieldGroupValidationAsync = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema
>

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('The key.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The label.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseRequirementFieldGroupValuesAllowed' }),
)

export type TransferwiseRequirementFieldGroupValuesAllowed = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema
>

export const TransferwiseRequirementFieldGroupSchema = v.pipe(
  v.partial(
    v.object({
      display_format: v.pipe(
        v.string(),
        v.description('Formatting mask to guide user input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      example: v.pipe(
        v.string(),
        v.description('An example value for this field.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The key of the field. This is the value to send as input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      max_length: v.pipe(
        v.string(),
        v.description("The maximum length of the field's value."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      min_length: v.pipe(
        v.string(),
        v.description("The minimum length of the field's value."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The field name.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      refresh_requirements_on_change: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      required: v.pipe(
        v.boolean(),
        v.description('Whether or not the field is required.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The field\'s input type: "text", "select" or "radio".'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      validation_async: v.pipe(
        TransferwiseRequirementFieldGroupValidationAsyncSchema,
        v.description('Details of an endpoint which may be used to validate the user input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      validation_regexp: v.pipe(
        v.string(),
        v.description('A regular expression which may be used to validate the user input.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      values_allowed: v.pipe(
        TransferwiseRequirementFieldGroupValuesAllowedSchema,
        v.description('Shows which values are allowed for fields of type "select" or "radio".'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseRequirementFieldGroup' }),
)

export type TransferwiseRequirementFieldGroup = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupSchema
>

export const TransferwiseRequirementFieldSchema = v.pipe(
  v.object({
    group: v.optional(
      v.pipe(
        TransferwiseRequirementFieldGroupSchema,
        v.description('The field group.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    key: v.pipe(
      v.string(),
      v.description('The name of the required field.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The descriptive label of the field.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the required field.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransferwiseRequirementField' }),
)

export type TransferwiseRequirementField = v.InferOutput<typeof TransferwiseRequirementFieldSchema>

export const TransferwiseAccountQuoteSchema = v.pipe(
  v.object({
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('The country of the receiving account.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    detail: v.optional(
      v.pipe(
        v.array(TransferwiseRequirementFieldSchema),
        v.description(
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    name_account_holder: v.pipe(
      v.string(),
      v.description('The name of the account holder.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransferwiseAccountQuote' }),
)

export type TransferwiseAccountQuote = v.InferOutput<typeof TransferwiseAccountQuoteSchema>

export const TransferwiseAccountQuoteCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseAccountQuoteCreate' }),
)

export type TransferwiseAccountQuoteCreate = v.InferOutput<
  typeof TransferwiseAccountQuoteCreateSchema
>

export const TransferwiseAccountQuoteDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'TransferwiseAccountQuoteDelete' }),
)

export type TransferwiseAccountQuoteDelete = v.InferOutput<
  typeof TransferwiseAccountQuoteDeleteSchema
>

export const TransferwiseAccountQuoteListingSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.description("Transferwise's id of the account."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      account_number: v.pipe(
        v.string(),
        v.description('The account number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bank_code: v.pipe(
        v.string(),
        v.description('The bank code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The currency the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name_account_holder: v.pipe(
        v.string(),
        v.description('The name of the account holder.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseAccountQuoteListing' }),
)

export type TransferwiseAccountQuoteListing = v.InferOutput<
  typeof TransferwiseAccountQuoteListingSchema
>

export const TransferwiseAccountQuoteReadSchema = v.pipe(
  v.partial(
    v.object({
      account_id: v.pipe(
        v.string(),
        v.description("Transferwise's id of the account."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      account_number: v.pipe(
        v.string(),
        v.description('The account number.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      bank_code: v.pipe(
        v.string(),
        v.description('The bank code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The currency the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name_account_holder: v.pipe(
        v.string(),
        v.description('The name of the account holder.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseAccountQuoteRead' }),
)

export type TransferwiseAccountQuoteRead = v.InferOutput<typeof TransferwiseAccountQuoteReadSchema>

export const TransferwiseAccountRequirementSchema = v.pipe(
  v.object({
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('The country of the receiving account.'),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    detail: v.optional(
      v.pipe(
        v.array(TransferwiseRequirementFieldSchema),
        v.description(
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    name_account_holder: v.pipe(
      v.string(),
      v.description('The name of the account holder.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'TransferwiseAccountRequirement' }),
)

export type TransferwiseAccountRequirement = v.InferOutput<
  typeof TransferwiseAccountRequirementSchema
>

export const TransferwiseAccountRequirementCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseAccountRequirementCreate' }),
)

export type TransferwiseAccountRequirementCreate = v.InferOutput<
  typeof TransferwiseAccountRequirementCreateSchema
>

export const TransferwiseAccountRequirementListingSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.pipe(
        v.array(TransferwiseRequirementFieldSchema),
        v.description('The fields which the user needs to fill.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label of the possible recipient account type to show to the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A possible recipient account type.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseAccountRequirementListing' }),
)

export type TransferwiseAccountRequirementListing = v.InferOutput<
  typeof TransferwiseAccountRequirementListingSchema
>

export const TransferwiseCurrencyListingSchema = v.pipe(
  v.partial(
    v.object({
      country: v.pipe(
        v.string(),
        v.description('The country code associated with the currency.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      currency: v.pipe(
        v.string(),
        v.description('The currency code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The currency name.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseCurrencyListing' }),
)

export type TransferwiseCurrencyListing = v.InferOutput<typeof TransferwiseCurrencyListingSchema>

export const TransferwiseQuoteCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseQuoteCreate' }),
)

export type TransferwiseQuoteCreate = v.InferOutput<typeof TransferwiseQuoteCreateSchema>

export const TransferwiseQuoteReadSchema = v.pipe(
  v.partial(
    v.object({
      amount_fee: v.pipe(
        AmountSchema,
        v.description('The fee amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_source: v.pipe(
        AmountSchema,
        v.description('The source amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_target: v.pipe(
        AmountSchema,
        v.description('The target amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the quote's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      quote_id: v.pipe(
        v.string(),
        v.description('The quote id Transferwise needs.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The rate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_delivery_estimate: v.pipe(
        v.string(),
        v.description('The estimated delivery time.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description('The expiration timestamp of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the quote's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseQuoteRead' }),
)

export type TransferwiseQuoteRead = v.InferOutput<typeof TransferwiseQuoteReadSchema>

export const TransferwiseQuoteTemporarySchema = v.pipe(
  v.object({
    amount_source: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The source amount. Required if target amount is left empty.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    amount_target: v.optional(
      v.pipe(
        AmountSchema,
        v.description('The target amount. Required if source amount is left empty.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    currency_source: v.pipe(
      v.string(),
      v.description('The source currency.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    currency_target: v.pipe(
      v.string(),
      v.description('The target currency.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransferwiseQuoteTemporary' }),
)

export type TransferwiseQuoteTemporary = v.InferOutput<typeof TransferwiseQuoteTemporarySchema>

export const TransferwiseQuoteTemporaryCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseQuoteTemporaryCreate' }),
)

export type TransferwiseQuoteTemporaryCreate = v.InferOutput<
  typeof TransferwiseQuoteTemporaryCreateSchema
>

export const TransferwiseQuoteTemporaryReadSchema = v.pipe(
  v.partial(
    v.object({
      amount_source: v.pipe(
        AmountSchema,
        v.description('The source amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_target: v.pipe(
        AmountSchema,
        v.description('The target amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the note's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the quote.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      quote_id: v.pipe(
        v.string(),
        v.description('The quote id Transferwise needs. Will always be null for temporary quotes.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The rate.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_expiry: v.pipe(
        v.string(),
        v.description(
          'The expiration timestamp of the quote. Will always be null for temporary quotes.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the note's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseQuoteTemporaryRead' }),
)

export type TransferwiseQuoteTemporaryRead = v.InferOutput<
  typeof TransferwiseQuoteTemporaryReadSchema
>

export const TransferwiseTransferCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseTransferCreate' }),
)

export type TransferwiseTransferCreate = v.InferOutput<typeof TransferwiseTransferCreateSchema>

export const TransferwiseTransferListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_source: v.pipe(
        AmountSchema,
        v.description('The source amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_target: v.pipe(
        AmountSchema,
        v.description('The target amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pay_in_reference: v.pipe(
        v.string(),
        v.description('The Pay-In reference of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      quote: v.pipe(
        TransferwiseQuoteSchema,
        v.description('The quote details used to created the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The rate of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference: v.pipe(
        v.string(),
        v.description('The reference of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_transferwise: v.pipe(
        v.string(),
        v.description('The status as Transferwise reports it.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_transferwise_issue: v.pipe(
        v.string(),
        v.description(
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_delivery_estimate: v.pipe(
        v.string(),
        v.description('The estimated delivery time.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseTransferListing' }),
)

export type TransferwiseTransferListing = v.InferOutput<typeof TransferwiseTransferListingSchema>

export const TransferwiseTransferReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_source: v.pipe(
        AmountSchema,
        v.description('The source amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount_target: v.pipe(
        AmountSchema,
        v.description('The target amount.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      pay_in_reference: v.pipe(
        v.string(),
        v.description('The Pay-In reference of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      quote: v.pipe(
        TransferwiseQuoteSchema,
        v.description('The quote details used to created the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      rate: v.pipe(
        v.string(),
        v.description('The rate of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference: v.pipe(
        v.string(),
        v.description('The reference of the payment.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_transferwise: v.pipe(
        v.string(),
        v.description('The status as Transferwise reports it.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status_transferwise_issue: v.pipe(
        v.string(),
        v.description(
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The subStatus.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      time_delivery_estimate: v.pipe(
        v.string(),
        v.description('The estimated delivery time.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseTransferRead' }),
)

export type TransferwiseTransferRead = v.InferOutput<typeof TransferwiseTransferReadSchema>

export const TransferwiseTransferRequirementSchema = v.pipe(
  v.object({
    detail: v.optional(
      v.pipe(
        v.array(TransferwiseRequirementFieldSchema),
        v.description(
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    ),
    recipient_id: v.pipe(
      v.string(),
      v.description('The id of the target account.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransferwiseTransferRequirement' }),
)

export type TransferwiseTransferRequirement = v.InferOutput<
  typeof TransferwiseTransferRequirementSchema
>

export const TransferwiseTransferRequirementCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseTransferRequirementCreate' }),
)

export type TransferwiseTransferRequirementCreate = v.InferOutput<
  typeof TransferwiseTransferRequirementCreateSchema
>

export const TransferwiseUserSchema = v.pipe(
  v.partial(
    v.object({
      oauth_code: v.pipe(
        v.string(),
        v.description(
          "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
        ),
        v.metadata({ readOnly: false, writeOnly: true }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseUser' }),
)

export type TransferwiseUser = v.InferOutput<typeof TransferwiseUserSchema>

export const TransferwiseUserCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseUserCreate' }),
)

export type TransferwiseUserCreate = v.InferOutput<typeof TransferwiseUserCreateSchema>

export const TransferwiseUserListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the TransferwiseUser's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email the user is registered with at TransferWise.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the TransferwiseUser.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name the user is registered with at TransferWise.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      source: v.pipe(
        v.string(),
        v.description('The source of the user at TransferWise.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the TransferwiseUser's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TransferwiseUserListing' }),
)

export type TransferwiseUserListing = v.InferOutput<typeof TransferwiseUserListingSchema>

export const TranslinkTransactionSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('Description of the payment request.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    payments: v.pipe(
      v.array(PaymentSchema),
      v.description('The list of payments we want to send in a single transaction.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('The request reference.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
  v.metadata({ ref: 'TranslinkTransaction' }),
)

export type TranslinkTransaction = v.InferOutput<typeof TranslinkTransactionSchema>

export const TranslinkTransactionCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TranslinkTransactionCreate' }),
)

export type TranslinkTransactionCreate = v.InferOutput<typeof TranslinkTransactionCreateSchema>

export const TranslinkTransactionEntrySchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description('The amount of the payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      attachment: v.pipe(
        v.array(AttachmentMonetaryAccountPaymentSchema),
        v.description('The Attachments attached to the payment.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the payment.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'The description for the payment. Maximum 140 characters for payments to external IBANs, 9000 characters for payments to only other bunq MonetaryAccounts.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the payment entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      merchant_reference: v.pipe(
        v.string(),
        v.description('Optional data to be included with the Payment specific to the merchant.'),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the payment entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TranslinkTransactionEntry' }),
)

export type TranslinkTransactionEntry = v.InferOutput<typeof TranslinkTransactionEntrySchema>

export const TranslinkTransactionListingSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description('The total amount of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the payment request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      entries: v.pipe(
        v.array(TranslinkTransactionEntrySchema),
        v.description('The list of entries in the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      failure_reason: v.pipe(
        v.array(ErrorSchema),
        v.description('The reason why the transaction FAILED processing.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payments: v.pipe(
        PaymentBatchAnchoredPaymentSchema,
        v.description('The list of mutations that were made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference: v.pipe(
        v.string(),
        v.description('The request reference.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction. Can be CREATED, SETTLED or FAILED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TranslinkTransactionListing' }),
)

export type TranslinkTransactionListing = v.InferOutput<typeof TranslinkTransactionListingSchema>

export const TranslinkTransactionReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description(
          "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      amount: v.pipe(
        AmountSchema,
        v.description('The total amount of the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description of the payment request.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      entries: v.pipe(
        v.array(TranslinkTransactionEntrySchema),
        v.description('The list of entries in the transaction.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      failure_reason: v.pipe(
        v.array(ErrorSchema),
        v.description('The reason why the transaction FAILED processing.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payments: v.pipe(
        PaymentBatchAnchoredPaymentSchema,
        v.description('The list of mutations that were made.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      reference: v.pipe(
        v.string(),
        v.description('The request reference.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the transaction. Can be CREATED, SETTLED or FAILED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TranslinkTransactionRead' }),
)

export type TranslinkTransactionRead = v.InferOutput<typeof TranslinkTransactionReadSchema>

export const TreeProgressListingSchema = v.pipe(
  v.partial(
    v.object({
      label_user: v.pipe(
        LabelUserSchema,
        v.description('The label of the user the progress belongs to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      number_of_tree: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of trees this user and all users have planted.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      progress_tree_next: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The progress towards the next tree.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      url_invite_profile: v.pipe(
        v.string(),
        v.description('URL of the invite profile.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'TreeProgressListing' }),
)

export type TreeProgressListing = v.InferOutput<typeof TreeProgressListingSchema>

export const UserCompanyNameListingSchema = v.pipe(
  v.partial(
    v.object({
      name_array: v.pipe(
        v.array(v.string()),
        v.description('All known (trade) names for a user company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCompanyNameListing' }),
)

export type UserCompanyNameListing = v.InferOutput<typeof UserCompanyNameListingSchema>

export const UserCompanyReadSchema = v.pipe(
  v.partial(
    v.object({
      address_main: v.pipe(
        AddressSchema,
        v.description("The company's main address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_postal: v.pipe(
        AddressSchema,
        v.description("The company's postal address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The aliases of the account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description("The company's avatar."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      billing_contract: v.pipe(
        v.array(BillingContractSubscriptionSchema),
        v.description('The subscription of the company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      chamber_of_commerce_number: v.pipe(
        v.string(),
        v.description("The company's chamber of commerce number."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      counter_bank_iban: v.pipe(
        v.string(),
        v.description("The company's other bank account IBAN, through which we verify it."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country: v.pipe(
        v.string(),
        v.description('The country as an ISO 3166-1 alpha-2 country code.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the company object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      customer: v.pipe(
        CustomerSchema,
        v.description('The customer profile of the company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      customer_limit: v.pipe(
        CustomerLimitSchema,
        v.description('The customer limits of the company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit_without_confirmation_login: v.pipe(
        AmountSchema,
        v.description(
          'The amount the company can pay in the session without asking for credentials.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      deny_reason: v.pipe(
        v.string(),
        v.description('The user deny reason.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      directors: v.pipe(
        v.array(LabelUserSchema),
        v.description("The existing bunq aliases for the company's directors."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description("The company's display name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the modified company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      legal_form: v.pipe(
        v.string(),
        v.description("The company's legal form."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The company name.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      notification_filters: v.pipe(
        v.array(NotificationFilterSchema),
        v.description(
          'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description("The company's public nick name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The company's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relations: v.pipe(
        v.array(RelationUserSchema),
        v.description('The relations for this user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sector_of_industry: v.pipe(
        v.string(),
        v.description('The sector of industry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      session_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The setting for the session timeout of the company in seconds.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      tax_resident: v.pipe(
        v.array(TaxResidentSchema),
        v.description("The user's tax residence numbers for different countries."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type_of_business_entity: v.pipe(
        v.string(),
        v.description('The type of business entity.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ubo: v.pipe(
        v.array(UboSchema),
        v.description(
          "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the company object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      version_terms_of_service: v.pipe(
        v.string(),
        v.description('The version of the terms of service accepted by the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCompanyRead' }),
)

export type UserCompanyRead = v.InferOutput<typeof UserCompanyReadSchema>

export const UserCompanyUpdateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the modified company.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCompanyUpdate' }),
)

export type UserCompanyUpdate = v.InferOutput<typeof UserCompanyUpdateSchema>

export const UserCredentialPasswordIpListingSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the credential object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('When the status is PENDING_FIRST_USE: when the credential expires.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      permitted_device: v.pipe(
        PermittedDeviceSchema,
        v.description(
          'When the status is ACTIVE: the details of the device that may use the credential.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token_value: v.pipe(
        v.string(),
        v.description('When the status is PENDING_FIRST_USE: the value of the token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the credential object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCredentialPasswordIpListing' }),
)

export type UserCredentialPasswordIpListing = v.InferOutput<
  typeof UserCredentialPasswordIpListingSchema
>

export const UserCredentialPasswordIpReadSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the credential object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      expiry_time: v.pipe(
        v.string(),
        v.description('When the status is PENDING_FIRST_USE: when the credential expires.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      permitted_device: v.pipe(
        PermittedDeviceSchema,
        v.description(
          'When the status is ACTIVE: the details of the device that may use the credential.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the credential.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      token_value: v.pipe(
        v.string(),
        v.description('When the status is PENDING_FIRST_USE: the value of the token.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the credential object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserCredentialPasswordIpRead' }),
)

export type UserCredentialPasswordIpRead = v.InferOutput<typeof UserCredentialPasswordIpReadSchema>

export const UserLegalNameListingSchema = v.pipe(
  v.partial(
    v.object({
      legal_names: v.pipe(
        v.array(v.string()),
        v.description('All legal names that can be used by the user'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserLegalNameListing' }),
)

export type UserLegalNameListing = v.InferOutput<typeof UserLegalNameListingSchema>

export const UserListingSchema = v.pipe(
  v.partial(
    v.object({
      UserApiKey: v.pipe(
        UserApiKeySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserCompany: v.pipe(
        UserCompanySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPaymentServiceProvider: v.pipe(
        UserPaymentServiceProviderSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPerson: v.pipe(
        UserPersonSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserListing' }),
)

export type UserListing = v.InferOutput<typeof UserListingSchema>

export const UserPaymentServiceProviderReadSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The aliases of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description("The user's avatar."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      certificate_distinguished_name: v.pipe(
        v.string(),
        v.description('The distinguished name from the certificate used to identify this user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the user object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name for the provider.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description('The public nick name for the provider.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The providers's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      session_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The setting for the session timeout of the user in seconds.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description('The user sub-status. Can be: NONE'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the user object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserPaymentServiceProviderRead' }),
)

export type UserPaymentServiceProviderRead = v.InferOutput<
  typeof UserPaymentServiceProviderReadSchema
>

export const UserPersonReadSchema = v.pipe(
  v.partial(
    v.object({
      address_main: v.pipe(
        AddressSchema,
        v.description("The person's main address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      address_postal: v.pipe(
        AddressSchema,
        v.description("The person's postal address."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      alias: v.pipe(
        v.array(PointerSchema),
        v.description('The aliases of the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      avatar: v.pipe(
        AvatarSchema,
        v.description("The user's avatar."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      country_of_birth: v.pipe(
        v.string(),
        v.description(
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description("The timestamp of the person object's creation."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      daily_limit_without_confirmation_login: v.pipe(
        AmountSchema,
        v.description('The amount the user can pay in the session without asking for credentials.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      date_of_birth: v.pipe(
        v.string(),
        v.description("The person's date of birth. Accepts ISO8601 date formats."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      display_name: v.pipe(
        v.string(),
        v.description('The display name for the person.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      first_name: v.pipe(
        v.string(),
        v.description("The person's first name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      gender: v.pipe(
        v.string(),
        v.description("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the modified person object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      language: v.pipe(
        v.string(),
        v.description(
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      last_name: v.pipe(
        v.string(),
        v.description("The person's last name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      legal_name: v.pipe(
        v.string(),
        v.description("The person's legal name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      middle_name: v.pipe(
        v.string(),
        v.description("The person's middle name."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      nationality: v.pipe(
        v.string(),
        v.description("The person's nationality. Formatted as a SO 3166-1 alpha-2 country code."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      notification_filters: v.pipe(
        v.array(NotificationFilterSchema),
        v.description(
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      place_of_birth: v.pipe(
        v.string(),
        v.description("The person's place of birth."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_nick_name: v.pipe(
        v.string(),
        v.description('The public nick name for the person.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      public_uuid: v.pipe(
        v.string(),
        v.description("The person's public UUID."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      region: v.pipe(
        v.string(),
        v.description(
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      relations: v.pipe(
        v.array(RelationUserSchema),
        v.description('The relations for this user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      session_timeout: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The setting for the session timeout of the user in seconds.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description(
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      sub_status: v.pipe(
        v.string(),
        v.description(
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      tax_resident: v.pipe(
        v.array(TaxResidentSchema),
        v.description("The user's tax residence numbers for different countries."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description("The timestamp of the person object's last update."),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      version_terms_of_service: v.pipe(
        v.string(),
        v.description('The version of the terms of service accepted by the user.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserPersonRead' }),
)

export type UserPersonRead = v.InferOutput<typeof UserPersonReadSchema>

export const UserPersonUpdateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the modified person object.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserPersonUpdate' }),
)

export type UserPersonUpdate = v.InferOutput<typeof UserPersonUpdateSchema>

export const UserReadSchema = v.pipe(
  v.partial(
    v.object({
      UserApiKey: v.pipe(
        UserApiKeySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserCompany: v.pipe(
        UserCompanySchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPaymentServiceProvider: v.pipe(
        UserPaymentServiceProviderSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      UserPerson: v.pipe(
        UserPersonSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'UserRead' }),
)

export type UserRead = v.InferOutput<typeof UserReadSchema>

export const WhitelistSddListingSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddListing' }),
)

export type WhitelistSddListing = v.InferOutput<typeof WhitelistSddListingSchema>

export const WhitelistSddMonetaryAccountPayingListingSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddMonetaryAccountPayingListing' }),
)

export type WhitelistSddMonetaryAccountPayingListing = v.InferOutput<
  typeof WhitelistSddMonetaryAccountPayingListingSchema
>

export const WhitelistSddMonetaryAccountPayingReadSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddMonetaryAccountPayingRead' }),
)

export type WhitelistSddMonetaryAccountPayingRead = v.InferOutput<
  typeof WhitelistSddMonetaryAccountPayingReadSchema
>

export const WhitelistSddOneOffSchema = v.pipe(
  v.object({
    maximum_amount_per_month: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'The maximum amount of money that is allowed to be deducted based on the whitelist.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the monetary account of which you want to pay from.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    request_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the request for which you want to whitelist the originating SDD.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'WhitelistSddOneOff' }),
)

export type WhitelistSddOneOff = v.InferOutput<typeof WhitelistSddOneOffSchema>

export const WhitelistSddOneOffCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddOneOffCreate' }),
)

export type WhitelistSddOneOffCreate = v.InferOutput<typeof WhitelistSddOneOffCreateSchema>

export const WhitelistSddOneOffDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'WhitelistSddOneOffDelete' }),
)

export type WhitelistSddOneOffDelete = v.InferOutput<typeof WhitelistSddOneOffDeleteSchema>

export const WhitelistSddOneOffListingSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddOneOffListing' }),
)

export type WhitelistSddOneOffListing = v.InferOutput<typeof WhitelistSddOneOffListingSchema>

export const WhitelistSddOneOffReadSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddOneOffRead' }),
)

export type WhitelistSddOneOffRead = v.InferOutput<typeof WhitelistSddOneOffReadSchema>

export const WhitelistSddOneOffUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddOneOffUpdate' }),
)

export type WhitelistSddOneOffUpdate = v.InferOutput<typeof WhitelistSddOneOffUpdateSchema>

export const WhitelistSddReadSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddRead' }),
)

export type WhitelistSddRead = v.InferOutput<typeof WhitelistSddReadSchema>

export const WhitelistSddRecurringSchema = v.pipe(
  v.object({
    maximum_amount_per_month: v.optional(
      v.pipe(
        AmountSchema,
        v.description(
          'The maximum amount of money that is allowed to be deducted based on the whitelist.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the monetary account of which you want to pay from.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    request_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the request for which you want to whitelist the originating SDD.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'WhitelistSddRecurring' }),
)

export type WhitelistSddRecurring = v.InferOutput<typeof WhitelistSddRecurringSchema>

export const WhitelistSddRecurringCreateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddRecurringCreate' }),
)

export type WhitelistSddRecurringCreate = v.InferOutput<typeof WhitelistSddRecurringCreateSchema>

export const WhitelistSddRecurringDeleteSchema = v.pipe(
  v.object({}),
  v.metadata({ ref: 'WhitelistSddRecurringDelete' }),
)

export type WhitelistSddRecurringDelete = v.InferOutput<typeof WhitelistSddRecurringDeleteSchema>

export const WhitelistSddRecurringListingSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddRecurringListing' }),
)

export type WhitelistSddRecurringListing = v.InferOutput<typeof WhitelistSddRecurringListingSchema>

export const WhitelistSddRecurringReadSchema = v.pipe(
  v.partial(
    v.object({
      counterparty_alias: v.pipe(
        LabelMonetaryAccountSchema,
        v.description('The account to which payments will be paid.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      credit_scheme_identifier: v.pipe(
        v.string(),
        v.description('The credit scheme ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      mandate_identifier: v.pipe(
        v.string(),
        v.description('The mandate ID provided by the counterparty.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      maximum_amount_per_month: v.pipe(
        AmountSchema,
        v.description('The monthly maximum amount that can be deducted from the target account.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_incoming_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      monetary_account_paying_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        ),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the whitelist.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the SDD whitelist, can be CORE or B2B.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      user_alias_created: v.pipe(
        LabelUserSchema,
        v.description('The user who created the whitelist entry.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddRecurringRead' }),
)

export type WhitelistSddRecurringRead = v.InferOutput<typeof WhitelistSddRecurringReadSchema>

export const WhitelistSddRecurringUpdateSchema = v.pipe(
  v.partial(
    v.object({
      Id: v.pipe(
        BunqIdSchema,
        v.description('The id of the created item'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  ),
  v.metadata({ ref: 'WhitelistSddRecurringUpdate' }),
)

export type WhitelistSddRecurringUpdate = v.InferOutput<typeof WhitelistSddRecurringUpdateSchema>

export const CacheControlParamsSchema = resolver(v.string())
export const UserAgentParamsSchema = resolver(v.string())
export const XBunqAttachmentDescriptionParamsSchema = resolver(v.string())
export const XBunqClientAuthenticationParamsSchema = resolver(v.string())
export const XBunqClientRequestIdParamsSchema = resolver(v.string())
export const XBunqClientSignatureParamsSchema = resolver(v.string())
export const XBunqGeolocationParamsSchema = resolver(v.string())
export const XBunqLanguageParamsSchema = resolver(v.string())
export const XBunqRegionParamsSchema = resolver(v.string())

export const XBunqClientRequestIdHeaderSchema = resolver(v.string())
export const XBunqClientResponseIdHeaderSchema = resolver(v.string())
export const XBunqServerSignatureHeaderSchema = resolver(v.string())

export const GenericErrorResponse = {
  content: {
    'application/json': { schema: resolver(v.partial(v.object({ Error: ErrorSchema }))) },
  },
  description: 'This is how the error response looks like for 4XX response codes',
  headers: {
    'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
    'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
    'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
  },
}
