import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AttachmentMasterCardActionRefundSchema = type({
  'id?': type('number.integer').describe('The id of the attached Attachment.'),
})

export type AttachmentMasterCardActionRefund = typeof AttachmentMasterCardActionRefundSchema.infer

export const AdditionalInformationSchema = type({
  'attachment?': type(AttachmentMasterCardActionRefundSchema)
    .array()
    .describe('The Attachments to attach to the refund request.'),
  'category?': type('string').describe('The category of the refund, required for chargeback.'),
  'comment?': type('string').describe('Comment about the refund.'),
  'reason?': type('string').describe('The reason to refund, required for chargeback.'),
  'terms_and_conditions?': type('string').describe(
    'Proof that the user acknowledged the terms and conditions for chargebacks.',
  ),
})

export type AdditionalInformation = typeof AdditionalInformationSchema.infer

export const AddressSchema = type({
  'city?': type('string').describe('The city.'),
  'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
  'extra?': type('string').describe(
    'The apartment, building or other extra information for addresses.',
  ),
  'house_number?': type('string').describe('The house number.'),
  'is_user_address_updated?': type('boolean').describe(
    'To show whether user created or updated her address for app event listing.',
  ),
  'mailbox_name?': type('string').describe(
    'The name on the mailbox (only used for Postal addresses).',
  ),
  'po_box?': type('string').describe('The PO box.'),
  'postal_code?': type('string').describe('The postal code.'),
  'province?': type('string').describe('The province according to local standard.'),
  'street?': type('string').describe('The street.'),
})

export type Address = typeof AddressSchema.infer

export const AmountSchema = type({
  'currency?': type('string').describe(
    'The currency of the amount. It is an ISO 4217 formatted currency code.',
  ),
  'value?': type('string').describe('The amount formatted to two decimal places.'),
})

export type Amount = typeof AmountSchema.infer

export const AttachmentUrlSchema = type({
  'type?': type('string').describe('The file type of attachment.'),
  'url?': type('string').describe('The URL where the attachment can be downloaded.'),
})

export type AttachmentUrl = typeof AttachmentUrlSchema.infer

export const AttachmentSchema = type({
  'content_type?': type('string').describe("The content type of the attachment's file."),
  'description?': type('string').describe('The description of the attachment.'),
  'urls?': type(AttachmentUrlSchema).array().describe('The URLs where the file can be downloaded.'),
})

export type Attachment = typeof AttachmentSchema.infer

export const AttachmentConversationContentListingSchema = type({})

export type AttachmentConversationContentListing =
  typeof AttachmentConversationContentListingSchema.infer

export const AttachmentMonetaryAccountSchema = type({})

export type AttachmentMonetaryAccount = typeof AttachmentMonetaryAccountSchema.infer

export const AttachmentMonetaryAccountContentListingSchema = type({})

export type AttachmentMonetaryAccountContentListing =
  typeof AttachmentMonetaryAccountContentListingSchema.infer

export const AttachmentMonetaryAccountCreateSchema = type({
  'id?': type('number.integer').describe('The ID of the attachment created.'),
})

export type AttachmentMonetaryAccountCreate = typeof AttachmentMonetaryAccountCreateSchema.infer

export const AttachmentMonetaryAccountPaymentSchema = type({
  'id?': type('number.integer').describe('The id of the attached Attachment.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount this Attachment is attached from.',
  ),
})

export type AttachmentMonetaryAccountPayment = typeof AttachmentMonetaryAccountPaymentSchema.infer

export const AttachmentPublicSchema = type({})

export type AttachmentPublic = typeof AttachmentPublicSchema.infer

export const AttachmentPublicContentListingSchema = type({})

export type AttachmentPublicContentListing = typeof AttachmentPublicContentListingSchema.infer

export const BunqIdSchema = type({
  'id?': type('number.integer').describe('An integer ID of an object. Unique per object type.'),
})

export type BunqId = typeof BunqIdSchema.infer

export const AttachmentPublicCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type AttachmentPublicCreate = typeof AttachmentPublicCreateSchema.infer

export const AttachmentPublicReadSchema = type({
  'attachment?': AttachmentSchema.describe('The attachment.'),
  'created?': type('string').describe("The timestamp of the attachment's creation."),
  'updated?': type('string').describe("The timestamp of the attachment's last update."),
  'uuid?': type('string').describe('The UUID of the attachment.'),
})

export type AttachmentPublicRead = typeof AttachmentPublicReadSchema.infer

export const AttachmentUserContentListingSchema = type({})

export type AttachmentUserContentListing = typeof AttachmentUserContentListingSchema.infer

export const AttachmentUserReadSchema = type({
  'attachment?': AttachmentSchema.describe('The attachment.'),
  'created?': type('string').describe("The timestamp of the attachment's creation."),
  'id?': type('number.integer').describe('The id of the attachment.'),
  'updated?': type('string').describe("The timestamp of the attachment's last update."),
})

export type AttachmentUserRead = typeof AttachmentUserReadSchema.infer

export const ImageSchema = type({
  'attachment_public_uuid?': type('string').describe(
    'The public UUID of the public attachment containing the image.',
  ),
  'content_type?': type('string').describe('The content-type as a MIME filetype.'),
  'height?': type('number.integer').describe('The image height in pixels.'),
  'width?': type('number.integer').describe('The image width in pixels.'),
})

export type Image = typeof ImageSchema.infer

export const AvatarSchema = type({
  'anchor_uuid?': type('string').describe('The public UUID of object this avatar is anchored to.'),
  'image?': type(ImageSchema).array().describe('The actual image information of this avatar.'),
  'style?': type('string').describe('The style (if applicable) for this Avatar.'),
  'uuid?': type('string').describe('The public UUID of the avatar.'),
})

export type Avatar = typeof AvatarSchema.infer

export const AvatarCreateSchema = type({
  'uuid?': type('string').describe('The UUID of the created avatar.'),
})

export type AvatarCreate = typeof AvatarCreateSchema.infer

export const AvatarReadSchema = type({
  'image?': type(ImageSchema).array().describe('The content type of the image.'),
  'uuid?': type('string').describe('The UUID of the created avatar.'),
})

export type AvatarRead = typeof AvatarReadSchema.infer

export const PointerSchema = type({
  'name?': type('string').describe('The alias name.'),
  'service?': type('string').describe(
    'The pointer service. Only required for external counterparties.',
  ),
  'type?': type('string').describe('The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.'),
  'value?': type('string').describe('The alias value.'),
})

export type Pointer = typeof PointerSchema.infer

export const LabelUserSchema = type({
  'avatar?': AvatarSchema.describe('The current avatar of the user.'),
  'country?': type('string').describe('The country of the user. 000 stands for "unknown"'),
  'display_name?': type('string').describe(
    'The name to be displayed for this user, as it was given on the request.',
  ),
  'public_nick_name?': type('string').describe('The current nickname of the user.'),
  'uuid?': type('string').describe('The public UUID of the label-user.'),
})

export type LabelUser = typeof LabelUserSchema.infer

export const LabelMonetaryAccountSchema = type({
  'avatar?': AvatarSchema.describe('The avatar of the monetary account.'),
  'bunq_me?': PointerSchema.describe('Bunq.me pointer with type and value.'),
  'country?': type('string').describe(
    'The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.',
  ),
  'display_name?': type('string').describe('The name to display with this monetary account.'),
  'iban?': type('string').describe('The IBAN of the monetary account.'),
  'is_light?': type('boolean').describe('Whether or not the monetary account is light.'),
  'label_user?': LabelUserSchema.describe('The user this monetary account belongs to.'),
  'merchant_category_code?': type('string').describe('The merchant category code.'),
  'swift_account_number?': type('string').describe(
    'The account number used for a SWIFT payment. May or may not be an IBAN.',
  ),
  'swift_bic?': type('string').describe('The BIC used for a SWIFT payment.'),
  'transferwise_account_number?': type('string').describe(
    'The account number used for a Transferwise payment. May or may not be an IBAN.',
  ),
  'transferwise_bank_code?': type('string').describe(
    'The bank code used for a Transferwise payment. May or may not be a BIC.',
  ),
})

export type LabelMonetaryAccount = typeof LabelMonetaryAccountSchema.infer

export const BankSwitchServiceNetherlandsIncomingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary of this switch service.',
  ),
  'attachment?': AttachmentSchema.describe(
    'Reference to the bank transfer form for this switch-service.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    "The IBAN alias that's displayed for this switch service.",
  ),
  'status?': type('string').describe('The status of the switch service.'),
  'sub_status?': type('string').describe('The sub status of the switch service.'),
  'time_end?': type('string').describe('The timestamp when the switch service ends.'),
  'time_start_actual?': type('string').describe(
    'The timestamp when the switch service actually starts.',
  ),
  'time_start_desired?': type('string').describe(
    'The timestamp when the switch service desired to be start.',
  ),
  'user_alias?': LabelUserSchema.describe('The label of the user creator of this switch service.'),
})

export type BankSwitchServiceNetherlandsIncoming =
  typeof BankSwitchServiceNetherlandsIncomingSchema.infer

export const GeolocationSchema = type({
  'altitude?': type('number.integer').describe('The altitude for a geolocation restriction.'),
  'latitude?': type('number.integer').describe('The latitude for a geolocation restriction.'),
  'longitude?': type('number.integer').describe('The longitude for a geolocation restriction.'),
  'radius?': type('number.integer').describe('The radius for a geolocation restriction.'),
})

export type Geolocation = typeof GeolocationSchema.infer

export const ErrorSchema = type(
  type({
    'error_description?': type('string').describe('The error description in English.'),
    'error_description_translated?': type('string').describe(
      "The error description translated to the user's language.",
    ),
  }),
).array()

export type Error = typeof ErrorSchema.infer

export const RequestInquiryReferenceSchema = type({
  'id?': type('number.integer').describe('The id of the request inquiry (batch).'),
  'type?': type('string').describe(
    'The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.',
  ),
})

export type RequestInquiryReference = typeof RequestInquiryReferenceSchema.infer

export const PaymentSchema = scope({
  AddressSchema: AddressSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AmountSchema: AmountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  ErrorSchema: ErrorSchema,
  PaymentSchema: {
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
  },
}).export().PaymentSchema

export type Payment = typeof PaymentSchema.infer

export const PaymentAutoAllocateInstanceSchema = scope({
  AddressSchema: AddressSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AmountSchema: AmountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  ErrorSchema: ErrorSchema,
  PaymentSchema: {
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
  },
}).export().PaymentAutoAllocateInstanceSchema

export type PaymentAutoAllocateInstance = typeof PaymentAutoAllocateInstanceSchema.infer

export const PaymentBatchSchema = scope({
  AddressSchema: AddressSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AmountSchema: AmountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  ErrorSchema: ErrorSchema,
  PaymentSchema: {
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
  },
}).export().PaymentBatchSchema

export type PaymentBatch = typeof PaymentBatchSchema.infer

export const PaymentBatchAnchoredPaymentSchema = scope({
  AddressSchema: AddressSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AmountSchema: AmountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  ErrorSchema: ErrorSchema,
  PaymentSchema: {
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
  },
}).export().PaymentBatchAnchoredPaymentSchema

export type PaymentBatchAnchoredPayment = typeof PaymentBatchAnchoredPaymentSchema.infer

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = type({
  'bank_switch_service?': BankSwitchServiceNetherlandsIncomingSchema.describe(
    'The bank switch service details.',
  ),
  'payment?': PaymentSchema.describe('The payment made using bank switch service.'),
})

export type BankSwitchServiceNetherlandsIncomingPayment =
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema.infer

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = type({
  'bank_switch_service?': BankSwitchServiceNetherlandsIncomingSchema.describe(
    'The bank switch service details.',
  ),
  'payment?': PaymentSchema.describe('The payment made using bank switch service.'),
})

export type BankSwitchServiceNetherlandsIncomingPaymentRead =
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema.infer

export const BillingContractSubscriptionSchema = type({
  'contract_date_end?': type('string').describe(
    'The date until when the billing contract is valid.',
  ),
  'contract_date_start?': type('string').describe(
    'The date from when the billing contract is valid.',
  ),
  'contract_version?': type('number.integer').describe('The version of the billing contract.'),
  'created?': type('string').describe('The timestamp when the billing contract was made.'),
  'id?': type('number.integer').describe('The id of the billing contract.'),
  'status?': type('string').describe('The subscription status.'),
  'sub_status?': type('string').describe('The subscription substatus.'),
  'subscription_type?': type('string').describe(
    'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
  ),
  'subscription_type_downgrade?': type('string').describe(
    'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
  ),
  'updated?': type('string').describe('The timestamp when the billing contract was last updated.'),
})

export type BillingContractSubscription = typeof BillingContractSubscriptionSchema.infer

export const BillingContractSubscriptionListingSchema = type({
  'contract_date_end?': type('string').describe(
    'The date until when the billing contract is valid.',
  ),
  'contract_date_start?': type('string').describe(
    'The date from when the billing contract is valid.',
  ),
  'contract_version?': type('number.integer').describe('The version of the billing contract.'),
  'created?': type('string').describe('The timestamp when the billing contract was made.'),
  'id?': type('number.integer').describe('The id of the billing contract.'),
  'status?': type('string').describe('The subscription status.'),
  'sub_status?': type('string').describe('The subscription substatus.'),
  'subscription_type?': type('string').describe(
    'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
  ),
  'subscription_type_downgrade?': type('string').describe(
    'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
  ),
  'updated?': type('string').describe('The timestamp when the billing contract was last updated.'),
})

export type BillingContractSubscriptionListing =
  typeof BillingContractSubscriptionListingSchema.infer

export const BirdeePortfolioAllocationSchema = type({
  'amount?': type('string').describe(
    'Monetary amount of the financial instrument in the portfolio.',
  ),
  'instrument_asset_class?': type('string').describe('Asset Class of the instrument.'),
  'instrument_asset_class_name?': type('string').describe('Name of the asset class.'),
  'instrument_currency?': type('string').describe('Currency of the instrument.'),
  'instrument_isin?': type('string').describe('ISIN code of the instrument.'),
  'instrument_key_information_document_uri?': type('string').describe(
    'Key Information Document of the instrument.',
  ),
  'instrument_name?': type('string').describe('Name of the instrument.'),
  'instrument_region_name?': type('string').describe(
    'Name of the geographical region covered by the instrument',
  ),
  'price?': type('string').describe('Unit price of the financial instrument.'),
  'quantity?': type('string').describe('Quantity of the financial instrument in the portfolio.'),
  'weight?': type('string').describe('Weight of the financial instrument in the model portfolio.'),
})

export type BirdeePortfolioAllocation = typeof BirdeePortfolioAllocationSchema.infer

export const BirdeeInvestmentPortfolioBalanceSchema = type({
  'amount_available?': AmountSchema.describe(
    'The current valuation of the portfolio, minus any amount pending withdrawal.',
  ),
  'amount_deposit_pending?': AmountSchema.describe(
    "The amount that's sent to Birdee, but pending investment on the portfolio.",
  ),
  'amount_deposit_total?': AmountSchema.describe('The total amount deposited.'),
  'amount_fee_total?': AmountSchema.describe('The total fee amount.'),
  'amount_profit?': AmountSchema.describe(
    'The difference between the netto deposited amount and the current valuation.',
  ),
  'amount_withdrawal_pending?': AmountSchema.describe(
    "The amount that's sent to Birdee, but pending withdrawal.",
  ),
  'amount_withdrawal_total?': AmountSchema.describe('The total amount withdrawn.'),
})

export type BirdeeInvestmentPortfolioBalance = typeof BirdeeInvestmentPortfolioBalanceSchema.infer

export const BirdeeInvestmentPortfolioGoalSchema = type({
  'amount_target?': AmountSchema.describe('The investment goal amount.'),
  'time_end?': type('string').describe('The investment goal end time.'),
})

export type BirdeeInvestmentPortfolioGoal = typeof BirdeeInvestmentPortfolioGoalSchema.infer

export const BirdeeInvestmentPortfolioSchema = type({
  'allocations?': type(BirdeePortfolioAllocationSchema)
    .array()
    .describe('The allocations of the investment portfolio.'),
  'balance?': BirdeeInvestmentPortfolioBalanceSchema.describe('The investment portfolio balance.'),
  'goal?': BirdeeInvestmentPortfolioGoalSchema.describe('The investment goal.'),
  'investment_theme?': type('string').describe('The investment theme.'),
  'name?': type('string').describe('The name associated with the investment portfolio.'),
  'number_of_strategy_change_annual_maximum?': type('number.integer').describe(
    'Maximum number of strategy changes in a year.',
  ),
  'number_of_strategy_change_annual_used?': type('number.integer').describe(
    'Maximum number of strategy changes used.',
  ),
  'risk_profile_type?': type('string').describe(
    'The type of risk profile associated with the portfolio.',
  ),
  'status?': type('string').describe('Status of the portfolio.'),
})

export type BirdeeInvestmentPortfolio = typeof BirdeeInvestmentPortfolioSchema.infer

export const BunqMeFundraiserProfileSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'attachment?': AttachmentPublicSchema.describe(
    'The attachment attached to the fundraiser profile.',
  ),
  'color?': type('string').describe(
    'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
  ),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'description?': type('string').describe('The description of the bunq.me fundraiser profile.'),
  'invite_profile_name?': type('string').describe(
    'Provided if the user has enabled their invite link.',
  ),
  'pointer?': PointerSchema.describe(
    'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
  ),
})

export type BunqMeFundraiserProfile = typeof BunqMeFundraiserProfileSchema.infer

export const BunqMeFundraiserProfileUserListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'attachment?': AttachmentPublicSchema.describe(
    'The attachment used for the background of the bunq.me fundraiser profile.',
  ),
  'color?': type('string').describe(
    'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
  ),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'description?': type('string').describe('The description of the bunq.me fundraiser profile.'),
  'monetary_account_id?': type('number.integer').describe(
    'Id of the monetary account on which you want to receive bunq.me payments.',
  ),
  'owner_user_id?': type('number.integer').describe('Id of the user owning the profile.'),
  'pointer?': PointerSchema.describe(
    'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
  ),
})

export type BunqMeFundraiserProfileUserListing =
  typeof BunqMeFundraiserProfileUserListingSchema.infer

export const BunqMeFundraiserProfileUserReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'attachment?': AttachmentPublicSchema.describe(
    'The attachment used for the background of the bunq.me fundraiser profile.',
  ),
  'color?': type('string').describe(
    'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
  ),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'description?': type('string').describe('The description of the bunq.me fundraiser profile.'),
  'monetary_account_id?': type('number.integer').describe(
    'Id of the monetary account on which you want to receive bunq.me payments.',
  ),
  'owner_user_id?': type('number.integer').describe('Id of the user owning the profile.'),
  'pointer?': PointerSchema.describe(
    'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
  ),
})

export type BunqMeFundraiserProfileUserRead = typeof BunqMeFundraiserProfileUserReadSchema.infer

export const BunqMeFundraiserResultSchema = type({
  'bunqme_fundraiser_profile?': BunqMeFundraiserProfileSchema.describe(
    'The bunq.me fundraiser profile.',
  ),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'id?': type('number.integer').describe('The id of the bunq.me.'),
  'payments?': type(PaymentSchema)
    .array()
    .describe('The list of payments, paid to the bunq.me fundraiser profile.'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
})

export type BunqMeFundraiserResult = typeof BunqMeFundraiserResultSchema.infer

export const BunqMeFundraiserResultReadSchema = type({
  'bunqme_fundraiser_profile?': BunqMeFundraiserProfileSchema.describe(
    'The bunq.me fundraiser profile.',
  ),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'id?': type('number.integer').describe('The id of the bunq.me.'),
  'payments?': type(PaymentSchema)
    .array()
    .describe('The list of payments, paid to the bunq.me fundraiser profile.'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
})

export type BunqMeFundraiserResultRead = typeof BunqMeFundraiserResultReadSchema.infer

export const BunqMeMerchantAvailableSchema = type({
  'available?': type('boolean').describe('Whether or not the merchant is available for the user.'),
  'merchant_type?': type('string').describe('A merchant type supported by bunq.me.'),
})

export type BunqMeMerchantAvailable = typeof BunqMeMerchantAvailableSchema.infer

export const BunqMeTabEntrySchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'description?': type('string').describe(
    'The description for the bunq.me. Maximum 9000 characters.',
  ),
  'invite_profile_name?': type('string').describe(
    'Provided if the user has enabled their invite link.',
  ),
  'merchant_available?': type(BunqMeMerchantAvailableSchema)
    .array()
    .describe('List of available merchants.'),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
  ),
  'uuid?': type('string').describe('The uuid of the bunq.me.'),
})

export type BunqMeTabEntry = typeof BunqMeTabEntrySchema.infer

export const BunqMeTabSchema = type({
  bunqme_tab_entry: BunqMeTabEntrySchema.describe(
    'The bunq.me entry containing the payment information.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
  ),
})

export type BunqMeTab = typeof BunqMeTabSchema.infer

export const BunqMeTabCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created bunq.me.'),
})

export type BunqMeTabCreate = typeof BunqMeTabCreateSchema.infer

export const BunqMeTabResultInquirySchema = type({
  'bunq_me_tab_id?': type('number.integer').describe(
    'The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.',
  ),
  'payment?': PaymentSchema.describe('The payment made for the Tab.'),
})

export type BunqMeTabResultInquiry = typeof BunqMeTabResultInquirySchema.infer

export const BunqMeTabListingSchema = type({
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
  ),
  'bunqme_tab_entries?': type(BunqMeTabEntrySchema)
    .array()
    .describe('The bunq.me tab entries attached to this bunq.me Tab.'),
  'bunqme_tab_entry?': BunqMeTabEntrySchema.describe(
    'The bunq.me entry containing the payment information.',
  ),
  'bunqme_tab_share_url?': type('string').describe('The url that points to the bunq.me page.'),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'id?': type('number.integer').describe('The id of the created bunq.me.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the bunq.me was sent from.',
  ),
  'result_inquiries?': type(BunqMeTabResultInquirySchema)
    .array()
    .describe('The list of bunq.me result Inquiries successfully made and paid.'),
  'status?': type('string').describe(
    'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the bunq.me expired or will expire.',
  ),
  'type?': type('string').describe('The type of the bunq.me Tab. Should be BUNQ_ME'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
})

export type BunqMeTabListing = typeof BunqMeTabListingSchema.infer

export const BunqMeTabReadSchema = type({
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
  ),
  'bunqme_tab_entries?': type(BunqMeTabEntrySchema)
    .array()
    .describe('The bunq.me tab entries attached to this bunq.me Tab.'),
  'bunqme_tab_entry?': BunqMeTabEntrySchema.describe(
    'The bunq.me entry containing the payment information.',
  ),
  'bunqme_tab_share_url?': type('string').describe('The url that points to the bunq.me page.'),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'id?': type('number.integer').describe('The id of the created bunq.me.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the bunq.me was sent from.',
  ),
  'result_inquiries?': type(BunqMeTabResultInquirySchema)
    .array()
    .describe('The list of bunq.me result Inquiries successfully made and paid.'),
  'status?': type('string').describe(
    'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the bunq.me expired or will expire.',
  ),
  'type?': type('string').describe('The type of the bunq.me Tab. Should be BUNQ_ME'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
})

export type BunqMeTabRead = typeof BunqMeTabReadSchema.infer

export const BunqMeTabResultResponseSchema = type({
  'payment?': PaymentSchema.describe('The payment made for the bunq.me tab.'),
})

export type BunqMeTabResultResponse = typeof BunqMeTabResultResponseSchema.infer

export const BunqMeTabResultResponseReadSchema = type({
  'payment?': PaymentSchema.describe('The payment made for the bunq.me tab.'),
})

export type BunqMeTabResultResponseRead = typeof BunqMeTabResultResponseReadSchema.infer

export const BunqMeTabUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type BunqMeTabUpdate = typeof BunqMeTabUpdateSchema.infer

export const CardCountryPermissionSchema = type({
  'country?': type('string').describe('The country to allow transactions in (e.g. NL, DE).'),
  'expiry_time?': type('string').describe('Expiry time of this rule.'),
  'id?': type('number.integer').describe('The id of the card country permission entry.'),
})

export type CardCountryPermission = typeof CardCountryPermissionSchema.infer

export const CardPinAssignmentSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'The ID of the monetary account to assign to this pin for the card.',
  ),
  'pin_code?': type('string').describe('The 4 digit PIN to be assigned to this account.'),
  'routing_type?': type('string').describe('Routing type. Can be MANUAL or AUTOMATIC'),
  'type?': type('string').describe('PIN type. Can be PRIMARY, SECONDARY or TERTIARY'),
})

export type CardPinAssignment = typeof CardPinAssignmentSchema.infer

export const CardPrimaryAccountNumberSchema = type({
  'description?': type('string').describe('The description for this PAN.'),
  'four_digit?': type('string').describe('The last four digits of the PAN.'),
  'id?': type('number.integer').describe('The ID for this Virtual PAN.'),
  'monetary_account_id?': type('number.integer').describe(
    'The ID of the monetary account to assign to this PAN, only for Online Cards.',
  ),
  'status?': type('string').describe('The status for this PAN, only for Online Cards.'),
  'uuid?': type('string').describe('The UUID for this Virtual PAN.'),
})

export type CardPrimaryAccountNumber = typeof CardPrimaryAccountNumberSchema.infer

export const CardSchema = type({
  'activation_code?': type('string').describe(
    'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
  ),
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'order_status?': type('string').describe(
    'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
  ),
  'pin_code?': type('string').describe(
    'The plaintext pin code. Requests require encryption to be enabled.',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
    .array()
    .describe('Array of PANs and their attributes.'),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
  ),
})

export type Card = typeof CardSchema.infer

export const CardBatchEntrySchema = type({
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  id: type('number.integer').describe('The ID of the card that needs to be updated.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
  ),
})

export type CardBatchEntry = typeof CardBatchEntrySchema.infer

export const CardBatchSchema = type({
  cards: type(CardBatchEntrySchema).array().describe('The cards that need to be updated.'),
})

export type CardBatch = typeof CardBatchSchema.infer

export const CardBatchCreateSchema = type({
  'updated_card_ids?': type(BunqIdSchema)
    .array()
    .describe('The ids of the cards that have been updated.'),
})

export type CardBatchCreate = typeof CardBatchCreateSchema.infer

export const CardBatchReplaceEntrySchema = type({
  id: type('number.integer').describe('The ID of the card that needs to be replaced.'),
  'name_on_card?': type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'second_line?': type('string').describe('The second line on the card.'),
})

export type CardBatchReplaceEntry = typeof CardBatchReplaceEntrySchema.infer

export const CardBatchReplaceSchema = type({
  cards: type(CardBatchReplaceEntrySchema).array().describe('The cards that need to be replaced.'),
})

export type CardBatchReplace = typeof CardBatchReplaceSchema.infer

export const CardBatchReplaceCreateSchema = type({
  'updated_card_ids?': type(BunqIdSchema)
    .array()
    .describe('The ids of the cards that have been replaced.'),
})

export type CardBatchReplaceCreate = typeof CardBatchReplaceCreateSchema.infer

export const CardCreditSchema = type({
  'alias?': PointerSchema.describe(
    'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
  ),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  name_on_card: type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'order_status?': type('string').describe(
    'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name that can be put on the card.",
  ),
  product_type: type('string').describe('The product type of the card to order.'),
  second_line: type('string').describe(
    'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
  ),
  type: type('string').describe('The type of card to order. Can be MASTERCARD.'),
})

export type CardCredit = typeof CardCreditSchema.infer

export const CardCreditCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardCreditCreate = typeof CardCreditCreateSchema.infer

export const CardDebitSchema = type({
  'alias?': PointerSchema.describe(
    'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
  ),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  name_on_card: type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'order_status?': type('string').describe(
    'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name that can be put on the card.",
  ),
  product_type: type('string').describe('The product type of the card to order.'),
  second_line: type('string').describe(
    'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
  ),
  type: type('string').describe('The type of card to order. Can be MAESTRO or MASTERCARD.'),
})

export type CardDebit = typeof CardDebitSchema.infer

export const CardDebitCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardDebitCreate = typeof CardDebitCreateSchema.infer

export const CardGeneratedCvc2Schema = type({
  'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
})

export type CardGeneratedCvc2 = typeof CardGeneratedCvc2Schema.infer

export const CardGeneratedCvc2CreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardGeneratedCvc2Create = typeof CardGeneratedCvc2CreateSchema.infer

export const CardGeneratedCvc2ListingSchema = type({
  'created?': type('string').describe("The timestamp of the cvc code's creation."),
  'cvc2?': type('string').describe('The cvc2 code.'),
  'expiry_time?': type('string').describe('Expiry time of the cvc2.'),
  'id?': type('number.integer').describe('The id of the cvc code.'),
  'status?': type('string').describe(
    'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
  ),
  'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
  'updated?': type('string').describe("The timestamp of the cvc code's last update."),
})

export type CardGeneratedCvc2Listing = typeof CardGeneratedCvc2ListingSchema.infer

export const CardGeneratedCvc2ReadSchema = type({
  'created?': type('string').describe("The timestamp of the cvc code's creation."),
  'cvc2?': type('string').describe('The cvc2 code.'),
  'expiry_time?': type('string').describe('Expiry time of the cvc2.'),
  'id?': type('number.integer').describe('The id of the cvc code.'),
  'status?': type('string').describe(
    'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
  ),
  'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
  'updated?': type('string').describe("The timestamp of the cvc code's last update."),
})

export type CardGeneratedCvc2Read = typeof CardGeneratedCvc2ReadSchema.infer

export const CardGeneratedCvc2UpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardGeneratedCvc2Update = typeof CardGeneratedCvc2UpdateSchema.infer

export const CardListingSchema = type({
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'card_shipment_tracking_url?': type('string').describe(
    'A tracking link provided by our shipment provider.',
  ),
  'country?': type('string').describe(
    'The country that is domestic to the card. Defaults to country of residence of user.',
  ),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'created?': type('string').describe("The timestamp of the card's creation."),
  'expiry_date?': type('string').describe('Expiry date of the card.'),
  'id?': type('number.integer').describe('The id of the card.'),
  'label_monetary_account_current?': LabelMonetaryAccountSchema.describe(
    'The monetary account that this card is currently linked to and the label user viewing it.',
  ),
  'label_monetary_account_ordered?': LabelMonetaryAccountSchema.describe(
    'The monetary account this card was ordered on and the label user that owns the card.',
  ),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'name_on_card?': type('string').describe("The user's name on the card."),
  'order_status?': type('string').describe(
    'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
  ),
  'payment_account_reference?': type('string').describe(
    'The payment account reference number associated with the card.',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
    .array()
    .describe('Array of PANs and their attributes.'),
  'public_uuid?': type('string').describe('The public UUID of the card.'),
  'second_line?': type('string').describe('The second line of text on the card'),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
  ),
  'sub_status?': type('string').describe('The sub-status of the card. Can be NONE or REPLACED.'),
  'sub_type?': type('string').describe('The sub-type of the card.'),
  'type?': type('string').describe('The type of the card. Can be MAESTRO, MASTERCARD.'),
  'updated?': type('string').describe("The timestamp of the card's last update."),
  'user_id?': type('number.integer').describe('ID of the user who is owner of the card.'),
})

export type CardListing = typeof CardListingSchema.infer

export const CardNameListingSchema = type({
  'possible_card_name_array?': type('string[]').describe(
    "All possible variations (of suitable length) of user's legal name for the debit card.",
  ),
})

export type CardNameListing = typeof CardNameListingSchema.infer

export const CardReadSchema = type({
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'card_shipment_tracking_url?': type('string').describe(
    'A tracking link provided by our shipment provider.',
  ),
  'country?': type('string').describe(
    'The country that is domestic to the card. Defaults to country of residence of user.',
  ),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'created?': type('string').describe("The timestamp of the card's creation."),
  'expiry_date?': type('string').describe('Expiry date of the card.'),
  'id?': type('number.integer').describe('The id of the card.'),
  'label_monetary_account_current?': LabelMonetaryAccountSchema.describe(
    'The monetary account that this card is currently linked to and the label user viewing it.',
  ),
  'label_monetary_account_ordered?': LabelMonetaryAccountSchema.describe(
    'The monetary account this card was ordered on and the label user that owns the card.',
  ),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'name_on_card?': type('string').describe("The user's name on the card."),
  'order_status?': type('string').describe(
    'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
  ),
  'payment_account_reference?': type('string').describe(
    'The payment account reference number associated with the card.',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
    .array()
    .describe('Array of PANs and their attributes.'),
  'public_uuid?': type('string').describe('The public UUID of the card.'),
  'second_line?': type('string').describe('The second line of text on the card'),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
  ),
  'sub_status?': type('string').describe('The sub-status of the card. Can be NONE or REPLACED.'),
  'sub_type?': type('string').describe('The sub-type of the card.'),
  'type?': type('string').describe('The type of the card. Can be MAESTRO, MASTERCARD.'),
  'updated?': type('string').describe("The timestamp of the card's last update."),
  'user_id?': type('number.integer').describe('ID of the user who is owner of the card.'),
})

export type CardRead = typeof CardReadSchema.infer

export const CardReplaceSchema = type({
  'name_on_card?': type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name that can be put on the card.",
  ),
  'second_line?': type('string').describe('The second line on the card.'),
})

export type CardReplace = typeof CardReplaceSchema.infer

export const CardReplaceCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardReplaceCreate = typeof CardReplaceCreateSchema.infer

export const CardUpdateSchema = type({ 'Id?': BunqIdSchema.describe('The id of the created item') })

export type CardUpdate = typeof CardUpdateSchema.infer

export const CertificateSchema = type({
  'certificate?': type('string').describe('A single certificate in the chain in .PEM format.'),
})

export type Certificate = typeof CertificateSchema.infer

export const CertificatePinnedSchema = type({
  certificate_chain: type(CertificateSchema)
    .array()
    .describe('The certificate chain in .PEM format.'),
})

export type CertificatePinned = typeof CertificatePinnedSchema.infer

export const CertificatePinnedCreateSchema = type({
  'id?': type('number.integer').describe('The id generated for the pinned certificate chain.'),
})

export type CertificatePinnedCreate = typeof CertificatePinnedCreateSchema.infer

export const CertificatePinnedDeleteSchema = type({})

export type CertificatePinnedDelete = typeof CertificatePinnedDeleteSchema.infer

export const CertificatePinnedListingSchema = type({
  'certificate_chain?': type('string').describe(
    'The certificate chain in .PEM format. Certificates are glued with newline characters.',
  ),
  'id?': type('number.integer').describe('The id generated for the pinned certificate chain.'),
})

export type CertificatePinnedListing = typeof CertificatePinnedListingSchema.infer

export const CertificatePinnedReadSchema = type({
  'certificate_chain?': type('string').describe(
    'The certificate chain in .PEM format. Certificates are glued with newline characters.',
  ),
  'id?': type('number.integer').describe('The id generated for the pinned certificate chain.'),
})

export type CertificatePinnedRead = typeof CertificatePinnedReadSchema.infer

export const CoOwnerSchema = type({
  'alias?': LabelUserSchema.describe('The Alias of the co-owner.'),
  'status?': type('string').describe('Can be: ACCEPTED, REJECTED, PENDING or REVOKED'),
})

export type CoOwner = typeof CoOwnerSchema.infer

export const UboSchema = type({
  'date_of_birth?': type('string').describe('The date of birth of the ultimate beneficiary owner.'),
  'name?': type('string').describe('The name of the ultimate beneficiary owner.'),
  'nationality?': type('string').describe('The nationality of the ultimate beneficiary owner.'),
})

export type Ubo = typeof UboSchema.infer

export const CompanyVatNumberSchema = type({
  'country?': type('string').describe('The country of the VAT identification number.'),
  'value?': type('string').describe('The VAT identification number number.'),
})

export type CompanyVatNumber = typeof CompanyVatNumberSchema.infer

export const CompanySchema = type({
  address_main: AddressSchema.describe("The company's main address."),
  address_postal: AddressSchema.describe("The company's postal address."),
  'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  country: type('string').describe('The country where the company is registered.'),
  legal_form: type('string').describe("The company's legal form."),
  name: type('string').describe('The company name.'),
  'signup_track_type?': type('string').describe('The type of signup track the user is following.'),
  subscription_type: type('string').describe('The subscription type for the company.'),
  'ubo?': type(UboSchema)
    .array()
    .describe(
      "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
    ),
  'vat_number?': CompanyVatNumberSchema.describe('All the vat numbers of the company'),
})

export type Company = typeof CompanySchema.infer

export const CompanyCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CompanyCreate = typeof CompanyCreateSchema.infer

export const CustomerSchema = type({
  'billing_account_id?': type('string').describe("The primary billing account account's id."),
  'created?': type('string').describe("The timestamp of the customer object's creation."),
  'id?': type('number.integer').describe('The id of the customer.'),
  'invoice_notification_preference?': type('string').describe(
    'The preferred notification type for invoices.',
  ),
  'updated?': type('string').describe("The timestamp of the customer object's last update."),
})

export type Customer = typeof CustomerSchema.infer

export const CustomerLimitSchema = type({
  'limit_amount_monthly?': AmountSchema.describe(
    'The maximum amount a user is allowed to spend in a month.',
  ),
  'limit_card_debit_maestro?': type('number.integer').describe('The limit of Maestro cards.'),
  'limit_card_debit_mastercard?': type('number.integer').describe('The limit of MasterCard cards.'),
  'limit_card_debit_wildcard?': type('number.integer').describe(
    'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_card_replacement?': type('number.integer').describe(
    'The limit of free replacement cards.',
  ),
  'limit_card_wildcard?': type('number.integer').describe(
    'The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_monetary_account?': type('number.integer').describe('The limit of monetary accounts.'),
  'limit_monetary_account_remaining?': type('number.integer').describe(
    'The amount of additional monetary accounts you can create.',
  ),
  'spent_amount_monthly?': AmountSchema.describe(
    'The amount the user has spent in the last month.',
  ),
})

export type CustomerLimit = typeof CustomerLimitSchema.infer

export const NotificationFilterSchema = type({
  'category?': type('string').describe(
    'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
  ),
  'notification_delivery_method?': type('string').describe(
    'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
  ),
  'notification_target?': type('string').describe(
    'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
  ),
})

export type NotificationFilter = typeof NotificationFilterSchema.infer

export const RelationUserSchema = type({
  'counter_label_user?': LabelUserSchema.describe("The counter user's label."),
  'counter_user_id?': type('string').describe("The counter user's ID."),
  'counter_user_status?': type('string').describe('The account status of a user'),
  'label_user?': LabelUserSchema.describe("The user's label."),
  'relationship?': type('string').describe('The requested relation type.'),
  'status?': type('string').describe("The request's status, only for UPDATE."),
  'user_id?': type('string').describe("The user's ID."),
  'user_status?': type('string').describe('The account status of a user'),
})

export type RelationUser = typeof RelationUserSchema.infer

export const TaxResidentSchema = type({
  'country?': type('string').describe('The country of the tax number.'),
  'status?': type('string').describe(
    'The status of the tax number. Either CONFIRMED or UNCONFIRMED.',
  ),
  'tax_number?': type('string').describe('The tax number.'),
})

export type TaxResident = typeof TaxResidentSchema.infer

export const UserCompanySchema = type({
  'address_main?': AddressSchema.describe("The company's main address."),
  'address_postal?': AddressSchema.describe("The company's postal address."),
  'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
  'avatar?': AvatarSchema.describe("The company's avatar."),
  'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
  'billing_contract?': type(BillingContractSubscriptionSchema)
    .array()
    .describe('The subscription of the company.'),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counter_bank_iban?': type('string').describe(
    "The company's other bank account IBAN, through which we verify it.",
  ),
  'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
  'created?': type('string').describe("The timestamp of the company object's creation."),
  'customer?': CustomerSchema.describe('The customer profile of the company.'),
  'customer_limit?': CustomerLimitSchema.describe('The customer limits of the company.'),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the company can pay in the session without asking for credentials.',
  ),
  'deny_reason?': type('string').describe('The user deny reason.'),
  'directors?': type(LabelUserSchema)
    .array()
    .describe("The existing bunq aliases for the company's directors."),
  'display_name?': type('string').describe("The company's display name."),
  'id?': type('number.integer').describe('The id of the modified company.'),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'legal_form?': type('string').describe("The company's legal form."),
  'name?': type('string').describe('The company name.'),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
    ),
  'public_nick_name?': type('string').describe("The company's public nick name."),
  'public_uuid?': type('string').describe("The company's public UUID."),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
  'sector_of_industry?': type('string').describe('The sector of industry.'),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the company in seconds.',
  ),
  'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
  'type_of_business_entity?': type('string').describe('The type of business entity.'),
  'ubo?': type(UboSchema)
    .array()
    .describe(
      "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
    ),
  'updated?': type('string').describe("The timestamp of the company object's last update."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
})

export type UserCompany = typeof UserCompanySchema.infer

export const CompanyListingSchema = type({ 'UserCompany?': UserCompanySchema.describe('') })

export type CompanyListing = typeof CompanyListingSchema.infer

export const CompanyReadSchema = type({ 'UserCompany?': UserCompanySchema.describe('') })

export type CompanyRead = typeof CompanyReadSchema.infer

export const CompanyUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CompanyUpdate = typeof CompanyUpdateSchema.infer

export const ConfirmationOfFundsSchema = type({
  amount: AmountSchema.describe('The amount we want to check for.'),
  pointer_iban: PointerSchema.describe("The pointer (IBAN) of the account we're querying."),
})

export type ConfirmationOfFunds = typeof ConfirmationOfFundsSchema.infer

export const ConfirmationOfFundsCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ConfirmationOfFundsCreate = typeof ConfirmationOfFundsCreateSchema.infer

export const CurrencyCloudBeneficiarySchema = type({
  all_field: type('string[]').describe(
    'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
  ),
  country: type('string').describe('The country of the beneficiary.'),
  currency: type('string').describe('The currency of the beneficiary.'),
  legal_entity_type: type('string').describe('The legal entity type of the beneficiary.'),
  name: type('string').describe('The name of the beneficiary.'),
  payment_type: type('string').describe('The payment type this requirement is for.'),
})

export type CurrencyCloudBeneficiary = typeof CurrencyCloudBeneficiarySchema.infer

export const CurrencyCloudBeneficiaryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyCloudBeneficiaryCreate = typeof CurrencyCloudBeneficiaryCreateSchema.infer

export const CurrencyCloudBeneficiaryListingSchema = type({
  'account_number?': type('string').describe('The account number to display for the beneficiary.'),
  'created?': type('string').describe('The timestamp of the beneficiaries creation.'),
  'currency?': type('string').describe('The currency of the beneficiary.'),
  'external_identifier?': type('string').describe('The external identifier of the beneficiary.'),
  'id?': type('number.integer').describe('The id of the profile.'),
  'name?': type('string').describe('The name of the beneficiary.'),
  'updated?': type('string').describe('The timestamp of the beneficiaries last update.'),
})

export type CurrencyCloudBeneficiaryListing = typeof CurrencyCloudBeneficiaryListingSchema.infer

export const CurrencyCloudBeneficiaryReadSchema = type({
  'account_number?': type('string').describe('The account number to display for the beneficiary.'),
  'created?': type('string').describe('The timestamp of the beneficiaries creation.'),
  'currency?': type('string').describe('The currency of the beneficiary.'),
  'external_identifier?': type('string').describe('The external identifier of the beneficiary.'),
  'id?': type('number.integer').describe('The id of the profile.'),
  'name?': type('string').describe('The name of the beneficiary.'),
  'updated?': type('string').describe('The timestamp of the beneficiaries last update.'),
})

export type CurrencyCloudBeneficiaryRead = typeof CurrencyCloudBeneficiaryReadSchema.infer

export const CurrencyCloudBeneficiaryRequirementFieldSchema = type({
  'input_type?': type('string').describe(
    'The type of data to input. Determines the keyboard to display.',
  ),
  'label?': type('string').describe('The label to display for the field.'),
  'name?': type('string').describe('The name of the field.'),
  'validation_expression?': type('string').describe('The expression to validate field input.'),
})

export type CurrencyCloudBeneficiaryRequirementField =
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema.infer

export const CurrencyCloudBeneficiaryRequirementListingSchema = type({
  'all_field?': type(CurrencyCloudBeneficiaryRequirementFieldSchema)
    .array()
    .describe('The fields that are required.'),
  'legal_entity_type?': type('string').describe('The entity type this requirement is for.'),
  'payment_type?': type('string').describe('The payment type this requirement is for.'),
})

export type CurrencyCloudBeneficiaryRequirementListing =
  typeof CurrencyCloudBeneficiaryRequirementListingSchema.infer

export const CurrencyCloudPaymentQuoteSchema = type({
  pointers: type(PointerSchema).array().describe('The points we want to know the fees for.'),
})

export type CurrencyCloudPaymentQuote = typeof CurrencyCloudPaymentQuoteSchema.infer

export const CurrencyCloudPaymentQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyCloudPaymentQuoteCreate = typeof CurrencyCloudPaymentQuoteCreateSchema.infer

export const CurrencyConversionListingSchema = type({
  'amount?': AmountSchema.describe('The amount of the conversion.'),
  'counter_amount?': AmountSchema.describe('The amount of the counter conversion.'),
  'counter_label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the counter monetary account.',
  ),
  'created?': type('string').describe("The timestamp of the conversion's creation."),
  'date_delivery_expected?': type('string').describe(
    'The expected delivery date of the conversion.',
  ),
  'group_uuid?': type('string').describe('The group uuid of the conversion.'),
  'id?': type('number.integer').describe('The id of the conversion.'),
  'label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary account.',
  ),
  'payment?': PaymentSchema.describe('The payment associated with this conversion.'),
  'rate?': type('string').describe('The rate of the conversion.'),
  'status?': type('string').describe('The status of the conversion.'),
  'type?': type('string').describe('The type of this conversion in the pair.'),
  'updated?': type('string').describe("The timestamp of the conversion's last update."),
})

export type CurrencyConversionListing = typeof CurrencyConversionListingSchema.infer

export const CurrencyConversionQuoteSchema = type({
  amount: AmountSchema.describe('The amount to convert.'),
  counterparty_alias: PointerSchema.describe(
    'The Alias of the party we are transferring the money to.',
  ),
  currency_source: type('string').describe('The currency we are converting.'),
  currency_target: type('string').describe('The currency we are converting towards.'),
  'status?': type('string').describe('The status of the quote.'),
})

export type CurrencyConversionQuote = typeof CurrencyConversionQuoteSchema.infer

export const CurrencyConversionQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyConversionQuoteCreate = typeof CurrencyConversionQuoteCreateSchema.infer

export const CurrencyConversionQuoteReadSchema = type({
  'amount_source?': AmountSchema.describe('The amount to convert.'),
  'amount_target?': AmountSchema.describe('The amount to convert to.'),
  'created?': type('string').describe("The timestamp of the quote's creation."),
  'id?': type('number.integer').describe('The id of the quote.'),
  'rate?': type('string').describe('The conversion rate.'),
  'status?': type('string').describe('The status of the quote.'),
  'time_expiry?': type('string').describe(
    'Timestamp for when this quote expires and the user should request a new one.',
  ),
  'updated?': type('string').describe("The timestamp of the quote's last update."),
})

export type CurrencyConversionQuoteRead = typeof CurrencyConversionQuoteReadSchema.infer

export const CurrencyConversionQuoteUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyConversionQuoteUpdate = typeof CurrencyConversionQuoteUpdateSchema.infer

export const CurrencyConversionReadSchema = type({
  'amount?': AmountSchema.describe('The amount of the conversion.'),
  'counter_amount?': AmountSchema.describe('The amount of the counter conversion.'),
  'counter_label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the counter monetary account.',
  ),
  'created?': type('string').describe("The timestamp of the conversion's creation."),
  'date_delivery_expected?': type('string').describe(
    'The expected delivery date of the conversion.',
  ),
  'group_uuid?': type('string').describe('The group uuid of the conversion.'),
  'id?': type('number.integer').describe('The id of the conversion.'),
  'label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary account.',
  ),
  'payment?': PaymentSchema.describe('The payment associated with this conversion.'),
  'rate?': type('string').describe('The rate of the conversion.'),
  'status?': type('string').describe('The status of the conversion.'),
  'type?': type('string').describe('The type of this conversion in the pair.'),
  'updated?': type('string').describe("The timestamp of the conversion's last update."),
})

export type CurrencyConversionRead = typeof CurrencyConversionReadSchema.infer

export const CustomerLimitListingSchema = type({
  'limit_amount_monthly?': AmountSchema.describe(
    'The maximum amount a user is allowed to spend in a month.',
  ),
  'limit_card_debit_maestro?': type('number.integer').describe('The limit of Maestro cards.'),
  'limit_card_debit_mastercard?': type('number.integer').describe('The limit of MasterCard cards.'),
  'limit_card_debit_wildcard?': type('number.integer').describe(
    'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_card_replacement?': type('number.integer').describe(
    'The limit of free replacement cards.',
  ),
  'limit_card_wildcard?': type('number.integer').describe(
    'The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_monetary_account?': type('number.integer').describe('The limit of monetary accounts.'),
  'limit_monetary_account_remaining?': type('number.integer').describe(
    'The amount of additional monetary accounts you can create.',
  ),
  'spent_amount_monthly?': AmountSchema.describe(
    'The amount the user has spent in the last month.',
  ),
})

export type CustomerLimitListing = typeof CustomerLimitListingSchema.infer

export const DeviceServerSchema = type({
  description: type('string').describe(
    'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
  ),
  'permitted_ips?': type('string[]').describe(
    'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
  ),
  secret: type('string').describe('The API key. You can request an API key in the bunq app.'),
})

export type DeviceServer = typeof DeviceServerSchema.infer

export const DeviceListingSchema = type({ 'DeviceServer?': DeviceServerSchema.describe('') })

export type DeviceListing = typeof DeviceListingSchema.infer

export const DeviceReadSchema = type({ 'DeviceServer?': DeviceServerSchema.describe('') })

export type DeviceRead = typeof DeviceReadSchema.infer

export const DeviceServerCreateSchema = type({
  'id?': type('number.integer').describe('The id of the DeviceServer as created on the server.'),
})

export type DeviceServerCreate = typeof DeviceServerCreateSchema.infer

export const DeviceServerListingSchema = type({
  'created?': type('string').describe("The timestamp of the DeviceServer's creation."),
  'description?': type('string').describe('The description of the DeviceServer.'),
  'id?': type('number.integer').describe('The id of the DeviceServer as created on the server.'),
  'ip?': type('string').describe('The ip address which was used to create the DeviceServer.'),
  'status?': type('string').describe(
    'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
  ),
  'updated?': type('string').describe("The timestamp of the DeviceServer's last update."),
})

export type DeviceServerListing = typeof DeviceServerListingSchema.infer

export const DeviceServerReadSchema = type({
  'created?': type('string').describe("The timestamp of the DeviceServer's creation."),
  'description?': type('string').describe('The description of the DeviceServer.'),
  'id?': type('number.integer').describe('The id of the DeviceServer as created on the server.'),
  'ip?': type('string').describe('The ip address which was used to create the DeviceServer.'),
  'status?': type('string').describe(
    'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
  ),
  'updated?': type('string').describe("The timestamp of the DeviceServer's last update."),
})

export type DeviceServerRead = typeof DeviceServerReadSchema.infer

export const DraftPaymentEntrySchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the DraftPayment.",
  ),
  'amount?': AmountSchema.describe('The amount of the payment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the DraftPayment.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the DraftPayment.',
  ),
  'description?': type('string').describe(
    'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
  ),
  'id?': type('number.integer').describe('The id of the draft payment entry.'),
  'merchant_reference?': type('string').describe(
    'Optional data to be included with the Payment specific to the merchant.',
  ),
  'type?': type('string').describe('The type of the draft payment entry.'),
})

export type DraftPaymentEntry = typeof DraftPaymentEntrySchema.infer

export const ScheduleAnchorObjectSchema = type({
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
})

export type ScheduleAnchorObject = typeof ScheduleAnchorObjectSchema.infer

export const ScheduleSchema = type({
  'object?': ScheduleAnchorObjectSchema.describe('The scheduled object. (Payment, PaymentBatch)'),
  'recurrence_size?': type('number.integer').describe(
    'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
  ),
  'recurrence_unit?': type('string').describe(
    'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
  ),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
})

export type Schedule = typeof ScheduleSchema.infer

export const DraftPaymentSchema = type({
  entries: type(DraftPaymentEntrySchema)
    .array()
    .describe(
      'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
    ),
  number_of_required_accepts: type('number.integer').describe(
    'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
  ),
  'previous_updated_timestamp?': type('string').describe(
    'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
  ),
  'schedule?': ScheduleSchema.describe(
    'The schedule details when creating or updating a scheduled payment.',
  ),
  'status?': type('string').describe('The status of the DraftPayment.'),
})

export type DraftPayment = typeof DraftPaymentSchema.infer

export const DraftPaymentAnchorObjectSchema = type({
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
})

export type DraftPaymentAnchorObject = typeof DraftPaymentAnchorObjectSchema.infer

export const DraftPaymentCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
})

export type DraftPaymentCreate = typeof DraftPaymentCreateSchema.infer

export const DraftPaymentResponseSchema = type({
  'status?': type('string').describe('The status with which was responded.'),
  'user_alias_created?': LabelUserSchema.describe('The user that responded to the DraftPayment.'),
})

export type DraftPaymentResponse = typeof DraftPaymentResponseSchema.infer

export const DraftPaymentListingSchema = type({
  'entries?': type(DraftPaymentEntrySchema).array().describe('The entries in the DraftPayment.'),
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the DraftPayment applies to.',
  ),
  'object?': DraftPaymentAnchorObjectSchema.describe(
    'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'responses?': type(DraftPaymentResponseSchema)
    .array()
    .describe('All responses to this draft payment.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The status of the DraftPayment.'),
  'type?': type('string').describe('The type of the DraftPayment.'),
  'user_alias_created?': LabelUserSchema.describe(
    'The label of the User who created the DraftPayment.',
  ),
})

export type DraftPaymentListing = typeof DraftPaymentListingSchema.infer

export const DraftPaymentReadSchema = type({
  'entries?': type(DraftPaymentEntrySchema).array().describe('The entries in the DraftPayment.'),
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the DraftPayment applies to.',
  ),
  'object?': DraftPaymentAnchorObjectSchema.describe(
    'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'responses?': type(DraftPaymentResponseSchema)
    .array()
    .describe('All responses to this draft payment.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The status of the DraftPayment.'),
  'type?': type('string').describe('The type of the DraftPayment.'),
  'user_alias_created?': LabelUserSchema.describe(
    'The label of the User who created the DraftPayment.',
  ),
})

export type DraftPaymentRead = typeof DraftPaymentReadSchema.infer

export const DraftPaymentUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
})

export type DraftPaymentUpdate = typeof DraftPaymentUpdateSchema.infer

export const FeatureAnnouncementSchema = type({
  'avatar?': AvatarSchema.describe('The Avatar of the event overview.'),
  'sub_title?': type('string').describe('The event overview subtitle of the feature display'),
  'title?': type('string').describe('The event overview title of the feature display'),
  'type?': type('string').describe(
    'The type of the feature announcement so apps can override with their own stuff if desired',
  ),
})

export type FeatureAnnouncement = typeof FeatureAnnouncementSchema.infer

export const IdealMerchantTransactionSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'expiration?': type('string').describe('When the transaction will expire.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'issuer_name?': type('string').describe('The Name of the issuer.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this ideal merchant transaction links to.',
  ),
  'purchase_identifier?': type('string').describe("The 'purchase ID' of the iDEAL transaction."),
  'status?': type('string').describe('The status of the transaction.'),
  'status_timestamp?': type('string').describe('When the status was last updated.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the iDEAL transaction.",
  ),
})

export type IdealMerchantTransaction = typeof IdealMerchantTransactionSchema.infer

export const InvoiceItemSchema = type({
  'billing_date?': type('string').describe('The billing date of the item.'),
  'id?': type('number.integer').describe('The id of the invoice item.'),
  'quantity?': type('number.integer').describe('The number of items priced.'),
  'total_vat_exclusive?': AmountSchema.describe('The item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The item price including VAT.'),
  'type_description?': type('string').describe('The price description.'),
  'type_description_translated?': type('string').describe('The translated price description.'),
  'unit_vat_exclusive?': AmountSchema.describe('The unit item price excluding VAT.'),
  'unit_vat_inclusive?': AmountSchema.describe('The unit item price including VAT.'),
  'vat?': type('number.integer').describe('The VAT tax fraction.'),
})

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const InvoiceItemGroupSchema = type({
  'instance_description?': type('string').describe('The identifier of the invoice item group.'),
  'item?': type(InvoiceItemSchema).array().describe('The invoice items in the group.'),
  'product_vat_exclusive?': AmountSchema.describe('The unit item price excluding VAT.'),
  'product_vat_inclusive?': AmountSchema.describe('The unit item price including VAT.'),
  'type?': type('string').describe('The type of the invoice item group.'),
  'type_description?': type('string').describe(
    'The description of the type of the invoice item group.',
  ),
  'type_description_translated?': type('string').describe(
    'The translated description of the type of the invoice item group.',
  ),
})

export type InvoiceItemGroup = typeof InvoiceItemGroupSchema.infer

export const InvoiceSchema = type({
  'address?': AddressSchema.describe("The customer's address."),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'category?': type('string').describe('The category to display to the user.'),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  description: type('string').describe('The description provided by the admin.'),
  external_url: type('string').describe('The external url provided by the admin.'),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'status?': type('string').describe('The invoice status.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type Invoice = typeof InvoiceSchema.infer

export const LabelCardSchema = type({
  'expiry_date?': type('string').describe('The date this card will expire.'),
  'label_user?': LabelUserSchema.describe('The owner of this card.'),
  'second_line?': type('string').describe('The second line on the card.'),
  'status?': type('string').describe('The status of the card.'),
  'type?': type('string').describe('The type of the card.'),
  'uuid?': type('string').describe('The public UUID.'),
})

export type LabelCard = typeof LabelCardSchema.infer

export const MasterCardActionReferenceSchema = type({
  'event_id?': type('number.integer').describe('The id of the event.'),
})

export type MasterCardActionReference = typeof MasterCardActionReferenceSchema.infer

export const MasterCardActionRefundSchema = type({
  'additional_information?': AdditionalInformationSchema.describe(
    'All additional information provided by the user.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'amount?': AmountSchema.describe('The amount to refund.'),
  'attachment?': type(AttachmentMasterCardActionRefundSchema)
    .array()
    .describe('The Attachments to attach to the refund request.'),
  'category?': type('string').describe('The category of the refund, required for chargeback.'),
  'comment?': type('string').describe('Comment about the refund.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'created?': type('string').describe("The timestamp of the refund's creation."),
  'description?': type('string').describe('The description for this transaction to display.'),
  'id?': type('number.integer').describe('The id of the refund.'),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'mastercard_action_id?': type('number.integer').describe(
    'The id of mastercard action being refunded.',
  ),
  'reason?': type('string').describe(
    'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
  ),
  'reference_mastercard_action_event?': type(MasterCardActionReferenceSchema)
    .array()
    .describe('The reference to the object this refund applies to.'),
  'status?': type('string').describe(
    'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
  ),
  'status_description?': type('string').describe("Description of the refund's current status."),
  'status_description_translated?': type('string').describe(
    "Description of the refund's current status, translated in user's language.",
  ),
  'status_together_url?': type('string').describe(
    "Together topic concerning the refund's current status.",
  ),
  'sub_type?': type('string').describe(
    'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
  ),
  'terms_and_conditions?': type('string').describe(
    'Proof that the user acknowledged the terms and conditions for chargebacks.',
  ),
  'time_refund?': type('string').describe('The time the refund will take place.'),
  'type?': type('string').describe('Type of this refund. Can de REFUND or CHARGEBACK'),
  'updated?': type('string').describe("The timestamp of the refund's last update."),
})

export type MasterCardActionRefund = typeof MasterCardActionRefundSchema.infer

export const MasterCardActionSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'all_mastercard_action_refund?': type(MasterCardActionRefundSchema)
    .array()
    .describe('A reference to the Refunds if they exist.'),
  'amount_billing?': AmountSchema.describe(
    "The amount of the transaction in the monetary account's currency.",
  ),
  'amount_converted?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_fee?': AmountSchema.describe('The fee amount as charged by the merchant, if applicable.'),
  'amount_local?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_original_billing?': AmountSchema.describe(
    "The original amount in the monetary account's currency.",
  ),
  'amount_original_local?': AmountSchema.describe('The original amount in local currency.'),
  'applied_limit?': type('string').describe(
    'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
  ),
  'authorisation_status?': type('string').describe('The status in the authorisation process.'),
  'authorisation_type?': type('string').describe(
    'The type of transaction that was delivered using the card.',
  ),
  'card_authorisation_id_response?': type('string').describe(
    'The response code by which authorised transaction can be identified as authorised by bunq.',
  ),
  'card_id?': type('number.integer').describe('The id of the card this action links to.'),
  'city?': type('string').describe(
    'The city where the message originates from as announced by the terminal.',
  ),
  'clearing_expiry_time?': type('string').describe(
    'The time when the processing of the clearing is expired, refunding the authorisation.',
  ),
  'clearing_status?': type('string').describe(
    "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'decision?': type('string').describe(
    'Why the transaction was denied, if it was denied, or just ALLOWED.',
  ),
  'decision_description?': type('string').describe(
    'Empty if allowed, otherwise a textual explanation of why it was denied.',
  ),
  'decision_description_translated?': type('string').describe(
    "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
  ),
  'decision_together_url?': type('string').describe(
    'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
  ),
  'description?': type('string').describe('The description for this transaction to display.'),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'id?': type('number.integer').describe('The id of the MastercardAction.'),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'maturity_date?': type('string').describe('The maturity date.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this action links to.',
  ),
  'pan_entry_mode_user?': type('string').describe(
    "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
  ),
  'payment_status?': type('string').describe(
    'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
  ),
  'pos_card_holder_presence?': type('string').describe('The Card Holder Presence type of the POS.'),
  'pos_card_presence?': type('string').describe('The Card Presence type of the POS.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'reservation_expiry_time?': type('string').describe(
    'If this is a reservation, the moment the reservation will expire.',
  ),
  'secure_code_id?': type('number.integer').describe(
    'The secure code id for this mastercard action or null.',
  ),
  'settlement_status?': type('string').describe(
    'The setlement status in the authorisation process.',
  ),
  'token_status?': type('string').describe(
    'If this is a tokenisation action, this shows the status of the token.',
  ),
  'wallet_provider_id?': type('string').describe(
    'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
  ),
})

export type MasterCardAction = typeof MasterCardActionSchema.infer

export const RequestResponseSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'created?': type('string').describe('The timestamp when the Request Response was created.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'id?': type('number.integer').describe('The id of the Request Response.'),
  'mandate_identifier?': type('string').describe(
    'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'status?': type('string').describe(
    'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
  ),
  'sub_type?': type('string').describe(
    'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_refund_requested?': type('string').describe(
    'The timestamp of when a refund request for the RequestResponse was claimed.',
  ),
  'time_refunded?': type('string').describe(
    'The timestamp of when the RequestResponse was refunded.',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'type?': type('string').describe(
    'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
  ),
  'user_refund_requested?': LabelUserSchema.describe(
    'The label of the user that requested the refund.',
  ),
})

export type RequestResponse = typeof RequestResponseSchema.infer

export const ScheduleInstanceAnchorObjectSchema = type({
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
})

export type ScheduleInstanceAnchorObject = typeof ScheduleInstanceAnchorObjectSchema.infer

export const ScheduleInstanceSchema = type({
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the scheduled instance has run and failed due to user error.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
    'The result object of this schedule instance. (Payment, PaymentBatch)',
  ),
  'scheduled_object?': ScheduleAnchorObjectSchema.describe(
    'The scheduled object. (Payment, PaymentBatch)',
  ),
  'state?': type('string').describe(
    'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
  ),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
})

export type ScheduleInstance = typeof ScheduleInstanceSchema.infer

export const TransferwiseQuoteSchema = type({
  'amount_fee?': AmountSchema.describe('The fee amount.'),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'created?': type('string').describe("The timestamp of the quote's creation."),
  currency_source: type('string').describe('The source currency.'),
  currency_target: type('string').describe('The target currency.'),
  'id?': type('number.integer').describe('The id of the quote.'),
  'quote_id?': type('string').describe('The quote id Transferwise needs.'),
  'rate?': type('string').describe('The rate.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
  'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
  'updated?': type('string').describe("The timestamp of the quote's last update."),
})

export type TransferwiseQuote = typeof TransferwiseQuoteSchema.infer

export const TransferwiseTransferSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  monetary_account_id: type('string').describe(
    'The id of the monetary account the payment should be made from.',
  ),
  'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
  'quote?': TransferwiseQuoteSchema.describe('The quote details used to created the payment.'),
  'rate?': type('string').describe('The rate of the payment.'),
  recipient_id: type('string').describe('The id of the target account.'),
  'reference?': type('string').describe('The reference of the payment.'),
  'status?': type('string').describe('The status.'),
  'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
  'status_transferwise_issue?': type('string').describe(
    'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
  ),
  'sub_status?': type('string').describe('The subStatus.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
})

export type TransferwiseTransfer = typeof TransferwiseTransferSchema.infer

export const WhitelistResultViewAnchoredObjectSchema = type({
  'draftPayment?': DraftPaymentSchema.describe('The DraftPayment object'),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'requestResponse?': RequestResponseSchema.describe('The RequestResponse object'),
})

export type WhitelistResultViewAnchoredObject = typeof WhitelistResultViewAnchoredObjectSchema.infer

export const WhitelistSchema = type({})

export type Whitelist = typeof WhitelistSchema.infer

export const WhitelistResultSchema = type({
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the whitelist result has failed due to user error.'),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'object?': WhitelistResultViewAnchoredObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'status?': type('string').describe('The status of the WhitelistResult.'),
  'sub_status?': type('string').describe('The subStatus of the WhitelistResult.'),
  'whitelist?': WhitelistSchema.describe('The corresponding whitelist.'),
})

export type WhitelistResult = typeof WhitelistResultSchema.infer

export const RequestReferenceSplitTheBillAnchorObjectSchema = type({
  'BillingInvoice?': InvoiceSchema.describe(''),
  'DraftPayment?': DraftPaymentSchema.describe(''),
  'MasterCardAction?': MasterCardActionSchema.describe(''),
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
  'RequestResponse?': RequestResponseSchema.describe(''),
  'ScheduleInstance?': ScheduleInstanceSchema.describe(''),
  'TransferwisePayment?': TransferwiseTransferSchema.describe(''),
  'WhitelistResult?': WhitelistResultSchema.describe(''),
})

export type RequestReferenceSplitTheBillAnchorObject =
  typeof RequestReferenceSplitTheBillAnchorObjectSchema.infer

export const RequestInquirySchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'allow_amount_higher?': type('boolean').describe(
    '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
  ),
  'allow_amount_lower?': type('boolean').describe(
    '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
  ),
  allow_bunqme: type('boolean').describe('Whether or not sending a bunq.me request is allowed.'),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'description?': type('string').describe('The description of the inquiry.'),
  'event_id?': type('number.integer').describe(
    "The ID of the associated event if the request was made using 'split the bill'.",
  ),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'status?': type('string').describe('The status of the request.'),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'want_tip?': type('boolean').describe(
    '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
  ),
})

export type RequestInquiry = typeof RequestInquirySchema.infer

export const RequestInquiryBatchSchema = type({
  'event_id?': type('number.integer').describe(
    "The ID of the associated event if the request batch was made using 'split the bill'.",
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'request_inquiries?': type(RequestInquirySchema)
    .array()
    .describe('The list of requests that were made.'),
  'status?': type('string').describe('The status of the request.'),
  'total_amount_inquired?': AmountSchema.describe(
    'The total amount originally inquired for this batch.',
  ),
})

export type RequestInquiryBatch = typeof RequestInquiryBatchSchema.infer

export const RewardRecipientSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardRecipient = typeof RewardRecipientSchema.infer

export const RewardSenderSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardSender = typeof RewardSenderSchema.infer

export const SchedulePaymentEntrySchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'allow_bunqto?': type('boolean').describe('Whether or not sending a bunq.to payment is allowed.'),
  'amount?': AmountSchema.describe(
    'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the Payment.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'description?': type('string').describe(
    'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
  ),
  'merchant_reference?': type('string').describe(
    'Optional data included with the Payment specific to the merchant.',
  ),
})

export type SchedulePaymentEntry = typeof SchedulePaymentEntrySchema.infer

export const SchedulePaymentSchema = type({
  'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
})

export type SchedulePayment = typeof SchedulePaymentSchema.infer

export const SchedulePaymentBatchSchema = type({
  'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
})

export type SchedulePaymentBatch = typeof SchedulePaymentBatchSchema.infer

export const ShareDetailDraftPaymentSchema = type({
  'make_draft_payments?': type('boolean').describe(
    'If set to true, the invited user will be able to make draft payments from the shared account.',
  ),
  'view_balance?': type('boolean').describe(
    'If set to true, the invited user will be able to view the account balance.',
  ),
  'view_new_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events starting from the time the share became active.',
  ),
  'view_old_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events from before the share was active.',
  ),
})

export type ShareDetailDraftPayment = typeof ShareDetailDraftPaymentSchema.infer

export const ShareDetailPaymentSchema = type({
  'make_draft_payments?': type('boolean').describe(
    'If set to true, the invited user will be able to make draft payments from the shared account.',
  ),
  'make_payments?': type('boolean').describe(
    'If set to true, the invited user will be able to make payments from the shared account.',
  ),
  'view_balance?': type('boolean').describe(
    'If set to true, the invited user will be able to view the account balance.',
  ),
  'view_new_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events starting from the time the share became active.',
  ),
  'view_old_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events from before the share was active.',
  ),
})

export type ShareDetailPayment = typeof ShareDetailPaymentSchema.infer

export const ShareDetailReadOnlySchema = type({
  'view_balance?': type('boolean').describe(
    'If set to true, the invited user will be able to view the account balance.',
  ),
  'view_new_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events starting from the time the share became active.',
  ),
  'view_old_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events from before the share was active.',
  ),
})

export type ShareDetailReadOnly = typeof ShareDetailReadOnlySchema.infer

export const ShareDetailSchema = type({
  'draft_payment?': ShareDetailDraftPaymentSchema.describe(
    "The share details for a draft payment share. In the response 'draft_payment' is replaced by 'ShareDetailDraftPayment'.",
  ),
  'payment?': ShareDetailPaymentSchema.describe(
    "The share details for a payment share. In the response 'payment' is replaced by 'ShareDetailPayment'.",
  ),
  'read_only?': ShareDetailReadOnlySchema.describe(
    "The share details for viewing a share. In the response 'read_only' is replaced by 'ShareDetailReadOnly'.",
  ),
})

export type ShareDetail = typeof ShareDetailSchema.infer

export const ShareInviteMonetaryAccountInquirySchema = type({
  'access_type?': type('string').describe('Type of access that is in place.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label of the monetary account that's being shared.",
  ),
  'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
  ),
  'end_date?': type('string').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
  ),
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the share applies to.',
  ),
  'relationship?': type('string').describe(
    'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
  ),
  'share_detail?': ShareDetailSchema.describe(
    'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
  ),
  'share_type?': type('string').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
  ),
  'start_date?': type('string').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
  'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
})

export type ShareInviteMonetaryAccountInquiry = typeof ShareInviteMonetaryAccountInquirySchema.infer

export const ShareInviteMonetaryAccountResponseSchema = type({
  'access_type?': type('string').describe(
    'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
  ),
  'card_id?': type('number.integer').describe(
    'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
  ),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the share.',
  ),
  'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
  'description?': type('string').describe(
    'The description of this share. It is basically the monetary account description.',
  ),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'The id of the draft share invite bank.',
  ),
  'end_date?': type('string').describe('The expiration date of this share.'),
  'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
  ),
  'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
  'share_detail?': ShareDetailSchema.describe('The share details.'),
  'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
  'start_date?': type('string').describe('The start date of this share.'),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'updated?': type('string').describe('The timestamp of the ShareInviteBankResponse last update.'),
  'user_alias_cancelled?': LabelUserSchema.describe(
    'The user who cancelled the share if it has been revoked or rejected.',
  ),
})

export type ShareInviteMonetaryAccountResponse =
  typeof ShareInviteMonetaryAccountResponseSchema.infer

export const SofortMerchantTransactionSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'error_message?': type(ErrorSchema).array().describe('The error message of the transaction.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this sofort merchant transaction links to.',
  ),
  'status?': type('string').describe('The status of the transaction.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the Sofort transaction.",
  ),
})

export type SofortMerchantTransaction = typeof SofortMerchantTransactionSchema.infer

export const EventObjectSchema = type({
  'BankSwitchServiceNetherlandsIncomingPayment?':
    BankSwitchServiceNetherlandsIncomingPaymentSchema.describe(''),
  'BunqMeFundraiserResult?': BunqMeFundraiserResultSchema.describe(''),
  'BunqMeTab?': BunqMeTabSchema.describe(''),
  'BunqMeTabResultResponse?': BunqMeTabResultResponseSchema.describe(''),
  'Card?': CardSchema.describe(''),
  'CardDebit?': CardDebitSchema.describe(''),
  'DraftPayment?': DraftPaymentSchema.describe(''),
  'FeatureAnnouncement?': FeatureAnnouncementSchema.describe(''),
  'IdealMerchantTransaction?': IdealMerchantTransactionSchema.describe(''),
  'Invoice?': InvoiceSchema.describe(''),
  'MasterCardAction?': MasterCardActionSchema.describe(''),
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
  'RequestInquiry?': RequestInquirySchema.describe(''),
  'RequestInquiryBatch?': RequestInquiryBatchSchema.describe(''),
  'RequestResponse?': RequestResponseSchema.describe(''),
  'RewardRecipient?': RewardRecipientSchema.describe(''),
  'RewardSender?': RewardSenderSchema.describe(''),
  'ScheduledInstance?': ScheduleInstanceSchema.describe(''),
  'ScheduledPayment?': SchedulePaymentSchema.describe(''),
  'ScheduledPaymentBatch?': SchedulePaymentBatchSchema.describe(''),
  'ShareInviteBankInquiry?': ShareInviteMonetaryAccountInquirySchema.describe(''),
  'ShareInviteBankResponse?': ShareInviteMonetaryAccountResponseSchema.describe(''),
  'SofortMerchantTransaction?': SofortMerchantTransactionSchema.describe(''),
  'TransferwisePayment?': TransferwiseTransferSchema.describe(''),
})

export type EventObject = typeof EventObjectSchema.infer

export const EventListingSchema = type({
  'action?': type('string').describe('The performed action. Can be: CREATE or UPDATE.'),
  'created?': type('string').describe("The timestamp of the event's creation."),
  'id?': type('number.integer').describe('The id of the event.'),
  'monetary_account_id?': type('string').describe(
    'The id of the monetary account the event applied to (if it was a monetary account event).',
  ),
  'object?': EventObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'status?': type('string').describe(
    'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
  ),
  'updated?': type('string').describe("The timestamp of the event's last update."),
  'user_id?': type('string').describe(
    'The id of the user the event applied to (if it was a user event).',
  ),
})

export type EventListing = typeof EventListingSchema.infer

export const EventReadSchema = type({
  'action?': type('string').describe('The performed action. Can be: CREATE or UPDATE.'),
  'created?': type('string').describe("The timestamp of the event's creation."),
  'id?': type('number.integer').describe('The id of the event.'),
  'monetary_account_id?': type('string').describe(
    'The id of the monetary account the event applied to (if it was a monetary account event).',
  ),
  'object?': EventObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'status?': type('string').describe(
    'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
  ),
  'updated?': type('string').describe("The timestamp of the event's last update."),
  'user_id?': type('string').describe(
    'The id of the user the event applied to (if it was a user event).',
  ),
})

export type EventRead = typeof EventReadSchema.infer

export const ExportAnnualOverviewSchema = type({
  year: type('number.integer').describe('The year for which the overview is.'),
})

export type ExportAnnualOverview = typeof ExportAnnualOverviewSchema.infer

export const ExportAnnualOverviewContentListingSchema = type({})

export type ExportAnnualOverviewContentListing =
  typeof ExportAnnualOverviewContentListingSchema.infer

export const ExportAnnualOverviewCreateSchema = type({
  'id?': type('number.integer').describe('The id of the annual overview as created on the server.'),
})

export type ExportAnnualOverviewCreate = typeof ExportAnnualOverviewCreateSchema.infer

export const ExportAnnualOverviewDeleteSchema = type({})

export type ExportAnnualOverviewDelete = typeof ExportAnnualOverviewDeleteSchema.infer

export const ExportAnnualOverviewListingSchema = type({
  'alias_user?': LabelUserSchema.describe('The user to which this annual overview belongs.'),
  'created?': type('string').describe("The timestamp of the annual overview 's creation."),
  'id?': type('number.integer').describe('The id of the annual overview as created on the server.'),
  'updated?': type('string').describe("The timestamp of the annual overview 's last update."),
  'year?': type('number.integer').describe('The year for which the overview is.'),
})

export type ExportAnnualOverviewListing = typeof ExportAnnualOverviewListingSchema.infer

export const ExportAnnualOverviewReadSchema = type({
  'alias_user?': LabelUserSchema.describe('The user to which this annual overview belongs.'),
  'created?': type('string').describe("The timestamp of the annual overview 's creation."),
  'id?': type('number.integer').describe('The id of the annual overview as created on the server.'),
  'updated?': type('string').describe("The timestamp of the annual overview 's last update."),
  'year?': type('number.integer').describe('The year for which the overview is.'),
})

export type ExportAnnualOverviewRead = typeof ExportAnnualOverviewReadSchema.infer

export const ExportRibSchema = type({})

export type ExportRib = typeof ExportRibSchema.infer

export const ExportRibContentListingSchema = type({})

export type ExportRibContentListing = typeof ExportRibContentListingSchema.infer

export const ExportRibCreateSchema = type({
  'id?': type('number.integer').describe('The id of the rib as created on the server.'),
})

export type ExportRibCreate = typeof ExportRibCreateSchema.infer

export const ExportRibDeleteSchema = type({})

export type ExportRibDelete = typeof ExportRibDeleteSchema.infer

export const ExportRibListingSchema = type({
  'created?': type('string').describe("The timestamp of the RIB's creation."),
  'id?': type('number.integer').describe('The id of the rib as created on the server.'),
  'updated?': type('string').describe("The timestamp of the RIB's last update."),
})

export type ExportRibListing = typeof ExportRibListingSchema.infer

export const ExportRibReadSchema = type({
  'created?': type('string').describe("The timestamp of the RIB's creation."),
  'id?': type('number.integer').describe('The id of the rib as created on the server.'),
  'updated?': type('string').describe("The timestamp of the RIB's last update."),
})

export type ExportRibRead = typeof ExportRibReadSchema.infer

export const ExportStatementSchema = type({
  date_end: type('string').describe('The end date for making statements.'),
  date_start: type('string').describe('The start date for making statements.'),
  'include_attachment?': type('boolean').describe(
    'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
  ),
  'regional_format?': type('string').describe(
    'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
  ),
  statement_format: type('string').describe(
    'The format type of statement. Allowed values: MT940, CSV, PDF.',
  ),
})

export type ExportStatement = typeof ExportStatementSchema.infer

export const ExportStatementCardContentListingSchema = type({})

export type ExportStatementCardContentListing = typeof ExportStatementCardContentListingSchema.infer

export const ExportStatementCardCsvSchema = type({
  date_end: type('string').describe('The end date for making statements.'),
  date_start: type('string').describe('The start date for making statements.'),
  regional_format: type('string').describe(
    'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
  ),
})

export type ExportStatementCardCsv = typeof ExportStatementCardCsvSchema.infer

export const ExportStatementCardCsvCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementCardCsvCreate = typeof ExportStatementCardCsvCreateSchema.infer

export const ExportStatementCardCsvDeleteSchema = type({})

export type ExportStatementCardCsvDelete = typeof ExportStatementCardCsvDeleteSchema.infer

export const ExportStatementCardCsvListingSchema = type({
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementCardCsvListing = typeof ExportStatementCardCsvListingSchema.infer

export const ExportStatementCardCsvReadSchema = type({
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementCardCsvRead = typeof ExportStatementCardCsvReadSchema.infer

export const ExportStatementCardListingSchema = type({
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementCardListing = typeof ExportStatementCardListingSchema.infer

export const ExportStatementCardPdfSchema = type({
  date_end: type('string').describe('The end date for making statements.'),
  date_start: type('string').describe('The start date for making statements.'),
})

export type ExportStatementCardPdf = typeof ExportStatementCardPdfSchema.infer

export const ExportStatementCardPdfCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementCardPdfCreate = typeof ExportStatementCardPdfCreateSchema.infer

export const ExportStatementCardPdfDeleteSchema = type({})

export type ExportStatementCardPdfDelete = typeof ExportStatementCardPdfDeleteSchema.infer

export const ExportStatementCardPdfListingSchema = type({
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementCardPdfListing = typeof ExportStatementCardPdfListingSchema.infer

export const ExportStatementCardPdfReadSchema = type({
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementCardPdfRead = typeof ExportStatementCardPdfReadSchema.infer

export const ExportStatementCardReadSchema = type({
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementCardRead = typeof ExportStatementCardReadSchema.infer

export const ExportStatementContentListingSchema = type({})

export type ExportStatementContentListing = typeof ExportStatementContentListingSchema.infer

export const ExportStatementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementCreate = typeof ExportStatementCreateSchema.infer

export const ExportStatementDeleteSchema = type({})

export type ExportStatementDelete = typeof ExportStatementDeleteSchema.infer

export const ExportStatementListingSchema = type({
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The monetary account for which this statement was created.',
  ),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'statement_format?': type('string').describe('The format of statement.'),
  'statement_number?': type('number.integer').describe(
    'MT940 Statement number. Unique per monetary account.',
  ),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementListing = typeof ExportStatementListingSchema.infer

export const ExportStatementPaymentSchema = type({})

export type ExportStatementPayment = typeof ExportStatementPaymentSchema.infer

export const ExportStatementPaymentContentListingSchema = type({})

export type ExportStatementPaymentContentListing =
  typeof ExportStatementPaymentContentListingSchema.infer

export const ExportStatementPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementPaymentCreate = typeof ExportStatementPaymentCreateSchema.infer

export const ExportStatementPaymentReadSchema = type({
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'id?': type('number.integer').describe('The id of the single payment statement model.'),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementPaymentRead = typeof ExportStatementPaymentReadSchema.infer

export const ExportStatementReadSchema = type({
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The monetary account for which this statement was created.',
  ),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'statement_format?': type('string').describe('The format of statement.'),
  'statement_number?': type('number.integer').describe(
    'MT940 Statement number. Unique per monetary account.',
  ),
  'status?': type('string').describe('The status of the export.'),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
})

export type ExportStatementRead = typeof ExportStatementReadSchema.infer

export const FeatureAnnouncementReadSchema = type({
  'avatar?': AvatarSchema.describe('The Avatar of the event overview.'),
  'sub_title?': type('string').describe('The event overview subtitle of the feature display'),
  'title?': type('string').describe('The event overview title of the feature display'),
  'type?': type('string').describe(
    'The type of the feature announcement so apps can override with their own stuff if desired',
  ),
})

export type FeatureAnnouncementRead = typeof FeatureAnnouncementReadSchema.infer

export const IdealMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type IdealMerchantTransactionCreate = typeof IdealMerchantTransactionCreateSchema.infer

export const IdealMerchantTransactionListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'expiration?': type('string').describe('When the transaction will expire.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'issuer_name?': type('string').describe('The Name of the issuer.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this ideal merchant transaction links to.',
  ),
  'purchase_identifier?': type('string').describe("The 'purchase ID' of the iDEAL transaction."),
  'status?': type('string').describe('The status of the transaction.'),
  'status_timestamp?': type('string').describe('When the status was last updated.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the iDEAL transaction.",
  ),
})

export type IdealMerchantTransactionListing = typeof IdealMerchantTransactionListingSchema.infer

export const IdealMerchantTransactionReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'expiration?': type('string').describe('When the transaction will expire.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'issuer_name?': type('string').describe('The Name of the issuer.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this ideal merchant transaction links to.',
  ),
  'purchase_identifier?': type('string').describe("The 'purchase ID' of the iDEAL transaction."),
  'status?': type('string').describe('The status of the transaction.'),
  'status_timestamp?': type('string').describe('When the status was last updated.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the iDEAL transaction.",
  ),
})

export type IdealMerchantTransactionRead = typeof IdealMerchantTransactionReadSchema.infer

export const InsightEventListingSchema = type({
  'action?': type('string').describe('The performed action. Can be: CREATE or UPDATE.'),
  'created?': type('string').describe("The timestamp of the event's creation."),
  'id?': type('number.integer').describe('The id of the event.'),
  'monetary_account_id?': type('string').describe(
    'The id of the monetary account the event applied to (if it was a monetary account event).',
  ),
  'object?': EventObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'status?': type('string').describe(
    'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
  ),
  'updated?': type('string').describe("The timestamp of the event's last update."),
  'user_id?': type('string').describe(
    'The id of the user the event applied to (if it was a user event).',
  ),
})

export type InsightEventListing = typeof InsightEventListingSchema.infer

export const InsightListingSchema = type({
  'amount_total?': AmountSchema.describe('The total amount of the transactions in the category.'),
  'category?': type('string').describe('The category.'),
  'category_translated?': type('string').describe('The translated category.'),
  'number_of_transactions?': type('number.integer').describe(
    'The number of the transactions in the category.',
  ),
})

export type InsightListing = typeof InsightListingSchema.infer

export const InsightPreferenceDateListingSchema = type({
  'day_of_month?': type('number.integer').describe(
    'The day of month at which budgeting/insights should start.',
  ),
})

export type InsightPreferenceDateListing = typeof InsightPreferenceDateListingSchema.infer

export const InstallationSchema = type({
  client_public_key: type('string').describe(
    'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
  ),
})

export type Installation = typeof InstallationSchema.infer

export const InstallationServerPublicKeySchema = type({
  'server_public_key?': type('string').describe(
    'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
  ),
})

export type InstallationServerPublicKey = typeof InstallationServerPublicKeySchema.infer

export const InstallationTokenSchema = type({
  'created?': type('string').describe("The timestamp of the Token's creation."),
  'id?': type('number.integer').describe('The id of the Token.'),
  'token?': type('string').describe(
    'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
  ),
  'updated?': type('string').describe("The timestamp of the Token's last update."),
})

export type InstallationToken = typeof InstallationTokenSchema.infer

export const InstallationCreateSchema = type({
  'Id?': BunqIdSchema.describe('The Id object of the created Installation'),
  'ServerPublicKey?': InstallationServerPublicKeySchema.describe(
    'The ServerPublicKey object of the created Installation',
  ),
  'Token?': InstallationTokenSchema.describe('The Token object of this Installation.'),
})

export type InstallationCreate = typeof InstallationCreateSchema.infer

export const InstallationListingSchema = type({
  'id?': type('number.integer').describe(
    "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
  ),
})

export type InstallationListing = typeof InstallationListingSchema.infer

export const InstallationReadSchema = type({
  'id?': type('number.integer').describe(
    "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
  ),
})

export type InstallationRead = typeof InstallationReadSchema.infer

export const InstallationServerPublicKeyListingSchema = type({
  'server_public_key?': type('string').describe("The server's public key for this Installation."),
})

export type InstallationServerPublicKeyListing =
  typeof InstallationServerPublicKeyListingSchema.infer

export const InvoiceByUserListingSchema = type({
  'address?': AddressSchema.describe("The customer's address."),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'status?': type('string').describe('The invoice status.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type InvoiceByUserListing = typeof InvoiceByUserListingSchema.infer

export const InvoiceByUserReadSchema = type({
  'address?': AddressSchema.describe("The customer's address."),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'status?': type('string').describe('The invoice status.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type InvoiceByUserRead = typeof InvoiceByUserReadSchema.infer

export const InvoiceExportPdfContentListingSchema = type({})

export type InvoiceExportPdfContentListing = typeof InvoiceExportPdfContentListingSchema.infer

export const InvoiceListingSchema = type({
  'address?': AddressSchema.describe("The customer's address."),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'category?': type('string').describe('The category to display to the user.'),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'status?': type('string').describe('The invoice status.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type InvoiceListing = typeof InvoiceListingSchema.infer

export const InvoiceReadSchema = type({
  'address?': AddressSchema.describe("The customer's address."),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'category?': type('string').describe('The category to display to the user.'),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'status?': type('string').describe('The invoice status.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type InvoiceRead = typeof InvoiceReadSchema.infer

export const IssuerSchema = type({
  'bic?': type('string').describe('The BIC code.'),
  'name?': type('string').describe('The name of the bank.'),
})

export type Issuer = typeof IssuerSchema.infer

export const MasterCardActionListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'all_mastercard_action_refund?': type(MasterCardActionRefundSchema)
    .array()
    .describe('A reference to the Refunds if they exist.'),
  'amount_billing?': AmountSchema.describe(
    "The amount of the transaction in the monetary account's currency.",
  ),
  'amount_converted?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_fee?': AmountSchema.describe('The fee amount as charged by the merchant, if applicable.'),
  'amount_local?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_original_billing?': AmountSchema.describe(
    "The original amount in the monetary account's currency.",
  ),
  'amount_original_local?': AmountSchema.describe('The original amount in local currency.'),
  'applied_limit?': type('string').describe(
    'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
  ),
  'authorisation_status?': type('string').describe('The status in the authorisation process.'),
  'authorisation_type?': type('string').describe(
    'The type of transaction that was delivered using the card.',
  ),
  'card_authorisation_id_response?': type('string').describe(
    'The response code by which authorised transaction can be identified as authorised by bunq.',
  ),
  'card_id?': type('number.integer').describe('The id of the card this action links to.'),
  'city?': type('string').describe(
    'The city where the message originates from as announced by the terminal.',
  ),
  'clearing_expiry_time?': type('string').describe(
    'The time when the processing of the clearing is expired, refunding the authorisation.',
  ),
  'clearing_status?': type('string').describe(
    "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'decision?': type('string').describe(
    'Why the transaction was denied, if it was denied, or just ALLOWED.',
  ),
  'decision_description?': type('string').describe(
    'Empty if allowed, otherwise a textual explanation of why it was denied.',
  ),
  'decision_description_translated?': type('string').describe(
    "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
  ),
  'decision_together_url?': type('string').describe(
    'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
  ),
  'description?': type('string').describe('The description for this transaction to display.'),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'id?': type('number.integer').describe('The id of the MastercardAction.'),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'maturity_date?': type('string').describe('The maturity date.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this action links to.',
  ),
  'pan_entry_mode_user?': type('string').describe(
    "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
  ),
  'payment_status?': type('string').describe(
    'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
  ),
  'pos_card_holder_presence?': type('string').describe('The Card Holder Presence type of the POS.'),
  'pos_card_presence?': type('string').describe('The Card Presence type of the POS.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'reservation_expiry_time?': type('string').describe(
    'If this is a reservation, the moment the reservation will expire.',
  ),
  'secure_code_id?': type('number.integer').describe(
    'The secure code id for this mastercard action or null.',
  ),
  'settlement_status?': type('string').describe(
    'The setlement status in the authorisation process.',
  ),
  'token_status?': type('string').describe(
    'If this is a tokenisation action, this shows the status of the token.',
  ),
  'wallet_provider_id?': type('string').describe(
    'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
  ),
})

export type MasterCardActionListing = typeof MasterCardActionListingSchema.infer

export const MasterCardActionReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'all_mastercard_action_refund?': type(MasterCardActionRefundSchema)
    .array()
    .describe('A reference to the Refunds if they exist.'),
  'amount_billing?': AmountSchema.describe(
    "The amount of the transaction in the monetary account's currency.",
  ),
  'amount_converted?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_fee?': AmountSchema.describe('The fee amount as charged by the merchant, if applicable.'),
  'amount_local?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_original_billing?': AmountSchema.describe(
    "The original amount in the monetary account's currency.",
  ),
  'amount_original_local?': AmountSchema.describe('The original amount in local currency.'),
  'applied_limit?': type('string').describe(
    'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
  ),
  'authorisation_status?': type('string').describe('The status in the authorisation process.'),
  'authorisation_type?': type('string').describe(
    'The type of transaction that was delivered using the card.',
  ),
  'card_authorisation_id_response?': type('string').describe(
    'The response code by which authorised transaction can be identified as authorised by bunq.',
  ),
  'card_id?': type('number.integer').describe('The id of the card this action links to.'),
  'city?': type('string').describe(
    'The city where the message originates from as announced by the terminal.',
  ),
  'clearing_expiry_time?': type('string').describe(
    'The time when the processing of the clearing is expired, refunding the authorisation.',
  ),
  'clearing_status?': type('string').describe(
    "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'decision?': type('string').describe(
    'Why the transaction was denied, if it was denied, or just ALLOWED.',
  ),
  'decision_description?': type('string').describe(
    'Empty if allowed, otherwise a textual explanation of why it was denied.',
  ),
  'decision_description_translated?': type('string').describe(
    "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
  ),
  'decision_together_url?': type('string').describe(
    'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
  ),
  'description?': type('string').describe('The description for this transaction to display.'),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'id?': type('number.integer').describe('The id of the MastercardAction.'),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'maturity_date?': type('string').describe('The maturity date.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this action links to.',
  ),
  'pan_entry_mode_user?': type('string').describe(
    "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
  ),
  'payment_status?': type('string').describe(
    'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
  ),
  'pos_card_holder_presence?': type('string').describe('The Card Holder Presence type of the POS.'),
  'pos_card_presence?': type('string').describe('The Card Presence type of the POS.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'reservation_expiry_time?': type('string').describe(
    'If this is a reservation, the moment the reservation will expire.',
  ),
  'secure_code_id?': type('number.integer').describe(
    'The secure code id for this mastercard action or null.',
  ),
  'settlement_status?': type('string').describe(
    'The setlement status in the authorisation process.',
  ),
  'token_status?': type('string').describe(
    'If this is a tokenisation action, this shows the status of the token.',
  ),
  'wallet_provider_id?': type('string').describe(
    'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
  ),
})

export type MasterCardActionRead = typeof MasterCardActionReadSchema.infer

export const MasterCardIdentityCheckChallengeRequestUserSchema = type({
  status: type('string').describe(
    'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
  ),
})

export type MasterCardIdentityCheckChallengeRequestUser =
  typeof MasterCardIdentityCheckChallengeRequestUserSchema.infer

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = type({
  'amount?': type('string').describe('The transaction amount.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'description?': type('string').describe(
    'The description of the purchase. NULL if no description is given.',
  ),
  'event_id?': type('number.integer').describe(
    'The ID of the latest event for the identity check.',
  ),
  'expiry_time?': type('string').describe('When the identity check expires.'),
  'status?': type('string').describe(
    'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
  ),
})

export type MasterCardIdentityCheckChallengeRequestUserRead =
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema.infer

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MasterCardIdentityCheckChallengeRequestUserUpdate =
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema.infer

export const MasterCardPaymentListingSchema = type({})

export type MasterCardPaymentListing = typeof MasterCardPaymentListingSchema.infer

export const MonetaryAccountSettingSchema = type({
  'color?': type('string').describe('The color chosen for the MonetaryAccount.'),
  'default_avatar_status?': type('string').describe(
    'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
  ),
  'icon?': type('string').describe('The icon chosen for the MonetaryAccount.'),
  'restriction_chat?': type('string').describe(
    'The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING',
  ),
  'sdd_expiration_action?': type('string').describe(
    'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
  ),
})

export type MonetaryAccountSetting = typeof MonetaryAccountSettingSchema.infer

export const MonetaryAccountBankSchema = type({
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountBank.'),
  'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
  currency: type('string').describe(
    'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountBank.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
  ),
})

export type MonetaryAccountBank = typeof MonetaryAccountBankSchema.infer

export const MonetaryAccountBankCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountBankCreate = typeof MonetaryAccountBankCreateSchema.infer

export const MonetaryAccountProfileDrainSchema = type({
  'balance_preferred?': AmountSchema.describe('The goal balance.'),
  'balance_threshold_high?': AmountSchema.describe('The high threshold balance.'),
  'savings_account_alias?': LabelMonetaryAccountSchema.describe('The savings monetary account.'),
  'status?': type('string').describe('The status of the profile.'),
})

export type MonetaryAccountProfileDrain = typeof MonetaryAccountProfileDrainSchema.infer

export const MonetaryAccountProfileFillSchema = type({
  'balance_preferred?': AmountSchema.describe('The goal balance.'),
  'balance_threshold_low?': AmountSchema.describe('The low threshold balance.'),
  'issuer?': IssuerSchema.describe(
    'The bank the fill is supposed to happen from, with BIC and bank name.',
  ),
  'method_fill?': type('string').describe(
    'The method used to fill the monetary account. Currently only iDEAL is supported, and it is the default one.',
  ),
  'status?': type('string').describe('The status of the profile.'),
})

export type MonetaryAccountProfileFill = typeof MonetaryAccountProfileFillSchema.infer

export const MonetaryAccountProfileSchema = type({
  'profile_drain?': MonetaryAccountProfileDrainSchema.describe(
    'The profile settings for moving excesses to a savings account',
  ),
  'profile_fill?': MonetaryAccountProfileFillSchema.describe(
    'The profile settings for triggering the fill of a monetary account.',
  ),
})

export type MonetaryAccountProfile = typeof MonetaryAccountProfileSchema.infer

export const MonetaryAccountBankListingSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountBank.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountBank.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountBank.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountBank's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountBank.',
  ),
})

export type MonetaryAccountBankListing = typeof MonetaryAccountBankListingSchema.infer

export const MonetaryAccountBankReadSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountBank.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountBank.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountBank.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountBank's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountBank.',
  ),
})

export type MonetaryAccountBankRead = typeof MonetaryAccountBankReadSchema.infer

export const MonetaryAccountBankUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountBankUpdate = typeof MonetaryAccountBankUpdateSchema.infer

export const MonetaryAccountExternalSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountExternal.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternal.'),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountExternal.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternal.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountExternal's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountExternal.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternal's last update.",
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternal.',
  ),
})

export type MonetaryAccountExternal = typeof MonetaryAccountExternalSchema.infer

export const MonetaryAccountExternalListingSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountExternal.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternal.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternal.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountExternal's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountExternal.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternal's last update.",
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternal.',
  ),
})

export type MonetaryAccountExternalListing = typeof MonetaryAccountExternalListingSchema.infer

export const MonetaryAccountExternalReadSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountExternal.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternal.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternal.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountExternal's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountExternal.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternal's last update.",
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternal.',
  ),
})

export type MonetaryAccountExternalRead = typeof MonetaryAccountExternalReadSchema.infer

export const MonetaryAccountInvestmentSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountInvestment.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountInvestment.'),
  'avatar_uuid?': type('string').describe(
    'The UUID of the Avatar of the MonetaryAccountInvestment.',
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountInvestment.',
  ),
  'birdee_investment_portfolio?': BirdeeInvestmentPortfolioSchema.describe(
    'The Birdee investment portfolio.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountInvestment's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountInvestment. Defaults to 1000 EUR. Currency must match the MonetaryAccountInvestment's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountInvestment.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  provider: type('string').describe('The provider of the investment service.'),
  'public_uuid?': type('string').describe("The MonetaryAccountInvestment's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe(
    'The settings of the MonetaryAccountInvestment.',
  ),
  'status?': type('string').describe(
    'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountInvestment's last update.",
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountInvestment.',
  ),
})

export type MonetaryAccountInvestment = typeof MonetaryAccountInvestmentSchema.infer

export const MonetaryAccountJointSchema = type({
  'alias?': type(PointerSchema)
    .array()
    .describe(
      'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
    ),
  all_co_owner: type(CoOwnerSchema).array().describe('The users the account will be joint with.'),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountJoint.'),
  currency: type('string').describe(
    'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountJoint can be 'in the red'. Must be 0 EUR or omitted.",
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountJoint.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
  ),
})

export type MonetaryAccountJoint = typeof MonetaryAccountJointSchema.infer

export const MonetaryAccountJointCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountJointCreate = typeof MonetaryAccountJointCreateSchema.infer

export const MonetaryAccountJointListingSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountJoint.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountJoint.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountJoint's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountJoint.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountJoint's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountJoint.',
  ),
})

export type MonetaryAccountJointListing = typeof MonetaryAccountJointListingSchema.infer

export const MonetaryAccountJointReadSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountJoint.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountJoint.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountJoint's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountJoint.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountJoint's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountJoint.',
  ),
})

export type MonetaryAccountJointRead = typeof MonetaryAccountJointReadSchema.infer

export const MonetaryAccountJointUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountJointUpdate = typeof MonetaryAccountJointUpdateSchema.infer

export const MonetaryAccountLightSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountLight.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountLight.'),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountLight.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountLight.',
  ),
  'balance_maximum?': AmountSchema.describe(
    'The maximum balance Amount of the MonetaryAccountLight.',
  ),
  'budget_month_maximum?': AmountSchema.describe('The total amount of the monthly budget.'),
  'budget_month_used?': AmountSchema.describe('The amount of the monthly budget used.'),
  'budget_withdrawal_year_maximum?': AmountSchema.describe(
    'The total amount of the yearly withdrawal budget.',
  ),
  'budget_withdrawal_year_used?': AmountSchema.describe(
    'The amount of the yearly withdrawal budget used.',
  ),
  'budget_year_maximum?': AmountSchema.describe('The total amount of the yearly budget.'),
  'budget_year_used?': AmountSchema.describe('The amount of the yearly budget used.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountLight's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountLight. Defaults to 1000 EUR. Currency must match the MonetaryAccountLight's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountLight. Defaults to 'bunq account'.",
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountLight.'),
  'public_uuid?': type('string').describe("The MonetaryAccountLight's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountLight.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountLight's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountLight.',
  ),
})

export type MonetaryAccountLight = typeof MonetaryAccountLightSchema.infer

export const MonetaryAccountSavingsSchema = type({
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountSavings.'),
  currency: type('string').describe(
    'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
  ),
  'savings_goal?': AmountSchema.describe('The Savings Goal set for this MonetaryAccountSavings.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountSavings.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
  ),
})

export type MonetaryAccountSavings = typeof MonetaryAccountSavingsSchema.infer

export const MonetaryAccountListingSchema = type({
  'MonetaryAccountBank?': MonetaryAccountBankSchema.describe(''),
  'MonetaryAccountExternal?': MonetaryAccountExternalSchema.describe(''),
  'MonetaryAccountInvestment?': MonetaryAccountInvestmentSchema.describe(''),
  'MonetaryAccountJoint?': MonetaryAccountJointSchema.describe(''),
  'MonetaryAccountLight?': MonetaryAccountLightSchema.describe(''),
  'MonetaryAccountSavings?': MonetaryAccountSavingsSchema.describe(''),
})

export type MonetaryAccountListing = typeof MonetaryAccountListingSchema.infer

export const MonetaryAccountReadSchema = type({
  'MonetaryAccountBank?': MonetaryAccountBankSchema.describe(''),
  'MonetaryAccountExternal?': MonetaryAccountExternalSchema.describe(''),
  'MonetaryAccountInvestment?': MonetaryAccountInvestmentSchema.describe(''),
  'MonetaryAccountJoint?': MonetaryAccountJointSchema.describe(''),
  'MonetaryAccountLight?': MonetaryAccountLightSchema.describe(''),
  'MonetaryAccountSavings?': MonetaryAccountSavingsSchema.describe(''),
})

export type MonetaryAccountRead = typeof MonetaryAccountReadSchema.infer

export const MonetaryAccountSavingsCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountSavingsCreate = typeof MonetaryAccountSavingsCreateSchema.infer

export const MonetaryAccountSavingsListingSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountSavings.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountSavings.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountSavings.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountSavings's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountSavings can be 'in the red'. Must be 0 EUR or omitted.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
  ),
  'savings_goal?': AmountSchema.describe('The Savings Goal set for this MonetaryAccountSavings.'),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountSavings.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountSavings's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountSavings.',
  ),
})

export type MonetaryAccountSavingsListing = typeof MonetaryAccountSavingsListingSchema.infer

export const MonetaryAccountSavingsReadSchema = type({
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountSavings.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountSavings.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountSavings.',
  ),
  'created?': type('string').describe("The timestamp of the MonetaryAccountSavings's creation."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountSavings can be 'in the red'. Must be 0 EUR or omitted.",
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
  ),
  'savings_goal?': AmountSchema.describe('The Savings Goal set for this MonetaryAccountSavings.'),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountSavings.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountSavings's last update."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountSavings.',
  ),
})

export type MonetaryAccountSavingsRead = typeof MonetaryAccountSavingsReadSchema.infer

export const MonetaryAccountSavingsUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountSavingsUpdate = typeof MonetaryAccountSavingsUpdateSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = type({})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema.infer

export const NoteAttachmentBunqMeFundraiserResultSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentBunqMeFundraiserResult =
  typeof NoteAttachmentBunqMeFundraiserResultSchema.infer

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBunqMeFundraiserResultCreate =
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema.infer

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = type({})

export type NoteAttachmentBunqMeFundraiserResultDelete =
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema.infer

export const NoteAttachmentBunqMeFundraiserResultListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentBunqMeFundraiserResultListing =
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema.infer

export const NoteAttachmentBunqMeFundraiserResultReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentBunqMeFundraiserResultRead =
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema.infer

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBunqMeFundraiserResultUpdate =
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema.infer

export const NoteAttachmentDraftPaymentSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentDraftPayment = typeof NoteAttachmentDraftPaymentSchema.infer

export const NoteAttachmentDraftPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentDraftPaymentCreate = typeof NoteAttachmentDraftPaymentCreateSchema.infer

export const NoteAttachmentDraftPaymentDeleteSchema = type({})

export type NoteAttachmentDraftPaymentDelete = typeof NoteAttachmentDraftPaymentDeleteSchema.infer

export const NoteAttachmentDraftPaymentListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentDraftPaymentListing = typeof NoteAttachmentDraftPaymentListingSchema.infer

export const NoteAttachmentDraftPaymentReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentDraftPaymentRead = typeof NoteAttachmentDraftPaymentReadSchema.infer

export const NoteAttachmentDraftPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentDraftPaymentUpdate = typeof NoteAttachmentDraftPaymentUpdateSchema.infer

export const NoteAttachmentIdealMerchantTransactionSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentIdealMerchantTransaction =
  typeof NoteAttachmentIdealMerchantTransactionSchema.infer

export const NoteAttachmentIdealMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentIdealMerchantTransactionCreate =
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema.infer

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = type({})

export type NoteAttachmentIdealMerchantTransactionDelete =
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema.infer

export const NoteAttachmentIdealMerchantTransactionListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentIdealMerchantTransactionListing =
  typeof NoteAttachmentIdealMerchantTransactionListingSchema.infer

export const NoteAttachmentIdealMerchantTransactionReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentIdealMerchantTransactionRead =
  typeof NoteAttachmentIdealMerchantTransactionReadSchema.infer

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentIdealMerchantTransactionUpdate =
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema.infer

export const NoteAttachmentMasterCardActionSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentMasterCardAction = typeof NoteAttachmentMasterCardActionSchema.infer

export const NoteAttachmentMasterCardActionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentMasterCardActionCreate =
  typeof NoteAttachmentMasterCardActionCreateSchema.infer

export const NoteAttachmentMasterCardActionDeleteSchema = type({})

export type NoteAttachmentMasterCardActionDelete =
  typeof NoteAttachmentMasterCardActionDeleteSchema.infer

export const NoteAttachmentMasterCardActionListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentMasterCardActionListing =
  typeof NoteAttachmentMasterCardActionListingSchema.infer

export const NoteAttachmentMasterCardActionReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentMasterCardActionRead =
  typeof NoteAttachmentMasterCardActionReadSchema.infer

export const NoteAttachmentMasterCardActionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentMasterCardActionUpdate =
  typeof NoteAttachmentMasterCardActionUpdateSchema.infer

export const NoteAttachmentPaymentSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentPayment = typeof NoteAttachmentPaymentSchema.infer

export const NoteAttachmentPaymentBatchSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentPaymentBatch = typeof NoteAttachmentPaymentBatchSchema.infer

export const NoteAttachmentPaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentBatchCreate = typeof NoteAttachmentPaymentBatchCreateSchema.infer

export const NoteAttachmentPaymentBatchDeleteSchema = type({})

export type NoteAttachmentPaymentBatchDelete = typeof NoteAttachmentPaymentBatchDeleteSchema.infer

export const NoteAttachmentPaymentBatchListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentPaymentBatchListing = typeof NoteAttachmentPaymentBatchListingSchema.infer

export const NoteAttachmentPaymentBatchReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentPaymentBatchRead = typeof NoteAttachmentPaymentBatchReadSchema.infer

export const NoteAttachmentPaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentBatchUpdate = typeof NoteAttachmentPaymentBatchUpdateSchema.infer

export const NoteAttachmentPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentCreate = typeof NoteAttachmentPaymentCreateSchema.infer

export const NoteAttachmentPaymentDeleteSchema = type({})

export type NoteAttachmentPaymentDelete = typeof NoteAttachmentPaymentDeleteSchema.infer

export const NoteAttachmentPaymentListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentPaymentListing = typeof NoteAttachmentPaymentListingSchema.infer

export const NoteAttachmentPaymentReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentPaymentRead = typeof NoteAttachmentPaymentReadSchema.infer

export const NoteAttachmentPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentUpdate = typeof NoteAttachmentPaymentUpdateSchema.infer

export const NoteAttachmentRequestInquirySchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentRequestInquiry = typeof NoteAttachmentRequestInquirySchema.infer

export const NoteAttachmentRequestInquiryBatchSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentRequestInquiryBatch = typeof NoteAttachmentRequestInquiryBatchSchema.infer

export const NoteAttachmentRequestInquiryBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryBatchCreate =
  typeof NoteAttachmentRequestInquiryBatchCreateSchema.infer

export const NoteAttachmentRequestInquiryBatchDeleteSchema = type({})

export type NoteAttachmentRequestInquiryBatchDelete =
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema.infer

export const NoteAttachmentRequestInquiryBatchListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentRequestInquiryBatchListing =
  typeof NoteAttachmentRequestInquiryBatchListingSchema.infer

export const NoteAttachmentRequestInquiryBatchReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentRequestInquiryBatchRead =
  typeof NoteAttachmentRequestInquiryBatchReadSchema.infer

export const NoteAttachmentRequestInquiryBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryBatchUpdate =
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema.infer

export const NoteAttachmentRequestInquiryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryCreate =
  typeof NoteAttachmentRequestInquiryCreateSchema.infer

export const NoteAttachmentRequestInquiryDeleteSchema = type({})

export type NoteAttachmentRequestInquiryDelete =
  typeof NoteAttachmentRequestInquiryDeleteSchema.infer

export const NoteAttachmentRequestInquiryListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentRequestInquiryListing =
  typeof NoteAttachmentRequestInquiryListingSchema.infer

export const NoteAttachmentRequestInquiryReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentRequestInquiryRead = typeof NoteAttachmentRequestInquiryReadSchema.infer

export const NoteAttachmentRequestInquiryUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryUpdate =
  typeof NoteAttachmentRequestInquiryUpdateSchema.infer

export const NoteAttachmentRequestResponseSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentRequestResponse = typeof NoteAttachmentRequestResponseSchema.infer

export const NoteAttachmentRequestResponseCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestResponseCreate =
  typeof NoteAttachmentRequestResponseCreateSchema.infer

export const NoteAttachmentRequestResponseDeleteSchema = type({})

export type NoteAttachmentRequestResponseDelete =
  typeof NoteAttachmentRequestResponseDeleteSchema.infer

export const NoteAttachmentRequestResponseListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentRequestResponseListing =
  typeof NoteAttachmentRequestResponseListingSchema.infer

export const NoteAttachmentRequestResponseReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentRequestResponseRead = typeof NoteAttachmentRequestResponseReadSchema.infer

export const NoteAttachmentRequestResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestResponseUpdate =
  typeof NoteAttachmentRequestResponseUpdateSchema.infer

export const NoteAttachmentScheduleInstanceSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentScheduleInstance = typeof NoteAttachmentScheduleInstanceSchema.infer

export const NoteAttachmentScheduleInstanceCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleInstanceCreate =
  typeof NoteAttachmentScheduleInstanceCreateSchema.infer

export const NoteAttachmentScheduleInstanceDeleteSchema = type({})

export type NoteAttachmentScheduleInstanceDelete =
  typeof NoteAttachmentScheduleInstanceDeleteSchema.infer

export const NoteAttachmentScheduleInstanceListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentScheduleInstanceListing =
  typeof NoteAttachmentScheduleInstanceListingSchema.infer

export const NoteAttachmentScheduleInstanceReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentScheduleInstanceRead =
  typeof NoteAttachmentScheduleInstanceReadSchema.infer

export const NoteAttachmentScheduleInstanceUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleInstanceUpdate =
  typeof NoteAttachmentScheduleInstanceUpdateSchema.infer

export const NoteAttachmentSchedulePaymentSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentSchedulePayment = typeof NoteAttachmentSchedulePaymentSchema.infer

export const NoteAttachmentSchedulePaymentBatchSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentSchedulePaymentBatch =
  typeof NoteAttachmentSchedulePaymentBatchSchema.infer

export const NoteAttachmentSchedulePaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentBatchCreate =
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema.infer

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = type({})

export type NoteAttachmentSchedulePaymentBatchDelete =
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema.infer

export const NoteAttachmentSchedulePaymentBatchListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentSchedulePaymentBatchListing =
  typeof NoteAttachmentSchedulePaymentBatchListingSchema.infer

export const NoteAttachmentSchedulePaymentBatchReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentSchedulePaymentBatchRead =
  typeof NoteAttachmentSchedulePaymentBatchReadSchema.infer

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentBatchUpdate =
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema.infer

export const NoteAttachmentSchedulePaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentCreate =
  typeof NoteAttachmentSchedulePaymentCreateSchema.infer

export const NoteAttachmentSchedulePaymentDeleteSchema = type({})

export type NoteAttachmentSchedulePaymentDelete =
  typeof NoteAttachmentSchedulePaymentDeleteSchema.infer

export const NoteAttachmentSchedulePaymentListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentSchedulePaymentListing =
  typeof NoteAttachmentSchedulePaymentListingSchema.infer

export const NoteAttachmentSchedulePaymentReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentSchedulePaymentRead = typeof NoteAttachmentSchedulePaymentReadSchema.infer

export const NoteAttachmentSchedulePaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentUpdate =
  typeof NoteAttachmentSchedulePaymentUpdateSchema.infer

export const NoteAttachmentSofortMerchantTransactionSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentSofortMerchantTransaction =
  typeof NoteAttachmentSofortMerchantTransactionSchema.infer

export const NoteAttachmentSofortMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSofortMerchantTransactionCreate =
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema.infer

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = type({})

export type NoteAttachmentSofortMerchantTransactionDelete =
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema.infer

export const NoteAttachmentSofortMerchantTransactionListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentSofortMerchantTransactionListing =
  typeof NoteAttachmentSofortMerchantTransactionListingSchema.infer

export const NoteAttachmentSofortMerchantTransactionReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentSofortMerchantTransactionRead =
  typeof NoteAttachmentSofortMerchantTransactionReadSchema.infer

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSofortMerchantTransactionUpdate =
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema.infer

export const NoteAttachmentWhitelistResultSchema = type({
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
  'description?': type('string').describe('Optional description of the attachment.'),
})

export type NoteAttachmentWhitelistResult = typeof NoteAttachmentWhitelistResultSchema.infer

export const NoteAttachmentWhitelistResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentWhitelistResultCreate =
  typeof NoteAttachmentWhitelistResultCreateSchema.infer

export const NoteAttachmentWhitelistResultDeleteSchema = type({})

export type NoteAttachmentWhitelistResultDelete =
  typeof NoteAttachmentWhitelistResultDeleteSchema.infer

export const NoteAttachmentWhitelistResultListingSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentWhitelistResultListing =
  typeof NoteAttachmentWhitelistResultListingSchema.infer

export const NoteAttachmentWhitelistResultReadSchema = type({
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'description?': type('string').describe('Optional description of the attachment.'),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteAttachmentWhitelistResultRead = typeof NoteAttachmentWhitelistResultReadSchema.infer

export const NoteAttachmentWhitelistResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentWhitelistResultUpdate =
  typeof NoteAttachmentWhitelistResultUpdateSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPayment =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = type({})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema.infer

export const NoteTextBunqMeFundraiserResultSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBunqMeFundraiserResult = typeof NoteTextBunqMeFundraiserResultSchema.infer

export const NoteTextBunqMeFundraiserResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBunqMeFundraiserResultCreate =
  typeof NoteTextBunqMeFundraiserResultCreateSchema.infer

export const NoteTextBunqMeFundraiserResultDeleteSchema = type({})

export type NoteTextBunqMeFundraiserResultDelete =
  typeof NoteTextBunqMeFundraiserResultDeleteSchema.infer

export const NoteTextBunqMeFundraiserResultListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextBunqMeFundraiserResultListing =
  typeof NoteTextBunqMeFundraiserResultListingSchema.infer

export const NoteTextBunqMeFundraiserResultReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextBunqMeFundraiserResultRead =
  typeof NoteTextBunqMeFundraiserResultReadSchema.infer

export const NoteTextBunqMeFundraiserResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBunqMeFundraiserResultUpdate =
  typeof NoteTextBunqMeFundraiserResultUpdateSchema.infer

export const NoteTextDraftPaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextDraftPayment = typeof NoteTextDraftPaymentSchema.infer

export const NoteTextDraftPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextDraftPaymentCreate = typeof NoteTextDraftPaymentCreateSchema.infer

export const NoteTextDraftPaymentDeleteSchema = type({})

export type NoteTextDraftPaymentDelete = typeof NoteTextDraftPaymentDeleteSchema.infer

export const NoteTextDraftPaymentListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextDraftPaymentListing = typeof NoteTextDraftPaymentListingSchema.infer

export const NoteTextDraftPaymentReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextDraftPaymentRead = typeof NoteTextDraftPaymentReadSchema.infer

export const NoteTextDraftPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextDraftPaymentUpdate = typeof NoteTextDraftPaymentUpdateSchema.infer

export const NoteTextIdealMerchantTransactionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextIdealMerchantTransaction = typeof NoteTextIdealMerchantTransactionSchema.infer

export const NoteTextIdealMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextIdealMerchantTransactionCreate =
  typeof NoteTextIdealMerchantTransactionCreateSchema.infer

export const NoteTextIdealMerchantTransactionDeleteSchema = type({})

export type NoteTextIdealMerchantTransactionDelete =
  typeof NoteTextIdealMerchantTransactionDeleteSchema.infer

export const NoteTextIdealMerchantTransactionListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextIdealMerchantTransactionListing =
  typeof NoteTextIdealMerchantTransactionListingSchema.infer

export const NoteTextIdealMerchantTransactionReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextIdealMerchantTransactionRead =
  typeof NoteTextIdealMerchantTransactionReadSchema.infer

export const NoteTextIdealMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextIdealMerchantTransactionUpdate =
  typeof NoteTextIdealMerchantTransactionUpdateSchema.infer

export const NoteTextMasterCardActionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextMasterCardAction = typeof NoteTextMasterCardActionSchema.infer

export const NoteTextMasterCardActionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextMasterCardActionCreate = typeof NoteTextMasterCardActionCreateSchema.infer

export const NoteTextMasterCardActionDeleteSchema = type({})

export type NoteTextMasterCardActionDelete = typeof NoteTextMasterCardActionDeleteSchema.infer

export const NoteTextMasterCardActionListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextMasterCardActionListing = typeof NoteTextMasterCardActionListingSchema.infer

export const NoteTextMasterCardActionReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextMasterCardActionRead = typeof NoteTextMasterCardActionReadSchema.infer

export const NoteTextMasterCardActionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextMasterCardActionUpdate = typeof NoteTextMasterCardActionUpdateSchema.infer

export const NoteTextPaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPayment = typeof NoteTextPaymentSchema.infer

export const NoteTextPaymentBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentBatch = typeof NoteTextPaymentBatchSchema.infer

export const NoteTextPaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentBatchCreate = typeof NoteTextPaymentBatchCreateSchema.infer

export const NoteTextPaymentBatchDeleteSchema = type({})

export type NoteTextPaymentBatchDelete = typeof NoteTextPaymentBatchDeleteSchema.infer

export const NoteTextPaymentBatchListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextPaymentBatchListing = typeof NoteTextPaymentBatchListingSchema.infer

export const NoteTextPaymentBatchReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextPaymentBatchRead = typeof NoteTextPaymentBatchReadSchema.infer

export const NoteTextPaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentBatchUpdate = typeof NoteTextPaymentBatchUpdateSchema.infer

export const NoteTextPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentCreate = typeof NoteTextPaymentCreateSchema.infer

export const NoteTextPaymentDeleteSchema = type({})

export type NoteTextPaymentDelete = typeof NoteTextPaymentDeleteSchema.infer

export const NoteTextPaymentListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextPaymentListing = typeof NoteTextPaymentListingSchema.infer

export const NoteTextPaymentReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextPaymentRead = typeof NoteTextPaymentReadSchema.infer

export const NoteTextPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentUpdate = typeof NoteTextPaymentUpdateSchema.infer

export const NoteTextRequestInquirySchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiry = typeof NoteTextRequestInquirySchema.infer

export const NoteTextRequestInquiryBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiryBatch = typeof NoteTextRequestInquiryBatchSchema.infer

export const NoteTextRequestInquiryBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryBatchCreate = typeof NoteTextRequestInquiryBatchCreateSchema.infer

export const NoteTextRequestInquiryBatchDeleteSchema = type({})

export type NoteTextRequestInquiryBatchDelete = typeof NoteTextRequestInquiryBatchDeleteSchema.infer

export const NoteTextRequestInquiryBatchListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextRequestInquiryBatchListing =
  typeof NoteTextRequestInquiryBatchListingSchema.infer

export const NoteTextRequestInquiryBatchReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextRequestInquiryBatchRead = typeof NoteTextRequestInquiryBatchReadSchema.infer

export const NoteTextRequestInquiryBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryBatchUpdate = typeof NoteTextRequestInquiryBatchUpdateSchema.infer

export const NoteTextRequestInquiryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryCreate = typeof NoteTextRequestInquiryCreateSchema.infer

export const NoteTextRequestInquiryDeleteSchema = type({})

export type NoteTextRequestInquiryDelete = typeof NoteTextRequestInquiryDeleteSchema.infer

export const NoteTextRequestInquiryListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextRequestInquiryListing = typeof NoteTextRequestInquiryListingSchema.infer

export const NoteTextRequestInquiryReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextRequestInquiryRead = typeof NoteTextRequestInquiryReadSchema.infer

export const NoteTextRequestInquiryUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryUpdate = typeof NoteTextRequestInquiryUpdateSchema.infer

export const NoteTextRequestResponseSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestResponse = typeof NoteTextRequestResponseSchema.infer

export const NoteTextRequestResponseCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestResponseCreate = typeof NoteTextRequestResponseCreateSchema.infer

export const NoteTextRequestResponseDeleteSchema = type({})

export type NoteTextRequestResponseDelete = typeof NoteTextRequestResponseDeleteSchema.infer

export const NoteTextRequestResponseListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextRequestResponseListing = typeof NoteTextRequestResponseListingSchema.infer

export const NoteTextRequestResponseReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextRequestResponseRead = typeof NoteTextRequestResponseReadSchema.infer

export const NoteTextRequestResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestResponseUpdate = typeof NoteTextRequestResponseUpdateSchema.infer

export const NoteTextScheduleInstanceSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleInstance = typeof NoteTextScheduleInstanceSchema.infer

export const NoteTextScheduleInstanceCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleInstanceCreate = typeof NoteTextScheduleInstanceCreateSchema.infer

export const NoteTextScheduleInstanceDeleteSchema = type({})

export type NoteTextScheduleInstanceDelete = typeof NoteTextScheduleInstanceDeleteSchema.infer

export const NoteTextScheduleInstanceListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextScheduleInstanceListing = typeof NoteTextScheduleInstanceListingSchema.infer

export const NoteTextScheduleInstanceReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextScheduleInstanceRead = typeof NoteTextScheduleInstanceReadSchema.infer

export const NoteTextScheduleInstanceUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleInstanceUpdate = typeof NoteTextScheduleInstanceUpdateSchema.infer

export const NoteTextSchedulePaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePayment = typeof NoteTextSchedulePaymentSchema.infer

export const NoteTextSchedulePaymentBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentBatch = typeof NoteTextSchedulePaymentBatchSchema.infer

export const NoteTextSchedulePaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentBatchCreate =
  typeof NoteTextSchedulePaymentBatchCreateSchema.infer

export const NoteTextSchedulePaymentBatchDeleteSchema = type({})

export type NoteTextSchedulePaymentBatchDelete =
  typeof NoteTextSchedulePaymentBatchDeleteSchema.infer

export const NoteTextSchedulePaymentBatchListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextSchedulePaymentBatchListing =
  typeof NoteTextSchedulePaymentBatchListingSchema.infer

export const NoteTextSchedulePaymentBatchReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextSchedulePaymentBatchRead = typeof NoteTextSchedulePaymentBatchReadSchema.infer

export const NoteTextSchedulePaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentBatchUpdate =
  typeof NoteTextSchedulePaymentBatchUpdateSchema.infer

export const NoteTextSchedulePaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentCreate = typeof NoteTextSchedulePaymentCreateSchema.infer

export const NoteTextSchedulePaymentDeleteSchema = type({})

export type NoteTextSchedulePaymentDelete = typeof NoteTextSchedulePaymentDeleteSchema.infer

export const NoteTextSchedulePaymentListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextSchedulePaymentListing = typeof NoteTextSchedulePaymentListingSchema.infer

export const NoteTextSchedulePaymentReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextSchedulePaymentRead = typeof NoteTextSchedulePaymentReadSchema.infer

export const NoteTextSchedulePaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentUpdate = typeof NoteTextSchedulePaymentUpdateSchema.infer

export const NoteTextSofortMerchantTransactionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSofortMerchantTransaction = typeof NoteTextSofortMerchantTransactionSchema.infer

export const NoteTextSofortMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSofortMerchantTransactionCreate =
  typeof NoteTextSofortMerchantTransactionCreateSchema.infer

export const NoteTextSofortMerchantTransactionDeleteSchema = type({})

export type NoteTextSofortMerchantTransactionDelete =
  typeof NoteTextSofortMerchantTransactionDeleteSchema.infer

export const NoteTextSofortMerchantTransactionListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextSofortMerchantTransactionListing =
  typeof NoteTextSofortMerchantTransactionListingSchema.infer

export const NoteTextSofortMerchantTransactionReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextSofortMerchantTransactionRead =
  typeof NoteTextSofortMerchantTransactionReadSchema.infer

export const NoteTextSofortMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSofortMerchantTransactionUpdate =
  typeof NoteTextSofortMerchantTransactionUpdateSchema.infer

export const NoteTextWhitelistResultSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextWhitelistResult = typeof NoteTextWhitelistResultSchema.infer

export const NoteTextWhitelistResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextWhitelistResultCreate = typeof NoteTextWhitelistResultCreateSchema.infer

export const NoteTextWhitelistResultDeleteSchema = type({})

export type NoteTextWhitelistResultDelete = typeof NoteTextWhitelistResultDeleteSchema.infer

export const NoteTextWhitelistResultListingSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextWhitelistResultListing = typeof NoteTextWhitelistResultListingSchema.infer

export const NoteTextWhitelistResultReadSchema = type({
  'content?': type('string').describe('The content of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the note.'),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type NoteTextWhitelistResultRead = typeof NoteTextWhitelistResultReadSchema.infer

export const NoteTextWhitelistResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextWhitelistResultUpdate = typeof NoteTextWhitelistResultUpdateSchema.infer

export const NotificationFilterEmailSchema = scope({
  NotificationFilterEmailSchema: {
    'notification_filters?': [
      'NotificationFilterEmailSchema[]',
      '@',
      'The types of notifications that will result in a email notification for this user.',
    ],
  },
}).export().NotificationFilterEmailSchema

export type NotificationFilterEmail = typeof NotificationFilterEmailSchema.infer

export const NotificationFilterEmailCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterEmailCreate = typeof NotificationFilterEmailCreateSchema.infer

export const NotificationFilterEmailListingSchema = type({
  'notification_filters?': type(NotificationFilterEmailSchema)
    .array()
    .describe('The types of notifications that will result in a email notification for this user.'),
})

export type NotificationFilterEmailListing = typeof NotificationFilterEmailListingSchema.infer

export const NotificationFilterPushSchema = scope({
  NotificationFilterPushSchema: {
    'notification_filters?': [
      'NotificationFilterPushSchema[]',
      '@',
      'The types of notifications that will result in a push notification for this user.',
    ],
  },
}).export().NotificationFilterPushSchema

export type NotificationFilterPush = typeof NotificationFilterPushSchema.infer

export const NotificationFilterPushCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterPushCreate = typeof NotificationFilterPushCreateSchema.infer

export const NotificationFilterPushListingSchema = type({
  'notification_filters?': type(NotificationFilterPushSchema)
    .array()
    .describe('The types of notifications that will result in a push notification for this user.'),
})

export type NotificationFilterPushListing = typeof NotificationFilterPushListingSchema.infer

export const NotificationFilterUrlSchema = scope({
  NotificationFilterUrlSchema: {
    'notification_filters?': [
      'NotificationFilterUrlSchema[]',
      '@',
      'The types of notifications that will result in a url notification for this user.',
    ],
  },
}).export().NotificationFilterUrlSchema

export type NotificationFilterUrl = typeof NotificationFilterUrlSchema.infer

export const NotificationFilterUrlCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterUrlCreate = typeof NotificationFilterUrlCreateSchema.infer

export const NotificationFilterUrlListingSchema = type({
  'notification_filters?': type(NotificationFilterUrlSchema)
    .array()
    .describe('The types of notifications that will result in a url notification for this user.'),
})

export type NotificationFilterUrlListing = typeof NotificationFilterUrlListingSchema.infer

export const NotificationFilterUrlMonetaryAccountSchema = type({
  'notification_filters?': type(NotificationFilterUrlSchema)
    .array()
    .describe(
      'The types of notifications that will result in a url notification for this monetary account.',
    ),
})

export type NotificationFilterUrlMonetaryAccount =
  typeof NotificationFilterUrlMonetaryAccountSchema.infer

export const NotificationFilterUrlMonetaryAccountCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterUrlMonetaryAccountCreate =
  typeof NotificationFilterUrlMonetaryAccountCreateSchema.infer

export const NotificationFilterUrlMonetaryAccountListingSchema = type({
  'notification_filters?': type(NotificationFilterUrlSchema)
    .array()
    .describe(
      'The types of notifications that will result in a url notification for this monetary account.',
    ),
})

export type NotificationFilterUrlMonetaryAccountListing =
  typeof NotificationFilterUrlMonetaryAccountListingSchema.infer

export const OauthCallbackUrlSchema = type({
  url: type('string').describe('The URL for this callback.'),
})

export type OauthCallbackUrl = typeof OauthCallbackUrlSchema.infer

export const OauthCallbackUrlCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthCallbackUrlCreate = typeof OauthCallbackUrlCreateSchema.infer

export const OauthCallbackUrlDeleteSchema = type({})

export type OauthCallbackUrlDelete = typeof OauthCallbackUrlDeleteSchema.infer

export const OauthCallbackUrlListingSchema = type({
  'url?': type('string').describe('The URL for this callback.'),
})

export type OauthCallbackUrlListing = typeof OauthCallbackUrlListingSchema.infer

export const OauthCallbackUrlReadSchema = type({
  'url?': type('string').describe('The URL for this callback.'),
})

export type OauthCallbackUrlRead = typeof OauthCallbackUrlReadSchema.infer

export const OauthCallbackUrlUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthCallbackUrlUpdate = typeof OauthCallbackUrlUpdateSchema.infer

export const OauthClientSchema = type({
  'status?': type('string').describe('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
})

export type OauthClient = typeof OauthClientSchema.infer

export const OauthClientCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthClientCreate = typeof OauthClientCreateSchema.infer

export const OauthClientListingSchema = type({
  'callback_url?': type(OauthCallbackUrlSchema)
    .array()
    .describe('The callback URLs which are bound to this Oauth Client'),
  'client_id?': type('string').describe('The Client ID associated with this Oauth Client'),
  'display_name?': type('string').describe('The display name of this Oauth Client'),
  'id?': type('number.integer').describe('Id of the client.'),
  'secret?': type('string').describe('Secret associated with this Oauth Client'),
  'status?': type('string').describe(
    'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
  ),
})

export type OauthClientListing = typeof OauthClientListingSchema.infer

export const OauthClientReadSchema = type({
  'callback_url?': type(OauthCallbackUrlSchema)
    .array()
    .describe('The callback URLs which are bound to this Oauth Client'),
  'client_id?': type('string').describe('The Client ID associated with this Oauth Client'),
  'display_name?': type('string').describe('The display name of this Oauth Client'),
  'id?': type('number.integer').describe('Id of the client.'),
  'secret?': type('string').describe('Secret associated with this Oauth Client'),
  'status?': type('string').describe(
    'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
  ),
})

export type OauthClientRead = typeof OauthClientReadSchema.infer

export const OauthClientUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthClientUpdate = typeof OauthClientUpdateSchema.infer

export const PaymentAutoAllocateDefinitionSchema = type({
  'amount?': AmountSchema.describe('The amount to allocate.'),
  'counterparty_alias?': PointerSchema.describe(
    'The alias of the party we are allocating the money to.',
  ),
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was created.',
  ),
  'description?': type('string').describe('The description for the payment.'),
  'fraction?': type('number.integer').describe(
    "The percentage of the triggering payment's amount to allocate.",
  ),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateDefinition.'),
  type: type('string').describe('The type of definition.'),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
  ),
})

export type PaymentAutoAllocateDefinition = typeof PaymentAutoAllocateDefinitionSchema.infer

export const PaymentAutoAllocateSchema = type({
  definition: type(PaymentAutoAllocateDefinitionSchema)
    .array()
    .describe('The definition of how the money should be allocated.'),
  payment_id: type('number.integer').describe(
    'The payment that should be used to define the triggers for the payment auto allocate.',
  ),
  type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
})

export type PaymentAutoAllocate = typeof PaymentAutoAllocateSchema.infer

export const PaymentAutoAllocateCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentAutoAllocateCreate = typeof PaymentAutoAllocateCreateSchema.infer

export const PaymentAutoAllocateDefinitionListingSchema = type({
  'amount?': AmountSchema.describe('The amount to allocate.'),
  'counterparty_alias?': PointerSchema.describe(
    'The alias of the party we are allocating the money to.',
  ),
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was created.',
  ),
  'description?': type('string').describe('The description for the payment.'),
  'fraction?': type('number.integer').describe(
    "The percentage of the triggering payment's amount to allocate.",
  ),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateDefinition.'),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
  ),
})

export type PaymentAutoAllocateDefinitionListing =
  typeof PaymentAutoAllocateDefinitionListingSchema.infer

export const PaymentAutoAllocateDeleteSchema = type({})

export type PaymentAutoAllocateDelete = typeof PaymentAutoAllocateDeleteSchema.infer

export const PaymentAutoAllocateInstanceListingSchema = type({
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was created.',
  ),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The error message, if the payment auto allocating failed.'),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateInstance.'),
  'payment_auto_allocate_id?': type('number.integer').describe(
    'The ID of the payment auto allocate this instance belongs to.',
  ),
  'payment_batch?': PaymentBatchSchema.describe('The payment batch allocating all the payments.'),
  'payment_id?': type('number.integer').describe(
    'The ID of the payment that triggered the allocating of the payments.',
  ),
  'status?': type('string').describe(
    'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was last updated.',
  ),
})

export type PaymentAutoAllocateInstanceListing =
  typeof PaymentAutoAllocateInstanceListingSchema.infer

export const PaymentAutoAllocateInstanceReadSchema = type({
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was created.',
  ),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The error message, if the payment auto allocating failed.'),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateInstance.'),
  'payment_auto_allocate_id?': type('number.integer').describe(
    'The ID of the payment auto allocate this instance belongs to.',
  ),
  'payment_batch?': PaymentBatchSchema.describe('The payment batch allocating all the payments.'),
  'payment_id?': type('number.integer').describe(
    'The ID of the payment that triggered the allocating of the payments.',
  ),
  'status?': type('string').describe(
    'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was last updated.',
  ),
})

export type PaymentAutoAllocateInstanceRead = typeof PaymentAutoAllocateInstanceReadSchema.infer

export const PaymentAutoAllocateListingSchema = type({
  'created?': type('string').describe('The timestamp when the PaymentAutoAllocate was created.'),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocate.'),
  'payment?': PaymentSchema.describe(
    'The payment that was used to define the triggers for this payment auto allocate.',
  ),
  'status?': type('string').describe('The status.'),
  'trigger_amount?': AmountSchema.describe(
    'The amount on which this payment auto allocate will be triggered.',
  ),
  'type?': type('string').describe('The type.'),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocate was last updated.',
  ),
})

export type PaymentAutoAllocateListing = typeof PaymentAutoAllocateListingSchema.infer

export const PaymentAutoAllocateReadSchema = type({
  'created?': type('string').describe('The timestamp when the PaymentAutoAllocate was created.'),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocate.'),
  'payment?': PaymentSchema.describe(
    'The payment that was used to define the triggers for this payment auto allocate.',
  ),
  'status?': type('string').describe('The status.'),
  'trigger_amount?': AmountSchema.describe(
    'The amount on which this payment auto allocate will be triggered.',
  ),
  'type?': type('string').describe('The type.'),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocate was last updated.',
  ),
})

export type PaymentAutoAllocateRead = typeof PaymentAutoAllocateReadSchema.infer

export const PaymentAutoAllocateUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentAutoAllocateUpdate = typeof PaymentAutoAllocateUpdateSchema.infer

export const PaymentAutoAllocateUserListingSchema = type({
  'PaymentAutoAllocate?': PaymentAutoAllocateSchema.describe(''),
})

export type PaymentAutoAllocateUserListing = typeof PaymentAutoAllocateUserListingSchema.infer

export const PaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentBatchCreate = typeof PaymentBatchCreateSchema.infer

export const PaymentBatchListingSchema = type({
  'payments?': PaymentBatchAnchoredPaymentSchema.describe('The list of mutations that were made.'),
})

export type PaymentBatchListing = typeof PaymentBatchListingSchema.infer

export const PaymentBatchReadSchema = type({
  'payments?': PaymentBatchAnchoredPaymentSchema.describe('The list of mutations that were made.'),
})

export type PaymentBatchRead = typeof PaymentBatchReadSchema.infer

export const PaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentBatchUpdate = typeof PaymentBatchUpdateSchema.infer

export const PaymentCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created Payment.'),
})

export type PaymentCreate = typeof PaymentCreateSchema.infer

export const PaymentListingSchema = type({
  'address_billing?': AddressSchema.describe(
    'A billing Address provided with the Payment, currently unused.',
  ),
  'address_shipping?': AddressSchema.describe(
    'A shipping Address provided with the Payment, currently unused.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount?': AmountSchema.describe(
    'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the Payment.'),
  'balance_after_mutation?': AmountSchema.describe(
    'The new balance of the monetary account after the mutation.',
  ),
  'batch_id?': type('number.integer').describe(
    'The id of the PaymentBatch if this Payment was part of one.',
  ),
  'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
  'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
  'bunqto_time_responded?': type('string').describe(
    'The timestamp of when the bunq.to payment was responded to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'created?': type('string').describe('The timestamp when the Payment was done.'),
  'description?': type('string').describe(
    'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
  ),
  'geolocation?': GeolocationSchema.describe('The Geolocation where the Payment was done from.'),
  'id?': type('number.integer').describe('The id of the created Payment.'),
  'merchant_reference?': type('string').describe(
    'Optional data included with the Payment specific to the merchant.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
  ),
  'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema.describe(
    'A reference to the PaymentAutoAllocateInstance if it exists.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the JobScheduled if the Payment was scheduled.',
  ),
  'sub_type?': type('string').describe(
    'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
  ),
  'type?': type('string').describe(
    'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
  ),
  'updated?': type('string').describe(
    'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
  ),
})

export type PaymentListing = typeof PaymentListingSchema.infer

export const PaymentReadSchema = type({
  'address_billing?': AddressSchema.describe(
    'A billing Address provided with the Payment, currently unused.',
  ),
  'address_shipping?': AddressSchema.describe(
    'A shipping Address provided with the Payment, currently unused.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount?': AmountSchema.describe(
    'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the Payment.'),
  'balance_after_mutation?': AmountSchema.describe(
    'The new balance of the monetary account after the mutation.',
  ),
  'batch_id?': type('number.integer').describe(
    'The id of the PaymentBatch if this Payment was part of one.',
  ),
  'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
  'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
  'bunqto_time_responded?': type('string').describe(
    'The timestamp of when the bunq.to payment was responded to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'created?': type('string').describe('The timestamp when the Payment was done.'),
  'description?': type('string').describe(
    'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
  ),
  'geolocation?': GeolocationSchema.describe('The Geolocation where the Payment was done from.'),
  'id?': type('number.integer').describe('The id of the created Payment.'),
  'merchant_reference?': type('string').describe(
    'Optional data included with the Payment specific to the merchant.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
  ),
  'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema.describe(
    'A reference to the PaymentAutoAllocateInstance if it exists.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the JobScheduled if the Payment was scheduled.',
  ),
  'sub_type?': type('string').describe(
    'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
  ),
  'type?': type('string').describe(
    'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
  ),
  'updated?': type('string').describe(
    'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
  ),
})

export type PaymentRead = typeof PaymentReadSchema.infer

export const PaymentServiceProviderCredentialSchema = type({
  client_payment_service_provider_certificate: type('string').describe(
    'Payment Services Directive 2 compatible QSEAL certificate',
  ),
  client_payment_service_provider_certificate_chain: type('string').describe(
    'Intermediate and root certificate belonging to the provided certificate.',
  ),
  client_public_key_signature: type('string').describe(
    'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
  ),
})

export type PaymentServiceProviderCredential = typeof PaymentServiceProviderCredentialSchema.infer

export const PaymentServiceProviderCredentialCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderCredentialCreate =
  typeof PaymentServiceProviderCredentialCreateSchema.infer

export const PermittedDeviceSchema = type({
  'description?': type('string').describe(
    'The description of the device that may use the credential.',
  ),
  'ip?': type('string').describe('The IP address of the device that may use the credential.'),
})

export type PermittedDevice = typeof PermittedDeviceSchema.infer

export const PaymentServiceProviderCredentialReadSchema = type({
  'created?': type('string').describe("The timestamp of the credential object's creation."),
  'expiry_time?': type('string').describe(
    'When the status is PENDING_FIRST_USE: when the credential expires.',
  ),
  'id?': type('number.integer').describe('The id of the credential.'),
  'permitted_device?': PermittedDeviceSchema.describe(
    'When the status is ACTIVE: the details of the device that may use the credential.',
  ),
  'status?': type('string').describe('The status of the credential.'),
  'token_value?': type('string').describe(
    'When the status is PENDING_FIRST_USE: the value of the token.',
  ),
  'updated?': type('string').describe("The timestamp of the credential object's last update."),
})

export type PaymentServiceProviderCredentialRead =
  typeof PaymentServiceProviderCredentialReadSchema.infer

export const PaymentServiceProviderDraftPaymentSchema = type({
  amount: AmountSchema.describe('The Amount to transfer with the Payment. Must be bigger than 0.'),
  counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
  counterparty_name: type('string').describe('The name of the counterparty.'),
  description: type('string').describe('Description of the payment.'),
  sender_iban: type('string').describe('The IBAN of the sender.'),
  'sender_name?': type('string').describe('The name of the sender.'),
  'status?': type('string').describe(
    'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
  ),
})

export type PaymentServiceProviderDraftPayment =
  typeof PaymentServiceProviderDraftPaymentSchema.infer

export const PaymentServiceProviderDraftPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderDraftPaymentCreate =
  typeof PaymentServiceProviderDraftPaymentCreateSchema.infer

export const PaymentServiceProviderDraftPaymentListingSchema = type({
  'amount?': AmountSchema.describe('The amount of the draft payment'),
  'receiver_iban?': type('string').describe('The sender IBAN.'),
  'sender_iban?': type('string').describe('The sender IBAN.'),
  'status?': type('string').describe('The status of the draft payment'),
})

export type PaymentServiceProviderDraftPaymentListing =
  typeof PaymentServiceProviderDraftPaymentListingSchema.infer

export const PaymentServiceProviderDraftPaymentReadSchema = type({
  'amount?': AmountSchema.describe('The amount of the draft payment'),
  'receiver_iban?': type('string').describe('The sender IBAN.'),
  'sender_iban?': type('string').describe('The sender IBAN.'),
  'status?': type('string').describe('The status of the draft payment'),
})

export type PaymentServiceProviderDraftPaymentRead =
  typeof PaymentServiceProviderDraftPaymentReadSchema.infer

export const PaymentServiceProviderDraftPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderDraftPaymentUpdate =
  typeof PaymentServiceProviderDraftPaymentUpdateSchema.infer

export const PermittedIpSchema = type({
  ip: type('string').describe('The IP address.'),
  'status?': type('string').describe(
    'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
  ),
})

export type PermittedIp = typeof PermittedIpSchema.infer

export const PermittedIpCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PermittedIpCreate = typeof PermittedIpCreateSchema.infer

export const PermittedIpListingSchema = type({
  'ip?': type('string').describe('The IP address.'),
  'status?': type('string').describe(
    'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
  ),
})

export type PermittedIpListing = typeof PermittedIpListingSchema.infer

export const PermittedIpReadSchema = type({
  'ip?': type('string').describe('The IP address.'),
  'status?': type('string').describe(
    'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
  ),
})

export type PermittedIpRead = typeof PermittedIpReadSchema.infer

export const PermittedIpUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PermittedIpUpdate = typeof PermittedIpUpdateSchema.infer

export const PlacePhotoLookupContentListingSchema = type({})

export type PlacePhotoLookupContentListing = typeof PlacePhotoLookupContentListingSchema.infer

export const RegistryMembershipSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount of the user who belongs to this RegistryMembership.',
  ),
  'auto_add_card_transaction?': type('string').describe(
    'The setting for for adding automatically card transactions to the registry.',
  ),
  'balance?': AmountSchema.describe('The balance of this RegistryMembership.'),
  'invitor?': LabelUserSchema.describe('The label of the user that sent the invite.'),
  'registry_id?': type('number.integer').describe('The registry id.'),
  'registry_title?': type('string').describe('The registry title.'),
  'status?': type('string').describe('The status of the RegistryMembership.'),
  'status_settlement?': type('string').describe(
    'The status of the settlement of the Registry. Can be PENDING or SETTLED.',
  ),
  'total_amount_spent?': AmountSchema.describe(
    'The total amount spent of this RegistryMembership.',
  ),
  'uuid?': type('string').describe('The UUID of the membership.'),
})

export type RegistryMembership = typeof RegistryMembershipSchema.infer

export const RegistrySettlementSchema = type({})

export type RegistrySettlement = typeof RegistrySettlementSchema.infer

export const RegistrySettlementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RegistrySettlementCreate = typeof RegistrySettlementCreateSchema.infer

export const RegistrySettlementItemSchema = type({
  'amount?': AmountSchema.describe('The amount of the RegistrySettlementItem.'),
  'membership_paying?': RegistryMembershipSchema.describe(
    'The membership of the user that has to pay.',
  ),
  'membership_receiving?': RegistryMembershipSchema.describe(
    'The membership of the user that will receive money.',
  ),
  'paying_user_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount of the user that has to pay the request.',
  ),
  'receiving_user_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount of the user that will receive the amount.',
  ),
})

export type RegistrySettlementItem = typeof RegistrySettlementItemSchema.infer

export const RegistrySettlementListingSchema = type({
  'created?': type('string').describe("The timestamp of the RegistrySettlement's creation."),
  'id?': type('number.integer').describe('The id of the RegistrySettlement.'),
  'items?': type(RegistrySettlementItemSchema).array().describe('List of RegistrySettlementItems'),
  'membership_settled?': RegistryMembershipSchema.describe(
    'The membership of the user that has settled the registry.',
  ),
  'number_of_entries?': type('number.integer').describe(
    "The number of RegistryEntry's associated with this RegistrySettlement.",
  ),
  'settled_by_alias?': RegistryMembershipSchema.describe(
    'The membership of the user that settled the Registry.',
  ),
  'settlement_time?': type('string').describe("The timestamp of the Registry's settlement."),
  'total_amount_spent?': AmountSchema.describe(
    'The total amount spent for the RegistrySettlement.',
  ),
  'updated?': type('string').describe("The timestamp of the RegistrySettlement's last update."),
})

export type RegistrySettlementListing = typeof RegistrySettlementListingSchema.infer

export const RegistrySettlementReadSchema = type({
  'created?': type('string').describe("The timestamp of the RegistrySettlement's creation."),
  'id?': type('number.integer').describe('The id of the RegistrySettlement.'),
  'items?': type(RegistrySettlementItemSchema).array().describe('List of RegistrySettlementItems'),
  'membership_settled?': RegistryMembershipSchema.describe(
    'The membership of the user that has settled the registry.',
  ),
  'number_of_entries?': type('number.integer').describe(
    "The number of RegistryEntry's associated with this RegistrySettlement.",
  ),
  'settled_by_alias?': RegistryMembershipSchema.describe(
    'The membership of the user that settled the Registry.',
  ),
  'settlement_time?': type('string').describe("The timestamp of the Registry's settlement."),
  'total_amount_spent?': AmountSchema.describe(
    'The total amount spent for the RegistrySettlement.',
  ),
  'updated?': type('string').describe("The timestamp of the RegistrySettlement's last update."),
})

export type RegistrySettlementRead = typeof RegistrySettlementReadSchema.infer

export const RequestInquiryBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RequestInquiryBatchCreate = typeof RequestInquiryBatchCreateSchema.infer

export const RequestInquiryBatchListingSchema = type({
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'request_inquiries?': type(RequestInquirySchema)
    .array()
    .describe('The list of requests that were made.'),
  'total_amount_inquired?': AmountSchema.describe(
    'The total amount originally inquired for this batch.',
  ),
})

export type RequestInquiryBatchListing = typeof RequestInquiryBatchListingSchema.infer

export const RequestInquiryBatchReadSchema = type({
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'request_inquiries?': type(RequestInquirySchema)
    .array()
    .describe('The list of requests that were made.'),
  'total_amount_inquired?': AmountSchema.describe(
    'The total amount originally inquired for this batch.',
  ),
})

export type RequestInquiryBatchRead = typeof RequestInquiryBatchReadSchema.infer

export const RequestInquiryBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RequestInquiryBatchUpdate = typeof RequestInquiryBatchUpdateSchema.infer

export const RequestInquiryCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
})

export type RequestInquiryCreate = typeof RequestInquiryCreateSchema.infer

export const RequestInquiryListingSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'description?': type('string').describe('The description of the inquiry.'),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'status?': type('string').describe('The status of the request.'),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
})

export type RequestInquiryListing = typeof RequestInquiryListingSchema.infer

export const RequestInquiryReadSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'description?': type('string').describe('The description of the inquiry.'),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'status?': type('string').describe('The status of the request.'),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
})

export type RequestInquiryRead = typeof RequestInquiryReadSchema.infer

export const RequestInquiryUpdateSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'description?': type('string').describe('The description of the inquiry.'),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'id?': type('number.integer').describe('The id of the payment request.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'status?': type('string').describe('The status of the request.'),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
})

export type RequestInquiryUpdate = typeof RequestInquiryUpdateSchema.infer

export const RequestResponseListingSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'created?': type('string').describe('The timestamp when the Request Response was created.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'id?': type('number.integer').describe('The id of the Request Response.'),
  'mandate_identifier?': type('string').describe(
    'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'status?': type('string').describe(
    'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
  ),
  'sub_type?': type('string').describe(
    'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_refund_requested?': type('string').describe(
    'The timestamp of when a refund request for the RequestResponse was claimed.',
  ),
  'time_refunded?': type('string').describe(
    'The timestamp of when the RequestResponse was refunded.',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'type?': type('string').describe(
    'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
  ),
  'user_refund_requested?': LabelUserSchema.describe(
    'The label of the user that requested the refund.',
  ),
})

export type RequestResponseListing = typeof RequestResponseListingSchema.infer

export const RequestResponseReadSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'created?': type('string').describe('The timestamp when the Request Response was created.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'id?': type('number.integer').describe('The id of the Request Response.'),
  'mandate_identifier?': type('string').describe(
    'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'status?': type('string').describe(
    'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
  ),
  'sub_type?': type('string').describe(
    'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_refund_requested?': type('string').describe(
    'The timestamp of when a refund request for the RequestResponse was claimed.',
  ),
  'time_refunded?': type('string').describe(
    'The timestamp of when the RequestResponse was refunded.',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'type?': type('string').describe(
    'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
  ),
  'user_refund_requested?': LabelUserSchema.describe(
    'The label of the user that requested the refund.',
  ),
})

export type RequestResponseRead = typeof RequestResponseReadSchema.infer

export const RequestResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RequestResponseUpdate = typeof RequestResponseUpdateSchema.infer

export const RewardListingSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardListing = typeof RewardListingSchema.infer

export const RewardReadSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardRead = typeof RewardReadSchema.infer

export const RewardRecipientListingSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardRecipientListing = typeof RewardRecipientListingSchema.infer

export const RewardRecipientReadSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardRecipientRead = typeof RewardRecipientReadSchema.infer

export const RewardSenderListingSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardSenderListing = typeof RewardSenderListingSchema.infer

export const RewardSenderReadSchema = type({
  'amount_reward?': AmountSchema.describe(
    'The amount that will be/was awarded as reward for the reward.',
  ),
  'counterparty_alias?': LabelUserSchema.describe(
    'The alias of the other user eligible for the reward award.',
  ),
  'created?': type('string').describe('The time the reward was created.'),
  'id?': type('number.integer').describe('The id of the reward.'),
  'status?': type('string').describe('The status of the reward.'),
  'sub_status?': type('string').describe('The subStatus of the reward.'),
  'type?': type('string').describe('The type of the reward.'),
  'updated?': type('string').describe('The time the reward was last updated.'),
})

export type RewardSenderRead = typeof RewardSenderReadSchema.infer

export const SandboxUserCompanySchema = type({})

export type SandboxUserCompany = typeof SandboxUserCompanySchema.infer

export const SandboxUserCompanyCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SandboxUserCompanyCreate = typeof SandboxUserCompanyCreateSchema.infer

export const SandboxUserPersonSchema = type({})

export type SandboxUserPerson = typeof SandboxUserPersonSchema.infer

export const SandboxUserPersonCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SandboxUserPersonCreate = typeof SandboxUserPersonCreateSchema.infer

export const ScheduleInstanceListingSchema = type({
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the scheduled instance has run and failed due to user error.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
    'The result object of this schedule instance. (Payment, PaymentBatch)',
  ),
  'scheduled_object?': ScheduleAnchorObjectSchema.describe(
    'The scheduled object. (Payment, PaymentBatch)',
  ),
  'state?': type('string').describe(
    'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
  ),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
})

export type ScheduleInstanceListing = typeof ScheduleInstanceListingSchema.infer

export const ScheduleInstanceReadSchema = type({
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the scheduled instance has run and failed due to user error.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
    'The result object of this schedule instance. (Payment, PaymentBatch)',
  ),
  'scheduled_object?': ScheduleAnchorObjectSchema.describe(
    'The scheduled object. (Payment, PaymentBatch)',
  ),
  'state?': type('string').describe(
    'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
  ),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
})

export type ScheduleInstanceRead = typeof ScheduleInstanceReadSchema.infer

export const ScheduleInstanceUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ScheduleInstanceUpdate = typeof ScheduleInstanceUpdateSchema.infer

export const ScheduleListingSchema = type({
  'object?': ScheduleAnchorObjectSchema.describe('The scheduled object. (Payment, PaymentBatch)'),
  'recurrence_size?': type('number.integer').describe(
    'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
  ),
  'recurrence_unit?': type('string').describe(
    'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
  ),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
})

export type ScheduleListing = typeof ScheduleListingSchema.infer

export const SchedulePaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentBatchCreate = typeof SchedulePaymentBatchCreateSchema.infer

export const SchedulePaymentBatchDeleteSchema = type({})

export type SchedulePaymentBatchDelete = typeof SchedulePaymentBatchDeleteSchema.infer

export const SchedulePaymentBatchReadSchema = type({
  'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
})

export type SchedulePaymentBatchRead = typeof SchedulePaymentBatchReadSchema.infer

export const SchedulePaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentBatchUpdate = typeof SchedulePaymentBatchUpdateSchema.infer

export const SchedulePaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentCreate = typeof SchedulePaymentCreateSchema.infer

export const SchedulePaymentDeleteSchema = type({})

export type SchedulePaymentDelete = typeof SchedulePaymentDeleteSchema.infer

export const SchedulePaymentListingSchema = type({
  'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
})

export type SchedulePaymentListing = typeof SchedulePaymentListingSchema.infer

export const SchedulePaymentReadSchema = type({
  'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
})

export type SchedulePaymentRead = typeof SchedulePaymentReadSchema.infer

export const SchedulePaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentUpdate = typeof SchedulePaymentUpdateSchema.infer

export const ScheduleReadSchema = type({
  'object?': ScheduleAnchorObjectSchema.describe('The scheduled object. (Payment, PaymentBatch)'),
  'recurrence_size?': type('number.integer').describe(
    'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
  ),
  'recurrence_unit?': type('string').describe(
    'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
  ),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
})

export type ScheduleRead = typeof ScheduleReadSchema.infer

export const ScheduleUserListingSchema = type({})

export type ScheduleUserListing = typeof ScheduleUserListingSchema.infer

export const ServerErrorSchema = type({})

export type ServerError = typeof ServerErrorSchema.infer

export const ServerErrorCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ServerErrorCreate = typeof ServerErrorCreateSchema.infer

export const SessionDeleteSchema = type({})

export type SessionDelete = typeof SessionDeleteSchema.infer

export const SessionServerSchema = type({
  secret: type('string').describe(
    'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
  ),
})

export type SessionServer = typeof SessionServerSchema.infer

export const SessionServerTokenSchema = type({
  'id?': type('number.integer').describe('The id of the Token.'),
  'token?': type('string').describe(
    'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
  ),
})

export type SessionServerToken = typeof SessionServerTokenSchema.infer

export const UserPaymentServiceProviderSchema = type({
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'certificate_distinguished_name?': type('string').describe(
    'The distinguished name from the certificate used to identify this user.',
  ),
  'created?': type('string').describe("The timestamp of the user object's creation."),
  'display_name?': type('string').describe('The display name for the provider.'),
  'id?': type('number.integer').describe('The id of the user.'),
  'language?': type('string').describe(
    "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'public_nick_name?': type('string').describe('The public nick name for the provider.'),
  'public_uuid?': type('string').describe("The providers's public UUID."),
  'region?': type('string').describe(
    "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
  ),
  'sub_status?': type('string').describe('The user sub-status. Can be: NONE'),
  'updated?': type('string').describe("The timestamp of the user object's last update."),
})

export type UserPaymentServiceProvider = typeof UserPaymentServiceProviderSchema.infer

export const UserPersonSchema = type({
  'address_main?': AddressSchema.describe("The person's main address."),
  'address_postal?': AddressSchema.describe("The person's postal address."),
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'avatar_uuid?': type('string').describe("The public UUID of the user's avatar."),
  'country_of_birth?': type('string').describe(
    "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'created?': type('string').describe("The timestamp of the person object's creation."),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the user can pay in the session without asking for credentials.',
  ),
  'date_of_birth?': type('string').describe(
    "The person's date of birth. Accepts ISO8601 date formats.",
  ),
  'display_name?': type('string').describe('The display name for the person.'),
  'document_back_attachment_id?': type('number.integer').describe(
    'The reference to the uploaded picture/scan of the back side of the identification document.',
  ),
  'document_country_of_issuance?': type('string').describe(
    'The country which issued the identification document the person registered with.',
  ),
  'document_front_attachment_id?': type('number.integer').describe(
    'The reference to the uploaded picture/scan of the front side of the identification document.',
  ),
  'document_number?': type('string').describe(
    'The identification document number the person registered with.',
  ),
  'document_type?': type('string').describe(
    'The type of identification document the person registered with.',
  ),
  'first_name?': type('string').describe("The person's first name."),
  'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
  'id?': type('number.integer').describe('The id of the modified person object.'),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'last_name?': type('string').describe("The person's last name."),
  'legal_guardian_alias?': PointerSchema.describe(
    'The legal guardian of the user. Required for minors.',
  ),
  'legal_name?': type('string').describe("The person's legal name."),
  'middle_name?': type('string').describe("The person's middle name."),
  'nationality?': type('string').describe(
    "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
    ),
  'place_of_birth?': type('string').describe("The person's place of birth."),
  'public_nick_name?': type('string').describe('The public nick name for the person.'),
  'public_uuid?': type('string').describe("The person's public UUID."),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
  'signup_track_type?': type('string').describe('The type of signup track the user is following.'),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
  ),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'subscription_type?': type('string').describe('The subscription type the user should start on.'),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
  'updated?': type('string').describe("The timestamp of the person object's last update."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
})

export type UserPerson = typeof UserPersonSchema.infer

export const UserApiKeyAnchoredUserSchema = type({
  'UserCompany?': UserCompanySchema.describe(''),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(''),
  'UserPerson?': UserPersonSchema.describe(''),
})

export type UserApiKeyAnchoredUser = typeof UserApiKeyAnchoredUserSchema.infer

export const UserApiKeySchema = type({
  'created?': type('string').describe("The timestamp of the user object's creation."),
  'granted_by_user?': UserApiKeyAnchoredUserSchema.describe('The user who granted access.'),
  'id?': type('number.integer').describe('The id of the user.'),
  'requested_by_user?': UserApiKeyAnchoredUserSchema.describe('The user who requested access.'),
  'updated?': type('string').describe("The timestamp of the user object's last update."),
})

export type UserApiKey = typeof UserApiKeySchema.infer

export const SessionServerCreateSchema = type({
  'Id?': BunqIdSchema.describe('The Id object of the created Session.'),
  'Token?': SessionServerTokenSchema.describe('The token object of this Session.'),
  'UserApiKey?': UserApiKeySchema.describe(
    'The UserApiKey object that is logged in with this Session.',
  ),
  'UserCompany?': UserCompanySchema.describe(
    'The UserCompany object that is logged in with this Session.',
  ),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(
    'The UserPaymentServiceProvider object that is logged in with this Session.',
  ),
  'UserPerson?': UserPersonSchema.describe(
    'The UserPerson object that is logged in with this Session.',
  ),
})

export type SessionServerCreate = typeof SessionServerCreateSchema.infer

export const ShareInviteMonetaryAccountInquiryCreateSchema = type({
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
})

export type ShareInviteMonetaryAccountInquiryCreate =
  typeof ShareInviteMonetaryAccountInquiryCreateSchema.infer

export const ShareInviteMonetaryAccountInquiryListingSchema = type({
  'access_type?': type('string').describe('Type of access that is in place.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label of the monetary account that's being shared.",
  ),
  'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the share applies to.',
  ),
  'relationship?': type('string').describe(
    'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
  'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
})

export type ShareInviteMonetaryAccountInquiryListing =
  typeof ShareInviteMonetaryAccountInquiryListingSchema.infer

export const ShareInviteMonetaryAccountInquiryReadSchema = type({
  'access_type?': type('string').describe('Type of access that is in place.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label of the monetary account that's being shared.",
  ),
  'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the share applies to.',
  ),
  'relationship?': type('string').describe(
    'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
  'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
})

export type ShareInviteMonetaryAccountInquiryRead =
  typeof ShareInviteMonetaryAccountInquiryReadSchema.infer

export const ShareInviteMonetaryAccountInquiryUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ShareInviteMonetaryAccountInquiryUpdate =
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema.infer

export const ShareInviteMonetaryAccountResponseListingSchema = type({
  'access_type?': type('string').describe(
    'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
  ),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the share.',
  ),
  'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
  'description?': type('string').describe(
    'The description of this share. It is basically the monetary account description.',
  ),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'The id of the draft share invite bank.',
  ),
  'end_date?': type('string').describe('The expiration date of this share.'),
  'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
  ),
  'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
  'share_detail?': ShareDetailSchema.describe('The share details.'),
  'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
  'start_date?': type('string').describe('The start date of this share.'),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'updated?': type('string').describe('The timestamp of the ShareInviteBankResponse last update.'),
  'user_alias_cancelled?': LabelUserSchema.describe(
    'The user who cancelled the share if it has been revoked or rejected.',
  ),
})

export type ShareInviteMonetaryAccountResponseListing =
  typeof ShareInviteMonetaryAccountResponseListingSchema.infer

export const ShareInviteMonetaryAccountResponseReadSchema = type({
  'access_type?': type('string').describe(
    'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
  ),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the share.',
  ),
  'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
  'description?': type('string').describe(
    'The description of this share. It is basically the monetary account description.',
  ),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'The id of the draft share invite bank.',
  ),
  'end_date?': type('string').describe('The expiration date of this share.'),
  'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
  ),
  'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
  'share_detail?': ShareDetailSchema.describe('The share details.'),
  'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
  'start_date?': type('string').describe('The start date of this share.'),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'updated?': type('string').describe('The timestamp of the ShareInviteBankResponse last update.'),
  'user_alias_cancelled?': LabelUserSchema.describe(
    'The user who cancelled the share if it has been revoked or rejected.',
  ),
})

export type ShareInviteMonetaryAccountResponseRead =
  typeof ShareInviteMonetaryAccountResponseReadSchema.infer

export const ShareInviteMonetaryAccountResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ShareInviteMonetaryAccountResponseUpdate =
  typeof ShareInviteMonetaryAccountResponseUpdateSchema.infer

export const SofortMerchantTransactionListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'error_message?': type(ErrorSchema).array().describe('The error message of the transaction.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this sofort merchant transaction links to.',
  ),
  'status?': type('string').describe('The status of the transaction.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the Sofort transaction.",
  ),
})

export type SofortMerchantTransactionListing = typeof SofortMerchantTransactionListingSchema.infer

export const SofortMerchantTransactionReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'error_message?': type(ErrorSchema).array().describe('The error message of the transaction.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this sofort merchant transaction links to.',
  ),
  'status?': type('string').describe('The status of the transaction.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the Sofort transaction.",
  ),
})

export type SofortMerchantTransactionRead = typeof SofortMerchantTransactionReadSchema.infer

export const TokenQrRequestIdealSchema = type({
  token: type('string').describe('The token passed from a site or read from a QR code.'),
})

export type TokenQrRequestIdeal = typeof TokenQrRequestIdealSchema.infer

export const TokenQrRequestIdealCreateSchema = type({
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'id?': type('number.integer').describe('The id of the RequestResponse.'),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'status?': type('string').describe(
    'The status of the created RequestResponse. Can only be PENDING.',
  ),
  'sub_type?': type('string').describe('The subtype of the RequestResponse. Can be only be NONE.'),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'type?': type('string').describe('The type of the RequestResponse. Can be only be IDEAL.'),
})

export type TokenQrRequestIdealCreate = typeof TokenQrRequestIdealCreateSchema.infer

export const TokenQrRequestSofortSchema = type({
  token: type('string').describe('The token passed from a site or read from a QR code.'),
})

export type TokenQrRequestSofort = typeof TokenQrRequestSofortSchema.infer

export const TokenQrRequestSofortCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TokenQrRequestSofortCreate = typeof TokenQrRequestSofortCreateSchema.infer

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = type({
  'key?': type('string').describe('The parameter key.'),
  'parameter_name?': type('string').describe('The parameter label.'),
  'required?': type('boolean').describe('Shows whether the parameter is required or not.'),
})

export type TransferwiseRequirementFieldGroupValidationAsyncParams =
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema.infer

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = type({
  'params?': TransferwiseRequirementFieldGroupValidationAsyncParamsSchema.describe(
    'The parameters to send when validating user input.',
  ),
  'url?': type('string').describe('The url to be used to validate user input.'),
})

export type TransferwiseRequirementFieldGroupValidationAsync =
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema.infer

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = type({
  'key?': type('string').describe('The key.'),
  'name?': type('string').describe('The label.'),
})

export type TransferwiseRequirementFieldGroupValuesAllowed =
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema.infer

export const TransferwiseRequirementFieldGroupSchema = type({
  'display_format?': type('string').describe('Formatting mask to guide user input.'),
  'example?': type('string').describe('An example value for this field.'),
  'key?': type('string').describe('The key of the field. This is the value to send as input.'),
  'max_length?': type('string').describe("The maximum length of the field's value."),
  'min_length?': type('string').describe("The minimum length of the field's value."),
  'name?': type('string').describe('The field name.'),
  'refresh_requirements_on_change?': type('boolean').describe(
    'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
  ),
  'required?': type('boolean').describe('Whether or not the field is required.'),
  'type?': type('string').describe('The field\'s input type: "text", "select" or "radio".'),
  'validation_async?': TransferwiseRequirementFieldGroupValidationAsyncSchema.describe(
    'Details of an endpoint which may be used to validate the user input.',
  ),
  'validation_regexp?': type('string').describe(
    'A regular expression which may be used to validate the user input.',
  ),
  'values_allowed?': TransferwiseRequirementFieldGroupValuesAllowedSchema.describe(
    'Shows which values are allowed for fields of type "select" or "radio".',
  ),
})

export type TransferwiseRequirementFieldGroup = typeof TransferwiseRequirementFieldGroupSchema.infer

export const TransferwiseRequirementFieldSchema = type({
  'group?': TransferwiseRequirementFieldGroupSchema.describe('The field group.'),
  key: type('string').describe('The name of the required field.'),
  'name?': type('string').describe('The descriptive label of the field.'),
  value: type('string').describe('The value of the required field.'),
})

export type TransferwiseRequirementField = typeof TransferwiseRequirementFieldSchema.infer

export const TransferwiseAccountQuoteSchema = type({
  'country?': type('string').describe('The country of the receiving account.'),
  'detail?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe(
      'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
    ),
  name_account_holder: type('string').describe('The name of the account holder.'),
  type: type('string').describe(
    'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
  ),
})

export type TransferwiseAccountQuote = typeof TransferwiseAccountQuoteSchema.infer

export const TransferwiseAccountQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseAccountQuoteCreate = typeof TransferwiseAccountQuoteCreateSchema.infer

export const TransferwiseAccountQuoteDeleteSchema = type({})

export type TransferwiseAccountQuoteDelete = typeof TransferwiseAccountQuoteDeleteSchema.infer

export const TransferwiseAccountQuoteListingSchema = type({
  'account_id?': type('string').describe("Transferwise's id of the account."),
  'account_number?': type('string').describe('The account number.'),
  'bank_code?': type('string').describe('The bank code.'),
  'country?': type('string').describe('The country of the account.'),
  'currency?': type('string').describe('The currency the account.'),
  'name_account_holder?': type('string').describe('The name of the account holder.'),
})

export type TransferwiseAccountQuoteListing = typeof TransferwiseAccountQuoteListingSchema.infer

export const TransferwiseAccountQuoteReadSchema = type({
  'account_id?': type('string').describe("Transferwise's id of the account."),
  'account_number?': type('string').describe('The account number.'),
  'bank_code?': type('string').describe('The bank code.'),
  'country?': type('string').describe('The country of the account.'),
  'currency?': type('string').describe('The currency the account.'),
  'name_account_holder?': type('string').describe('The name of the account holder.'),
})

export type TransferwiseAccountQuoteRead = typeof TransferwiseAccountQuoteReadSchema.infer

export const TransferwiseAccountRequirementSchema = type({
  'country?': type('string').describe('The country of the receiving account.'),
  'detail?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe(
      'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
    ),
  name_account_holder: type('string').describe('The name of the account holder.'),
  type: type('string').describe(
    'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
  ),
})

export type TransferwiseAccountRequirement = typeof TransferwiseAccountRequirementSchema.infer

export const TransferwiseAccountRequirementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseAccountRequirementCreate =
  typeof TransferwiseAccountRequirementCreateSchema.infer

export const TransferwiseAccountRequirementListingSchema = type({
  'fields?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe('The fields which the user needs to fill.'),
  'label?': type('string').describe(
    'The label of the possible recipient account type to show to the user.',
  ),
  'type?': type('string').describe('A possible recipient account type.'),
})

export type TransferwiseAccountRequirementListing =
  typeof TransferwiseAccountRequirementListingSchema.infer

export const TransferwiseCurrencyListingSchema = type({
  'country?': type('string').describe('The country code associated with the currency.'),
  'currency?': type('string').describe('The currency code.'),
  'name?': type('string').describe('The currency name.'),
})

export type TransferwiseCurrencyListing = typeof TransferwiseCurrencyListingSchema.infer

export const TransferwiseQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseQuoteCreate = typeof TransferwiseQuoteCreateSchema.infer

export const TransferwiseQuoteReadSchema = type({
  'amount_fee?': AmountSchema.describe('The fee amount.'),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'created?': type('string').describe("The timestamp of the quote's creation."),
  'id?': type('number.integer').describe('The id of the quote.'),
  'quote_id?': type('string').describe('The quote id Transferwise needs.'),
  'rate?': type('string').describe('The rate.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
  'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
  'updated?': type('string').describe("The timestamp of the quote's last update."),
})

export type TransferwiseQuoteRead = typeof TransferwiseQuoteReadSchema.infer

export const TransferwiseQuoteTemporarySchema = type({
  'amount_source?': AmountSchema.describe(
    'The source amount. Required if target amount is left empty.',
  ),
  'amount_target?': AmountSchema.describe(
    'The target amount. Required if source amount is left empty.',
  ),
  currency_source: type('string').describe('The source currency.'),
  currency_target: type('string').describe('The target currency.'),
})

export type TransferwiseQuoteTemporary = typeof TransferwiseQuoteTemporarySchema.infer

export const TransferwiseQuoteTemporaryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseQuoteTemporaryCreate = typeof TransferwiseQuoteTemporaryCreateSchema.infer

export const TransferwiseQuoteTemporaryReadSchema = type({
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'id?': type('number.integer').describe('The id of the quote.'),
  'quote_id?': type('string').describe(
    'The quote id Transferwise needs. Will always be null for temporary quotes.',
  ),
  'rate?': type('string').describe('The rate.'),
  'time_expiry?': type('string').describe(
    'The expiration timestamp of the quote. Will always be null for temporary quotes.',
  ),
  'updated?': type('string').describe("The timestamp of the note's last update."),
})

export type TransferwiseQuoteTemporaryRead = typeof TransferwiseQuoteTemporaryReadSchema.infer

export const TransferwiseTransferCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseTransferCreate = typeof TransferwiseTransferCreateSchema.infer

export const TransferwiseTransferListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
  'quote?': TransferwiseQuoteSchema.describe('The quote details used to created the payment.'),
  'rate?': type('string').describe('The rate of the payment.'),
  'reference?': type('string').describe('The reference of the payment.'),
  'status?': type('string').describe('The status.'),
  'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
  'status_transferwise_issue?': type('string').describe(
    'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
  ),
  'sub_status?': type('string').describe('The subStatus.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
})

export type TransferwiseTransferListing = typeof TransferwiseTransferListingSchema.infer

export const TransferwiseTransferReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
  'quote?': TransferwiseQuoteSchema.describe('The quote details used to created the payment.'),
  'rate?': type('string').describe('The rate of the payment.'),
  'reference?': type('string').describe('The reference of the payment.'),
  'status?': type('string').describe('The status.'),
  'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
  'status_transferwise_issue?': type('string').describe(
    'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
  ),
  'sub_status?': type('string').describe('The subStatus.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
})

export type TransferwiseTransferRead = typeof TransferwiseTransferReadSchema.infer

export const TransferwiseTransferRequirementSchema = type({
  'detail?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe(
      'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
    ),
  recipient_id: type('string').describe('The id of the target account.'),
})

export type TransferwiseTransferRequirement = typeof TransferwiseTransferRequirementSchema.infer

export const TransferwiseTransferRequirementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseTransferRequirementCreate =
  typeof TransferwiseTransferRequirementCreateSchema.infer

export const TransferwiseUserSchema = type({
  'oauth_code?': type('string').describe(
    "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
  ),
})

export type TransferwiseUser = typeof TransferwiseUserSchema.infer

export const TransferwiseUserCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseUserCreate = typeof TransferwiseUserCreateSchema.infer

export const TransferwiseUserListingSchema = type({
  'created?': type('string').describe("The timestamp of the TransferwiseUser's creation."),
  'email?': type('string').describe('The email the user is registered with at TransferWise.'),
  'id?': type('number.integer').describe('The id of the TransferwiseUser.'),
  'name?': type('string').describe('The name the user is registered with at TransferWise.'),
  'source?': type('string').describe('The source of the user at TransferWise.'),
  'updated?': type('string').describe("The timestamp of the TransferwiseUser's last update."),
})

export type TransferwiseUserListing = typeof TransferwiseUserListingSchema.infer

export const TranslinkTransactionSchema = type({
  description: type('string').describe('Description of the payment request.'),
  payments: type(PaymentSchema)
    .array()
    .describe('The list of payments we want to send in a single transaction.'),
  reference: type('string').describe('The request reference.'),
  type: type('string').describe('Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.'),
})

export type TranslinkTransaction = typeof TranslinkTransactionSchema.infer

export const TranslinkTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TranslinkTransactionCreate = typeof TranslinkTransactionCreateSchema.infer

export const TranslinkTransactionEntrySchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the payment.",
  ),
  'amount?': AmountSchema.describe('The amount of the payment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the payment.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the payment.',
  ),
  'description?': type('string').describe(
    'The description for the payment. Maximum 140 characters for payments to external IBANs, 9000 characters for payments to only other bunq MonetaryAccounts.',
  ),
  'id?': type('number.integer').describe('The id of the payment entry.'),
  'merchant_reference?': type('string').describe(
    'Optional data to be included with the Payment specific to the merchant.',
  ),
  'type?': type('string').describe('The type of the payment entry.'),
})

export type TranslinkTransactionEntry = typeof TranslinkTransactionEntrySchema.infer

export const TranslinkTransactionListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount?': AmountSchema.describe('The total amount of the transaction.'),
  'description?': type('string').describe('Description of the payment request.'),
  'entries?': type(TranslinkTransactionEntrySchema)
    .array()
    .describe('The list of entries in the transaction.'),
  'failure_reason?': type(ErrorSchema)
    .array()
    .describe('The reason why the transaction FAILED processing.'),
  'payments?': PaymentBatchAnchoredPaymentSchema.describe('The list of mutations that were made.'),
  'reference?': type('string').describe('The request reference.'),
  'status?': type('string').describe(
    'The status of the transaction. Can be CREATED, SETTLED or FAILED.',
  ),
  'type?': type('string').describe(
    'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
  ),
})

export type TranslinkTransactionListing = typeof TranslinkTransactionListingSchema.infer

export const TranslinkTransactionReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'amount?': AmountSchema.describe('The total amount of the transaction.'),
  'description?': type('string').describe('Description of the payment request.'),
  'entries?': type(TranslinkTransactionEntrySchema)
    .array()
    .describe('The list of entries in the transaction.'),
  'failure_reason?': type(ErrorSchema)
    .array()
    .describe('The reason why the transaction FAILED processing.'),
  'payments?': PaymentBatchAnchoredPaymentSchema.describe('The list of mutations that were made.'),
  'reference?': type('string').describe('The request reference.'),
  'status?': type('string').describe(
    'The status of the transaction. Can be CREATED, SETTLED or FAILED.',
  ),
  'type?': type('string').describe(
    'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
  ),
})

export type TranslinkTransactionRead = typeof TranslinkTransactionReadSchema.infer

export const TreeProgressListingSchema = type({
  'label_user?': LabelUserSchema.describe('The label of the user the progress belongs to.'),
  'number_of_tree?': type('number.integer').describe(
    'The number of trees this user and all users have planted.',
  ),
  'progress_tree_next?': type('number.integer').describe('The progress towards the next tree.'),
  'url_invite_profile?': type('string').describe('URL of the invite profile.'),
})

export type TreeProgressListing = typeof TreeProgressListingSchema.infer

export const UserCompanyNameListingSchema = type({
  'name_array?': type('string[]').describe('All known (trade) names for a user company.'),
})

export type UserCompanyNameListing = typeof UserCompanyNameListingSchema.infer

export const UserCompanyReadSchema = type({
  'address_main?': AddressSchema.describe("The company's main address."),
  'address_postal?': AddressSchema.describe("The company's postal address."),
  'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
  'avatar?': AvatarSchema.describe("The company's avatar."),
  'billing_contract?': type(BillingContractSubscriptionSchema)
    .array()
    .describe('The subscription of the company.'),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'counter_bank_iban?': type('string').describe(
    "The company's other bank account IBAN, through which we verify it.",
  ),
  'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
  'created?': type('string').describe("The timestamp of the company object's creation."),
  'customer?': CustomerSchema.describe('The customer profile of the company.'),
  'customer_limit?': CustomerLimitSchema.describe('The customer limits of the company.'),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the company can pay in the session without asking for credentials.',
  ),
  'deny_reason?': type('string').describe('The user deny reason.'),
  'directors?': type(LabelUserSchema)
    .array()
    .describe("The existing bunq aliases for the company's directors."),
  'display_name?': type('string').describe("The company's display name."),
  'id?': type('number.integer').describe('The id of the modified company.'),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'legal_form?': type('string').describe("The company's legal form."),
  'name?': type('string').describe('The company name.'),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
    ),
  'public_nick_name?': type('string').describe("The company's public nick name."),
  'public_uuid?': type('string').describe("The company's public UUID."),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
  'sector_of_industry?': type('string').describe('The sector of industry.'),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the company in seconds.',
  ),
  'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
  'type_of_business_entity?': type('string').describe('The type of business entity.'),
  'ubo?': type(UboSchema)
    .array()
    .describe(
      "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
    ),
  'updated?': type('string').describe("The timestamp of the company object's last update."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
})

export type UserCompanyRead = typeof UserCompanyReadSchema.infer

export const UserCompanyUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the modified company.'),
})

export type UserCompanyUpdate = typeof UserCompanyUpdateSchema.infer

export const UserCredentialPasswordIpListingSchema = type({
  'created?': type('string').describe("The timestamp of the credential object's creation."),
  'expiry_time?': type('string').describe(
    'When the status is PENDING_FIRST_USE: when the credential expires.',
  ),
  'id?': type('number.integer').describe('The id of the credential.'),
  'permitted_device?': PermittedDeviceSchema.describe(
    'When the status is ACTIVE: the details of the device that may use the credential.',
  ),
  'status?': type('string').describe('The status of the credential.'),
  'token_value?': type('string').describe(
    'When the status is PENDING_FIRST_USE: the value of the token.',
  ),
  'updated?': type('string').describe("The timestamp of the credential object's last update."),
})

export type UserCredentialPasswordIpListing = typeof UserCredentialPasswordIpListingSchema.infer

export const UserCredentialPasswordIpReadSchema = type({
  'created?': type('string').describe("The timestamp of the credential object's creation."),
  'expiry_time?': type('string').describe(
    'When the status is PENDING_FIRST_USE: when the credential expires.',
  ),
  'id?': type('number.integer').describe('The id of the credential.'),
  'permitted_device?': PermittedDeviceSchema.describe(
    'When the status is ACTIVE: the details of the device that may use the credential.',
  ),
  'status?': type('string').describe('The status of the credential.'),
  'token_value?': type('string').describe(
    'When the status is PENDING_FIRST_USE: the value of the token.',
  ),
  'updated?': type('string').describe("The timestamp of the credential object's last update."),
})

export type UserCredentialPasswordIpRead = typeof UserCredentialPasswordIpReadSchema.infer

export const UserLegalNameListingSchema = type({
  'legal_names?': type('string[]').describe('All legal names that can be used by the user'),
})

export type UserLegalNameListing = typeof UserLegalNameListingSchema.infer

export const UserListingSchema = type({
  'UserApiKey?': UserApiKeySchema.describe(''),
  'UserCompany?': UserCompanySchema.describe(''),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(''),
  'UserPerson?': UserPersonSchema.describe(''),
})

export type UserListing = typeof UserListingSchema.infer

export const UserPaymentServiceProviderReadSchema = type({
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'certificate_distinguished_name?': type('string').describe(
    'The distinguished name from the certificate used to identify this user.',
  ),
  'created?': type('string').describe("The timestamp of the user object's creation."),
  'display_name?': type('string').describe('The display name for the provider.'),
  'id?': type('number.integer').describe('The id of the user.'),
  'language?': type('string').describe(
    "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'public_nick_name?': type('string').describe('The public nick name for the provider.'),
  'public_uuid?': type('string').describe("The providers's public UUID."),
  'region?': type('string').describe(
    "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
  ),
  'sub_status?': type('string').describe('The user sub-status. Can be: NONE'),
  'updated?': type('string').describe("The timestamp of the user object's last update."),
})

export type UserPaymentServiceProviderRead = typeof UserPaymentServiceProviderReadSchema.infer

export const UserPersonReadSchema = type({
  'address_main?': AddressSchema.describe("The person's main address."),
  'address_postal?': AddressSchema.describe("The person's postal address."),
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'country_of_birth?': type('string').describe(
    "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'created?': type('string').describe("The timestamp of the person object's creation."),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the user can pay in the session without asking for credentials.',
  ),
  'date_of_birth?': type('string').describe(
    "The person's date of birth. Accepts ISO8601 date formats.",
  ),
  'display_name?': type('string').describe('The display name for the person.'),
  'first_name?': type('string').describe("The person's first name."),
  'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
  'id?': type('number.integer').describe('The id of the modified person object.'),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'last_name?': type('string').describe("The person's last name."),
  'legal_name?': type('string').describe("The person's legal name."),
  'middle_name?': type('string').describe("The person's middle name."),
  'nationality?': type('string').describe(
    "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
    ),
  'place_of_birth?': type('string').describe("The person's place of birth."),
  'public_nick_name?': type('string').describe('The public nick name for the person.'),
  'public_uuid?': type('string').describe("The person's public UUID."),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
  ),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
  'updated?': type('string').describe("The timestamp of the person object's last update."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
})

export type UserPersonRead = typeof UserPersonReadSchema.infer

export const UserPersonUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the modified person object.'),
})

export type UserPersonUpdate = typeof UserPersonUpdateSchema.infer

export const UserReadSchema = type({
  'UserApiKey?': UserApiKeySchema.describe(''),
  'UserCompany?': UserCompanySchema.describe(''),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(''),
  'UserPerson?': UserPersonSchema.describe(''),
})

export type UserRead = typeof UserReadSchema.infer

export const WhitelistSddListingSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddListing = typeof WhitelistSddListingSchema.infer

export const WhitelistSddMonetaryAccountPayingListingSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddMonetaryAccountPayingListing =
  typeof WhitelistSddMonetaryAccountPayingListingSchema.infer

export const WhitelistSddMonetaryAccountPayingReadSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddMonetaryAccountPayingRead =
  typeof WhitelistSddMonetaryAccountPayingReadSchema.infer

export const WhitelistSddOneOffSchema = type({
  'maximum_amount_per_month?': AmountSchema.describe(
    'The maximum amount of money that is allowed to be deducted based on the whitelist.',
  ),
  monetary_account_paying_id: type('number.integer').describe(
    'ID of the monetary account of which you want to pay from.',
  ),
  request_id: type('number.integer').describe(
    'ID of the request for which you want to whitelist the originating SDD.',
  ),
})

export type WhitelistSddOneOff = typeof WhitelistSddOneOffSchema.infer

export const WhitelistSddOneOffCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddOneOffCreate = typeof WhitelistSddOneOffCreateSchema.infer

export const WhitelistSddOneOffDeleteSchema = type({})

export type WhitelistSddOneOffDelete = typeof WhitelistSddOneOffDeleteSchema.infer

export const WhitelistSddOneOffListingSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddOneOffListing = typeof WhitelistSddOneOffListingSchema.infer

export const WhitelistSddOneOffReadSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddOneOffRead = typeof WhitelistSddOneOffReadSchema.infer

export const WhitelistSddOneOffUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddOneOffUpdate = typeof WhitelistSddOneOffUpdateSchema.infer

export const WhitelistSddReadSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddRead = typeof WhitelistSddReadSchema.infer

export const WhitelistSddRecurringSchema = type({
  'maximum_amount_per_month?': AmountSchema.describe(
    'The maximum amount of money that is allowed to be deducted based on the whitelist.',
  ),
  monetary_account_paying_id: type('number.integer').describe(
    'ID of the monetary account of which you want to pay from.',
  ),
  request_id: type('number.integer').describe(
    'ID of the request for which you want to whitelist the originating SDD.',
  ),
})

export type WhitelistSddRecurring = typeof WhitelistSddRecurringSchema.infer

export const WhitelistSddRecurringCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddRecurringCreate = typeof WhitelistSddRecurringCreateSchema.infer

export const WhitelistSddRecurringDeleteSchema = type({})

export type WhitelistSddRecurringDelete = typeof WhitelistSddRecurringDeleteSchema.infer

export const WhitelistSddRecurringListingSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddRecurringListing = typeof WhitelistSddRecurringListingSchema.infer

export const WhitelistSddRecurringReadSchema = type({
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the whitelist.'),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddRecurringRead = typeof WhitelistSddRecurringReadSchema.infer

export const WhitelistSddRecurringUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddRecurringUpdate = typeof WhitelistSddRecurringUpdateSchema.infer

export const CacheControlParamsSchema = type('string')
export const UserAgentParamsSchema = type('string')
export const XBunqAttachmentDescriptionParamsSchema = type('string')
export const XBunqClientAuthenticationParamsSchema = type('string')
export const XBunqClientRequestIdParamsSchema = type('string')
export const XBunqClientSignatureParamsSchema = type('string')
export const XBunqGeolocationParamsSchema = type('string')
export const XBunqLanguageParamsSchema = type('string')
export const XBunqRegionParamsSchema = type('string')

export const XBunqClientRequestIdHeaderSchema = type('string')
export const XBunqClientResponseIdHeaderSchema = type('string')
export const XBunqServerSignatureHeaderSchema = type('string')

export const GenericErrorResponse = {
  content: { 'application/json': { schema: type({ 'Error?': ErrorSchema }) } },
  description: 'This is how the error response looks like for 4XX response codes',
  headers: {
    'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
    'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
    'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
  },
}

export const postAttachmentPublicHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': AttachmentPublicSchema['~standard'] },
  response: { '~standard': AttachmentPublicCreateSchema['~standard'] },
})

export const getAttachmentPublicAttachmentPublicUUIDContentHandler = defineHandler({
  param: { '~standard': type({ 'attachment-publicUUID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AttachmentPublicContentListingSchema).array()['~standard'] },
})

export const getAttachmentPublicItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': AttachmentPublicReadSchema['~standard'] },
})

export const postAvatarHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': AvatarSchema['~standard'] },
  response: { '~standard': AvatarCreateSchema['~standard'] },
})

export const getAvatarItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': AvatarReadSchema['~standard'] },
})

export const getDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DeviceListingSchema).array()['~standard'] },
})

export const getDeviceItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': DeviceReadSchema['~standard'] },
})

export const getDeviceServerHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DeviceServerListingSchema).array()['~standard'] },
})

export const postDeviceServerHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': DeviceServerSchema['~standard'] },
  response: { '~standard': DeviceServerCreateSchema['~standard'] },
})

export const getDeviceServerItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': DeviceServerReadSchema['~standard'] },
})

export const getInstallationHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InstallationListingSchema).array()['~standard'] },
})

export const postInstallationHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': InstallationSchema['~standard'] },
  response: { '~standard': InstallationCreateSchema['~standard'] },
})

export const getInstallationInstallationIDServerPublicKeyHandler = defineHandler({
  param: {
    '~standard': type({
      installationID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InstallationServerPublicKeyListingSchema).array()['~standard'] },
})

export const getInstallationItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': InstallationReadSchema['~standard'] },
})

export const postPaymentServiceProviderCredentialHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentServiceProviderCredentialSchema['~standard'] },
  response: { '~standard': PaymentServiceProviderCredentialCreateSchema['~standard'] },
})

export const getPaymentServiceProviderCredentialItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentServiceProviderCredentialReadSchema['~standard'] },
})

export const getPlaceLookupPlaceLookupIDPhotoPhotoIDContentHandler = defineHandler({
  param: {
    '~standard': type({
      'place-lookupID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      photoID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PlacePhotoLookupContentListingSchema).array()['~standard'] },
})

export const postSandboxUserCompanyHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': SandboxUserCompanySchema['~standard'] },
  response: { '~standard': SandboxUserCompanyCreateSchema['~standard'] },
})

export const postSandboxUserPersonHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': SandboxUserPersonSchema['~standard'] },
  response: { '~standard': SandboxUserPersonCreateSchema['~standard'] },
})

export const postServerErrorHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ServerErrorSchema['~standard'] },
  response: { '~standard': ServerErrorCreateSchema['~standard'] },
})

export const postSessionServerHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': SessionServerSchema['~standard'] },
  response: { '~standard': SessionServerCreateSchema['~standard'] },
})

export const deleteSessionItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': SessionDeleteSchema['~standard'] },
})

export const getUserHandler = defineHandler({
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserListingSchema).array()['~standard'] },
})

export const getUserItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': UserReadSchema['~standard'] },
})

export const getUserUserIDAttachmentAttachmentIDContentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      attachmentID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AttachmentUserContentListingSchema).array()['~standard'] },
})

export const getUserUserIDAttachmentItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': AttachmentUserReadSchema['~standard'] },
})

export const getUserUserIDBillingContractSubscriptionHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(BillingContractSubscriptionListingSchema).array()['~standard'] },
})

export const getUserUserIDBunqmeFundraiserProfileHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(BunqMeFundraiserProfileUserListingSchema).array()['~standard'] },
})

export const getUserUserIDBunqmeFundraiserProfileItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': BunqMeFundraiserProfileUserReadSchema['~standard'] },
})

export const getUserUserIDCardHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CardListingSchema).array()['~standard'] },
})

export const postUserUserIDCardBatchHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardBatchSchema['~standard'] },
  response: { '~standard': CardBatchCreateSchema['~standard'] },
})

export const postUserUserIDCardBatchReplaceHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardBatchReplaceSchema['~standard'] },
  response: { '~standard': CardBatchReplaceCreateSchema['~standard'] },
})

export const postUserUserIDCardCreditHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardCreditSchema['~standard'] },
  response: { '~standard': CardCreditCreateSchema['~standard'] },
})

export const postUserUserIDCardDebitHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardDebitSchema['~standard'] },
  response: { '~standard': CardDebitCreateSchema['~standard'] },
})

export const getUserUserIDCardNameHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CardNameListingSchema).array()['~standard'] },
})

export const getUserUserIDCardCardIDExportStatementCardHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportStatementCardListingSchema).array()['~standard'] },
})

export const getUserUserIDCardCardIDExportStatementCardCsvHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportStatementCardCsvListingSchema).array()['~standard'] },
})

export const postUserUserIDCardCardIDExportStatementCardCsvHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportStatementCardCsvSchema['~standard'] },
  response: { '~standard': ExportStatementCardCsvCreateSchema['~standard'] },
})

export const getUserUserIDCardCardIDExportStatementCardCsvItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportStatementCardCsvReadSchema['~standard'] },
})

export const deleteUserUserIDCardCardIDExportStatementCardCsvItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportStatementCardCsvDeleteSchema['~standard'] },
})

export const getUserUserIDCardCardIDExportStatementCardPdfHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportStatementCardPdfListingSchema).array()['~standard'] },
})

export const postUserUserIDCardCardIDExportStatementCardPdfHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportStatementCardPdfSchema['~standard'] },
  response: { '~standard': ExportStatementCardPdfCreateSchema['~standard'] },
})

export const getUserUserIDCardCardIDExportStatementCardPdfItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportStatementCardPdfReadSchema['~standard'] },
})

export const deleteUserUserIDCardCardIDExportStatementCardPdfItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportStatementCardPdfDeleteSchema['~standard'] },
})

export const getUserUserIDCardCardIDExportStatementCardExportStatementCardIDContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        cardID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-statement-cardID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ExportStatementCardContentListingSchema).array()['~standard'] },
  })

export const getUserUserIDCardCardIDExportStatementCardItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportStatementCardReadSchema['~standard'] },
})

export const getUserUserIDCardCardIDGeneratedCvc2Handler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CardGeneratedCvc2ListingSchema).array()['~standard'] },
})

export const postUserUserIDCardCardIDGeneratedCvc2Handler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardGeneratedCvc2Schema['~standard'] },
  response: { '~standard': CardGeneratedCvc2CreateSchema['~standard'] },
})

export const getUserUserIDCardCardIDGeneratedCvc2ItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': CardGeneratedCvc2ReadSchema['~standard'] },
})

export const putUserUserIDCardCardIDGeneratedCvc2ItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardGeneratedCvc2Schema['~standard'] },
  response: { '~standard': CardGeneratedCvc2UpdateSchema['~standard'] },
})

export const postUserUserIDCardCardIDReplaceHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cardID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardReplaceSchema['~standard'] },
  response: { '~standard': CardReplaceCreateSchema['~standard'] },
})

export const getUserUserIDCardItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': CardReadSchema['~standard'] },
})

export const putUserUserIDCardItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CardSchema['~standard'] },
  response: { '~standard': CardUpdateSchema['~standard'] },
})

export const getUserUserIDCertificatePinnedHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CertificatePinnedListingSchema).array()['~standard'] },
})

export const postUserUserIDCertificatePinnedHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CertificatePinnedSchema['~standard'] },
  response: { '~standard': CertificatePinnedCreateSchema['~standard'] },
})

export const getUserUserIDCertificatePinnedItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': CertificatePinnedReadSchema['~standard'] },
})

export const deleteUserUserIDCertificatePinnedItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': CertificatePinnedDeleteSchema['~standard'] },
})

export const getUserUserIDChallengeRequestItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': MasterCardIdentityCheckChallengeRequestUserReadSchema['~standard'] },
})

export const putUserUserIDChallengeRequestItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MasterCardIdentityCheckChallengeRequestUserSchema['~standard'] },
  response: { '~standard': MasterCardIdentityCheckChallengeRequestUserUpdateSchema['~standard'] },
})

export const getUserUserIDChatConversationChatConversationIDAttachmentAttachmentIDContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'chat-conversationID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(AttachmentConversationContentListingSchema).array()['~standard'],
    },
  })

export const getUserUserIDCompanyHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CompanyListingSchema).array()['~standard'] },
})

export const postUserUserIDCompanyHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CompanySchema['~standard'] },
  response: { '~standard': CompanyCreateSchema['~standard'] },
})

export const getUserUserIDCompanyItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': CompanyReadSchema['~standard'] },
})

export const putUserUserIDCompanyItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CompanySchema['~standard'] },
  response: { '~standard': CompanyUpdateSchema['~standard'] },
})

export const postUserUserIDConfirmationOfFundsHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ConfirmationOfFundsSchema['~standard'] },
  response: { '~standard': ConfirmationOfFundsCreateSchema['~standard'] },
})

export const getUserUserIDCredentialPasswordIpHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserCredentialPasswordIpListingSchema).array()['~standard'] },
})

export const getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'credential-password-ipID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PermittedIpListingSchema).array()['~standard'] },
})

export const postUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'credential-password-ipID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': PermittedIpSchema['~standard'] },
  response: { '~standard': PermittedIpCreateSchema['~standard'] },
})

export const getUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': PermittedIpReadSchema['~standard'] },
  },
)

export const putUserUserIDCredentialPasswordIpCredentialPasswordIpIDIpItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'credential-password-ipID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': PermittedIpSchema['~standard'] },
    response: { '~standard': PermittedIpUpdateSchema['~standard'] },
  },
)

export const getUserUserIDCredentialPasswordIpItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': UserCredentialPasswordIpReadSchema['~standard'] },
})

export const getUserUserIDCurrencyCloudBeneficiaryHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CurrencyCloudBeneficiaryListingSchema).array()['~standard'] },
})

export const postUserUserIDCurrencyCloudBeneficiaryHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': CurrencyCloudBeneficiarySchema['~standard'] },
  response: { '~standard': CurrencyCloudBeneficiaryCreateSchema['~standard'] },
})

export const getUserUserIDCurrencyCloudBeneficiaryRequirementHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(CurrencyCloudBeneficiaryRequirementListingSchema).array()['~standard'],
  },
})

export const getUserUserIDCurrencyCloudBeneficiaryItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': CurrencyCloudBeneficiaryReadSchema['~standard'] },
})

export const getUserUserIDEventHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(EventListingSchema).array()['~standard'] },
})

export const getUserUserIDEventItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': EventReadSchema['~standard'] },
})

export const getUserUserIDExportAnnualOverviewHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportAnnualOverviewListingSchema).array()['~standard'] },
})

export const postUserUserIDExportAnnualOverviewHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportAnnualOverviewSchema['~standard'] },
  response: { '~standard': ExportAnnualOverviewCreateSchema['~standard'] },
})

export const getUserUserIDExportAnnualOverviewExportAnnualOverviewIDContentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'export-annual-overviewID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportAnnualOverviewContentListingSchema).array()['~standard'] },
})

export const getUserUserIDExportAnnualOverviewItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportAnnualOverviewReadSchema['~standard'] },
})

export const deleteUserUserIDExportAnnualOverviewItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportAnnualOverviewDeleteSchema['~standard'] },
})

export const getUserUserIDFeatureAnnouncementItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': FeatureAnnouncementReadSchema['~standard'] },
})

export const getUserUserIDInsightPreferenceDateHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InsightPreferenceDateListingSchema).array()['~standard'] },
})

export const getUserUserIDInsightsHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InsightListingSchema).array()['~standard'] },
})

export const getUserUserIDInsightsSearchHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InsightEventListingSchema).array()['~standard'] },
})

export const getUserUserIDInvoiceHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InvoiceByUserListingSchema).array()['~standard'] },
})

export const getUserUserIDInvoiceInvoiceIDPdfContentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      invoiceID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InvoiceExportPdfContentListingSchema).array()['~standard'] },
})

export const getUserUserIDInvoiceItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': InvoiceByUserReadSchema['~standard'] },
})

export const getUserUserIDLegalNameHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserLegalNameListingSchema).array()['~standard'] },
})

export const getUserUserIDLimitHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(CustomerLimitListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MonetaryAccountListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountBankHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MonetaryAccountBankListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountBankHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MonetaryAccountBankSchema['~standard'] },
  response: { '~standard': MonetaryAccountBankCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountBankItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': MonetaryAccountBankReadSchema['~standard'] },
})

export const putUserUserIDMonetaryAccountBankItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MonetaryAccountBankSchema['~standard'] },
  response: { '~standard': MonetaryAccountBankUpdateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountExternalHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MonetaryAccountExternalListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountExternalItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': MonetaryAccountExternalReadSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountJointHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MonetaryAccountJointListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountJointHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MonetaryAccountJointSchema['~standard'] },
  response: { '~standard': MonetaryAccountJointCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountJointItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': MonetaryAccountJointReadSchema['~standard'] },
})

export const putUserUserIDMonetaryAccountJointItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MonetaryAccountJointSchema['~standard'] },
  response: { '~standard': MonetaryAccountJointUpdateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountSavingsHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MonetaryAccountSavingsListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountSavingsHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MonetaryAccountSavingsSchema['~standard'] },
  response: { '~standard': MonetaryAccountSavingsCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountSavingsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': MonetaryAccountSavingsReadSchema['~standard'] },
})

export const putUserUserIDMonetaryAccountSavingsItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': MonetaryAccountSavingsSchema['~standard'] },
  response: { '~standard': MonetaryAccountSavingsUpdateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': MonetaryAccountReadSchema['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDAttachmentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': AttachmentMonetaryAccountSchema['~standard'] },
  response: { '~standard': AttachmentMonetaryAccountCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDAttachmentAttachmentIDContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attachmentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(AttachmentMonetaryAccountContentListingSchema).array()['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentBunqMeFundraiserResultListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentBunqMeFundraiserResultSchema['~standard'] },
    response: { '~standard': NoteAttachmentBunqMeFundraiserResultCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentBunqMeFundraiserResultReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentBunqMeFundraiserResultSchema['~standard'] },
    response: { '~standard': NoteAttachmentBunqMeFundraiserResultUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentBunqMeFundraiserResultDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteTextBunqMeFundraiserResultListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextBunqMeFundraiserResultSchema['~standard'] },
    response: { '~standard': NoteTextBunqMeFundraiserResultCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextBunqMeFundraiserResultReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextBunqMeFundraiserResultSchema['~standard'] },
    response: { '~standard': NoteTextBunqMeFundraiserResultUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultBunqmeFundraiserResultIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'bunqme-fundraiser-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextBunqMeFundraiserResultDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeFundraiserResultItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': BunqMeFundraiserResultReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(BunqMeTabListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': BunqMeTabSchema['~standard'] },
  response: { '~standard': BunqMeTabCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabResultResponseItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': BunqMeTabResultResponseReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': BunqMeTabReadSchema['~standard'] },
})

export const putUserUserIDMonetaryAccountMonetaryAccountIDBunqmeTabItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': BunqMeTabSchema['~standard'] },
  response: { '~standard': BunqMeTabUpdateSchema['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyCloudPaymentQuoteHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': CurrencyCloudPaymentQuoteSchema['~standard'] },
    response: { '~standard': CurrencyCloudPaymentQuoteCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(CurrencyConversionListingSchema).array()['~standard'] },
  },
)

export const postUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': CurrencyConversionQuoteSchema['~standard'] },
    response: { '~standard': CurrencyConversionQuoteCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': CurrencyConversionQuoteReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionQuoteItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': CurrencyConversionQuoteSchema['~standard'] },
    response: { '~standard': CurrencyConversionQuoteUpdateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCurrencyConversionItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': CurrencyConversionReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportStatementListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': ExportStatementSchema['~standard'] },
    response: { '~standard': ExportStatementCreateSchema['~standard'] },
  },
)

export const getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementCustomerStatementIDContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer-statementID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ExportStatementContentListingSchema).array()['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': ExportStatementReadSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDCustomerStatementItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': ExportStatementDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(DraftPaymentListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': DraftPaymentSchema['~standard'] },
  response: { '~standard': DraftPaymentCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteAttachmentDraftPaymentListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentDraftPaymentSchema['~standard'] },
    response: { '~standard': NoteAttachmentDraftPaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentDraftPaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentDraftPaymentSchema['~standard'] },
    response: { '~standard': NoteAttachmentDraftPaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentDraftPaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextDraftPaymentListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextDraftPaymentSchema['~standard'] },
    response: { '~standard': NoteTextDraftPaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextDraftPaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextDraftPaymentSchema['~standard'] },
    response: { '~standard': NoteTextDraftPaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentDraftPaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'draft-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextDraftPaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': DraftPaymentReadSchema['~standard'] },
  },
)

export const putUserUserIDMonetaryAccountMonetaryAccountIDDraftPaymentItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': DraftPaymentSchema['~standard'] },
    response: { '~standard': DraftPaymentUpdateSchema['~standard'] },
  },
)

export const postUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': ExportStatementPaymentSchema['~standard'] },
    response: { '~standard': ExportStatementPaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': ExportStatementPaymentReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDEventEventIDStatementStatementIDContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        eventID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        statementID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(ExportStatementPaymentContentListingSchema).array()['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDExportRibHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ExportRibListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDExportRibHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ExportRibSchema['~standard'] },
  response: { '~standard': ExportRibCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDExportRibExportRibIDContentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'export-ribID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ExportRibContentListingSchema).array()['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ExportRibReadSchema['~standard'] },
})

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDExportRibItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': ExportRibDeleteSchema['~standard'] },
  },
)

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(IdealMerchantTransactionListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': IdealMerchantTransactionSchema['~standard'] },
    response: { '~standard': IdealMerchantTransactionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentIdealMerchantTransactionListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentIdealMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteAttachmentIdealMerchantTransactionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentIdealMerchantTransactionReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentIdealMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteAttachmentIdealMerchantTransactionUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentIdealMerchantTransactionDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteTextIdealMerchantTransactionListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextIdealMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteTextIdealMerchantTransactionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextIdealMerchantTransactionReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextIdealMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteTextIdealMerchantTransactionUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionIdealMerchantTransactionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ideal-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextIdealMerchantTransactionDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDIdealMerchantTransactionItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': IdealMerchantTransactionReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(InvoiceListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDInvoiceItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': InvoiceReadSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MasterCardActionListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': MasterCardActionReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentMasterCardActionListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentMasterCardActionSchema['~standard'] },
    response: { '~standard': NoteAttachmentMasterCardActionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentMasterCardActionReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentMasterCardActionSchema['~standard'] },
    response: { '~standard': NoteAttachmentMasterCardActionUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentMasterCardActionDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextMasterCardActionListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextMasterCardActionSchema['~standard'] },
    response: { '~standard': NoteTextMasterCardActionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextMasterCardActionReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextMasterCardActionSchema['~standard'] },
    response: { '~standard': NoteTextMasterCardActionUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextMasterCardActionDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDMastercardActionMastercardActionIDPaymentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mastercard-actionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(MasterCardPaymentListingSchema).array()['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrlHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NotificationFilterUrlMonetaryAccountListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDNotificationFilterUrlHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NotificationFilterUrlMonetaryAccountSchema['~standard'] },
    response: { '~standard': NotificationFilterUrlMonetaryAccountCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PaymentListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentSchema['~standard'] },
  response: { '~standard': PaymentCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PaymentAutoAllocateListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': PaymentAutoAllocateSchema['~standard'] },
    response: { '~standard': PaymentAutoAllocateCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': PaymentAutoAllocateReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': PaymentAutoAllocateSchema['~standard'] },
    response: { '~standard': PaymentAutoAllocateUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocateItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': PaymentAutoAllocateDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDDefinitionHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(PaymentAutoAllocateDefinitionListingSchema).array()['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(PaymentAutoAllocateInstanceListingSchema).array()['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentAutoAllocatePaymentAutoAllocateIDInstanceItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-auto-allocateID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': PaymentAutoAllocateInstanceReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PaymentBatchListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentBatchSchema['~standard'] },
  response: { '~standard': PaymentBatchCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': PaymentBatchReadSchema['~standard'] },
  },
)

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': PaymentBatchSchema['~standard'] },
    response: { '~standard': PaymentBatchUpdateSchema['~standard'] },
  },
)

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteAttachmentPaymentBatchListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentPaymentBatchSchema['~standard'] },
    response: { '~standard': NoteAttachmentPaymentBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentPaymentBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentPaymentBatchSchema['~standard'] },
    response: { '~standard': NoteAttachmentPaymentBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentPaymentBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextPaymentBatchListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextPaymentBatchSchema['~standard'] },
    response: { '~standard': NoteTextPaymentBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextPaymentBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextPaymentBatchSchema['~standard'] },
    response: { '~standard': NoteTextPaymentBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentBatchPaymentBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextPaymentBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentReadSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteAttachmentPaymentListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentPaymentSchema['~standard'] },
    response: { '~standard': NoteAttachmentPaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentPaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentPaymentSchema['~standard'] },
    response: { '~standard': NoteAttachmentPaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentPaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextPaymentListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextPaymentSchema['~standard'] },
    response: { '~standard': NoteTextPaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextPaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextPaymentSchema['~standard'] },
    response: { '~standard': NoteTextPaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDPaymentPaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        paymentID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextPaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RequestInquiryListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': RequestInquirySchema['~standard'] },
  response: { '~standard': RequestInquiryCreateSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(RequestInquiryBatchListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': RequestInquiryBatchSchema['~standard'] },
    response: { '~standard': RequestInquiryBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': RequestInquiryBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': RequestInquiryBatchSchema['~standard'] },
    response: { '~standard': RequestInquiryBatchUpdateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentRequestInquiryBatchListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentRequestInquiryBatchSchema['~standard'] },
    response: { '~standard': NoteAttachmentRequestInquiryBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentRequestInquiryBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentRequestInquiryBatchSchema['~standard'] },
    response: { '~standard': NoteAttachmentRequestInquiryBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentRequestInquiryBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextRequestInquiryBatchListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextRequestInquiryBatchSchema['~standard'] },
    response: { '~standard': NoteTextRequestInquiryBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextRequestInquiryBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextRequestInquiryBatchSchema['~standard'] },
    response: { '~standard': NoteTextRequestInquiryBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryBatchRequestInquiryBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiry-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextRequestInquiryBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': RequestInquiryReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': RequestInquirySchema['~standard'] },
    response: { '~standard': RequestInquiryUpdateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteAttachmentRequestInquiryListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentRequestInquirySchema['~standard'] },
    response: { '~standard': NoteAttachmentRequestInquiryCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentRequestInquiryReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentRequestInquirySchema['~standard'] },
    response: { '~standard': NoteAttachmentRequestInquiryUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentRequestInquiryDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextRequestInquiryListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextRequestInquirySchema['~standard'] },
    response: { '~standard': NoteTextRequestInquiryCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextRequestInquiryReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextRequestInquirySchema['~standard'] },
    response: { '~standard': NoteTextRequestInquiryUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestInquiryRequestInquiryIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-inquiryID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextRequestInquiryDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RequestResponseListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': RequestResponseReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': RequestResponseSchema['~standard'] },
    response: { '~standard': RequestResponseUpdateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentRequestResponseListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentRequestResponseSchema['~standard'] },
    response: { '~standard': NoteAttachmentRequestResponseCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentRequestResponseReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentRequestResponseSchema['~standard'] },
    response: { '~standard': NoteAttachmentRequestResponseUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentRequestResponseDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextRequestResponseListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextRequestResponseSchema['~standard'] },
    response: { '~standard': NoteTextRequestResponseCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextRequestResponseReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextRequestResponseSchema['~standard'] },
    response: { '~standard': NoteTextRequestResponseUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDRequestResponseRequestResponseIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'request-responseID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextRequestResponseDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ScheduleListingSchema).array()['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(SchedulePaymentListingSchema).array()['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': SchedulePaymentSchema['~standard'] },
  response: { '~standard': SchedulePaymentCreateSchema['~standard'] },
})

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': SchedulePaymentBatchSchema['~standard'] },
    response: { '~standard': SchedulePaymentBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': SchedulePaymentBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': SchedulePaymentBatchSchema['~standard'] },
    response: { '~standard': SchedulePaymentBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': SchedulePaymentBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentSchedulePaymentBatchListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentSchedulePaymentBatchSchema['~standard'] },
    response: { '~standard': NoteAttachmentSchedulePaymentBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentSchedulePaymentBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentSchedulePaymentBatchSchema['~standard'] },
    response: { '~standard': NoteAttachmentSchedulePaymentBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentSchedulePaymentBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextSchedulePaymentBatchListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextSchedulePaymentBatchSchema['~standard'] },
    response: { '~standard': NoteTextSchedulePaymentBatchCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextSchedulePaymentBatchReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextSchedulePaymentBatchSchema['~standard'] },
    response: { '~standard': NoteTextSchedulePaymentBatchUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentBatchSchedulePaymentBatchIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-payment-batchID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextSchedulePaymentBatchDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': SchedulePaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': SchedulePaymentSchema['~standard'] },
    response: { '~standard': SchedulePaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': SchedulePaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentSchedulePaymentListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentSchedulePaymentSchema['~standard'] },
    response: { '~standard': NoteAttachmentSchedulePaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentSchedulePaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentSchedulePaymentSchema['~standard'] },
    response: { '~standard': NoteAttachmentSchedulePaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentSchedulePaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextSchedulePaymentListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextSchedulePaymentSchema['~standard'] },
    response: { '~standard': NoteTextSchedulePaymentCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextSchedulePaymentReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextSchedulePaymentSchema['~standard'] },
    response: { '~standard': NoteTextSchedulePaymentUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSchedulePaymentSchedulePaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextSchedulePaymentDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ScheduleReadSchema['~standard'] },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(ScheduleInstanceListingSchema).array()['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': ScheduleInstanceReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': ScheduleInstanceSchema['~standard'] },
    response: { '~standard': ScheduleInstanceUpdateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentScheduleInstanceListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentScheduleInstanceSchema['~standard'] },
    response: { '~standard': NoteAttachmentScheduleInstanceCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentScheduleInstanceReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentScheduleInstanceSchema['~standard'] },
    response: { '~standard': NoteAttachmentScheduleInstanceUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentScheduleInstanceDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextScheduleInstanceListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextScheduleInstanceSchema['~standard'] },
    response: { '~standard': NoteTextScheduleInstanceCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextScheduleInstanceReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextScheduleInstanceSchema['~standard'] },
    response: { '~standard': NoteTextScheduleInstanceUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDScheduleScheduleIDScheduleInstanceScheduleInstanceIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        scheduleID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'schedule-instanceID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextScheduleInstanceDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(ShareInviteMonetaryAccountInquiryListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': ShareInviteMonetaryAccountInquirySchema['~standard'] },
    response: { '~standard': ShareInviteMonetaryAccountInquiryCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': ShareInviteMonetaryAccountInquiryReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDShareInviteMonetaryAccountInquiryItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': ShareInviteMonetaryAccountInquirySchema['~standard'] },
    response: { '~standard': ShareInviteMonetaryAccountInquiryUpdateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(SofortMerchantTransactionListingSchema).array()['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': SofortMerchantTransactionReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentSofortMerchantTransactionListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentSofortMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteAttachmentSofortMerchantTransactionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentSofortMerchantTransactionReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentSofortMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteAttachmentSofortMerchantTransactionUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentSofortMerchantTransactionDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteTextSofortMerchantTransactionListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextSofortMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteTextSofortMerchantTransactionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextSofortMerchantTransactionReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextSofortMerchantTransactionSchema['~standard'] },
    response: { '~standard': NoteTextSofortMerchantTransactionUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSofortMerchantTransactionSofortMerchantTransactionIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sofort-merchant-transactionID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextSofortMerchantTransactionDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': BankSwitchServiceNetherlandsIncomingPaymentReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(
        NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema,
      ).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: {
      '~standard': NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema['~standard'],
    },
    response: {
      '~standard':
        NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema['~standard'],
    },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: {
      '~standard': NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema['~standard'],
    },
    response: {
      '~standard':
        NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema['~standard'],
    },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard':
        NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema).array()[
        '~standard'
      ],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema['~standard'] },
    response: {
      '~standard': NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema['~standard'],
    },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema['~standard'] },
    response: {
      '~standard': NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema['~standard'],
    },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDSwitchServicePaymentSwitchServicePaymentIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'switch-service-paymentID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema['~standard'],
    },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(TranslinkTransactionListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': TranslinkTransactionSchema['~standard'] },
    response: { '~standard': TranslinkTransactionCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDTranslinkTransactionItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': TranslinkTransactionReadSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'monetary-accountID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(WhitelistSddMonetaryAccountPayingListingSchema).array()['~standard'],
  },
})

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistSddItemIdHandler = defineHandler(
  {
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': WhitelistSddMonetaryAccountPayingReadSchema['~standard'] },
  },
)

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(NoteAttachmentWhitelistResultListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentWhitelistResultSchema['~standard'] },
    response: { '~standard': NoteAttachmentWhitelistResultCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentWhitelistResultReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteAttachmentWhitelistResultSchema['~standard'] },
    response: { '~standard': NoteAttachmentWhitelistResultUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteAttachmentItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteAttachmentWhitelistResultDeleteSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(NoteTextWhitelistResultListingSchema).array()['~standard'] },
  })

export const postUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextWhitelistResultSchema['~standard'] },
    response: { '~standard': NoteTextWhitelistResultCreateSchema['~standard'] },
  })

export const getUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextWhitelistResultReadSchema['~standard'] },
  })

export const putUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': NoteTextWhitelistResultSchema['~standard'] },
    response: { '~standard': NoteTextWhitelistResultUpdateSchema['~standard'] },
  })

export const deleteUserUserIDMonetaryAccountMonetaryAccountIDWhitelistWhitelistIDWhitelistResultWhitelistResultIDNoteTextItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'monetary-accountID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        whitelistID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'whitelist-resultID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': NoteTextWhitelistResultDeleteSchema['~standard'] },
  })

export const getUserUserIDNotificationFilterEmailHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NotificationFilterEmailListingSchema).array()['~standard'] },
})

export const postUserUserIDNotificationFilterEmailHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': NotificationFilterEmailSchema['~standard'] },
  response: { '~standard': NotificationFilterEmailCreateSchema['~standard'] },
})

export const getUserUserIDNotificationFilterPushHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NotificationFilterPushListingSchema).array()['~standard'] },
})

export const postUserUserIDNotificationFilterPushHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': NotificationFilterPushSchema['~standard'] },
  response: { '~standard': NotificationFilterPushCreateSchema['~standard'] },
})

export const getUserUserIDNotificationFilterUrlHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NotificationFilterUrlListingSchema).array()['~standard'] },
})

export const postUserUserIDNotificationFilterUrlHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': NotificationFilterUrlSchema['~standard'] },
  response: { '~standard': NotificationFilterUrlCreateSchema['~standard'] },
})

export const getUserUserIDOauthClientHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OauthClientListingSchema).array()['~standard'] },
})

export const postUserUserIDOauthClientHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': OauthClientSchema['~standard'] },
  response: { '~standard': OauthClientCreateSchema['~standard'] },
})

export const getUserUserIDOauthClientItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': OauthClientReadSchema['~standard'] },
})

export const putUserUserIDOauthClientItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': OauthClientSchema['~standard'] },
  response: { '~standard': OauthClientUpdateSchema['~standard'] },
})

export const getUserUserIDOauthClientOauthClientIDCallbackUrlHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'oauth-clientID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OauthCallbackUrlListingSchema).array()['~standard'] },
})

export const postUserUserIDOauthClientOauthClientIDCallbackUrlHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'oauth-clientID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': OauthCallbackUrlSchema['~standard'] },
  response: { '~standard': OauthCallbackUrlCreateSchema['~standard'] },
})

export const getUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'oauth-clientID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': OauthCallbackUrlReadSchema['~standard'] },
})

export const putUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'oauth-clientID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': OauthCallbackUrlSchema['~standard'] },
  response: { '~standard': OauthCallbackUrlUpdateSchema['~standard'] },
})

export const deleteUserUserIDOauthClientOauthClientIDCallbackUrlItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'oauth-clientID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': OauthCallbackUrlDeleteSchema['~standard'] },
})

export const getUserUserIDPaymentAutoAllocateHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(PaymentAutoAllocateUserListingSchema).array()['~standard'] },
})

export const getUserUserIDPaymentServiceProviderDraftPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(PaymentServiceProviderDraftPaymentListingSchema).array()['~standard'],
  },
})

export const postUserUserIDPaymentServiceProviderDraftPaymentHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentServiceProviderDraftPaymentSchema['~standard'] },
  response: { '~standard': PaymentServiceProviderDraftPaymentCreateSchema['~standard'] },
})

export const getUserUserIDPaymentServiceProviderDraftPaymentItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentServiceProviderDraftPaymentReadSchema['~standard'] },
})

export const putUserUserIDPaymentServiceProviderDraftPaymentItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': PaymentServiceProviderDraftPaymentSchema['~standard'] },
  response: { '~standard': PaymentServiceProviderDraftPaymentUpdateSchema['~standard'] },
})

export const getUserUserIDRegistryRegistryIDRegistrySettlementHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RegistrySettlementListingSchema).array()['~standard'] },
})

export const postUserUserIDRegistryRegistryIDRegistrySettlementHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': RegistrySettlementSchema['~standard'] },
  response: { '~standard': RegistrySettlementCreateSchema['~standard'] },
})

export const getUserUserIDRegistryRegistryIDRegistrySettlementItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': RegistrySettlementReadSchema['~standard'] },
})

export const getUserUserIDRewardHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RewardListingSchema).array()['~standard'] },
})

export const getUserUserIDRewardRecipientHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RewardRecipientListingSchema).array()['~standard'] },
})

export const getUserUserIDRewardRecipientItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': RewardRecipientReadSchema['~standard'] },
})

export const getUserUserIDRewardSenderHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(RewardSenderListingSchema).array()['~standard'] },
})

export const getUserUserIDRewardSenderItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': RewardSenderReadSchema['~standard'] },
})

export const getUserUserIDRewardItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': RewardReadSchema['~standard'] },
})

export const getUserUserIDScheduleHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ScheduleUserListingSchema).array()['~standard'] },
})

export const getUserUserIDShareInviteMonetaryAccountResponseHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(ShareInviteMonetaryAccountResponseListingSchema).array()['~standard'],
  },
})

export const getUserUserIDShareInviteMonetaryAccountResponseItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': ShareInviteMonetaryAccountResponseReadSchema['~standard'] },
})

export const putUserUserIDShareInviteMonetaryAccountResponseItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': ShareInviteMonetaryAccountResponseSchema['~standard'] },
  response: { '~standard': ShareInviteMonetaryAccountResponseUpdateSchema['~standard'] },
})

export const postUserUserIDTokenQrRequestIdealHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': TokenQrRequestIdealSchema['~standard'] },
  response: { '~standard': TokenQrRequestIdealCreateSchema['~standard'] },
})

export const postUserUserIDTokenQrRequestSofortHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': TokenQrRequestSofortSchema['~standard'] },
  response: { '~standard': TokenQrRequestSofortCreateSchema['~standard'] },
})

export const getUserUserIDTransferwiseCurrencyHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TransferwiseCurrencyListingSchema).array()['~standard'] },
})

export const postUserUserIDTransferwiseQuoteHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferwiseQuoteSchema['~standard'] },
  response: { '~standard': TransferwiseQuoteCreateSchema['~standard'] },
})

export const postUserUserIDTransferwiseQuoteTemporaryHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferwiseQuoteTemporarySchema['~standard'] },
  response: { '~standard': TransferwiseQuoteTemporaryCreateSchema['~standard'] },
})

export const getUserUserIDTransferwiseQuoteTemporaryItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': TransferwiseQuoteTemporaryReadSchema['~standard'] },
})

export const getUserUserIDTransferwiseQuoteItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': TransferwiseQuoteReadSchema['~standard'] },
})

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(TransferwiseAccountQuoteListingSchema).array()['~standard'] },
  })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': TransferwiseAccountQuoteSchema['~standard'] },
    response: { '~standard': TransferwiseAccountQuoteCreateSchema['~standard'] },
  })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirementHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: {
      '~standard': type(TransferwiseAccountRequirementListingSchema).array()['~standard'],
    },
  })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientRequirementHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': TransferwiseAccountRequirementSchema['~standard'] },
    response: { '~standard': TransferwiseAccountRequirementCreateSchema['~standard'] },
  })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': TransferwiseAccountQuoteReadSchema['~standard'] },
  })

export const deleteUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseRecipientItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': TransferwiseAccountQuoteDeleteSchema['~standard'] },
  })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': type(TransferwiseTransferListingSchema).array()['~standard'] },
  })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': TransferwiseTransferSchema['~standard'] },
    response: { '~standard': TransferwiseTransferCreateSchema['~standard'] },
  })

export const postUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferRequirementHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    json: { '~standard': TransferwiseTransferRequirementSchema['~standard'] },
    response: { '~standard': TransferwiseTransferRequirementCreateSchema['~standard'] },
  })

export const getUserUserIDTransferwiseQuoteTransferwiseQuoteIDTransferwiseTransferItemIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        userID: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'transferwise-quoteID': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'cache-control?': 'string',
        'user-agent': 'string',
        'x-bunq-language?': 'string',
        'x-bunq-region?': 'string',
        'x-bunq-client-request-id?': 'string',
        'x-bunq-geolocation?': 'string',
        'x-bunq-client-authentication': 'string',
      })['~standard'],
    },
    response: { '~standard': TransferwiseTransferReadSchema['~standard'] },
  })

export const getUserUserIDTransferwiseUserHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TransferwiseUserListingSchema).array()['~standard'] },
})

export const postUserUserIDTransferwiseUserHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': TransferwiseUserSchema['~standard'] },
  response: { '~standard': TransferwiseUserCreateSchema['~standard'] },
})

export const getUserUserIDTreeProgressHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TreeProgressListingSchema).array()['~standard'] },
})

export const getUserUserIDWhitelistSddHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(WhitelistSddListingSchema).array()['~standard'] },
})

export const getUserUserIDWhitelistSddOneOffHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(WhitelistSddOneOffListingSchema).array()['~standard'] },
})

export const postUserUserIDWhitelistSddOneOffHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': WhitelistSddOneOffSchema['~standard'] },
  response: { '~standard': WhitelistSddOneOffCreateSchema['~standard'] },
})

export const getUserUserIDWhitelistSddOneOffItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': WhitelistSddOneOffReadSchema['~standard'] },
})

export const putUserUserIDWhitelistSddOneOffItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': WhitelistSddOneOffSchema['~standard'] },
  response: { '~standard': WhitelistSddOneOffUpdateSchema['~standard'] },
})

export const deleteUserUserIDWhitelistSddOneOffItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': WhitelistSddOneOffDeleteSchema['~standard'] },
})

export const getUserUserIDWhitelistSddRecurringHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(WhitelistSddRecurringListingSchema).array()['~standard'] },
})

export const postUserUserIDWhitelistSddRecurringHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': WhitelistSddRecurringSchema['~standard'] },
  response: { '~standard': WhitelistSddRecurringCreateSchema['~standard'] },
})

export const getUserUserIDWhitelistSddRecurringItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': WhitelistSddRecurringReadSchema['~standard'] },
})

export const putUserUserIDWhitelistSddRecurringItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': WhitelistSddRecurringSchema['~standard'] },
  response: { '~standard': WhitelistSddRecurringUpdateSchema['~standard'] },
})

export const deleteUserUserIDWhitelistSddRecurringItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': WhitelistSddRecurringDeleteSchema['~standard'] },
})

export const getUserUserIDWhitelistSddItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      userID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': WhitelistSddReadSchema['~standard'] },
})

export const getUserCompanyItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': UserCompanyReadSchema['~standard'] },
})

export const putUserCompanyItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': UserCompanySchema['~standard'] },
  response: { '~standard': UserCompanyUpdateSchema['~standard'] },
})

export const getUserCompanyUserCompanyIDNameHandler = defineHandler({
  param: {
    '~standard': type({
      'user-companyID': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': type(UserCompanyNameListingSchema).array()['~standard'] },
})

export const getUserPaymentServiceProviderItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': UserPaymentServiceProviderReadSchema['~standard'] },
})

export const getUserPersonItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  response: { '~standard': UserPersonReadSchema['~standard'] },
})

export const putUserPersonItemIdHandler = defineHandler({
  param: {
    '~standard': type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'cache-control?': 'string',
      'user-agent': 'string',
      'x-bunq-language?': 'string',
      'x-bunq-region?': 'string',
      'x-bunq-client-request-id?': 'string',
      'x-bunq-geolocation?': 'string',
      'x-bunq-client-authentication': 'string',
    })['~standard'],
  },
  json: { '~standard': UserPersonSchema['~standard'] },
  response: { '~standard': UserPersonUpdateSchema['~standard'] },
})
