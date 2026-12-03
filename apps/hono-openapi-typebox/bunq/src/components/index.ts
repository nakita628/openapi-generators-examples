import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AttachmentMasterCardActionRefundSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the attached Attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AttachmentMasterCardActionRefund' },
)

export type AttachmentMasterCardActionRefund = Static<typeof AttachmentMasterCardActionRefundSchema>

export const AdditionalInformationSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description: 'The category of the refund, required for chargeback.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason to refund, required for chargeback.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Comment about the refund.', readOnly: true, writeOnly: false }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMasterCardActionRefundSchema, {
        description: 'The Attachments to attach to the refund request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    terms_and_conditions: Type.Optional(
      Type.String({
        description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AdditionalInformation' },
)

export type AdditionalInformation = Static<typeof AdditionalInformationSchema>

export const AdditionalTransactionInformationCategorySchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'The category.', readOnly: true, writeOnly: false }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Who created this category.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Whether this category is active. Only relevant for user-defined categories.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order: Type.Optional(
      Type.Integer({
        description: 'The sort order of the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description_translated: Type.Optional(
      Type.String({
        description: 'The translation of the description of the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    color: Type.Optional(
      Type.String({ description: 'The color of the category.', readOnly: true, writeOnly: false }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'The icon of the category.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'AdditionalTransactionInformationCategory' },
)

export type AdditionalTransactionInformationCategory = Static<
  typeof AdditionalTransactionInformationCategorySchema
>

export const AdditionalTransactionInformationCategoryListingSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'The category.', readOnly: true, writeOnly: false }),
    ),
    type: Type.Optional(
      Type.String({ description: 'Who created this category.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'Whether this category is active. Only relevant for user-defined categories.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order: Type.Optional(
      Type.Integer({
        description: 'The sort order of the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description_translated: Type.Optional(
      Type.String({
        description: 'The translation of the description of the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    color: Type.Optional(
      Type.String({ description: 'The color of the category.', readOnly: true, writeOnly: false }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'The icon of the category.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'AdditionalTransactionInformationCategoryListing' },
)

export type AdditionalTransactionInformationCategoryListing = Static<
  typeof AdditionalTransactionInformationCategoryListingSchema
>

export const AdditionalTransactionInformationCategoryUserDefinedSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'The category.', readOnly: false, writeOnly: true }),
    ),
    status: Type.String({
      description: 'Whether this category is active. Only relevant for user-defined categories.',
      readOnly: false,
      writeOnly: true,
    }),
    description: Type.Optional(
      Type.String({
        description: 'The description of the category.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    color: Type.Optional(
      Type.String({ description: 'The color of the category.', readOnly: false, writeOnly: true }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'The icon of the category.', readOnly: false, writeOnly: true }),
    ),
  },
  { ref: 'AdditionalTransactionInformationCategoryUserDefined' },
)

export type AdditionalTransactionInformationCategoryUserDefined = Static<
  typeof AdditionalTransactionInformationCategoryUserDefinedSchema
>

export const BunqIdSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'An integer ID of an object. Unique per object type.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqId' },
)

export type BunqId = Static<typeof BunqIdSchema>

export const AdditionalTransactionInformationCategoryUserDefinedCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'AdditionalTransactionInformationCategoryUserDefinedCreate' },
)

export type AdditionalTransactionInformationCategoryUserDefinedCreate = Static<
  typeof AdditionalTransactionInformationCategoryUserDefinedCreateSchema
>

export const AddressSchema = Type.Object(
  {
    street: Type.Optional(
      Type.String({ description: 'The street.', readOnly: false, writeOnly: false }),
    ),
    house_number: Type.Optional(
      Type.String({ description: 'The house number.', readOnly: false, writeOnly: false }),
    ),
    po_box: Type.Optional(
      Type.String({ description: 'The PO box.', readOnly: false, writeOnly: false }),
    ),
    postal_code: Type.Optional(
      Type.String({ description: 'The postal code.', readOnly: false, writeOnly: false }),
    ),
    city: Type.Optional(
      Type.String({ description: 'The city.', readOnly: false, writeOnly: false }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country as an ISO 3166-1 alpha-2 country code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    extra: Type.Optional(
      Type.String({
        description: 'The apartment, building or other extra information for addresses.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    mailbox_name: Type.Optional(
      Type.String({
        description: 'The name on the mailbox (only used for Postal and Shipping addresses).',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    province: Type.Optional(
      Type.String({
        description: 'The province according to local standard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    is_user_address_updated: Type.Optional(
      Type.Boolean({
        description: 'To show whether user created or updated her address for app event listing.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const AmountSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description: 'The amount formatted to two decimal places.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const AttachmentUrlSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The file type of attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL where the attachment can be downloaded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AttachmentUrl' },
)

export type AttachmentUrl = Static<typeof AttachmentUrlSchema>

export const AttachmentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    content_type: Type.Optional(
      Type.String({
        description: "The content type of the attachment's file.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    urls: Type.Optional(
      Type.Array(AttachmentUrlSchema, {
        description: 'The URLs where the file can be downloaded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const AttachmentConversationContentListingSchema = Type.Object(
  {},
  { ref: 'AttachmentConversationContentListing' },
)

export type AttachmentConversationContentListing = Static<
  typeof AttachmentConversationContentListingSchema
>

export const AttachmentMonetaryAccountSchema = Type.Object({}, { ref: 'AttachmentMonetaryAccount' })

export type AttachmentMonetaryAccount = Static<typeof AttachmentMonetaryAccountSchema>

export const AttachmentMonetaryAccountContentListingSchema = Type.Object(
  {},
  { ref: 'AttachmentMonetaryAccountContentListing' },
)

export type AttachmentMonetaryAccountContentListing = Static<
  typeof AttachmentMonetaryAccountContentListingSchema
>

export const AttachmentMonetaryAccountCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the attachment created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AttachmentMonetaryAccountCreate' },
)

export type AttachmentMonetaryAccountCreate = Static<typeof AttachmentMonetaryAccountCreateSchema>

export const AttachmentMonetaryAccountPaymentSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the attached Attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount this Attachment is attached from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AttachmentMonetaryAccountPayment' },
)

export type AttachmentMonetaryAccountPayment = Static<typeof AttachmentMonetaryAccountPaymentSchema>

export const AttachmentPublicSchema = Type.Object({}, { ref: 'AttachmentPublic' })

export type AttachmentPublic = Static<typeof AttachmentPublicSchema>

export const AttachmentPublicContentListingSchema = Type.Object(
  {},
  { ref: 'AttachmentPublicContentListing' },
)

export type AttachmentPublicContentListing = Static<typeof AttachmentPublicContentListingSchema>

export const AttachmentPublicCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'AttachmentPublicCreate' },
)

export type AttachmentPublicCreate = Static<typeof AttachmentPublicCreateSchema>

export const AttachmentPublicReadSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({ description: 'The UUID of the attachment.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the attachment's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the attachment's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(AttachmentSchema),
  },
  { ref: 'AttachmentPublicRead' },
)

export type AttachmentPublicRead = Static<typeof AttachmentPublicReadSchema>

export const AttachmentUserContentListingSchema = Type.Object(
  {},
  { ref: 'AttachmentUserContentListing' },
)

export type AttachmentUserContentListing = Static<typeof AttachmentUserContentListingSchema>

export const AttachmentUserReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the attachment.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the attachment's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the attachment's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(AttachmentSchema),
  },
  { ref: 'AttachmentUserRead' },
)

export type AttachmentUserRead = Static<typeof AttachmentUserReadSchema>

export const ImageSchema = Type.Object(
  {
    attachment_public_uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of the public attachment containing the image.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    content_type: Type.Optional(
      Type.String({
        description: 'The content-type as a MIME filetype.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        description: 'The image height in pixels.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    width: Type.Optional(
      Type.Integer({ description: 'The image width in pixels.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const AvatarSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of the avatar.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    anchor_uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of object this avatar is anchored to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    image: Type.Optional(
      Type.Array(ImageSchema, {
        description: 'The actual image information of this avatar.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    style: Type.Optional(
      Type.String({
        description: 'The style (if applicable) for this Avatar.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Avatar' },
)

export type Avatar = Static<typeof AvatarSchema>

export const AvatarCreateSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the created avatar.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AvatarCreate' },
)

export type AvatarCreate = Static<typeof AvatarCreateSchema>

export const AvatarReadSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the created avatar.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    image: Type.Optional(
      Type.Array(ImageSchema, {
        description: 'The content type of the image.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'AvatarRead' },
)

export type AvatarRead = Static<typeof AvatarReadSchema>

export const LabelUserSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of the label-user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The name to be displayed for this user, as it was given on the request.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country of the user. 000 stands for "unknown"',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    public_nick_name: Type.Optional(
      Type.String({
        description: 'The current nickname of the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'LabelUser' },
)

export type LabelUser = Static<typeof LabelUserSchema>

export const PointerSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The alias value.', readOnly: false, writeOnly: false }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The alias name.', readOnly: false, writeOnly: false }),
    ),
    service: Type.Optional(
      Type.String({
        description: 'The pointer service. Only required for external counterparties.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'Pointer' },
)

export type Pointer = Static<typeof PointerSchema>

export const LabelMonetaryAccountSchema = Type.Object(
  {
    iban: Type.Optional(
      Type.String({
        description: 'The IBAN of the monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The name to display with this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    label_user: Type.Optional(LabelUserSchema),
    country: Type.Optional(
      Type.String({
        description: 'The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunq_me: Type.Optional(PointerSchema),
    is_light: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the monetary account is light.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    swift_bic: Type.Optional(
      Type.String({
        description: 'The BIC used for a SWIFT payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    swift_account_number: Type.Optional(
      Type.String({
        description: 'The account number used for a SWIFT payment. May or may not be an IBAN.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transferwise_account_number: Type.Optional(
      Type.String({
        description:
          'The account number used for a Transferwise payment. May or may not be an IBAN.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transferwise_bank_code: Type.Optional(
      Type.String({
        description: 'The bank code used for a Transferwise payment. May or may not be a BIC.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_category_code: Type.Optional(
      Type.String({ description: 'The merchant category code.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'LabelMonetaryAccount' },
)

export type LabelMonetaryAccount = Static<typeof LabelMonetaryAccountSchema>

export const BankSwitchServiceNetherlandsIncomingSchema = Type.Object(
  {
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the switch service.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    user_alias: Type.Optional(LabelUserSchema),
    sub_status: Type.Optional(
      Type.String({
        description: 'The sub status of the switch service.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_start_desired: Type.Optional(
      Type.String({
        description: 'The timestamp when the switch service desired to be start.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_start_actual: Type.Optional(
      Type.String({
        description: 'The timestamp when the switch service actually starts.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The timestamp when the switch service ends.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(AttachmentSchema),
    rejection_reason: Type.Optional(
      Type.String({ description: 'Rejection reason enum.', readOnly: true, writeOnly: false }),
    ),
    rejection_reason_description: Type.Optional(
      Type.String({
        description: 'Rejection reason description to be shown to the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    rejection_reason_description_translated: Type.Optional(
      Type.String({
        description: 'Rejection reason description to be shown to the user, translated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    rejection_reason_together_url: Type.Optional(
      Type.String({
        description: 'Rejection reason together URL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BankSwitchServiceNetherlandsIncoming' },
)

export type BankSwitchServiceNetherlandsIncoming = Static<
  typeof BankSwitchServiceNetherlandsIncomingSchema
>

export const PaymentArrivalExpectedSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'Indicates when we expect the payment to arrive.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time: Type.Optional(
      Type.String({
        description: 'The time when the payment is expected to arrive.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentArrivalExpected' },
)

export type PaymentArrivalExpected = Static<typeof PaymentArrivalExpectedSchema>

export const GeolocationSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Integer({
        description: 'The latitude for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    longitude: Type.Optional(
      Type.Integer({
        description: 'The longitude for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    altitude: Type.Optional(
      Type.Integer({
        description: 'The altitude for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    radius: Type.Optional(
      Type.Integer({
        description: 'The radius for a geolocation restriction.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Geolocation' },
)

export type Geolocation = Static<typeof GeolocationSchema>

export const RequestInquiryReferenceSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the request inquiry (batch).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'RequestInquiryReference' },
)

export type RequestInquiryReference = Static<typeof RequestInquiryReferenceSchema>

export const ErrorSchema = Type.Array(
  Type.Object({
    error_description: Type.Optional(
      Type.String({ description: 'The error description in English.' }),
    ),
    error_description_translated: Type.Optional(
      Type.String({ description: "The error description translated to the user's language." }),
    ),
  }),
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const GinmonTransactionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_description: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_description_translated: Type.Optional(
      Type.String({
        description: 'The translated status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_billing: Type.Optional(AmountSchema),
    amount_billing_original: Type.Optional(AmountSchema),
    isin: Type.Optional(
      Type.String({ description: 'The ISIN of the security.', readOnly: true, writeOnly: false }),
    ),
    external_identifier: Type.Optional(
      Type.String({
        description: 'External identifier of this order at Ginmon.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user: Type.Optional(LabelUserSchema),
    label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    counter_label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    event_id: Type.Optional(
      Type.Integer({
        description: 'The id of the event of transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'GinmonTransaction' },
)

export type GinmonTransaction = Static<typeof GinmonTransactionSchema>

export const PaymentSuspendedOutgoingSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({ description: 'The status of the payment.', readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: Type.Optional(
      Type.String({
        description: 'The ID of the monetary account the payment was sent from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_execution: Type.Optional(
      Type.String({
        description: 'The time this payment should be executed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentSuspendedOutgoing' },
)

export type PaymentSuspendedOutgoing = Static<typeof PaymentSuspendedOutgoingSchema>

export const PaymentFeeSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description: 'The amount formatted to two decimal places.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invoice_id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice related to possible payment fee.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentFee' },
)

export type PaymentFee = Static<typeof PaymentFeeSchema>

export const PaymentSchema = Type.Cyclic(
  {
    PaymentBatchAnchoredPaymentSchema: Type.Object({
      Payment: Type.Optional(
        Type.Array(Type.Ref('PaymentSchema'), {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    PaymentBatchSchema: Type.Object({
      payments: Type.Optional(
        Type.Ref('PaymentBatchAnchoredPaymentSchema', {
          description: 'The list of mutations that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
    PaymentAutoAllocateInstanceSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentAutoAllocateInstance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_auto_allocate_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment auto allocate this instance belongs to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      error_message: Type.Optional(
        Type.Array(ErrorSchema, {
          description: 'The error message, if the payment auto allocating failed.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_batch: Type.Optional(
        Type.Ref('PaymentBatchSchema', {
          description: 'The payment batch allocating all the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment that triggered the allocating of the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_ginmon_transaction_order: Type.Optional(
        Type.Array(GinmonTransactionSchema, {
          description: 'All Ginmon transaction orders executed with this instance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    PaymentSchema: Type.Object({
      amount: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description:
            'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(AttachmentMonetaryAccountPaymentSchema, {
          description: 'The Attachments attached to the Payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description: 'Optional data included with the Payment specific to the merchant.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      allow_bunqto: Type.Optional(
        Type.Boolean({
          description: 'Whether or not sending a bunq.to payment is allowed.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created Payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the Payment was done.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description:
            'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description:
            'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      type: Type.Optional(
        Type.String({
          description:
            'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      sub_type: Type.Optional(
        Type.String({
          description:
            'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_arrival_expected: Type.Optional(PaymentArrivalExpectedSchema),
      bunqto_status: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_sub_status: Type.Optional(
        Type.String({
          description: 'The sub status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_share_url: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_expiry: Type.Optional(
        Type.String({
          description: 'When bunq.to payment is about to expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the bunq.to payment was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentBatch if this Payment was part of one.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the JobScheduled if the Payment was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      balance_after_mutation: Type.Optional(AmountSchema),
      payment_auto_allocate_instance: Type.Optional(
        Type.Ref('PaymentAutoAllocateInstanceSchema', {
          description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_suspended_outgoing: Type.Optional(PaymentSuspendedOutgoingSchema),
      payment_fee: Type.Optional(PaymentFeeSchema),
    }),
  },
  'PaymentSchema',
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const PaymentAutoAllocateInstanceSchema = Type.Cyclic(
  {
    PaymentSchema: Type.Object({
      amount: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description:
            'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(AttachmentMonetaryAccountPaymentSchema, {
          description: 'The Attachments attached to the Payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description: 'Optional data included with the Payment specific to the merchant.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      allow_bunqto: Type.Optional(
        Type.Boolean({
          description: 'Whether or not sending a bunq.to payment is allowed.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created Payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the Payment was done.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description:
            'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description:
            'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      type: Type.Optional(
        Type.String({
          description:
            'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      sub_type: Type.Optional(
        Type.String({
          description:
            'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_arrival_expected: Type.Optional(PaymentArrivalExpectedSchema),
      bunqto_status: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_sub_status: Type.Optional(
        Type.String({
          description: 'The sub status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_share_url: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_expiry: Type.Optional(
        Type.String({
          description: 'When bunq.to payment is about to expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the bunq.to payment was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentBatch if this Payment was part of one.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the JobScheduled if the Payment was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      balance_after_mutation: Type.Optional(AmountSchema),
      payment_auto_allocate_instance: Type.Optional(
        Type.Ref('PaymentAutoAllocateInstanceSchema', {
          description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_suspended_outgoing: Type.Optional(PaymentSuspendedOutgoingSchema),
      payment_fee: Type.Optional(PaymentFeeSchema),
    }),
    PaymentBatchAnchoredPaymentSchema: Type.Object({
      Payment: Type.Optional(
        Type.Array(Type.Ref('PaymentSchema'), {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    PaymentBatchSchema: Type.Object({
      payments: Type.Optional(
        Type.Ref('PaymentBatchAnchoredPaymentSchema', {
          description: 'The list of mutations that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
    PaymentAutoAllocateInstanceSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentAutoAllocateInstance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_auto_allocate_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment auto allocate this instance belongs to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      error_message: Type.Optional(
        Type.Array(ErrorSchema, {
          description: 'The error message, if the payment auto allocating failed.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_batch: Type.Optional(
        Type.Ref('PaymentBatchSchema', {
          description: 'The payment batch allocating all the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment that triggered the allocating of the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_ginmon_transaction_order: Type.Optional(
        Type.Array(GinmonTransactionSchema, {
          description: 'All Ginmon transaction orders executed with this instance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
  },
  'PaymentAutoAllocateInstanceSchema',
  { ref: 'PaymentAutoAllocateInstance' },
)

export type PaymentAutoAllocateInstance = Static<typeof PaymentAutoAllocateInstanceSchema>

export const PaymentBatchSchema = Type.Cyclic(
  {
    PaymentSchema: Type.Object({
      amount: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description:
            'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(AttachmentMonetaryAccountPaymentSchema, {
          description: 'The Attachments attached to the Payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description: 'Optional data included with the Payment specific to the merchant.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      allow_bunqto: Type.Optional(
        Type.Boolean({
          description: 'Whether or not sending a bunq.to payment is allowed.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created Payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the Payment was done.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description:
            'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description:
            'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      type: Type.Optional(
        Type.String({
          description:
            'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      sub_type: Type.Optional(
        Type.String({
          description:
            'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_arrival_expected: Type.Optional(PaymentArrivalExpectedSchema),
      bunqto_status: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_sub_status: Type.Optional(
        Type.String({
          description: 'The sub status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_share_url: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_expiry: Type.Optional(
        Type.String({
          description: 'When bunq.to payment is about to expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the bunq.to payment was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentBatch if this Payment was part of one.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the JobScheduled if the Payment was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      balance_after_mutation: Type.Optional(AmountSchema),
      payment_auto_allocate_instance: Type.Optional(
        Type.Ref('PaymentAutoAllocateInstanceSchema', {
          description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_suspended_outgoing: Type.Optional(PaymentSuspendedOutgoingSchema),
      payment_fee: Type.Optional(PaymentFeeSchema),
    }),
    PaymentBatchAnchoredPaymentSchema: Type.Object({
      Payment: Type.Optional(
        Type.Array(Type.Ref('PaymentSchema'), {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    PaymentAutoAllocateInstanceSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentAutoAllocateInstance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_auto_allocate_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment auto allocate this instance belongs to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      error_message: Type.Optional(
        Type.Array(ErrorSchema, {
          description: 'The error message, if the payment auto allocating failed.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_batch: Type.Optional(
        Type.Ref('PaymentBatchSchema', {
          description: 'The payment batch allocating all the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment that triggered the allocating of the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_ginmon_transaction_order: Type.Optional(
        Type.Array(GinmonTransactionSchema, {
          description: 'All Ginmon transaction orders executed with this instance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    PaymentBatchSchema: Type.Object({
      payments: Type.Optional(
        Type.Ref('PaymentBatchAnchoredPaymentSchema', {
          description: 'The list of mutations that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
  },
  'PaymentBatchSchema',
  { ref: 'PaymentBatch' },
)

export type PaymentBatch = Static<typeof PaymentBatchSchema>

export const PaymentBatchAnchoredPaymentSchema = Type.Cyclic(
  {
    PaymentSchema: Type.Object({
      amount: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description:
            'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(AttachmentMonetaryAccountPaymentSchema, {
          description: 'The Attachments attached to the Payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description: 'Optional data included with the Payment specific to the merchant.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      allow_bunqto: Type.Optional(
        Type.Boolean({
          description: 'Whether or not sending a bunq.to payment is allowed.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created Payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the Payment was done.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description:
            'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description:
            'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      type: Type.Optional(
        Type.String({
          description:
            'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      sub_type: Type.Optional(
        Type.String({
          description:
            'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_arrival_expected: Type.Optional(PaymentArrivalExpectedSchema),
      bunqto_status: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_sub_status: Type.Optional(
        Type.String({
          description: 'The sub status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_share_url: Type.Optional(
        Type.String({
          description: 'The status of the bunq.to payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_expiry: Type.Optional(
        Type.String({
          description: 'When bunq.to payment is about to expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqto_time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the bunq.to payment was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentBatch if this Payment was part of one.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the JobScheduled if the Payment was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      balance_after_mutation: Type.Optional(AmountSchema),
      payment_auto_allocate_instance: Type.Optional(
        Type.Ref('PaymentAutoAllocateInstanceSchema', {
          description: 'A reference to the PaymentAutoAllocateInstance if it exists.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_suspended_outgoing: Type.Optional(PaymentSuspendedOutgoingSchema),
      payment_fee: Type.Optional(PaymentFeeSchema),
    }),
    PaymentBatchSchema: Type.Object({
      payments: Type.Optional(
        Type.Ref('PaymentBatchAnchoredPaymentSchema', {
          description: 'The list of mutations that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
    PaymentAutoAllocateInstanceSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the PaymentAutoAllocateInstance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_auto_allocate_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment auto allocate this instance belongs to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      error_message: Type.Optional(
        Type.Array(ErrorSchema, {
          description: 'The error message, if the payment auto allocating failed.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_batch: Type.Optional(
        Type.Ref('PaymentBatchSchema', {
          description: 'The payment batch allocating all the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_id: Type.Optional(
        Type.Integer({
          description: 'The ID of the payment that triggered the allocating of the payments.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_ginmon_transaction_order: Type.Optional(
        Type.Array(GinmonTransactionSchema, {
          description: 'All Ginmon transaction orders executed with this instance.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    PaymentBatchAnchoredPaymentSchema: Type.Object({
      Payment: Type.Optional(
        Type.Array(Type.Ref('PaymentSchema'), {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
  },
  'PaymentBatchAnchoredPaymentSchema',
  { ref: 'PaymentBatchAnchoredPayment' },
)

export type PaymentBatchAnchoredPayment = Static<typeof PaymentBatchAnchoredPaymentSchema>

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = Type.Object(
  {
    bank_switch_service: Type.Optional(BankSwitchServiceNetherlandsIncomingSchema),
    payment: Type.Optional(PaymentSchema),
  },
  { ref: 'BankSwitchServiceNetherlandsIncomingPayment' },
)

export type BankSwitchServiceNetherlandsIncomingPayment = Static<
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = Type.Object(
  {
    bank_switch_service: Type.Optional(BankSwitchServiceNetherlandsIncomingSchema),
    payment: Type.Optional(PaymentSchema),
  },
  { ref: 'BankSwitchServiceNetherlandsIncomingPaymentRead' },
)

export type BankSwitchServiceNetherlandsIncomingPaymentRead = Static<
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const BillingContractSubscriptionSchema = Type.Object(
  {
    subscription_type: Type.Optional(
      Type.String({
        description:
          'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the billing contract.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the billing contract was made.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the billing contract was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    contract_date_start: Type.Optional(
      Type.String({
        description: 'The date from when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    contract_date_end: Type.Optional(
      Type.String({
        description: 'The date until when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    contract_version: Type.Optional(
      Type.Integer({
        description: 'The version of the billing contract.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    subscription_type_downgrade: Type.Optional(
      Type.String({
        description:
          'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The subscription status.', readOnly: true, writeOnly: false }),
    ),
    sub_status: Type.Optional(
      Type.String({ description: 'The subscription substatus.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'BillingContractSubscription' },
)

export type BillingContractSubscription = Static<typeof BillingContractSubscriptionSchema>

export const BillingContractSubscriptionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the billing contract.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the billing contract was made.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the billing contract was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    contract_date_start: Type.Optional(
      Type.String({
        description: 'The date from when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    contract_date_end: Type.Optional(
      Type.String({
        description: 'The date until when the billing contract is valid.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    contract_version: Type.Optional(
      Type.Integer({
        description: 'The version of the billing contract.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    subscription_type: Type.Optional(
      Type.String({
        description:
          'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    subscription_type_downgrade: Type.Optional(
      Type.String({
        description:
          'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The subscription status.', readOnly: true, writeOnly: false }),
    ),
    sub_status: Type.Optional(
      Type.String({ description: 'The subscription substatus.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'BillingContractSubscriptionListing' },
)

export type BillingContractSubscriptionListing = Static<
  typeof BillingContractSubscriptionListingSchema
>

export const BirdeeInvestmentPortfolioGoalSchema = Type.Object(
  {
    amount_target: Type.Optional(AmountSchema),
    time_end: Type.Optional(
      Type.String({
        description: 'The investment goal end time.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BirdeeInvestmentPortfolioGoal' },
)

export type BirdeeInvestmentPortfolioGoal = Static<typeof BirdeeInvestmentPortfolioGoalSchema>

export const BirdeeInvestmentPortfolioBalanceSchema = Type.Object(
  {
    amount_available: Type.Optional(AmountSchema),
    amount_deposit_total: Type.Optional(AmountSchema),
    amount_withdrawal_total: Type.Optional(AmountSchema),
    amount_fee_total: Type.Optional(AmountSchema),
    amount_profit: Type.Optional(AmountSchema),
    amount_deposit_pending: Type.Optional(AmountSchema),
    amount_withdrawal_pending: Type.Optional(AmountSchema),
  },
  { ref: 'BirdeeInvestmentPortfolioBalance' },
)

export type BirdeeInvestmentPortfolioBalance = Static<typeof BirdeeInvestmentPortfolioBalanceSchema>

export const BirdeePortfolioAllocationSchema = Type.Object(
  {
    instrument_currency: Type.Optional(
      Type.String({ description: 'Currency of the instrument.', readOnly: true, writeOnly: false }),
    ),
    instrument_asset_class: Type.Optional(
      Type.String({
        description: 'Asset Class of the instrument.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    instrument_asset_class_name: Type.Optional(
      Type.String({ description: 'Name of the asset class.', readOnly: true, writeOnly: false }),
    ),
    instrument_isin: Type.Optional(
      Type.String({
        description: 'ISIN code of the instrument.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    instrument_name: Type.Optional(
      Type.String({ description: 'Name of the instrument.', readOnly: true, writeOnly: false }),
    ),
    instrument_region_name: Type.Optional(
      Type.String({
        description: 'Name of the geographical region covered by the instrument',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    instrument_key_information_document_uri: Type.Optional(
      Type.String({
        description: 'Key Information Document of the instrument.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    weight: Type.Optional(
      Type.String({
        description: 'Weight of the financial instrument in the model portfolio.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quantity: Type.Optional(
      Type.String({
        description: 'Quantity of the financial instrument in the portfolio.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    price: Type.Optional(
      Type.String({
        description: 'Unit price of the financial instrument.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(
      Type.String({
        description: 'Monetary amount of the financial instrument in the portfolio.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BirdeePortfolioAllocation' },
)

export type BirdeePortfolioAllocation = Static<typeof BirdeePortfolioAllocationSchema>

export const BirdeeInvestmentPortfolioSchema = Type.Object(
  {
    risk_profile_type: Type.Optional(
      Type.String({
        description: 'The type of risk profile associated with the portfolio.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    investment_theme: Type.Optional(
      Type.String({ description: 'The investment theme.', readOnly: false, writeOnly: false }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name associated with the investment portfolio.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    goal: Type.Optional(BirdeeInvestmentPortfolioGoalSchema),
    status: Type.Optional(
      Type.String({ description: 'Status of the portfolio.', readOnly: true, writeOnly: false }),
    ),
    number_of_strategy_change_annual_maximum: Type.Optional(
      Type.Integer({
        description: 'Maximum number of strategy changes in a year.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_strategy_change_annual_used: Type.Optional(
      Type.Integer({
        description: 'Maximum number of strategy changes used.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    external_identifier: Type.Optional(
      Type.String({
        description: 'The external identifier of the portfolio.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    balance: Type.Optional(BirdeeInvestmentPortfolioBalanceSchema),
    allocations: Type.Optional(
      Type.Array(BirdeePortfolioAllocationSchema, {
        description: 'The allocations of the investment portfolio.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BirdeeInvestmentPortfolio' },
)

export type BirdeeInvestmentPortfolio = Static<typeof BirdeeInvestmentPortfolioSchema>

export const BunqMeMerchantAvailableSchema = Type.Object(
  {
    merchant_type: Type.Optional(
      Type.String({
        description: 'A merchant type supported by bunq.me.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    available: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the merchant is available for the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeMerchantAvailable' },
)

export type BunqMeMerchantAvailable = Static<typeof BunqMeMerchantAvailableSchema>

export const BunqMeFundraiserProfileSchema = Type.Object(
  {
    pointer: Type.Optional(PointerSchema),
    color: Type.Optional(
      Type.String({
        description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(AttachmentPublicSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invite_profile_name: Type.Optional(
      Type.String({
        description: 'Provided if the user has enabled their invite link.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_available: Type.Optional(
      Type.Array(BunqMeMerchantAvailableSchema, {
        description: 'List of available merchants.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeFundraiserProfile' },
)

export type BunqMeFundraiserProfile = Static<typeof BunqMeFundraiserProfileSchema>

export const BunqMeFundraiserProfileUserListingSchema = Type.Object(
  {
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'Id of the monetary account on which you want to receive bunq.me payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    owner_user_id: Type.Optional(
      Type.Integer({
        description: 'Id of the user owning the profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    color: Type.Optional(
      Type.String({
        description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(AttachmentPublicSchema),
    pointer: Type.Optional(PointerSchema),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeFundraiserProfileUserListing' },
)

export type BunqMeFundraiserProfileUserListing = Static<
  typeof BunqMeFundraiserProfileUserListingSchema
>

export const BunqMeFundraiserProfileUserReadSchema = Type.Object(
  {
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'Id of the monetary account on which you want to receive bunq.me payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    owner_user_id: Type.Optional(
      Type.Integer({
        description: 'Id of the user owning the profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    color: Type.Optional(
      Type.String({
        description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(AttachmentPublicSchema),
    pointer: Type.Optional(PointerSchema),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeFundraiserProfileUserRead' },
)

export type BunqMeFundraiserProfileUserRead = Static<typeof BunqMeFundraiserProfileUserReadSchema>

export const BunqMeFundraiserResultSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the bunq.me.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqme_fundraiser_profile: Type.Optional(BunqMeFundraiserProfileSchema),
    payments: Type.Optional(
      Type.Array(PaymentSchema, {
        description: 'The list of payments, paid to the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeFundraiserResult' },
)

export type BunqMeFundraiserResult = Static<typeof BunqMeFundraiserResultSchema>

export const BunqMeFundraiserResultReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the bunq.me.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqme_fundraiser_profile: Type.Optional(BunqMeFundraiserProfileSchema),
    payments: Type.Optional(
      Type.Array(PaymentSchema, {
        description: 'The list of payments, paid to the bunq.me fundraiser profile.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeFundraiserResultRead' },
)

export type BunqMeFundraiserResultRead = Static<typeof BunqMeFundraiserResultReadSchema>

export const BunqMeTabEntrySchema = Type.Object(
  {
    amount_inquired: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description for the bunq.me. Maximum 9000 characters.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to when a payment is completed.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    uuid: Type.Optional(
      Type.String({ description: 'The uuid of the bunq.me.', readOnly: true, writeOnly: false }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_available: Type.Optional(
      Type.Array(BunqMeMerchantAvailableSchema, {
        description: 'List of available merchants.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invite_profile_name: Type.Optional(
      Type.String({
        description: 'Provided if the user has enabled their invite link.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeTabEntry' },
)

export type BunqMeTabEntry = Static<typeof BunqMeTabEntrySchema>

export const BunqMeTabSchema = Type.Object(
  {
    bunqme_tab_entry: BunqMeTabEntrySchema,
    status: Type.Optional(
      Type.String({
        description:
          'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    event_id: Type.Optional(
      Type.Integer({
        description: "The ID of the related event if the bunqMeTab made by 'split' functionality.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'BunqMeTab' },
)

export type BunqMeTab = Static<typeof BunqMeTabSchema>

export const BunqMeTabCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created bunq.me.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeTabCreate' },
)

export type BunqMeTabCreate = Static<typeof BunqMeTabCreateSchema>

export const BunqMeTabResultInquirySchema = Type.Object(
  {
    payment: Type.Optional(PaymentSchema),
    bunq_me_tab_id: Type.Optional(
      Type.Integer({
        description: 'The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeTabResultInquiry' },
)

export type BunqMeTabResultInquiry = Static<typeof BunqMeTabResultInquirySchema>

export const BunqMeTabListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created bunq.me.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the bunq.me expired or will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the bunq.me was sent from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    bunqme_tab_share_url: Type.Optional(
      Type.String({
        description: 'The url that points to the bunq.me page.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqme_tab_entry: Type.Optional(BunqMeTabEntrySchema),
    bunqme_tab_entries: Type.Optional(
      Type.Array(BunqMeTabEntrySchema, {
        description: 'The bunq.me tab entries attached to this bunq.me Tab.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    result_inquiries: Type.Optional(
      Type.Array(BunqMeTabResultInquirySchema, {
        description: 'The list of bunq.me result Inquiries successfully made and paid.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeTabListing' },
)

export type BunqMeTabListing = Static<typeof BunqMeTabListingSchema>

export const BunqMeTabReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created bunq.me.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the bunq.me was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the bunq.me expired or will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the bunq.me was sent from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    bunqme_tab_share_url: Type.Optional(
      Type.String({
        description: 'The url that points to the bunq.me page.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqme_tab_entry: Type.Optional(BunqMeTabEntrySchema),
    bunqme_tab_entries: Type.Optional(
      Type.Array(BunqMeTabEntrySchema, {
        description: 'The bunq.me tab entries attached to this bunq.me Tab.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    result_inquiries: Type.Optional(
      Type.Array(BunqMeTabResultInquirySchema, {
        description: 'The list of bunq.me result Inquiries successfully made and paid.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'BunqMeTabRead' },
)

export type BunqMeTabRead = Static<typeof BunqMeTabReadSchema>

export const BunqMeTabResultResponseSchema = Type.Object(
  { payment: Type.Optional(PaymentSchema) },
  { ref: 'BunqMeTabResultResponse' },
)

export type BunqMeTabResultResponse = Static<typeof BunqMeTabResultResponseSchema>

export const BunqMeTabResultResponseReadSchema = Type.Object(
  { payment: Type.Optional(PaymentSchema) },
  { ref: 'BunqMeTabResultResponseRead' },
)

export type BunqMeTabResultResponseRead = Static<typeof BunqMeTabResultResponseReadSchema>

export const BunqMeTabUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'BunqMeTabUpdate' },
)

export type BunqMeTabUpdate = Static<typeof BunqMeTabUpdateSchema>

export const CardCountryPermissionSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The country to allow transactions in (e.g. NL, DE).',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    expiry_time: Type.Optional(
      Type.String({ description: 'Expiry time of this rule.', readOnly: false, writeOnly: true }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the card country permission entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardCountryPermission' },
)

export type CardCountryPermission = Static<typeof CardCountryPermissionSchema>

export const CardPinAssignmentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'PIN type. Can be PRIMARY, SECONDARY or TERTIARY',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    routing_type: Type.Optional(
      Type.String({ description: 'Routing type.', readOnly: false, writeOnly: false }),
    ),
    pin_code: Type.Optional(
      Type.String({
        description: 'The 4 digit PIN to be assigned to this account.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the monetary account to assign to this pin for the card.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the card pin assignment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardPinAssignment' },
)

export type CardPinAssignment = Static<typeof CardPinAssignmentSchema>

export const CardPrimaryAccountNumberSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID for this Virtual PAN.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description for this PAN.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status for this PAN, only for Online Cards.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the monetary account to assign to this PAN, only for Online Cards.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    uuid: Type.Optional(
      Type.String({
        description: 'The UUID for this Virtual PAN.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    four_digit: Type.Optional(
      Type.String({
        description: 'The last four digits of the PAN.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of the PAN.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'CardPrimaryAccountNumber' },
)

export type CardPrimaryAccountNumber = Static<typeof CardPrimaryAccountNumberSchema>

export const CardSchema = Type.Object(
  {
    pin_code: Type.Optional(
      Type.String({
        description: 'The plaintext pin code. Requests require encryption to be enabled.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    activation_code: Type.Optional(
      Type.String({
        description:
          'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    order_status: Type.Optional(
      Type.String({
        description:
          'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    card_limit: Type.Optional(AmountSchema),
    card_limit_atm: Type.Optional(AmountSchema),
    country_permission: Type.Optional(
      Type.Array(CardCountryPermissionSchema, {
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    primary_account_numbers: Type.Optional(
      Type.Array(CardPrimaryAccountNumberSchema, {
        description: 'Array of PANs and their attributes.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    monetary_account_id_fallback: Type.Optional(
      Type.Integer({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name as it will be on the card.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    second_line: Type.Optional(
      Type.String({
        description: 'The second line of text on the card',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    cancellation_reason: Type.Optional(
      Type.String({
        description: 'The reason for card cancellation.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'Card' },
)

export type Card = Static<typeof CardSchema>

export const CardBatchEntrySchema = Type.Object(
  {
    id: Type.Integer({
      description: 'The ID of the card that needs to be updated.',
      readOnly: false,
      writeOnly: true,
    }),
    status: Type.Optional(
      Type.String({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    card_limit: Type.Optional(AmountSchema),
    card_limit_atm: Type.Optional(AmountSchema),
    country_permission: Type.Optional(
      Type.Array(CardCountryPermissionSchema, {
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    monetary_account_id_fallback: Type.Optional(
      Type.Integer({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CardBatchEntry' },
)

export type CardBatchEntry = Static<typeof CardBatchEntrySchema>

export const CardBatchSchema = Type.Object(
  {
    cards: Type.Array(CardBatchEntrySchema, {
      description: 'The cards that need to be updated.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'CardBatch' },
)

export type CardBatch = Static<typeof CardBatchSchema>

export const CardBatchCreateSchema = Type.Object(
  {
    updated_card_ids: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the cards that have been updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardBatchCreate' },
)

export type CardBatchCreate = Static<typeof CardBatchCreateSchema>

export const CardBatchReplaceEntrySchema = Type.Object(
  {
    id: Type.Integer({
      description: 'The ID of the card that needs to be replaced.',
      readOnly: false,
      writeOnly: true,
    }),
    name_on_card: Type.Optional(
      Type.String({
        description:
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    second_line: Type.Optional(
      Type.String({
        description: 'The second line on the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CardBatchReplaceEntry' },
)

export type CardBatchReplaceEntry = Static<typeof CardBatchReplaceEntrySchema>

export const CardBatchReplaceSchema = Type.Object(
  {
    cards: Type.Array(CardBatchReplaceEntrySchema, {
      description: 'The cards that need to be replaced.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'CardBatchReplace' },
)

export type CardBatchReplace = Static<typeof CardBatchReplaceSchema>

export const CardBatchReplaceCreateSchema = Type.Object(
  {
    updated_card_ids: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the cards that have been replaced.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardBatchReplaceCreate' },
)

export type CardBatchReplaceCreate = Static<typeof CardBatchReplaceCreateSchema>

export const CardCreditSchema = Type.Object(
  {
    first_line: Type.Optional(
      Type.String({
        description:
          'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    second_line: Type.String({
      description:
        'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      readOnly: false,
      writeOnly: true,
    }),
    name_on_card: Type.String({
      description:
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      readOnly: false,
      writeOnly: true,
    }),
    preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name that can be put on the card.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    alias: Type.Optional(PointerSchema),
    type: Type.String({
      description: 'The type of card to order. Can be MASTERCARD.',
      readOnly: false,
      writeOnly: true,
    }),
    product_type: Type.String({
      description: 'The product type of the card to order.',
      readOnly: false,
      writeOnly: true,
    }),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    monetary_account_id_fallback: Type.Optional(
      Type.Integer({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    order_status: Type.Optional(
      Type.String({
        description:
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CardCredit' },
)

export type CardCredit = Static<typeof CardCreditSchema>

export const CardCreditCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CardCreditCreate' },
)

export type CardCreditCreate = Static<typeof CardCreditCreateSchema>

export const CardDebitSchema = Type.Object(
  {
    second_line: Type.String({
      description:
        'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      readOnly: false,
      writeOnly: true,
    }),
    name_on_card: Type.String({
      description:
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      readOnly: false,
      writeOnly: true,
    }),
    preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name that can be put on the card.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    alias: Type.Optional(PointerSchema),
    type: Type.String({
      description: 'The type of card to order. Can be MAESTRO or MASTERCARD.',
      readOnly: false,
      writeOnly: true,
    }),
    product_type: Type.String({
      description: 'The product type of the card to order.',
      readOnly: false,
      writeOnly: true,
    }),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    monetary_account_id_fallback: Type.Optional(
      Type.Integer({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    order_status: Type.Optional(
      Type.String({
        description:
          'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CardDebit' },
)

export type CardDebit = Static<typeof CardDebitSchema>

export const CardDebitCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CardDebitCreate' },
)

export type CardDebitCreate = Static<typeof CardDebitCreateSchema>

export const CardGeneratedCvc2Schema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardGeneratedCvc2' },
)

export type CardGeneratedCvc2 = Static<typeof CardGeneratedCvc2Schema>

export const CardGeneratedCvc2CreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CardGeneratedCvc2Create' },
)

export type CardGeneratedCvc2Create = Static<typeof CardGeneratedCvc2CreateSchema>

export const CardGeneratedCvc2ListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the cvc code.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the cvc code's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the cvc code's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    cvc2: Type.Optional(
      Type.String({ description: 'The cvc2 code.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_time: Type.Optional(
      Type.String({ description: 'Expiry time of the cvc2.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'CardGeneratedCvc2Listing' },
)

export type CardGeneratedCvc2Listing = Static<typeof CardGeneratedCvc2ListingSchema>

export const CardGeneratedCvc2ReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the cvc code.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the cvc code's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the cvc code's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    cvc2: Type.Optional(
      Type.String({ description: 'The cvc2 code.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_time: Type.Optional(
      Type.String({ description: 'Expiry time of the cvc2.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'CardGeneratedCvc2Read' },
)

export type CardGeneratedCvc2Read = Static<typeof CardGeneratedCvc2ReadSchema>

export const CardGeneratedCvc2UpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CardGeneratedCvc2Update' },
)

export type CardGeneratedCvc2Update = Static<typeof CardGeneratedCvc2UpdateSchema>

export const IssuerSchema = Type.Object(
  {
    bic: Type.Optional(
      Type.String({ description: 'The BIC code.', readOnly: false, writeOnly: false }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the bank.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'Issuer' },
)

export type Issuer = Static<typeof IssuerSchema>

export const MonetaryAccountProfileFillSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({ description: 'The status of the profile.', readOnly: false, writeOnly: false }),
    ),
    balance_preferred: Type.Optional(AmountSchema),
    balance_threshold_low: Type.Optional(AmountSchema),
    issuer: Type.Optional(IssuerSchema),
  },
  { ref: 'MonetaryAccountProfileFill' },
)

export type MonetaryAccountProfileFill = Static<typeof MonetaryAccountProfileFillSchema>

export const MonetaryAccountProfileDrainSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({ description: 'The status of the profile.', readOnly: false, writeOnly: false }),
    ),
    balance_preferred: Type.Optional(AmountSchema),
    balance_threshold_high: Type.Optional(AmountSchema),
    savings_account_alias: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'MonetaryAccountProfileDrain' },
)

export type MonetaryAccountProfileDrain = Static<typeof MonetaryAccountProfileDrainSchema>

export const MonetaryAccountProfileSchema = Type.Object(
  {
    profile_fill: Type.Optional(MonetaryAccountProfileFillSchema),
    profile_drain: Type.Optional(MonetaryAccountProfileDrainSchema),
  },
  { ref: 'MonetaryAccountProfile' },
)

export type MonetaryAccountProfile = Static<typeof MonetaryAccountProfileSchema>

export const MonetaryAccountSettingSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description: 'The color chosen for the MonetaryAccount.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description: 'The icon chosen for the MonetaryAccount.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    default_avatar_status: Type.Optional(
      Type.String({
        description:
          'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    restriction_chat: Type.Optional(
      Type.String({
        description: 'The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sdd_expiration_action: Type.Optional(
      Type.String({
        description:
          'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountSetting' },
)

export type MonetaryAccountSetting = Static<typeof MonetaryAccountSettingSchema>

export const MonetaryAccountBudgetSchema = Type.Object(
  {
    all_category: Type.Array(Type.String(), {
      description: 'DEPRECATED. The list of categories on which the user wants to set the budget.',
      readOnly: false,
      writeOnly: true,
    }),
    amount: AmountSchema,
    recurrence_type: Type.String({
      description: 'DEPRECATED. The recurrence type for the automatic top-up.',
      readOnly: false,
      writeOnly: true,
    }),
    monetary_account_source_funding_id: Type.Integer({
      description:
        "DEPRECATED. The monetary account's ID from/to which the missing/exceeding funds will be transferred.",
      readOnly: false,
      writeOnly: true,
    }),
    payment_day_of_month: Type.Optional(
      Type.Integer({
        description: 'DEPRECATED. The day of the month for the automatic top-up.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'MonetaryAccountBudget' },
)

export type MonetaryAccountBudget = Static<typeof MonetaryAccountBudgetSchema>

export const ShareDetailPaymentSchema = Type.Object(
  {
    make_payments: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to make payments from the shared account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    make_draft_payments: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to make draft payments from the shared account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_balance: Type.Optional(
      Type.Boolean({
        description: 'If set to true, the invited user will be able to view the account balance.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_old_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to view events from before the share was active.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_new_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareDetailPayment' },
)

export type ShareDetailPayment = Static<typeof ShareDetailPaymentSchema>

export const ShareDetailReadOnlySchema = Type.Object(
  {
    view_balance: Type.Optional(
      Type.Boolean({
        description: 'If set to true, the invited user will be able to view the account balance.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_old_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to view events from before the share was active.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_new_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareDetailReadOnly' },
)

export type ShareDetailReadOnly = Static<typeof ShareDetailReadOnlySchema>

export const ShareDetailDraftPaymentSchema = Type.Object(
  {
    make_draft_payments: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to make draft payments from the shared account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_balance: Type.Optional(
      Type.Boolean({
        description: 'If set to true, the invited user will be able to view the account balance.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_old_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to view events from before the share was active.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    view_new_events: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the invited user will be able to view events starting from the time the share became active.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareDetailDraftPayment' },
)

export type ShareDetailDraftPayment = Static<typeof ShareDetailDraftPaymentSchema>

export const ShareDetailSchema = Type.Object(
  {
    payment: Type.Optional(ShareDetailPaymentSchema),
    read_only: Type.Optional(ShareDetailReadOnlySchema),
    draft_payment: Type.Optional(ShareDetailDraftPaymentSchema),
  },
  { ref: 'ShareDetail' },
)

export type ShareDetail = Static<typeof ShareDetailSchema>

export const CompanyEmployeeSettingAdyenCardTransactionSchema = Type.Object(
  {
    pointer_counter_user: PointerSchema,
    status: Type.Optional(
      Type.String({
        description: 'Whether the user is allowed to use Tap to Pay.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    monetary_account_payout_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the monetary account where Tap to Pay transactions should be paid out to.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CompanyEmployeeSettingAdyenCardTransaction' },
)

export type CompanyEmployeeSettingAdyenCardTransaction = Static<
  typeof CompanyEmployeeSettingAdyenCardTransactionSchema
>

export const CompanyEmployeeCardSchema = Type.Object(
  {
    pointer_counter_user: PointerSchema,
    pointer_monetary_account: PointerSchema,
    type: Type.String({
      description: 'The type of card to order.',
      readOnly: false,
      writeOnly: true,
    }),
    product_type: Type.String({
      description: 'The product type of the card to order.',
      readOnly: false,
      writeOnly: true,
    }),
    company_name_on_card: Type.Optional(
      Type.String({
        description: 'The name of the company that should be displayed on the card.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    employee_name_on_card: Type.Optional(
      Type.String({
        description: 'The name of the employee that should be displayed on the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    employee_preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name as it will be on the card.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    amount_limit_monthly: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the employee card.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    card: Type.Optional(CardSchema),
    amount_spent_monthly: Type.Optional(AmountSchema),
    number_of_company_employee_card_receipt_pending: Type.Optional(
      Type.Integer({
        description: 'The number of transactions that still need a receipt.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CompanyEmployeeCard' },
)

export type CompanyEmployeeCard = Static<typeof CompanyEmployeeCardSchema>

export const RelationUserSchema = Type.Object(
  {
    user_id: Type.Optional(
      Type.String({ description: "The user's ID.", readOnly: true, writeOnly: false }),
    ),
    counter_user_id: Type.Optional(
      Type.String({ description: "The counter user's ID.", readOnly: true, writeOnly: false }),
    ),
    label_user: Type.Optional(LabelUserSchema),
    counter_label_user: Type.Optional(LabelUserSchema),
    relationship: Type.Optional(
      Type.String({
        description: 'The requested relation type.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: "The request's status, only for UPDATE.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_status: Type.Optional(
      Type.String({
        description: 'The account status of a user',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counter_user_status: Type.Optional(
      Type.String({
        description: 'The account status of a user',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    company_employee_setting_adyen_card_transaction: Type.Optional(
      CompanyEmployeeSettingAdyenCardTransactionSchema,
    ),
    all_company_employee_card: Type.Optional(
      Type.Array(CompanyEmployeeCardSchema, {
        description: 'Cards accessible by the company employee',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'RelationUser' },
)

export type RelationUser = Static<typeof RelationUserSchema>

export const ShareInviteMonetaryAccountResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description:
          'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the ShareInviteBankResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp of the ShareInviteBankResponse creation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp of the ShareInviteBankResponse last update.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counter_alias: Type.Optional(LabelMonetaryAccountSchema),
    user_alias_cancelled: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    draft_share_invite_bank_id: Type.Optional(
      Type.Integer({
        description: 'The id of the draft share invite bank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    share_detail: Type.Optional(ShareDetailSchema),
    access_type: Type.Optional(
      Type.String({
        description:
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relation_user: Type.Optional(RelationUserSchema),
    share_type: Type.Optional(
      Type.String({
        description: 'The share type, either STANDARD or MUTUAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'The start date of this share.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'The expiration date of this share.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of this share. It is basically the monetary account description.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountResponse' },
)

export type ShareInviteMonetaryAccountResponse = Static<
  typeof ShareInviteMonetaryAccountResponseSchema
>

export const FulfillmentSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'Type of the information fulfillment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason why this fulfillment is requested.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_translated: Type.Optional(
      Type.String({
        description: 'The translated reason why this fulfillment is requested.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'Status of this fulfillment.', readOnly: true, writeOnly: false }),
    ),
    time_mandatory: Type.Optional(
      Type.String({
        description: 'Time when the information fulfillment becomes mandatory.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The user id this fulfillment is required for.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_status_allowed: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The allowed statusses for this fulfillment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Fulfillment' },
)

export type Fulfillment = Static<typeof FulfillmentSchema>

export const CoOwnerSchema = Type.Object(
  {
    alias: Type.Optional(LabelUserSchema),
    status: Type.Optional(
      Type.String({
        description: 'Can be: ACCEPTED, REJECTED, PENDING or REVOKED',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CoOwner' },
)

export type CoOwner = Static<typeof CoOwnerSchema>

export const CoOwnerInviteResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description:
          "The status of the invite. Can be PENDING, REVOKED (the user deletes the share inquiry before it's accepted) or ACCEPTED",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counter_alias: Type.Optional(LabelMonetaryAccountSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the monetaryAccount',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_type: Type.Optional(
      Type.String({
        description: 'The extension type of the monetaryAccount',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    freeze_status: Type.Optional(
      Type.String({
        description: 'The freeze_status of the invite.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_freeze_user: Type.Optional(LabelUserSchema),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CoOwnerInviteResponse' },
)

export type CoOwnerInviteResponse = Static<typeof CoOwnerInviteResponseSchema>

export const OpenBankingProviderBankSchema = Type.Object(
  {
    account_information_service_status: Type.Optional(
      Type.String({
        description: 'Whether we support Open Banking budgeting using the bank provider.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    payment_information_service_status: Type.Optional(
      Type.String({
        description: 'Whether we support top ups using the bank provider.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the bank provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    aiia_provider_id: Type.Optional(
      Type.String({
        description: 'The external identifier for this bank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({ description: 'Country of provider', readOnly: true, writeOnly: false }),
    ),
    all_payment_method_allowed_sepa: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All payment methods allowed for Sepa payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_payment_method_allowed_domestic: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All payment methods allowed for Domestic payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    audience_business_status: Type.Optional(
      Type.Boolean({
        description: 'Whether business banking is supported by the provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    audience_private_status: Type.Optional(
      Type.Boolean({
        description: 'Whether personal banking is supported by the provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
  },
  { ref: 'OpenBankingProviderBank' },
)

export type OpenBankingProviderBank = Static<typeof OpenBankingProviderBankSchema>

export const OpenBankingAccountSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({ description: 'The status of this account.', readOnly: true, writeOnly: false }),
    ),
    iban: Type.Optional(
      Type.String({ description: 'The iban of this account.', readOnly: true, writeOnly: false }),
    ),
    time_synced_last: Type.Optional(
      Type.String({
        description:
          'The timestamp of the last time the account was synced with our open banking partner.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    provider_bank: Type.Optional(OpenBankingProviderBankSchema),
    balance_booked: Type.Optional(AmountSchema),
    balance_available: Type.Optional(AmountSchema),
  },
  { ref: 'OpenBankingAccount' },
)

export type OpenBankingAccount = Static<typeof OpenBankingAccountSchema>

export const MonetaryAccountLightSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountLight. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountLight.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountLight.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountLight's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountLight's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountLight.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountLight's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountLight.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    balance_maximum: Type.Optional(AmountSchema),
    budget_month_used: Type.Optional(AmountSchema),
    budget_month_maximum: Type.Optional(AmountSchema),
    budget_year_used: Type.Optional(AmountSchema),
    budget_year_maximum: Type.Optional(AmountSchema),
    budget_withdrawal_year_used: Type.Optional(AmountSchema),
    budget_withdrawal_year_maximum: Type.Optional(AmountSchema),
  },
  { ref: 'MonetaryAccountLight' },
)

export type MonetaryAccountLight = Static<typeof MonetaryAccountLightSchema>

export const MonetaryAccountBankSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountBank.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    country_iban: Type.Optional(
      Type.String({
        description: 'The country of the monetary account IBAN.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountBank's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountBank's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountBank's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountBank' },
)

export type MonetaryAccountBank = Static<typeof MonetaryAccountBankSchema>

export const MonetaryAccountExternalSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    service: Type.Optional(
      Type.String({
        description: 'The external service the Monetary Account is connected with.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternal's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternal's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountExternal's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    open_banking_account: Type.Optional(OpenBankingAccountSchema),
  },
  { ref: 'MonetaryAccountExternal' },
)

export type MonetaryAccountExternal = Static<typeof MonetaryAccountExternalSchema>

export const MonetaryAccountInvestmentSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    provider: Type.String({
      description: 'The provider of the investment service.',
      readOnly: false,
      writeOnly: true,
    }),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountInvestment.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    birdee_investment_portfolio: Type.Optional(BirdeeInvestmentPortfolioSchema),
    monetary_account_deposit_initial_id: Type.Optional(
      Type.Integer({
        description: 'ID of the MA to be used for the initial deposit to the investment account.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    amount_deposit_initial: Type.Optional(AmountSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountInvestment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountInvestment's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountInvestment's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountInvestment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountInvestment's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountInvestment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountInvestment' },
)

export type MonetaryAccountInvestment = Static<typeof MonetaryAccountInvestmentSchema>

export const MonetaryAccountJointSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountJoint.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountJoint's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountJoint's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    balance: Type.Optional(AmountSchema),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountJoint's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountJoint' },
)

export type MonetaryAccountJoint = Static<typeof MonetaryAccountJointSchema>

export const MonetaryAccountSavingsSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    savings_goal: Type.Optional(AmountSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountSavings's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountSavings's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    savings_goal_progress: Type.Optional(
      Type.Integer({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_payment_remaining: Type.Optional(
      Type.String({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountSavings' },
)

export type MonetaryAccountSavings = Static<typeof MonetaryAccountSavingsSchema>

export const MonetaryAccountSwitchServiceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the monetary account's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description for the bank account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the account.', readOnly: true, writeOnly: false }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description: 'The sub-status of the account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountSwitchService' },
)

export type MonetaryAccountSwitchService = Static<typeof MonetaryAccountSwitchServiceSchema>

export const MonetaryAccountExternalSavingsSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    service: Type.String({
      description: 'The service the MonetaryAccountExternalSavings is connected with.',
      readOnly: false,
      writeOnly: true,
    }),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: 'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    savings_goal: Type.Optional(AmountSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountExternalSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    savings_goal_progress: Type.Optional(
      Type.Integer({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_payment_remaining: Type.Optional(
      Type.String({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountExternalSavings' },
)

export type MonetaryAccountExternalSavings = Static<typeof MonetaryAccountExternalSavingsSchema>

export const MonetaryAccountCardSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountCard's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountCard's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    balance_real: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountCard's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountCard' },
)

export type MonetaryAccountCard = Static<typeof MonetaryAccountCardSchema>

export const MonetaryAccountSchema = Type.Object(
  {
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases for the MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    balance: Type.Optional(AmountSchema),
    monetary_account_profile: Type.Optional(
      Type.Array(MonetaryAccountProfileSchema, {
        description: 'The profiles of the account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    budget: Type.Optional(
      Type.Array(MonetaryAccountBudgetSchema, {
        description: 'The budgets of the MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description: 'The reason for voluntarily cancelling (closing) the MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccount. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    share: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    fulfillments: Type.Optional(
      Type.Array(FulfillmentSchema, {
        description: 'The fulfillments for this MonetaryAccount.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relation_user: Type.Optional(RelationUserSchema),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    co_owner_invite: Type.Optional(CoOwnerInviteResponseSchema),
    open_banking_account: Type.Optional(OpenBankingAccountSchema),
    birdee_investment_portfolio: Type.Optional(BirdeeInvestmentPortfolioSchema),
    MonetaryAccountLight: Type.Optional(MonetaryAccountLightSchema),
    MonetaryAccountBank: Type.Optional(MonetaryAccountBankSchema),
    MonetaryAccountExternal: Type.Optional(MonetaryAccountExternalSchema),
    MonetaryAccountInvestment: Type.Optional(MonetaryAccountInvestmentSchema),
    MonetaryAccountJoint: Type.Optional(MonetaryAccountJointSchema),
    MonetaryAccountSavings: Type.Optional(MonetaryAccountSavingsSchema),
    MonetaryAccountSwitchService: Type.Optional(MonetaryAccountSwitchServiceSchema),
    MonetaryAccountExternalSavings: Type.Optional(MonetaryAccountExternalSavingsSchema),
    MonetaryAccountCard: Type.Optional(MonetaryAccountCardSchema),
  },
  { ref: 'MonetaryAccount' },
)

export type MonetaryAccount = Static<typeof MonetaryAccountSchema>

export const CardReplacementSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status of the CardReplacement.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    address_main: Type.Optional(AddressSchema),
    address_postal: Type.Optional(AddressSchema),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The original card that belongs to the CardReplacement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_new_id: Type.Optional(
      Type.Integer({
        description: 'The new card that replaces the original card in the CardReplacement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardReplacement' },
)

export type CardReplacement = Static<typeof CardReplacementSchema>

export const CardListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the card.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the card's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the card's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'DEPRECATED. ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_owner_id: Type.Optional(
      Type.Integer({
        description: 'ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_holder_id: Type.Optional(
      Type.Integer({
        description: 'ID of the user who is holder of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({ description: 'The sub-type of the card.', readOnly: true, writeOnly: false }),
    ),
    product_type: Type.Optional(
      Type.String({
        description: 'The product type of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    product_sub_type: Type.Optional(
      Type.String({
        description: 'The product sub-type of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    first_line: Type.Optional(
      Type.String({
        description: 'The first line of text on the card',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    second_line: Type.Optional(
      Type.String({
        description: 'The second line of text on the card',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description: 'The sub-status of the card. Can be NONE or REPLACED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order_status: Type.Optional(
      Type.String({
        description:
          'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_date: Type.Optional(
      Type.String({ description: 'Expiry date of the card.', readOnly: true, writeOnly: false }),
    ),
    name_on_card: Type.Optional(
      Type.String({
        description: "The user's name on the card.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name on the card.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    primary_account_numbers: Type.Optional(
      Type.Array(CardPrimaryAccountNumberSchema, {
        description: 'Array of PANs and their attributes.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_account_reference: Type.Optional(
      Type.String({
        description: 'The payment account reference number associated with the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_limit: Type.Optional(AmountSchema),
    card_limit_atm: Type.Optional(AmountSchema),
    country_permission: Type.Optional(
      Type.Array(CardCountryPermissionSchema, {
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_monetary_account_ordered: Type.Optional(LabelMonetaryAccountSchema),
    label_monetary_account_current: Type.Optional(LabelMonetaryAccountSchema),
    monetary_account: Type.Optional(MonetaryAccountSchema),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id_fallback: Type.Optional(
      Type.Integer({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'The country that is domestic to the card. Defaults to country of residence of user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_shipment_tracking_url: Type.Optional(
      Type.String({
        description: 'A tracking link provided by our shipment provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    is_card_eligible_for_free_replacement: Type.Optional(
      Type.Boolean({
        description: 'Whether this card is eligible for a free replacement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_replacement: Type.Optional(CardReplacementSchema),
    card_generated_cvc2: Type.Optional(CardGeneratedCvc2Schema),
    is_limited_edition: Type.Optional(
      Type.Boolean({
        description: 'Whether this card is a limited edition metal card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_metal_member_since_date: Type.Optional(
      Type.String({
        description: 'The date for the member since field on the black metal card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    company_employee_card: Type.Optional(CompanyEmployeeCardSchema),
  },
  { ref: 'CardListing' },
)

export type CardListing = Static<typeof CardListingSchema>

export const CardNameListingSchema = Type.Object(
  {
    possible_card_name_array: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "All possible variations (of suitable length) of user's legal name for the debit card.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CardNameListing' },
)

export type CardNameListing = Static<typeof CardNameListingSchema>

export const CardReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the card.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the card's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the card's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'DEPRECATED. ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_owner_id: Type.Optional(
      Type.Integer({
        description: 'ID of the user who is owner of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_holder_id: Type.Optional(
      Type.Integer({
        description: 'ID of the user who is holder of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({ description: 'The sub-type of the card.', readOnly: true, writeOnly: false }),
    ),
    product_type: Type.Optional(
      Type.String({
        description: 'The product type of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    product_sub_type: Type.Optional(
      Type.String({
        description: 'The product sub-type of the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    first_line: Type.Optional(
      Type.String({
        description: 'The first line of text on the card',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    second_line: Type.Optional(
      Type.String({
        description: 'The second line of text on the card',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description: 'The sub-status of the card. Can be NONE or REPLACED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order_status: Type.Optional(
      Type.String({
        description:
          'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_date: Type.Optional(
      Type.String({ description: 'Expiry date of the card.', readOnly: true, writeOnly: false }),
    ),
    name_on_card: Type.Optional(
      Type.String({
        description: "The user's name on the card.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name on the card.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    primary_account_numbers: Type.Optional(
      Type.Array(CardPrimaryAccountNumberSchema, {
        description: 'Array of PANs and their attributes.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_account_reference: Type.Optional(
      Type.String({
        description: 'The payment account reference number associated with the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_limit: Type.Optional(AmountSchema),
    card_limit_atm: Type.Optional(AmountSchema),
    country_permission: Type.Optional(
      Type.Array(CardCountryPermissionSchema, {
        description: 'The countries for which to grant (temporary) permissions to use the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_monetary_account_ordered: Type.Optional(LabelMonetaryAccountSchema),
    label_monetary_account_current: Type.Optional(LabelMonetaryAccountSchema),
    monetary_account: Type.Optional(MonetaryAccountSchema),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id_fallback: Type.Optional(
      Type.Integer({
        description:
          'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description:
          'The country that is domestic to the card. Defaults to country of residence of user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_shipment_tracking_url: Type.Optional(
      Type.String({
        description: 'A tracking link provided by our shipment provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    is_card_eligible_for_free_replacement: Type.Optional(
      Type.Boolean({
        description: 'Whether this card is eligible for a free replacement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_replacement: Type.Optional(CardReplacementSchema),
    card_generated_cvc2: Type.Optional(CardGeneratedCvc2Schema),
    is_limited_edition: Type.Optional(
      Type.Boolean({
        description: 'Whether this card is a limited edition metal card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_metal_member_since_date: Type.Optional(
      Type.String({
        description: 'The date for the member since field on the black metal card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    company_employee_card: Type.Optional(CompanyEmployeeCardSchema),
  },
  { ref: 'CardRead' },
)

export type CardRead = Static<typeof CardReadSchema>

export const CardReplaceSchema = Type.Object(
  {
    name_on_card: Type.Optional(
      Type.String({
        description:
          "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    preferred_name_on_card: Type.Optional(
      Type.String({
        description: "The user's preferred name that can be put on the card.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    pin_code_assignment: Type.Optional(
      Type.Array(CardPinAssignmentSchema, {
        description: 'Array of Types, PINs, account IDs assigned to the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    second_line: Type.Optional(
      Type.String({
        description: 'The second line on the card.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'CardReplace' },
)

export type CardReplace = Static<typeof CardReplaceSchema>

export const CardReplaceCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CardReplaceCreate' },
)

export type CardReplaceCreate = Static<typeof CardReplaceCreateSchema>

export const CardUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CardUpdate' },
)

export type CardUpdate = Static<typeof CardUpdateSchema>

export const PartnerPromotionCashbackSchema = Type.Object(
  {
    public_uuid: Type.Optional(
      Type.String({
        description: 'The public UUID of the cashback promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the cashback promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    promotion_code: Type.Optional(
      Type.String({
        description:
          'The promotion code used in signup to indicate the partner that referred the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_cashback_per_transaction_maximum: Type.Optional(AmountSchema),
    number_of_transaction_maximum: Type.Optional(
      Type.Integer({
        description: 'The maximum number of transactions that can be made.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_transaction_minimum: Type.Optional(AmountSchema),
    url_together: Type.Optional(
      Type.String({
        description: 'The URL to the Together page with FAQs about this promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    deeplink: Type.Optional(
      Type.String({
        description: 'The deeplink to the cashback promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    partner_name: Type.Optional(
      Type.String({ description: 'The name of the partner.', readOnly: true, writeOnly: false }),
    ),
    partner_avatar: Type.Optional(AvatarSchema),
    promotion_title_short: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The short title of the promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    promotion_title_long: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The long title of the promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    promotion_description: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The description of the promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PartnerPromotionCashback' },
)

export type PartnerPromotionCashback = Static<typeof PartnerPromotionCashbackSchema>

export const UserPartnerPromotionCashbackSchema = Type.Object(
  {
    promotion_code: Type.String({
      description:
        'The promotion code used in signup to indicate the partner that referred the user.',
      readOnly: false,
      writeOnly: true,
    }),
    status: Type.Optional(
      Type.String({
        description: 'The status of the user partner promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_transaction_remaining: Type.Optional(
      Type.Integer({
        description: 'The number of transactions that are still eligible for this promotion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    partner_promotion: Type.Optional(PartnerPromotionCashbackSchema),
  },
  { ref: 'UserPartnerPromotionCashback' },
)

export type UserPartnerPromotionCashback = Static<typeof UserPartnerPromotionCashbackSchema>

export const CashbackPayoutItemSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status of the cashback payout item.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(AmountSchema),
    rate_applied: Type.Optional(
      Type.String({ description: 'The cashback rate.', readOnly: true, writeOnly: false }),
    ),
    transaction_category: Type.Optional(AdditionalTransactionInformationCategorySchema),
    user_partner_promotion: Type.Optional(UserPartnerPromotionCashbackSchema),
  },
  { ref: 'CashbackPayoutItem' },
)

export type CashbackPayoutItem = Static<typeof CashbackPayoutItemSchema>

export const CertificateSchema = Type.Object(
  {
    certificate: Type.Optional(
      Type.String({
        description: 'A single certificate in the chain in .PEM format.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Certificate' },
)

export type Certificate = Static<typeof CertificateSchema>

export const CertificatePinnedSchema = Type.Object(
  {
    certificate_chain: Type.Array(CertificateSchema, {
      description: 'The certificate chain in .PEM format.',
      readOnly: false,
      writeOnly: false,
    }),
  },
  { ref: 'CertificatePinned' },
)

export type CertificatePinned = Static<typeof CertificatePinnedSchema>

export const CertificatePinnedCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id generated for the pinned certificate chain.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CertificatePinnedCreate' },
)

export type CertificatePinnedCreate = Static<typeof CertificatePinnedCreateSchema>

export const CertificatePinnedDeleteSchema = Type.Object({}, { ref: 'CertificatePinnedDelete' })

export type CertificatePinnedDelete = Static<typeof CertificatePinnedDeleteSchema>

export const CertificatePinnedListingSchema = Type.Object(
  {
    certificate_chain: Type.Optional(
      Type.String({
        description:
          'The certificate chain in .PEM format. Certificates are glued with newline characters.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id generated for the pinned certificate chain.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CertificatePinnedListing' },
)

export type CertificatePinnedListing = Static<typeof CertificatePinnedListingSchema>

export const CertificatePinnedReadSchema = Type.Object(
  {
    certificate_chain: Type.Optional(
      Type.String({
        description:
          'The certificate chain in .PEM format. Certificates are glued with newline characters.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id generated for the pinned certificate chain.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CertificatePinnedRead' },
)

export type CertificatePinnedRead = Static<typeof CertificatePinnedReadSchema>

export const UboSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the ultimate beneficiary owner.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    date_of_birth: Type.Optional(
      Type.String({
        description: 'The date of birth of the ultimate beneficiary owner.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    nationality: Type.Optional(
      Type.String({
        description: 'The nationality of the ultimate beneficiary owner.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Ubo' },
)

export type Ubo = Static<typeof UboSchema>

export const CompanyVatNumberSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The VAT identification number type.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country of the VAT identification number.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The VAT identification number number.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CompanyVatNumber' },
)

export type CompanyVatNumber = Static<typeof CompanyVatNumberSchema>

export const CompanySchema = Type.Object(
  {
    name: Type.String({ description: 'The company name.', readOnly: false, writeOnly: true }),
    address_main: AddressSchema,
    address_postal: AddressSchema,
    country: Type.String({
      description: 'The country where the company is registered.',
      readOnly: false,
      writeOnly: true,
    }),
    ubo: Type.Optional(
      Type.Array(UboSchema, {
        description:
          "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    legal_form: Type.String({
      description: "The company's legal form.",
      readOnly: false,
      writeOnly: true,
    }),
    subscription_type: Type.String({
      description: 'The subscription type for the company.',
      readOnly: false,
      writeOnly: true,
    }),
    avatar_uuid: Type.Optional(
      Type.String({
        description: "The public UUID of the company's avatar.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    vat_number: Type.Optional(CompanyVatNumberSchema),
    vat_numbers: Type.Optional(
      Type.Array(CompanyVatNumberSchema, {
        description: 'All the vat numbers of the company',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    signup_track_type: Type.Optional(
      Type.String({
        description: 'The type of signup track the user is following.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'Company' },
)

export type Company = Static<typeof CompanySchema>

export const CompanyCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CompanyCreate' },
)

export type CompanyCreate = Static<typeof CompanyCreateSchema>

export const CompanyEmployeeCardReceiptSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({ description: 'The status of the receipt.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'CompanyEmployeeCardReceipt' },
)

export type CompanyEmployeeCardReceipt = Static<typeof CompanyEmployeeCardReceiptSchema>

export const NotificationFilterSchema = Type.Object(
  {
    notification_delivery_method: Type.Optional(
      Type.String({
        description:
          'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    notification_target: Type.Optional(
      Type.String({
        description:
          'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilter' },
)

export type NotificationFilter = Static<typeof NotificationFilterSchema>

export const CustomerSchema = Type.Object(
  {
    billing_account_id: Type.Optional(
      Type.String({
        description: "The primary billing account account's id.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    invoice_notification_preference: Type.Optional(
      Type.String({
        description: 'The preferred notification type for invoices.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The id of the customer.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the customer object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the customer object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const CustomerLimitSchema = Type.Object(
  {
    limit_monetary_account: Type.Optional(
      Type.Integer({
        description: 'The limit of monetary accounts.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_monetary_account_remaining: Type.Optional(
      Type.Integer({
        description: 'The amount of additional monetary accounts you can create.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_debit_maestro: Type.Optional(
      Type.Integer({
        description: 'The limit of Maestro cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_debit_mastercard: Type.Optional(
      Type.Integer({
        description: 'The limit of MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_debit_wildcard: Type.Optional(
      Type.Integer({
        description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_wildcard: Type.Optional(
      Type.Integer({
        description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_replacement: Type.Optional(
      Type.Integer({
        description: 'The limit of free replacement cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_amount_monthly: Type.Optional(AmountSchema),
    spent_amount_monthly: Type.Optional(AmountSchema),
  },
  { ref: 'CustomerLimit' },
)

export type CustomerLimit = Static<typeof CustomerLimitSchema>

export const TaxResidentSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The country of the tax number.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    tax_number: Type.Optional(
      Type.String({ description: 'The tax number.', readOnly: false, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the tax number. Either CONFIRMED or UNCONFIRMED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the tax resident.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TaxResident' },
)

export type TaxResident = Static<typeof TaxResidentSchema>

export const UserCompanySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The company name.', readOnly: false, writeOnly: false }),
    ),
    public_nick_name: Type.Optional(
      Type.String({
        description: "The company's public nick name.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    avatar_uuid: Type.Optional(
      Type.String({
        description: "The public UUID of the company's avatar.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    address_main: Type.Optional(AddressSchema),
    address_postal: Type.Optional(AddressSchema),
    language: Type.Optional(
      Type.String({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country as an ISO 3166-1 alpha-2 country code.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    ubo: Type.Optional(
      Type.Array(UboSchema, {
        description:
          "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    legal_form: Type.Optional(
      Type.String({ description: "The company's legal form.", readOnly: false, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    session_timeout: Type.Optional(
      Type.Integer({
        description: 'The setting for the session timeout of the company in seconds.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit_without_confirmation_login: Type.Optional(AmountSchema),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the modified company.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the company object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the company object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({ description: "The company's public UUID.", readOnly: true, writeOnly: false }),
    ),
    display_name: Type.Optional(
      Type.String({ description: "The company's display name.", readOnly: true, writeOnly: false }),
    ),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases of the account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type_of_business_entity: Type.Optional(
      Type.String({
        description: 'The type of business entity.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sector_of_industry: Type.Optional(
      Type.String({ description: 'The sector of industry.', readOnly: true, writeOnly: false }),
    ),
    counter_bank_iban: Type.Optional(
      Type.String({
        description: "The company's other bank account IBAN, through which we verify it.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    address_shipping: Type.Optional(AddressSchema),
    version_terms_of_service: Type.Optional(
      Type.String({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    directors: Type.Optional(
      Type.Array(LabelUserSchema, {
        description: "The existing bunq aliases for the company's directors.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterSchema, {
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    customer: Type.Optional(CustomerSchema),
    customer_limit: Type.Optional(CustomerLimitSchema),
    billing_contract: Type.Optional(
      Type.Array(BillingContractSubscriptionSchema, {
        description: 'The subscription of the company.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    deny_reason: Type.Optional(
      Type.String({ description: 'The user deny reason.', readOnly: true, writeOnly: false }),
    ),
    relations: Type.Optional(
      Type.Array(RelationUserSchema, {
        description: 'The relations for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    tax_resident: Type.Optional(
      Type.Array(TaxResidentSchema, {
        description: "The user's tax residence numbers for different countries.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserCompany' },
)

export type UserCompany = Static<typeof UserCompanySchema>

export const CompanyListingSchema = Type.Object(
  { UserCompany: Type.Optional(UserCompanySchema) },
  { ref: 'CompanyListing' },
)

export type CompanyListing = Static<typeof CompanyListingSchema>

export const CompanyReadSchema = Type.Object(
  { UserCompany: Type.Optional(UserCompanySchema) },
  { ref: 'CompanyRead' },
)

export type CompanyRead = Static<typeof CompanyReadSchema>

export const CompanyUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CompanyUpdate' },
)

export type CompanyUpdate = Static<typeof CompanyUpdateSchema>

export const ConfirmationOfFundsSchema = Type.Object(
  { pointer_iban: PointerSchema, amount: AmountSchema },
  { ref: 'ConfirmationOfFunds' },
)

export type ConfirmationOfFunds = Static<typeof ConfirmationOfFundsSchema>

export const ConfirmationOfFundsCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ConfirmationOfFundsCreate' },
)

export type ConfirmationOfFundsCreate = Static<typeof ConfirmationOfFundsCreateSchema>

export const CurrencyCloudBeneficiarySchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the beneficiary.',
      readOnly: false,
      writeOnly: false,
    }),
    country: Type.String({
      description: 'The country of the beneficiary.',
      readOnly: false,
      writeOnly: true,
    }),
    currency: Type.String({
      description: 'The currency of the beneficiary.',
      readOnly: false,
      writeOnly: false,
    }),
    payment_type: Type.String({
      description: 'The payment type this requirement is for.',
      readOnly: false,
      writeOnly: true,
    }),
    legal_entity_type: Type.String({
      description: 'The legal entity type of the beneficiary.',
      readOnly: false,
      writeOnly: true,
    }),
    all_field: Type.Array(Type.String(), {
      description:
        'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'CurrencyCloudBeneficiary' },
)

export type CurrencyCloudBeneficiary = Static<typeof CurrencyCloudBeneficiarySchema>

export const CurrencyCloudBeneficiaryCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CurrencyCloudBeneficiaryCreate' },
)

export type CurrencyCloudBeneficiaryCreate = Static<typeof CurrencyCloudBeneficiaryCreateSchema>

export const CurrencyCloudBeneficiaryListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the profile.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp of the beneficiaries creation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp of the beneficiaries last update.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    account_number: Type.Optional(
      Type.String({
        description: 'The account number to display for the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    external_identifier: Type.Optional(
      Type.String({
        description: 'The external identifier of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CurrencyCloudBeneficiaryListing' },
)

export type CurrencyCloudBeneficiaryListing = Static<typeof CurrencyCloudBeneficiaryListingSchema>

export const CurrencyCloudBeneficiaryReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the profile.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp of the beneficiaries creation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp of the beneficiaries last update.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    account_number: Type.Optional(
      Type.String({
        description: 'The account number to display for the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description: 'The currency of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    external_identifier: Type.Optional(
      Type.String({
        description: 'The external identifier of the beneficiary.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CurrencyCloudBeneficiaryRead' },
)

export type CurrencyCloudBeneficiaryRead = Static<typeof CurrencyCloudBeneficiaryReadSchema>

export const CurrencyCloudBeneficiaryRequirementFieldSchema = Type.Object(
  {
    label: Type.Optional(
      Type.String({
        description: 'The label to display for the field.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the field.', readOnly: true, writeOnly: false }),
    ),
    validation_expression: Type.Optional(
      Type.String({
        description: 'The expression to validate field input.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    input_type: Type.Optional(
      Type.String({
        description: 'The type of data to input. Determines the keyboard to display.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CurrencyCloudBeneficiaryRequirementField' },
)

export type CurrencyCloudBeneficiaryRequirementField = Static<
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema
>

export const CurrencyCloudBeneficiaryRequirementListingSchema = Type.Object(
  {
    payment_type: Type.Optional(
      Type.String({
        description: 'The payment type this requirement is for.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    legal_entity_type: Type.Optional(
      Type.String({
        description: 'The entity type this requirement is for.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_field: Type.Optional(
      Type.Array(CurrencyCloudBeneficiaryRequirementFieldSchema, {
        description: 'The fields that are required.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CurrencyCloudBeneficiaryRequirementListing' },
)

export type CurrencyCloudBeneficiaryRequirementListing = Static<
  typeof CurrencyCloudBeneficiaryRequirementListingSchema
>

export const CurrencyCloudPaymentQuoteSchema = Type.Object(
  {
    pointers: Type.Array(PointerSchema, {
      description: 'The points we want to know the fees for.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'CurrencyCloudPaymentQuote' },
)

export type CurrencyCloudPaymentQuote = Static<typeof CurrencyCloudPaymentQuoteSchema>

export const CurrencyCloudPaymentQuoteCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CurrencyCloudPaymentQuoteCreate' },
)

export type CurrencyCloudPaymentQuoteCreate = Static<typeof CurrencyCloudPaymentQuoteCreateSchema>

export const CurrencyConversionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the conversion.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the conversion's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the conversion's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_delivery_expected: Type.Optional(
      Type.String({
        description: 'The expected delivery date of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    rate: Type.Optional(
      Type.String({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false }),
    ),
    amount: Type.Optional(AmountSchema),
    counter_amount: Type.Optional(AmountSchema),
    group_uuid: Type.Optional(
      Type.String({
        description: 'The group uuid of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of this conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order_type: Type.Optional(
      Type.String({
        description: 'The order type, buying or selling.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    counter_label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    payment: Type.Optional(PaymentSchema),
  },
  { ref: 'CurrencyConversion' },
)

export type CurrencyConversion = Static<typeof CurrencyConversionSchema>

export const CurrencyConversionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the conversion.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the conversion's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the conversion's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_delivery_expected: Type.Optional(
      Type.String({
        description: 'The expected delivery date of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    rate: Type.Optional(
      Type.String({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false }),
    ),
    amount: Type.Optional(AmountSchema),
    counter_amount: Type.Optional(AmountSchema),
    group_uuid: Type.Optional(
      Type.String({
        description: 'The group uuid of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of this conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order_type: Type.Optional(
      Type.String({
        description: 'The order type, buying or selling.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    counter_label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    payment: Type.Optional(PaymentSchema),
  },
  { ref: 'CurrencyConversionListing' },
)

export type CurrencyConversionListing = Static<typeof CurrencyConversionListingSchema>

export const CurrencyConversionQuoteSchema = Type.Object(
  {
    amount: AmountSchema,
    currency_source: Type.String({
      description: 'The currency we are converting.',
      readOnly: false,
      writeOnly: true,
    }),
    currency_target: Type.String({
      description: 'The currency we are converting towards.',
      readOnly: false,
      writeOnly: true,
    }),
    order_type: Type.String({
      description: 'The type of the quote, SELL or BUY.',
      readOnly: false,
      writeOnly: true,
    }),
    counterparty_alias: PointerSchema,
    status: Type.Optional(
      Type.String({ description: 'The status of the quote.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'CurrencyConversionQuote' },
)

export type CurrencyConversionQuote = Static<typeof CurrencyConversionQuoteSchema>

export const CurrencyConversionQuoteCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CurrencyConversionQuoteCreate' },
)

export type CurrencyConversionQuoteCreate = Static<typeof CurrencyConversionQuoteCreateSchema>

export const CurrencyConversionQuoteReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the quote.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the quote's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the quote's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the quote.', readOnly: true, writeOnly: false }),
    ),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The conversion rate.', readOnly: true, writeOnly: false }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'Timestamp for when this quote expires and the user should request a new one.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'CurrencyConversionQuoteRead' },
)

export type CurrencyConversionQuoteRead = Static<typeof CurrencyConversionQuoteReadSchema>

export const CurrencyConversionQuoteUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'CurrencyConversionQuoteUpdate' },
)

export type CurrencyConversionQuoteUpdate = Static<typeof CurrencyConversionQuoteUpdateSchema>

export const CurrencyConversionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the conversion.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the conversion's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the conversion's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_delivery_expected: Type.Optional(
      Type.String({
        description: 'The expected delivery date of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    rate: Type.Optional(
      Type.String({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false }),
    ),
    amount: Type.Optional(AmountSchema),
    counter_amount: Type.Optional(AmountSchema),
    group_uuid: Type.Optional(
      Type.String({
        description: 'The group uuid of the conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of this conversion.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    order_type: Type.Optional(
      Type.String({
        description: 'The order type, buying or selling.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    counter_label_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
    payment: Type.Optional(PaymentSchema),
  },
  { ref: 'CurrencyConversionRead' },
)

export type CurrencyConversionRead = Static<typeof CurrencyConversionReadSchema>

export const CustomerLimitListingSchema = Type.Object(
  {
    limit_monetary_account: Type.Optional(
      Type.Integer({
        description: 'The limit of monetary accounts.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_monetary_account_remaining: Type.Optional(
      Type.Integer({
        description: 'The amount of additional monetary accounts you can create.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_debit_maestro: Type.Optional(
      Type.Integer({
        description: 'The limit of Maestro cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_debit_mastercard: Type.Optional(
      Type.Integer({
        description: 'The limit of MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_debit_wildcard: Type.Optional(
      Type.Integer({
        description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_wildcard: Type.Optional(
      Type.Integer({
        description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_card_replacement: Type.Optional(
      Type.Integer({
        description: 'The limit of free replacement cards.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    limit_amount_monthly: Type.Optional(AmountSchema),
    spent_amount_monthly: Type.Optional(AmountSchema),
  },
  { ref: 'CustomerLimitListing' },
)

export type CustomerLimitListing = Static<typeof CustomerLimitListingSchema>

export const DeviceServerSchema = Type.Object(
  {
    description: Type.String({
      description:
        'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
      readOnly: false,
      writeOnly: false,
    }),
    secret: Type.String({
      description: 'The API key. You can request an API key in the bunq app.',
      readOnly: false,
      writeOnly: true,
    }),
    permitted_ips: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'DeviceServer' },
)

export type DeviceServer = Static<typeof DeviceServerSchema>

export const DeviceListingSchema = Type.Object(
  { DeviceServer: Type.Optional(DeviceServerSchema) },
  { ref: 'DeviceListing' },
)

export type DeviceListing = Static<typeof DeviceListingSchema>

export const DeviceReadSchema = Type.Object(
  { DeviceServer: Type.Optional(DeviceServerSchema) },
  { ref: 'DeviceRead' },
)

export type DeviceRead = Static<typeof DeviceReadSchema>

export const DeviceServerCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the DeviceServer as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'DeviceServerCreate' },
)

export type DeviceServerCreate = Static<typeof DeviceServerCreateSchema>

export const DeviceServerListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the DeviceServer as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the DeviceServer's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the DeviceServer's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description: 'The ip address which was used to create the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'DeviceServerListing' },
)

export type DeviceServerListing = Static<typeof DeviceServerListingSchema>

export const DeviceServerReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the DeviceServer as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the DeviceServer's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the DeviceServer's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description: 'The ip address which was used to create the DeviceServer.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'DeviceServerRead' },
)

export type DeviceServerRead = Static<typeof DeviceServerReadSchema>

export const DraftPaymentEntrySchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description: 'Optional data to be included with the Payment specific to the merchant.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The Attachments attached to the DraftPayment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the draft payment entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    type: Type.Optional(
      Type.String({
        description: 'The type of the draft payment entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'DraftPaymentEntry' },
)

export type DraftPaymentEntry = Static<typeof DraftPaymentEntrySchema>

export const ScheduleAnchorObjectSchema = Type.Object(
  { Payment: Type.Optional(PaymentSchema), PaymentBatch: Type.Optional(PaymentBatchSchema) },
  { ref: 'ScheduleAnchorObject' },
)

export type ScheduleAnchorObject = Static<typeof ScheduleAnchorObjectSchema>

export const ScheduleSchema = Type.Object(
  {
    time_start: Type.Optional(
      Type.String({
        description: 'The schedule start time (UTC).',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The schedule end time (UTC).',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    recurrence_unit: Type.Optional(
      Type.String({
        description:
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    recurrence_size: Type.Optional(
      Type.Integer({
        description:
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(ScheduleAnchorObjectSchema),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const DraftPaymentSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status of the DraftPayment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    entries: Type.Array(DraftPaymentEntrySchema, {
      description:
        'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
      readOnly: false,
      writeOnly: false,
    }),
    previous_updated_timestamp: Type.Optional(
      Type.String({
        description:
          'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    number_of_required_accepts: Type.Integer({
      description:
        'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
      readOnly: false,
      writeOnly: true,
    }),
    schedule: Type.Optional(ScheduleSchema),
  },
  { ref: 'DraftPayment' },
)

export type DraftPayment = Static<typeof DraftPaymentSchema>

export const DraftPaymentAnchorObjectSchema = Type.Object(
  { Payment: Type.Optional(PaymentSchema), PaymentBatch: Type.Optional(PaymentBatchSchema) },
  { ref: 'DraftPaymentAnchorObject' },
)

export type DraftPaymentAnchorObject = Static<typeof DraftPaymentAnchorObjectSchema>

export const DraftPaymentCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created DrafPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'DraftPaymentCreate' },
)

export type DraftPaymentCreate = Static<typeof DraftPaymentCreateSchema>

export const DraftPaymentResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status with which was responded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_alias_created: Type.Optional(LabelUserSchema),
  },
  { ref: 'DraftPaymentResponse' },
)

export type DraftPaymentResponse = Static<typeof DraftPaymentResponseSchema>

export const DraftPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created DrafPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the DraftPayment applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_alias_created: Type.Optional(LabelUserSchema),
    responses: Type.Optional(
      Type.Array(DraftPaymentResponseSchema, {
        description: 'All responses to this draft payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the DraftPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the DraftPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    entries: Type.Optional(
      Type.Array(DraftPaymentEntrySchema, {
        description: 'The entries in the DraftPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(DraftPaymentAnchorObjectSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    schedule: Type.Optional(ScheduleSchema),
  },
  { ref: 'DraftPaymentListing' },
)

export type DraftPaymentListing = Static<typeof DraftPaymentListingSchema>

export const DraftPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created DrafPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the DraftPayment applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_alias_created: Type.Optional(LabelUserSchema),
    responses: Type.Optional(
      Type.Array(DraftPaymentResponseSchema, {
        description: 'All responses to this draft payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the DraftPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the DraftPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    entries: Type.Optional(
      Type.Array(DraftPaymentEntrySchema, {
        description: 'The entries in the DraftPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(DraftPaymentAnchorObjectSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    schedule: Type.Optional(ScheduleSchema),
  },
  { ref: 'DraftPaymentRead' },
)

export type DraftPaymentRead = Static<typeof DraftPaymentReadSchema>

export const DraftPaymentUpdateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created DrafPayment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'DraftPaymentUpdate' },
)

export type DraftPaymentUpdate = Static<typeof DraftPaymentUpdateSchema>

export const FeatureAnnouncementSchema = Type.Object(
  {
    avatar: Type.Optional(AvatarSchema),
    title: Type.Optional(
      Type.String({
        description: 'The event overview title of the feature display',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_title: Type.Optional(
      Type.String({
        description: 'The event overview subtitle of the feature display',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the feature announcement so apps can override with their own stuff if desired',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'FeatureAnnouncement' },
)

export type FeatureAnnouncement = Static<typeof FeatureAnnouncementSchema>

export const IdealMerchantTransactionSchema = Type.Object(
  {
    amount_requested: Type.Optional(AmountSchema),
    issuer: Type.Optional(
      Type.String({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this ideal merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount_guaranteed: Type.Optional(AmountSchema),
    expiration: Type.Optional(
      Type.String({
        description: 'When the transaction will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    issuer_name: Type.Optional(
      Type.String({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: Type.Optional(
      Type.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
    ),
    purchase_identifier: Type.Optional(
      Type.String({
        description: "The 'purchase ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_timestamp: Type.Optional(
      Type.String({
        description: 'When the status was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transaction_identifier: Type.Optional(
      Type.String({
        description: "The 'transaction ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'IdealMerchantTransaction' },
)

export type IdealMerchantTransaction = Static<typeof IdealMerchantTransactionSchema>

export const InvoiceItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice item.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    billing_date: Type.Optional(
      Type.String({
        description: 'The billing date of the item.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type_description: Type.Optional(
      Type.String({ description: 'The price description.', readOnly: true, writeOnly: false }),
    ),
    type_description_translated: Type.Optional(
      Type.String({
        description: 'The translated price description.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    unit_vat_exclusive: Type.Optional(AmountSchema),
    unit_vat_inclusive: Type.Optional(AmountSchema),
    vat: Type.Optional(
      Type.Integer({ description: 'The VAT tax fraction.', readOnly: true, writeOnly: false }),
    ),
    quantity: Type.Optional(
      Type.Integer({
        description: 'The number of items priced.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_vat_exclusive: Type.Optional(AmountSchema),
    total_vat_inclusive: Type.Optional(AmountSchema),
  },
  { ref: 'InvoiceItem' },
)

export type InvoiceItem = Static<typeof InvoiceItemSchema>

export const InvoiceItemGroupSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type_description: Type.Optional(
      Type.String({
        description: 'The description of the type of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type_description_translated: Type.Optional(
      Type.String({
        description: 'The translated description of the type of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    instance_description: Type.Optional(
      Type.String({
        description: 'The identifier of the invoice item group.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    product_vat_exclusive: Type.Optional(AmountSchema),
    product_vat_inclusive: Type.Optional(AmountSchema),
    item: Type.Optional(
      Type.Array(InvoiceItemSchema, {
        description: 'The invoice items in the group.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InvoiceItemGroup' },
)

export type InvoiceItemGroup = Static<typeof InvoiceItemGroupSchema>

export const InvoiceSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({ description: 'The invoice status.', readOnly: false, writeOnly: false }),
    ),
    description: Type.String({
      description: 'The description provided by the admin.',
      readOnly: false,
      writeOnly: true,
    }),
    external_url: Type.String({
      description: 'The external url provided by the admin.',
      readOnly: false,
      writeOnly: true,
    }),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invoice_date: Type.Optional(
      Type.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
    ),
    category: Type.Optional(
      Type.String({
        description: 'The category to display to the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    group: Type.Optional(
      Type.Array(InvoiceItemGroupSchema, {
        description: 'The invoice item groups.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_vat_inclusive: Type.Optional(AmountSchema),
    total_vat_exclusive: Type.Optional(AmountSchema),
    total_vat: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    address: Type.Optional(AddressSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_address: Type.Optional(AddressSchema),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const SchedulePaymentEntrySchema = Type.Object(
  {
    amount: Type.Optional(AmountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The Attachments attached to the Payment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    allow_bunqto: Type.Optional(
      Type.Boolean({
        description: 'Whether or not sending a bunq.to payment is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'SchedulePaymentEntry' },
)

export type SchedulePaymentEntry = Static<typeof SchedulePaymentEntrySchema>

export const SchedulePaymentSchema = Type.Object(
  {
    payment: Type.Optional(SchedulePaymentEntrySchema),
    schedule: Type.Optional(ScheduleSchema),
    purpose: Type.Optional(
      Type.String({ description: 'The schedule purpose.', readOnly: false, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'SchedulePayment' },
)

export type SchedulePayment = Static<typeof SchedulePaymentSchema>

export const SchedulePaymentBatchSchema = Type.Object(
  {
    payments: Type.Optional(
      Type.Array(SchedulePaymentEntrySchema, {
        description: 'The payment details.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    schedule: Type.Optional(ScheduleSchema),
  },
  { ref: 'SchedulePaymentBatch' },
)

export type SchedulePaymentBatch = Static<typeof SchedulePaymentBatchSchema>

export const ScheduleInstanceAnchorObjectSchema = Type.Object(
  { Payment: Type.Optional(PaymentSchema), PaymentBatch: Type.Optional(PaymentBatchSchema) },
  { ref: 'ScheduleInstanceAnchorObject' },
)

export type ScheduleInstanceAnchorObject = Static<typeof ScheduleInstanceAnchorObjectSchema>

export const ScheduleInstanceSchema = Type.Object(
  {
    state: Type.Optional(
      Type.String({
        description:
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    time_start: Type.Optional(
      Type.String({
        description: 'The schedule start time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The schedule end time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'The message when the scheduled instance has run and failed due to user error.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_object: Type.Optional(ScheduleAnchorObjectSchema),
    result_object: Type.Optional(ScheduleInstanceAnchorObjectSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ScheduleInstance' },
)

export type ScheduleInstance = Static<typeof ScheduleInstanceSchema>

export const LabelCardSchema = Type.Object(
  {
    uuid: Type.Optional(
      Type.String({ description: 'The public UUID.', readOnly: true, writeOnly: false }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of the card.', readOnly: true, writeOnly: false }),
    ),
    second_line: Type.Optional(
      Type.String({
        description: 'The second line on the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_date: Type.Optional(
      Type.String({
        description: 'The date this card will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the card.', readOnly: true, writeOnly: false }),
    ),
    label_user: Type.Optional(LabelUserSchema),
  },
  { ref: 'LabelCard' },
)

export type LabelCard = Static<typeof LabelCardSchema>

export const MasterCardActionReferenceSchema = Type.Object(
  {
    event_id: Type.Optional(
      Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'MasterCardActionReference' },
)

export type MasterCardActionReference = Static<typeof MasterCardActionReferenceSchema>

export const MasterCardActionRefundSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'Type of this refund. Can de REFUND or CHARGEBACK',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description:
          'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(AmountSchema),
    category: Type.Optional(
      Type.String({
        description: 'The category of the refund, required for chargeback.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    comment: Type.Optional(
      Type.String({ description: 'Comment about the refund.', readOnly: false, writeOnly: true }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMasterCardActionRefundSchema, {
        description: 'The Attachments to attach to the refund request.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    terms_and_conditions: Type.Optional(
      Type.String({
        description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The id of the refund.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the refund's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the refund's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reference_mastercard_action_event: Type.Optional(
      Type.Array(MasterCardActionReferenceSchema, {
        description: 'The reference to the object this refund applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mastercard_action_id: Type.Optional(
      Type.Integer({
        description: 'The id of mastercard action being refunded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_card: Type.Optional(LabelCardSchema),
    time_refund: Type.Optional(
      Type.String({
        description: 'The time the refund will take place.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    additional_information: Type.Optional(AdditionalInformationSchema),
    status_description: Type.Optional(
      Type.String({
        description: "Description of the refund's current status.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_description_translated: Type.Optional(
      Type.String({
        description: "Description of the refund's current status, translated in user's language.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_together_url: Type.Optional(
      Type.String({
        description: "Together topic concerning the refund's current status.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MasterCardActionRefund' },
)

export type MasterCardActionRefund = Static<typeof MasterCardActionRefundSchema>

export const PointMutationSchema = Type.Object(
  {
    number_of_point: Type.Optional(
      Type.Integer({
        description: 'The number of points earned.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PointMutation' },
)

export type PointMutation = Static<typeof PointMutationSchema>

export const UserBlocklistMasterCardMerchantSchema = Type.Object(
  {
    merchant_name: Type.Optional(
      Type.String({ description: 'The name of the merchant.', readOnly: false, writeOnly: false }),
    ),
    merchant_id: Type.Optional(
      Type.String({ description: 'The blocklisted merchant.', readOnly: false, writeOnly: false }),
    ),
    merchant_identifier: Type.Optional(
      Type.String({
        description: 'Identifier of the merchant we are blocklisting.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    mastercard_merchant_id: Type.Optional(
      Type.String({ description: 'The blocklisted merchant.', readOnly: false, writeOnly: false }),
    ),
    external_merchant_id: Type.Optional(
      Type.String({
        description: 'Externally provided merchant identification.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({ description: 'The id of the blocklist.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the the blocklist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_hash: Type.Optional(
      Type.String({
        description: 'Hash of the merchant we are blocklisting.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_avatar: Type.Optional(AvatarSchema),
  },
  { ref: 'UserBlocklistMasterCardMerchant' },
)

export type UserBlocklistMasterCardMerchant = Static<typeof UserBlocklistMasterCardMerchantSchema>

export const MasterCardActionReportSchema = Type.Object(
  {
    mastercard_action_id: Type.Optional(
      Type.Integer({
        description: 'The id of mastercard action being reported.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The id of mastercard action being reported.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The id of mastercard action being reported.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    merchant_id: Type.Optional(
      Type.String({ description: 'The reported merchant.', readOnly: true, writeOnly: false }),
    ),
    merchant_name: Type.Optional(
      Type.String({ description: 'The name of the merchant.', readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'MasterCardActionReport' },
)

export type MasterCardActionReport = Static<typeof MasterCardActionReportSchema>

export const RequestResponseSchema = Type.Object(
  {
    amount_responded: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    currency_conversion_quote_id: Type.Optional(
      Type.Integer({
        description:
          'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the Request Response.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the Request Response was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description:
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_refund_requested: Type.Optional(
      Type.String({
        description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_refunded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was refunded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_refund_requested: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    attachment: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    geolocation: Type.Optional(GeolocationSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description:
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description:
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    registration_action: Type.Optional(
      Type.String({
        description:
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    eligible_whitelist_id: Type.Optional(
      Type.Integer({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    event_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the latest event for the request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_preferred_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the monetary account this user prefers to pay the request from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'RequestResponse' },
)

export type RequestResponse = Static<typeof RequestResponseSchema>

export const WhitelistSchema = Type.Object({}, { ref: 'Whitelist' })

export type Whitelist = Static<typeof WhitelistSchema>

export const WhitelistResultViewAnchoredObjectSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    requestResponse: Type.Optional(RequestResponseSchema),
    draftPayment: Type.Optional(DraftPaymentSchema),
  },
  { ref: 'WhitelistResultViewAnchoredObject' },
)

export type WhitelistResultViewAnchoredObject = Static<
  typeof WhitelistResultViewAnchoredObjectSchema
>

export const WhitelistResultSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the WhitelistResult.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description: 'The subStatus of the WhitelistResult.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The message when the whitelist result has failed due to user error.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    whitelist: Type.Optional(WhitelistSchema),
    object: Type.Optional(WhitelistResultViewAnchoredObjectSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistResult' },
)

export type WhitelistResult = Static<typeof WhitelistResultSchema>

export const TransferwiseQuoteSchema = Type.Object(
  {
    currency_source: Type.String({
      description: 'The source currency.',
      readOnly: false,
      writeOnly: true,
    }),
    currency_target: Type.String({
      description: 'The target currency.',
      readOnly: false,
      writeOnly: true,
    }),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    id: Type.Optional(
      Type.Integer({ description: 'The id of the quote.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the quote's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the quote's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The expiration timestamp of the quote.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quote_id: Type.Optional(
      Type.String({
        description: 'The quote id Transferwise needs.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_fee: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The rate.', readOnly: true, writeOnly: false }),
    ),
    time_delivery_estimate: Type.Optional(
      Type.String({
        description: 'The estimated delivery time.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TransferwiseQuote' },
)

export type TransferwiseQuote = Static<typeof TransferwiseQuoteSchema>

export const TransferwiseTransferSchema = Type.Object(
  {
    monetary_account_id: Type.String({
      description: 'The id of the monetary account the payment should be made from.',
      readOnly: false,
      writeOnly: true,
    }),
    recipient_id: Type.String({
      description: 'The id of the target account.',
      readOnly: false,
      writeOnly: true,
    }),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    status: Type.Optional(
      Type.String({ description: 'The status.', readOnly: true, writeOnly: false }),
    ),
    sub_status: Type.Optional(
      Type.String({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
    ),
    status_transferwise: Type.Optional(
      Type.String({
        description: 'The status as Transferwise reports it.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_transferwise_issue: Type.Optional(
      Type.String({
        description:
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The rate of the payment.', readOnly: true, writeOnly: false }),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'The reference of the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pay_in_reference: Type.Optional(
      Type.String({
        description: 'The Pay-In reference of the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_delivery_estimate: Type.Optional(
      Type.String({
        description: 'The estimated delivery time.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quote: Type.Optional(TransferwiseQuoteSchema),
  },
  { ref: 'TransferwiseTransfer' },
)

export type TransferwiseTransfer = Static<typeof TransferwiseTransferSchema>

export const ShareInviteMonetaryAccountInquirySchema = Type.Object(
  {
    counter_user_alias: Type.Optional(LabelUserSchema),
    access_type: Type.Optional(
      Type.String({
        description: 'Type of access that is in place.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    draft_share_invite_bank_id: Type.Optional(
      Type.Integer({
        description:
          'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    share_detail: Type.Optional(ShareDetailSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    relationship: Type.Optional(
      Type.String({
        description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    share_type: Type.Optional(
      Type.String({
        description:
          'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    user_alias_revoked: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account the share applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountInquiry' },
)

export type ShareInviteMonetaryAccountInquiry = Static<
  typeof ShareInviteMonetaryAccountInquirySchema
>

export const SofortMerchantTransactionSchema = Type.Object(
  {
    amount_requested: Type.Optional(AmountSchema),
    issuer: Type.Optional(
      Type.String({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this sofort merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount_guaranteed: Type.Optional(AmountSchema),
    issuer_authentication_url: Type.Optional(
      Type.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The error message of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transaction_identifier: Type.Optional(
      Type.String({
        description: "The 'transaction ID' of the Sofort transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'SofortMerchantTransaction' },
)

export type SofortMerchantTransaction = Static<typeof SofortMerchantTransactionSchema>

export const EventSchema = Type.Cyclic(
  {
    MasterCardActionSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the MastercardAction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_id: Type.Optional(
        Type.Integer({
          description: 'The id of the card this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_local: Type.Optional(AmountSchema),
      amount_converted: Type.Optional(AmountSchema),
      amount_billing: Type.Optional(AmountSchema),
      amount_original_local: Type.Optional(AmountSchema),
      amount_original_billing: Type.Optional(AmountSchema),
      amount_fee: Type.Optional(AmountSchema),
      card_authorisation_id_response: Type.Optional(
        Type.String({
          description:
            'The response code by which authorised transaction can be identified as authorised by bunq.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision: Type.Optional(
        Type.String({
          description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_status: Type.Optional(
        Type.String({
          description:
            'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description: Type.Optional(
        Type.String({
          description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description_translated: Type.Optional(
        Type.String({
          description:
            "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_together_url: Type.Optional(
        Type.String({
          description:
            'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description for this transaction to display.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_status: Type.Optional(
        Type.String({
          description: 'The status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_type: Type.Optional(
        Type.String({
          description: 'The type of transaction that was delivered using the card.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pan_entry_mode_user: Type.Optional(
        Type.String({
          description:
            "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      settlement_status: Type.Optional(
        Type.String({
          description: 'The setlement status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_status: Type.Optional(
        Type.String({
          description:
            "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      maturity_date: Type.Optional(
        Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
      ),
      city: Type.Optional(
        Type.String({
          description: 'The city where the message originates from as announced by the terminal.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      label_card: Type.Optional(LabelCardSchema),
      merchant_id: Type.Optional(
        Type.String({
          description: 'The identification string of the merchant.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      token_status: Type.Optional(
        Type.String({
          description: 'If this is a tokenisation action, this shows the status of the token.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      reservation_expiry_time: Type.Optional(
        Type.String({
          description: 'If this is a reservation, the moment the reservation will expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_expiry_time: Type.Optional(
        Type.String({
          description:
            'The time when the processing of the clearing is expired, refunding the authorisation.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      applied_limit: Type.Optional(
        Type.String({
          description:
            'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      secure_code_id: Type.Optional(
        Type.Integer({
          description: 'The secure code id for this mastercard action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      wallet_provider_id: Type.Optional(
        Type.String({
          description:
            'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_tokenization_event: Type.Optional(
        Type.Ref('EventSchema', {
          description: 'The cardTokenization event awaiting acceptance by the user',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_mastercard_action_refund: Type.Optional(
        Type.Array(MasterCardActionRefundSchema, {
          description: 'A reference to the Refunds if they exist.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_presence: Type.Optional(
        Type.String({
          description: 'The Card Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_holder_presence: Type.Optional(
        Type.String({
          description: 'The Card Holder Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      eligible_whitelist_id: Type.Optional(
        Type.Integer({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
      point_mutation: Type.Optional(PointMutationSchema),
      blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      additional_authentication_status: Type.Optional(
        Type.String({
          description:
            'The status of the additional authentication performed (3ds) by the user for this transaction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pin_status: Type.Optional(
        Type.String({
          description: 'Status checking the provided PIN.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
      merchant_category_code: Type.Optional(
        Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
      ),
      company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
    }),
    RequestReferenceSplitTheBillAnchorObjectSchema: Type.Object({
      BillingInvoice: Type.Optional(InvoiceSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ScheduleInstance: Type.Optional(ScheduleInstanceSchema),
      WhitelistResult: Type.Optional(WhitelistResultSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
      CurrencyConversion: Type.Optional(CurrencyConversionSchema),
    }),
    RequestInquirySchema: Type.Object({
      amount_inquired: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the inquiry.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(BunqIdSchema, {
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      minimum_age: Type.Optional(
        Type.Integer({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      require_address: Type.Optional(
        Type.String({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      want_tip: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_lower: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_higher: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_bunqme: Type.Boolean({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
      redirect_url: Type.Optional(
        Type.String({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_expiry: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_responded: Type.Optional(AmountSchema),
      user_alias_created: Type.Optional(LabelUserSchema),
      user_alias_revoked: Type.Optional(LabelUserSchema),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqme_share_url: Type.Optional(
        Type.String({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    RequestInquiryBatchSchema: Type.Object({
      request_inquiries: Type.Optional(
        Type.Array(Type.Ref('RequestInquirySchema'), {
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      total_amount_inquired: Type.Optional(AmountSchema),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    EventObjectSchema: Type.Object({
      BunqMeTab: Type.Optional(BunqMeTabSchema),
      BunqMeTabResultResponse: Type.Optional(BunqMeTabResultResponseSchema),
      BunqMeFundraiserResult: Type.Optional(BunqMeFundraiserResultSchema),
      Card: Type.Optional(CardSchema),
      CardDebit: Type.Optional(CardDebitSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      FeatureAnnouncement: Type.Optional(FeatureAnnouncementSchema),
      IdealMerchantTransaction: Type.Optional(IdealMerchantTransactionSchema),
      Invoice: Type.Optional(InvoiceSchema),
      ScheduledPayment: Type.Optional(SchedulePaymentSchema),
      ScheduledPaymentBatch: Type.Optional(SchedulePaymentBatchSchema),
      ScheduledInstance: Type.Optional(ScheduleInstanceSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      BankSwitchServiceNetherlandsIncomingPayment: Type.Optional(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestInquiryBatch: Type.Optional(
        Type.Ref('RequestInquiryBatchSchema', {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      RequestInquiry: Type.Optional(
        Type.Ref('RequestInquirySchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ShareInviteBankInquiry: Type.Optional(ShareInviteMonetaryAccountInquirySchema),
      ShareInviteBankResponse: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
      SofortMerchantTransaction: Type.Optional(SofortMerchantTransactionSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
    }),
    EventSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the event's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the event's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      action: Type.Optional(
        Type.String({
          description: 'The performed action. Can be: CREATE or UPDATE.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'The id of the user the event applied to (if it was a user event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.String({
          description:
            'The id of the monetary account the event applied to (if it was a monetary account event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description: 'The details of the external object the event was created for.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object_data_at_event: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description:
            'Fields of the external model which we have stored so we know what they were at the time of the event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_latest_for_object: Type.Optional(
        Type.Boolean({
          description: 'Indicator whether this is the latest event for the object.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_reassignable: Type.Optional(
        Type.Boolean({
          description:
            'Indicator whether this is event can be reassigned to another Monetary Account.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
  },
  'EventSchema',
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventObjectSchema = Type.Cyclic(
  {
    EventSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the event's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the event's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      action: Type.Optional(
        Type.String({
          description: 'The performed action. Can be: CREATE or UPDATE.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'The id of the user the event applied to (if it was a user event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.String({
          description:
            'The id of the monetary account the event applied to (if it was a monetary account event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description: 'The details of the external object the event was created for.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object_data_at_event: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description:
            'Fields of the external model which we have stored so we know what they were at the time of the event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_latest_for_object: Type.Optional(
        Type.Boolean({
          description: 'Indicator whether this is the latest event for the object.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_reassignable: Type.Optional(
        Type.Boolean({
          description:
            'Indicator whether this is event can be reassigned to another Monetary Account.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    MasterCardActionSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the MastercardAction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_id: Type.Optional(
        Type.Integer({
          description: 'The id of the card this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_local: Type.Optional(AmountSchema),
      amount_converted: Type.Optional(AmountSchema),
      amount_billing: Type.Optional(AmountSchema),
      amount_original_local: Type.Optional(AmountSchema),
      amount_original_billing: Type.Optional(AmountSchema),
      amount_fee: Type.Optional(AmountSchema),
      card_authorisation_id_response: Type.Optional(
        Type.String({
          description:
            'The response code by which authorised transaction can be identified as authorised by bunq.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision: Type.Optional(
        Type.String({
          description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_status: Type.Optional(
        Type.String({
          description:
            'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description: Type.Optional(
        Type.String({
          description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description_translated: Type.Optional(
        Type.String({
          description:
            "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_together_url: Type.Optional(
        Type.String({
          description:
            'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description for this transaction to display.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_status: Type.Optional(
        Type.String({
          description: 'The status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_type: Type.Optional(
        Type.String({
          description: 'The type of transaction that was delivered using the card.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pan_entry_mode_user: Type.Optional(
        Type.String({
          description:
            "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      settlement_status: Type.Optional(
        Type.String({
          description: 'The setlement status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_status: Type.Optional(
        Type.String({
          description:
            "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      maturity_date: Type.Optional(
        Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
      ),
      city: Type.Optional(
        Type.String({
          description: 'The city where the message originates from as announced by the terminal.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      label_card: Type.Optional(LabelCardSchema),
      merchant_id: Type.Optional(
        Type.String({
          description: 'The identification string of the merchant.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      token_status: Type.Optional(
        Type.String({
          description: 'If this is a tokenisation action, this shows the status of the token.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      reservation_expiry_time: Type.Optional(
        Type.String({
          description: 'If this is a reservation, the moment the reservation will expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_expiry_time: Type.Optional(
        Type.String({
          description:
            'The time when the processing of the clearing is expired, refunding the authorisation.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      applied_limit: Type.Optional(
        Type.String({
          description:
            'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      secure_code_id: Type.Optional(
        Type.Integer({
          description: 'The secure code id for this mastercard action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      wallet_provider_id: Type.Optional(
        Type.String({
          description:
            'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_tokenization_event: Type.Optional(
        Type.Ref('EventSchema', {
          description: 'The cardTokenization event awaiting acceptance by the user',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_mastercard_action_refund: Type.Optional(
        Type.Array(MasterCardActionRefundSchema, {
          description: 'A reference to the Refunds if they exist.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_presence: Type.Optional(
        Type.String({
          description: 'The Card Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_holder_presence: Type.Optional(
        Type.String({
          description: 'The Card Holder Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      eligible_whitelist_id: Type.Optional(
        Type.Integer({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
      point_mutation: Type.Optional(PointMutationSchema),
      blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      additional_authentication_status: Type.Optional(
        Type.String({
          description:
            'The status of the additional authentication performed (3ds) by the user for this transaction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pin_status: Type.Optional(
        Type.String({
          description: 'Status checking the provided PIN.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
      merchant_category_code: Type.Optional(
        Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
      ),
      company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
    }),
    RequestReferenceSplitTheBillAnchorObjectSchema: Type.Object({
      BillingInvoice: Type.Optional(InvoiceSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ScheduleInstance: Type.Optional(ScheduleInstanceSchema),
      WhitelistResult: Type.Optional(WhitelistResultSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
      CurrencyConversion: Type.Optional(CurrencyConversionSchema),
    }),
    RequestInquirySchema: Type.Object({
      amount_inquired: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the inquiry.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(BunqIdSchema, {
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      minimum_age: Type.Optional(
        Type.Integer({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      require_address: Type.Optional(
        Type.String({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      want_tip: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_lower: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_higher: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_bunqme: Type.Boolean({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
      redirect_url: Type.Optional(
        Type.String({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_expiry: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_responded: Type.Optional(AmountSchema),
      user_alias_created: Type.Optional(LabelUserSchema),
      user_alias_revoked: Type.Optional(LabelUserSchema),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqme_share_url: Type.Optional(
        Type.String({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    RequestInquiryBatchSchema: Type.Object({
      request_inquiries: Type.Optional(
        Type.Array(Type.Ref('RequestInquirySchema'), {
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      total_amount_inquired: Type.Optional(AmountSchema),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    EventObjectSchema: Type.Object({
      BunqMeTab: Type.Optional(BunqMeTabSchema),
      BunqMeTabResultResponse: Type.Optional(BunqMeTabResultResponseSchema),
      BunqMeFundraiserResult: Type.Optional(BunqMeFundraiserResultSchema),
      Card: Type.Optional(CardSchema),
      CardDebit: Type.Optional(CardDebitSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      FeatureAnnouncement: Type.Optional(FeatureAnnouncementSchema),
      IdealMerchantTransaction: Type.Optional(IdealMerchantTransactionSchema),
      Invoice: Type.Optional(InvoiceSchema),
      ScheduledPayment: Type.Optional(SchedulePaymentSchema),
      ScheduledPaymentBatch: Type.Optional(SchedulePaymentBatchSchema),
      ScheduledInstance: Type.Optional(ScheduleInstanceSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      BankSwitchServiceNetherlandsIncomingPayment: Type.Optional(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestInquiryBatch: Type.Optional(
        Type.Ref('RequestInquiryBatchSchema', {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      RequestInquiry: Type.Optional(
        Type.Ref('RequestInquirySchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ShareInviteBankInquiry: Type.Optional(ShareInviteMonetaryAccountInquirySchema),
      ShareInviteBankResponse: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
      SofortMerchantTransaction: Type.Optional(SofortMerchantTransactionSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
    }),
  },
  'EventObjectSchema',
  { ref: 'EventObject' },
)

export type EventObject = Static<typeof EventObjectSchema>

export const MasterCardActionSchema = Type.Cyclic(
  {
    EventSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the event's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the event's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      action: Type.Optional(
        Type.String({
          description: 'The performed action. Can be: CREATE or UPDATE.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'The id of the user the event applied to (if it was a user event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.String({
          description:
            'The id of the monetary account the event applied to (if it was a monetary account event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description: 'The details of the external object the event was created for.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object_data_at_event: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description:
            'Fields of the external model which we have stored so we know what they were at the time of the event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_latest_for_object: Type.Optional(
        Type.Boolean({
          description: 'Indicator whether this is the latest event for the object.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_reassignable: Type.Optional(
        Type.Boolean({
          description:
            'Indicator whether this is event can be reassigned to another Monetary Account.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    RequestReferenceSplitTheBillAnchorObjectSchema: Type.Object({
      BillingInvoice: Type.Optional(InvoiceSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ScheduleInstance: Type.Optional(ScheduleInstanceSchema),
      WhitelistResult: Type.Optional(WhitelistResultSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
      CurrencyConversion: Type.Optional(CurrencyConversionSchema),
    }),
    RequestInquirySchema: Type.Object({
      amount_inquired: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the inquiry.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(BunqIdSchema, {
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      minimum_age: Type.Optional(
        Type.Integer({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      require_address: Type.Optional(
        Type.String({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      want_tip: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_lower: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_higher: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_bunqme: Type.Boolean({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
      redirect_url: Type.Optional(
        Type.String({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_expiry: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_responded: Type.Optional(AmountSchema),
      user_alias_created: Type.Optional(LabelUserSchema),
      user_alias_revoked: Type.Optional(LabelUserSchema),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqme_share_url: Type.Optional(
        Type.String({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    RequestInquiryBatchSchema: Type.Object({
      request_inquiries: Type.Optional(
        Type.Array(Type.Ref('RequestInquirySchema'), {
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      total_amount_inquired: Type.Optional(AmountSchema),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    EventObjectSchema: Type.Object({
      BunqMeTab: Type.Optional(BunqMeTabSchema),
      BunqMeTabResultResponse: Type.Optional(BunqMeTabResultResponseSchema),
      BunqMeFundraiserResult: Type.Optional(BunqMeFundraiserResultSchema),
      Card: Type.Optional(CardSchema),
      CardDebit: Type.Optional(CardDebitSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      FeatureAnnouncement: Type.Optional(FeatureAnnouncementSchema),
      IdealMerchantTransaction: Type.Optional(IdealMerchantTransactionSchema),
      Invoice: Type.Optional(InvoiceSchema),
      ScheduledPayment: Type.Optional(SchedulePaymentSchema),
      ScheduledPaymentBatch: Type.Optional(SchedulePaymentBatchSchema),
      ScheduledInstance: Type.Optional(ScheduleInstanceSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      BankSwitchServiceNetherlandsIncomingPayment: Type.Optional(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestInquiryBatch: Type.Optional(
        Type.Ref('RequestInquiryBatchSchema', {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      RequestInquiry: Type.Optional(
        Type.Ref('RequestInquirySchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ShareInviteBankInquiry: Type.Optional(ShareInviteMonetaryAccountInquirySchema),
      ShareInviteBankResponse: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
      SofortMerchantTransaction: Type.Optional(SofortMerchantTransactionSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
    }),
    MasterCardActionSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the MastercardAction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_id: Type.Optional(
        Type.Integer({
          description: 'The id of the card this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_local: Type.Optional(AmountSchema),
      amount_converted: Type.Optional(AmountSchema),
      amount_billing: Type.Optional(AmountSchema),
      amount_original_local: Type.Optional(AmountSchema),
      amount_original_billing: Type.Optional(AmountSchema),
      amount_fee: Type.Optional(AmountSchema),
      card_authorisation_id_response: Type.Optional(
        Type.String({
          description:
            'The response code by which authorised transaction can be identified as authorised by bunq.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision: Type.Optional(
        Type.String({
          description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_status: Type.Optional(
        Type.String({
          description:
            'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description: Type.Optional(
        Type.String({
          description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description_translated: Type.Optional(
        Type.String({
          description:
            "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_together_url: Type.Optional(
        Type.String({
          description:
            'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description for this transaction to display.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_status: Type.Optional(
        Type.String({
          description: 'The status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_type: Type.Optional(
        Type.String({
          description: 'The type of transaction that was delivered using the card.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pan_entry_mode_user: Type.Optional(
        Type.String({
          description:
            "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      settlement_status: Type.Optional(
        Type.String({
          description: 'The setlement status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_status: Type.Optional(
        Type.String({
          description:
            "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      maturity_date: Type.Optional(
        Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
      ),
      city: Type.Optional(
        Type.String({
          description: 'The city where the message originates from as announced by the terminal.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      label_card: Type.Optional(LabelCardSchema),
      merchant_id: Type.Optional(
        Type.String({
          description: 'The identification string of the merchant.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      token_status: Type.Optional(
        Type.String({
          description: 'If this is a tokenisation action, this shows the status of the token.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      reservation_expiry_time: Type.Optional(
        Type.String({
          description: 'If this is a reservation, the moment the reservation will expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_expiry_time: Type.Optional(
        Type.String({
          description:
            'The time when the processing of the clearing is expired, refunding the authorisation.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      applied_limit: Type.Optional(
        Type.String({
          description:
            'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      secure_code_id: Type.Optional(
        Type.Integer({
          description: 'The secure code id for this mastercard action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      wallet_provider_id: Type.Optional(
        Type.String({
          description:
            'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_tokenization_event: Type.Optional(
        Type.Ref('EventSchema', {
          description: 'The cardTokenization event awaiting acceptance by the user',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_mastercard_action_refund: Type.Optional(
        Type.Array(MasterCardActionRefundSchema, {
          description: 'A reference to the Refunds if they exist.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_presence: Type.Optional(
        Type.String({
          description: 'The Card Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_holder_presence: Type.Optional(
        Type.String({
          description: 'The Card Holder Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      eligible_whitelist_id: Type.Optional(
        Type.Integer({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
      point_mutation: Type.Optional(PointMutationSchema),
      blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      additional_authentication_status: Type.Optional(
        Type.String({
          description:
            'The status of the additional authentication performed (3ds) by the user for this transaction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pin_status: Type.Optional(
        Type.String({
          description: 'Status checking the provided PIN.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
      merchant_category_code: Type.Optional(
        Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
      ),
      company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
    }),
  },
  'MasterCardActionSchema',
  { ref: 'MasterCardAction' },
)

export type MasterCardAction = Static<typeof MasterCardActionSchema>

export const RequestInquiryBatchSchema = Type.Cyclic(
  {
    EventSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the event's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the event's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      action: Type.Optional(
        Type.String({
          description: 'The performed action. Can be: CREATE or UPDATE.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'The id of the user the event applied to (if it was a user event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.String({
          description:
            'The id of the monetary account the event applied to (if it was a monetary account event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description: 'The details of the external object the event was created for.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object_data_at_event: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description:
            'Fields of the external model which we have stored so we know what they were at the time of the event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_latest_for_object: Type.Optional(
        Type.Boolean({
          description: 'Indicator whether this is the latest event for the object.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_reassignable: Type.Optional(
        Type.Boolean({
          description:
            'Indicator whether this is event can be reassigned to another Monetary Account.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    MasterCardActionSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the MastercardAction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_id: Type.Optional(
        Type.Integer({
          description: 'The id of the card this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_local: Type.Optional(AmountSchema),
      amount_converted: Type.Optional(AmountSchema),
      amount_billing: Type.Optional(AmountSchema),
      amount_original_local: Type.Optional(AmountSchema),
      amount_original_billing: Type.Optional(AmountSchema),
      amount_fee: Type.Optional(AmountSchema),
      card_authorisation_id_response: Type.Optional(
        Type.String({
          description:
            'The response code by which authorised transaction can be identified as authorised by bunq.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision: Type.Optional(
        Type.String({
          description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_status: Type.Optional(
        Type.String({
          description:
            'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description: Type.Optional(
        Type.String({
          description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description_translated: Type.Optional(
        Type.String({
          description:
            "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_together_url: Type.Optional(
        Type.String({
          description:
            'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description for this transaction to display.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_status: Type.Optional(
        Type.String({
          description: 'The status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_type: Type.Optional(
        Type.String({
          description: 'The type of transaction that was delivered using the card.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pan_entry_mode_user: Type.Optional(
        Type.String({
          description:
            "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      settlement_status: Type.Optional(
        Type.String({
          description: 'The setlement status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_status: Type.Optional(
        Type.String({
          description:
            "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      maturity_date: Type.Optional(
        Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
      ),
      city: Type.Optional(
        Type.String({
          description: 'The city where the message originates from as announced by the terminal.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      label_card: Type.Optional(LabelCardSchema),
      merchant_id: Type.Optional(
        Type.String({
          description: 'The identification string of the merchant.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      token_status: Type.Optional(
        Type.String({
          description: 'If this is a tokenisation action, this shows the status of the token.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      reservation_expiry_time: Type.Optional(
        Type.String({
          description: 'If this is a reservation, the moment the reservation will expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_expiry_time: Type.Optional(
        Type.String({
          description:
            'The time when the processing of the clearing is expired, refunding the authorisation.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      applied_limit: Type.Optional(
        Type.String({
          description:
            'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      secure_code_id: Type.Optional(
        Type.Integer({
          description: 'The secure code id for this mastercard action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      wallet_provider_id: Type.Optional(
        Type.String({
          description:
            'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_tokenization_event: Type.Optional(
        Type.Ref('EventSchema', {
          description: 'The cardTokenization event awaiting acceptance by the user',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_mastercard_action_refund: Type.Optional(
        Type.Array(MasterCardActionRefundSchema, {
          description: 'A reference to the Refunds if they exist.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_presence: Type.Optional(
        Type.String({
          description: 'The Card Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_holder_presence: Type.Optional(
        Type.String({
          description: 'The Card Holder Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      eligible_whitelist_id: Type.Optional(
        Type.Integer({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
      point_mutation: Type.Optional(PointMutationSchema),
      blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      additional_authentication_status: Type.Optional(
        Type.String({
          description:
            'The status of the additional authentication performed (3ds) by the user for this transaction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pin_status: Type.Optional(
        Type.String({
          description: 'Status checking the provided PIN.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
      merchant_category_code: Type.Optional(
        Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
      ),
      company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
    }),
    RequestReferenceSplitTheBillAnchorObjectSchema: Type.Object({
      BillingInvoice: Type.Optional(InvoiceSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ScheduleInstance: Type.Optional(ScheduleInstanceSchema),
      WhitelistResult: Type.Optional(WhitelistResultSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
      CurrencyConversion: Type.Optional(CurrencyConversionSchema),
    }),
    RequestInquirySchema: Type.Object({
      amount_inquired: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the inquiry.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(BunqIdSchema, {
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      minimum_age: Type.Optional(
        Type.Integer({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      require_address: Type.Optional(
        Type.String({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      want_tip: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_lower: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_higher: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_bunqme: Type.Boolean({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
      redirect_url: Type.Optional(
        Type.String({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_expiry: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_responded: Type.Optional(AmountSchema),
      user_alias_created: Type.Optional(LabelUserSchema),
      user_alias_revoked: Type.Optional(LabelUserSchema),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqme_share_url: Type.Optional(
        Type.String({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    EventObjectSchema: Type.Object({
      BunqMeTab: Type.Optional(BunqMeTabSchema),
      BunqMeTabResultResponse: Type.Optional(BunqMeTabResultResponseSchema),
      BunqMeFundraiserResult: Type.Optional(BunqMeFundraiserResultSchema),
      Card: Type.Optional(CardSchema),
      CardDebit: Type.Optional(CardDebitSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      FeatureAnnouncement: Type.Optional(FeatureAnnouncementSchema),
      IdealMerchantTransaction: Type.Optional(IdealMerchantTransactionSchema),
      Invoice: Type.Optional(InvoiceSchema),
      ScheduledPayment: Type.Optional(SchedulePaymentSchema),
      ScheduledPaymentBatch: Type.Optional(SchedulePaymentBatchSchema),
      ScheduledInstance: Type.Optional(ScheduleInstanceSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      BankSwitchServiceNetherlandsIncomingPayment: Type.Optional(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestInquiryBatch: Type.Optional(
        Type.Ref('RequestInquiryBatchSchema', {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      RequestInquiry: Type.Optional(
        Type.Ref('RequestInquirySchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ShareInviteBankInquiry: Type.Optional(ShareInviteMonetaryAccountInquirySchema),
      ShareInviteBankResponse: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
      SofortMerchantTransaction: Type.Optional(SofortMerchantTransactionSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
    }),
    RequestInquiryBatchSchema: Type.Object({
      request_inquiries: Type.Optional(
        Type.Array(Type.Ref('RequestInquirySchema'), {
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      total_amount_inquired: Type.Optional(AmountSchema),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
  },
  'RequestInquiryBatchSchema',
  { ref: 'RequestInquiryBatch' },
)

export type RequestInquiryBatch = Static<typeof RequestInquiryBatchSchema>

export const RequestInquirySchema = Type.Cyclic(
  {
    EventSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the event's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the event's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      action: Type.Optional(
        Type.String({
          description: 'The performed action. Can be: CREATE or UPDATE.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'The id of the user the event applied to (if it was a user event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.String({
          description:
            'The id of the monetary account the event applied to (if it was a monetary account event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description: 'The details of the external object the event was created for.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object_data_at_event: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description:
            'Fields of the external model which we have stored so we know what they were at the time of the event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_latest_for_object: Type.Optional(
        Type.Boolean({
          description: 'Indicator whether this is the latest event for the object.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_reassignable: Type.Optional(
        Type.Boolean({
          description:
            'Indicator whether this is event can be reassigned to another Monetary Account.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    MasterCardActionSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the MastercardAction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_id: Type.Optional(
        Type.Integer({
          description: 'The id of the card this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_local: Type.Optional(AmountSchema),
      amount_converted: Type.Optional(AmountSchema),
      amount_billing: Type.Optional(AmountSchema),
      amount_original_local: Type.Optional(AmountSchema),
      amount_original_billing: Type.Optional(AmountSchema),
      amount_fee: Type.Optional(AmountSchema),
      card_authorisation_id_response: Type.Optional(
        Type.String({
          description:
            'The response code by which authorised transaction can be identified as authorised by bunq.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision: Type.Optional(
        Type.String({
          description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_status: Type.Optional(
        Type.String({
          description:
            'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description: Type.Optional(
        Type.String({
          description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description_translated: Type.Optional(
        Type.String({
          description:
            "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_together_url: Type.Optional(
        Type.String({
          description:
            'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description for this transaction to display.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_status: Type.Optional(
        Type.String({
          description: 'The status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_type: Type.Optional(
        Type.String({
          description: 'The type of transaction that was delivered using the card.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pan_entry_mode_user: Type.Optional(
        Type.String({
          description:
            "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      settlement_status: Type.Optional(
        Type.String({
          description: 'The setlement status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_status: Type.Optional(
        Type.String({
          description:
            "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      maturity_date: Type.Optional(
        Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
      ),
      city: Type.Optional(
        Type.String({
          description: 'The city where the message originates from as announced by the terminal.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      label_card: Type.Optional(LabelCardSchema),
      merchant_id: Type.Optional(
        Type.String({
          description: 'The identification string of the merchant.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      token_status: Type.Optional(
        Type.String({
          description: 'If this is a tokenisation action, this shows the status of the token.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      reservation_expiry_time: Type.Optional(
        Type.String({
          description: 'If this is a reservation, the moment the reservation will expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_expiry_time: Type.Optional(
        Type.String({
          description:
            'The time when the processing of the clearing is expired, refunding the authorisation.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      applied_limit: Type.Optional(
        Type.String({
          description:
            'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      secure_code_id: Type.Optional(
        Type.Integer({
          description: 'The secure code id for this mastercard action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      wallet_provider_id: Type.Optional(
        Type.String({
          description:
            'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_tokenization_event: Type.Optional(
        Type.Ref('EventSchema', {
          description: 'The cardTokenization event awaiting acceptance by the user',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_mastercard_action_refund: Type.Optional(
        Type.Array(MasterCardActionRefundSchema, {
          description: 'A reference to the Refunds if they exist.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_presence: Type.Optional(
        Type.String({
          description: 'The Card Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_holder_presence: Type.Optional(
        Type.String({
          description: 'The Card Holder Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      eligible_whitelist_id: Type.Optional(
        Type.Integer({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
      point_mutation: Type.Optional(PointMutationSchema),
      blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      additional_authentication_status: Type.Optional(
        Type.String({
          description:
            'The status of the additional authentication performed (3ds) by the user for this transaction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pin_status: Type.Optional(
        Type.String({
          description: 'Status checking the provided PIN.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
      merchant_category_code: Type.Optional(
        Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
      ),
      company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
    }),
    RequestReferenceSplitTheBillAnchorObjectSchema: Type.Object({
      BillingInvoice: Type.Optional(InvoiceSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ScheduleInstance: Type.Optional(ScheduleInstanceSchema),
      WhitelistResult: Type.Optional(WhitelistResultSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
      CurrencyConversion: Type.Optional(CurrencyConversionSchema),
    }),
    RequestInquiryBatchSchema: Type.Object({
      request_inquiries: Type.Optional(
        Type.Array(Type.Ref('RequestInquirySchema'), {
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      total_amount_inquired: Type.Optional(AmountSchema),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    EventObjectSchema: Type.Object({
      BunqMeTab: Type.Optional(BunqMeTabSchema),
      BunqMeTabResultResponse: Type.Optional(BunqMeTabResultResponseSchema),
      BunqMeFundraiserResult: Type.Optional(BunqMeFundraiserResultSchema),
      Card: Type.Optional(CardSchema),
      CardDebit: Type.Optional(CardDebitSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      FeatureAnnouncement: Type.Optional(FeatureAnnouncementSchema),
      IdealMerchantTransaction: Type.Optional(IdealMerchantTransactionSchema),
      Invoice: Type.Optional(InvoiceSchema),
      ScheduledPayment: Type.Optional(SchedulePaymentSchema),
      ScheduledPaymentBatch: Type.Optional(SchedulePaymentBatchSchema),
      ScheduledInstance: Type.Optional(ScheduleInstanceSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      BankSwitchServiceNetherlandsIncomingPayment: Type.Optional(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestInquiryBatch: Type.Optional(
        Type.Ref('RequestInquiryBatchSchema', {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      RequestInquiry: Type.Optional(
        Type.Ref('RequestInquirySchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ShareInviteBankInquiry: Type.Optional(ShareInviteMonetaryAccountInquirySchema),
      ShareInviteBankResponse: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
      SofortMerchantTransaction: Type.Optional(SofortMerchantTransactionSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
    }),
    RequestInquirySchema: Type.Object({
      amount_inquired: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the inquiry.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(BunqIdSchema, {
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      minimum_age: Type.Optional(
        Type.Integer({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      require_address: Type.Optional(
        Type.String({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      want_tip: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_lower: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_higher: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_bunqme: Type.Boolean({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
      redirect_url: Type.Optional(
        Type.String({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_expiry: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_responded: Type.Optional(AmountSchema),
      user_alias_created: Type.Optional(LabelUserSchema),
      user_alias_revoked: Type.Optional(LabelUserSchema),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqme_share_url: Type.Optional(
        Type.String({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
  },
  'RequestInquirySchema',
  { ref: 'RequestInquiry' },
)

export type RequestInquiry = Static<typeof RequestInquirySchema>

export const RequestReferenceSplitTheBillAnchorObjectSchema = Type.Cyclic(
  {
    EventSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the event's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the event's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      action: Type.Optional(
        Type.String({
          description: 'The performed action. Can be: CREATE or UPDATE.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      user_id: Type.Optional(
        Type.String({
          description: 'The id of the user the event applied to (if it was a user event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.String({
          description:
            'The id of the monetary account the event applied to (if it was a monetary account event).',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description: 'The details of the external object the event was created for.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      object_data_at_event: Type.Optional(
        Type.Ref('EventObjectSchema', {
          description:
            'Fields of the external model which we have stored so we know what they were at the time of the event.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_latest_for_object: Type.Optional(
        Type.Boolean({
          description: 'Indicator whether this is the latest event for the object.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      is_event_reassignable: Type.Optional(
        Type.Boolean({
          description:
            'Indicator whether this is event can be reassigned to another Monetary Account.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    MasterCardActionSchema: Type.Object({
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the MastercardAction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_id: Type.Optional(
        Type.Integer({
          description: 'The id of the card this action links to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_local: Type.Optional(AmountSchema),
      amount_converted: Type.Optional(AmountSchema),
      amount_billing: Type.Optional(AmountSchema),
      amount_original_local: Type.Optional(AmountSchema),
      amount_original_billing: Type.Optional(AmountSchema),
      amount_fee: Type.Optional(AmountSchema),
      card_authorisation_id_response: Type.Optional(
        Type.String({
          description:
            'The response code by which authorised transaction can be identified as authorised by bunq.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision: Type.Optional(
        Type.String({
          description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      payment_status: Type.Optional(
        Type.String({
          description:
            'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description: Type.Optional(
        Type.String({
          description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_description_translated: Type.Optional(
        Type.String({
          description:
            "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      decision_together_url: Type.Optional(
        Type.String({
          description:
            'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description for this transaction to display.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_status: Type.Optional(
        Type.String({
          description: 'The status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      authorisation_type: Type.Optional(
        Type.String({
          description: 'The type of transaction that was delivered using the card.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pan_entry_mode_user: Type.Optional(
        Type.String({
          description:
            "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      settlement_status: Type.Optional(
        Type.String({
          description: 'The setlement status in the authorisation process.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_status: Type.Optional(
        Type.String({
          description:
            "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      maturity_date: Type.Optional(
        Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
      ),
      city: Type.Optional(
        Type.String({
          description: 'The city where the message originates from as announced by the terminal.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      alias: Type.Optional(LabelMonetaryAccountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      label_card: Type.Optional(LabelCardSchema),
      merchant_id: Type.Optional(
        Type.String({
          description: 'The identification string of the merchant.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      token_status: Type.Optional(
        Type.String({
          description: 'If this is a tokenisation action, this shows the status of the token.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      reservation_expiry_time: Type.Optional(
        Type.String({
          description: 'If this is a reservation, the moment the reservation will expire.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      clearing_expiry_time: Type.Optional(
        Type.String({
          description:
            'The time when the processing of the clearing is expired, refunding the authorisation.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      applied_limit: Type.Optional(
        Type.String({
          description:
            'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      secure_code_id: Type.Optional(
        Type.Integer({
          description: 'The secure code id for this mastercard action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      wallet_provider_id: Type.Optional(
        Type.String({
          description:
            'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      request_reference_split_the_bill: Type.Optional(
        Type.Array(RequestInquiryReferenceSchema, {
          description:
            'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      card_tokenization_event: Type.Optional(
        Type.Ref('EventSchema', {
          description: 'The cardTokenization event awaiting acceptance by the user',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      all_mastercard_action_refund: Type.Optional(
        Type.Array(MasterCardActionRefundSchema, {
          description: 'A reference to the Refunds if they exist.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_presence: Type.Optional(
        Type.String({
          description: 'The Card Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pos_card_holder_presence: Type.Optional(
        Type.String({
          description: 'The Card Holder Presence type of the POS.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      eligible_whitelist_id: Type.Optional(
        Type.Integer({
          description: 'The whitelist id for this action or null.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
      point_mutation: Type.Optional(PointMutationSchema),
      blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
      additional_authentication_status: Type.Optional(
        Type.String({
          description:
            'The status of the additional authentication performed (3ds) by the user for this transaction.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      pin_status: Type.Optional(
        Type.String({
          description: 'Status checking the provided PIN.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
      merchant_category_code: Type.Optional(
        Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
      ),
      company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
    }),
    RequestInquirySchema: Type.Object({
      amount_inquired: Type.Optional(AmountSchema),
      counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
      description: Type.Optional(
        Type.String({
          description: 'The description of the inquiry.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      attachment: Type.Optional(
        Type.Array(BunqIdSchema, {
          description: 'The attachments attached to the payment.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      merchant_reference: Type.Optional(
        Type.String({
          description:
            "The client's custom reference that was attached to the request and the mutation.",
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      minimum_age: Type.Optional(
        Type.Integer({
          description: 'The minimum age the user accepting the RequestInquiry must have.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      require_address: Type.Optional(
        Type.String({
          description: 'Whether or not an address must be provided on accept.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      want_tip: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_lower: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_amount_higher: Type.Optional(
        Type.Boolean({
          description:
            '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      allow_bunqme: Type.Boolean({
        description: 'Whether or not sending a bunq.me request is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
      redirect_url: Type.Optional(
        Type.String({
          description:
            'The URL which the user is sent to after accepting or rejecting the Request.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      id: Type.Optional(
        Type.Integer({
          description: 'The id of the created RequestInquiry.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      created: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's creation.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      updated: Type.Optional(
        Type.String({
          description: "The timestamp of the payment request's last update.",
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_responded: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request was responded to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      time_expiry: Type.Optional(
        Type.String({
          description: 'The timestamp of when the payment request expired.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      monetary_account_id: Type.Optional(
        Type.Integer({
          description: 'The id of the monetary account the request response applies to.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      amount_responded: Type.Optional(AmountSchema),
      user_alias_created: Type.Optional(LabelUserSchema),
      user_alias_revoked: Type.Optional(LabelUserSchema),
      batch_id: Type.Optional(
        Type.Integer({
          description: 'The id of the batch if the request was part of a batch.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      scheduled_id: Type.Optional(
        Type.Integer({
          description: 'The id of the scheduled job if the request was scheduled.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      bunqme_share_url: Type.Optional(
        Type.String({
          description: 'The url that points to the bunq.me request.',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      address_shipping: Type.Optional(AddressSchema),
      address_billing: Type.Optional(AddressSchema),
      geolocation: Type.Optional(GeolocationSchema),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    RequestInquiryBatchSchema: Type.Object({
      request_inquiries: Type.Optional(
        Type.Array(Type.Ref('RequestInquirySchema'), {
          description: 'The list of requests that were made.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
      status: Type.Optional(
        Type.String({
          description: 'The status of the request.',
          readOnly: false,
          writeOnly: true,
        }),
      ),
      total_amount_inquired: Type.Optional(AmountSchema),
      event_id: Type.Optional(
        Type.Integer({
          description:
            "The ID of the associated event if the request batch was made using 'split the bill'.",
          readOnly: false,
          writeOnly: true,
        }),
      ),
      reference_split_the_bill: Type.Optional(
        Type.Ref('RequestReferenceSplitTheBillAnchorObjectSchema', {
          description:
            'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
          readOnly: true,
          writeOnly: false,
        }),
      ),
    }),
    EventObjectSchema: Type.Object({
      BunqMeTab: Type.Optional(BunqMeTabSchema),
      BunqMeTabResultResponse: Type.Optional(BunqMeTabResultResponseSchema),
      BunqMeFundraiserResult: Type.Optional(BunqMeFundraiserResultSchema),
      Card: Type.Optional(CardSchema),
      CardDebit: Type.Optional(CardDebitSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      FeatureAnnouncement: Type.Optional(FeatureAnnouncementSchema),
      IdealMerchantTransaction: Type.Optional(IdealMerchantTransactionSchema),
      Invoice: Type.Optional(InvoiceSchema),
      ScheduledPayment: Type.Optional(SchedulePaymentSchema),
      ScheduledPaymentBatch: Type.Optional(SchedulePaymentBatchSchema),
      ScheduledInstance: Type.Optional(ScheduleInstanceSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      BankSwitchServiceNetherlandsIncomingPayment: Type.Optional(
        BankSwitchServiceNetherlandsIncomingPaymentSchema,
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestInquiryBatch: Type.Optional(
        Type.Ref('RequestInquiryBatchSchema', {
          description: '',
          readOnly: true,
          writeOnly: false,
        }),
      ),
      RequestInquiry: Type.Optional(
        Type.Ref('RequestInquirySchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ShareInviteBankInquiry: Type.Optional(ShareInviteMonetaryAccountInquirySchema),
      ShareInviteBankResponse: Type.Optional(ShareInviteMonetaryAccountResponseSchema),
      SofortMerchantTransaction: Type.Optional(SofortMerchantTransactionSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
    }),
    RequestReferenceSplitTheBillAnchorObjectSchema: Type.Object({
      BillingInvoice: Type.Optional(InvoiceSchema),
      DraftPayment: Type.Optional(DraftPaymentSchema),
      MasterCardAction: Type.Optional(
        Type.Ref('MasterCardActionSchema', { description: '', readOnly: true, writeOnly: false }),
      ),
      Payment: Type.Optional(PaymentSchema),
      PaymentBatch: Type.Optional(PaymentBatchSchema),
      RequestResponse: Type.Optional(RequestResponseSchema),
      ScheduleInstance: Type.Optional(ScheduleInstanceSchema),
      WhitelistResult: Type.Optional(WhitelistResultSchema),
      TransferwisePayment: Type.Optional(TransferwiseTransferSchema),
      CurrencyConversion: Type.Optional(CurrencyConversionSchema),
    }),
  },
  'RequestReferenceSplitTheBillAnchorObjectSchema',
  { ref: 'RequestReferenceSplitTheBillAnchorObject' },
)

export type RequestReferenceSplitTheBillAnchorObject = Static<
  typeof RequestReferenceSplitTheBillAnchorObjectSchema
>

export const EventListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    action: Type.Optional(
      Type.String({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.String({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(EventObjectSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'EventListing' },
)

export type EventListing = Static<typeof EventListingSchema>

export const EventReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    action: Type.Optional(
      Type.String({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.String({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(EventObjectSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'EventRead' },
)

export type EventRead = Static<typeof EventReadSchema>

export const ExportAnnualOverviewSchema = Type.Object(
  {
    year: Type.Integer({
      description: 'The year for which the overview is.',
      readOnly: false,
      writeOnly: false,
    }),
  },
  { ref: 'ExportAnnualOverview' },
)

export type ExportAnnualOverview = Static<typeof ExportAnnualOverviewSchema>

export const ExportAnnualOverviewContentListingSchema = Type.Object(
  {},
  { ref: 'ExportAnnualOverviewContentListing' },
)

export type ExportAnnualOverviewContentListing = Static<
  typeof ExportAnnualOverviewContentListingSchema
>

export const ExportAnnualOverviewCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the annual overview as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportAnnualOverviewCreate' },
)

export type ExportAnnualOverviewCreate = Static<typeof ExportAnnualOverviewCreateSchema>

export const ExportAnnualOverviewDeleteSchema = Type.Object(
  {},
  { ref: 'ExportAnnualOverviewDelete' },
)

export type ExportAnnualOverviewDelete = Static<typeof ExportAnnualOverviewDeleteSchema>

export const ExportAnnualOverviewListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the annual overview as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the annual overview 's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the annual overview 's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description: 'The year for which the overview is.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias_user: Type.Optional(LabelUserSchema),
  },
  { ref: 'ExportAnnualOverviewListing' },
)

export type ExportAnnualOverviewListing = Static<typeof ExportAnnualOverviewListingSchema>

export const ExportAnnualOverviewReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the annual overview as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the annual overview 's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the annual overview 's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description: 'The year for which the overview is.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias_user: Type.Optional(LabelUserSchema),
  },
  { ref: 'ExportAnnualOverviewRead' },
)

export type ExportAnnualOverviewRead = Static<typeof ExportAnnualOverviewReadSchema>

export const ExportRibSchema = Type.Object({}, { ref: 'ExportRib' })

export type ExportRib = Static<typeof ExportRibSchema>

export const ExportRibContentListingSchema = Type.Object({}, { ref: 'ExportRibContentListing' })

export type ExportRibContentListing = Static<typeof ExportRibContentListingSchema>

export const ExportRibCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the rib as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportRibCreate' },
)

export type ExportRibCreate = Static<typeof ExportRibCreateSchema>

export const ExportRibDeleteSchema = Type.Object({}, { ref: 'ExportRibDelete' })

export type ExportRibDelete = Static<typeof ExportRibDeleteSchema>

export const ExportRibListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the rib as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the RIB's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the RIB's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportRibListing' },
)

export type ExportRibListing = Static<typeof ExportRibListingSchema>

export const ExportRibReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the rib as created on the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the RIB's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the RIB's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportRibRead' },
)

export type ExportRibRead = Static<typeof ExportRibReadSchema>

export const ExportStatementSchema = Type.Object(
  {
    statement_format: Type.String({
      description: 'The format type of statement. Allowed values: MT940, CSV, PDF.',
      readOnly: false,
      writeOnly: false,
    }),
    date_start: Type.String({
      description: 'The start date for making statements.',
      readOnly: false,
      writeOnly: false,
    }),
    date_end: Type.String({
      description: 'The end date for making statements.',
      readOnly: false,
      writeOnly: false,
    }),
    regional_format: Type.Optional(
      Type.String({
        description:
          'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    include_attachment: Type.Optional(
      Type.Boolean({
        description:
          'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'ExportStatement' },
)

export type ExportStatement = Static<typeof ExportStatementSchema>

export const ExportStatementCardContentListingSchema = Type.Object(
  {},
  { ref: 'ExportStatementCardContentListing' },
)

export type ExportStatementCardContentListing = Static<
  typeof ExportStatementCardContentListingSchema
>

export const ExportStatementCardCsvSchema = Type.Object(
  {
    date_start: Type.String({
      description: 'The start date for making statements.',
      readOnly: false,
      writeOnly: false,
    }),
    date_end: Type.String({
      description: 'The end date for making statements.',
      readOnly: false,
      writeOnly: false,
    }),
    regional_format: Type.String({
      description:
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      readOnly: false,
      writeOnly: false,
    }),
  },
  { ref: 'ExportStatementCardCsv' },
)

export type ExportStatementCardCsv = Static<typeof ExportStatementCardCsvSchema>

export const ExportStatementCardCsvCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ExportStatementCardCsvCreate' },
)

export type ExportStatementCardCsvCreate = Static<typeof ExportStatementCardCsvCreateSchema>

export const ExportStatementCardCsvDeleteSchema = Type.Object(
  {},
  { ref: 'ExportStatementCardCsvDelete' },
)

export type ExportStatementCardCsvDelete = Static<typeof ExportStatementCardCsvDeleteSchema>

export const ExportStatementCardCsvListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    regional_format: Type.Optional(
      Type.String({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportStatementCardCsvListing' },
)

export type ExportStatementCardCsvListing = Static<typeof ExportStatementCardCsvListingSchema>

export const ExportStatementCardCsvReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    regional_format: Type.Optional(
      Type.String({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportStatementCardCsvRead' },
)

export type ExportStatementCardCsvRead = Static<typeof ExportStatementCardCsvReadSchema>

export const ExportStatementCardListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    regional_format: Type.Optional(
      Type.String({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportStatementCardListing' },
)

export type ExportStatementCardListing = Static<typeof ExportStatementCardListingSchema>

export const ExportStatementCardPdfSchema = Type.Object(
  {
    date_start: Type.String({
      description: 'The start date for making statements.',
      readOnly: false,
      writeOnly: false,
    }),
    date_end: Type.String({
      description: 'The end date for making statements.',
      readOnly: false,
      writeOnly: false,
    }),
  },
  { ref: 'ExportStatementCardPdf' },
)

export type ExportStatementCardPdf = Static<typeof ExportStatementCardPdfSchema>

export const ExportStatementCardPdfCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ExportStatementCardPdfCreate' },
)

export type ExportStatementCardPdfCreate = Static<typeof ExportStatementCardPdfCreateSchema>

export const ExportStatementCardPdfDeleteSchema = Type.Object(
  {},
  { ref: 'ExportStatementCardPdfDelete' },
)

export type ExportStatementCardPdfDelete = Static<typeof ExportStatementCardPdfDeleteSchema>

export const ExportStatementCardPdfListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportStatementCardPdfListing' },
)

export type ExportStatementCardPdfListing = Static<typeof ExportStatementCardPdfListingSchema>

export const ExportStatementCardPdfReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportStatementCardPdfRead' },
)

export type ExportStatementCardPdfRead = Static<typeof ExportStatementCardPdfReadSchema>

export const ExportStatementCardReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    regional_format: Type.Optional(
      Type.String({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The card for which this statement was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ExportStatementCardRead' },
)

export type ExportStatementCardRead = Static<typeof ExportStatementCardReadSchema>

export const ExportStatementContentListingSchema = Type.Object(
  {},
  { ref: 'ExportStatementContentListing' },
)

export type ExportStatementContentListing = Static<typeof ExportStatementContentListingSchema>

export const ExportStatementCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ExportStatementCreate' },
)

export type ExportStatementCreate = Static<typeof ExportStatementCreateSchema>

export const ExportStatementDeleteSchema = Type.Object({}, { ref: 'ExportStatementDelete' })

export type ExportStatementDelete = Static<typeof ExportStatementDeleteSchema>

export const ExportStatementListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    statement_number: Type.Optional(
      Type.Integer({
        description: 'MT940 Statement number. Unique per monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    statement_format: Type.Optional(
      Type.String({ description: 'The format of statement.', readOnly: true, writeOnly: false }),
    ),
    regional_format: Type.Optional(
      Type.String({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'ExportStatementListing' },
)

export type ExportStatementListing = Static<typeof ExportStatementListingSchema>

export const ExportStatementPaymentSchema = Type.Object({}, { ref: 'ExportStatementPayment' })

export type ExportStatementPayment = Static<typeof ExportStatementPaymentSchema>

export const ExportStatementPaymentContentListingSchema = Type.Object(
  {},
  { ref: 'ExportStatementPaymentContentListing' },
)

export type ExportStatementPaymentContentListing = Static<
  typeof ExportStatementPaymentContentListingSchema
>

export const ExportStatementPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ExportStatementPaymentCreate' },
)

export type ExportStatementPaymentCreate = Static<typeof ExportStatementPaymentCreateSchema>

export const ExportStatementPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the single payment statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'ExportStatementPaymentRead' },
)

export type ExportStatementPaymentRead = Static<typeof ExportStatementPaymentReadSchema>

export const ExportStatementReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the customer statement model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the statement model's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_start: Type.Optional(
      Type.String({
        description: 'The date from when this statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    date_end: Type.Optional(
      Type.String({
        description: 'The date until which statement shows transactions.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
    ),
    statement_number: Type.Optional(
      Type.Integer({
        description: 'MT940 Statement number. Unique per monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    statement_format: Type.Optional(
      Type.String({ description: 'The format of statement.', readOnly: true, writeOnly: false }),
    ),
    regional_format: Type.Optional(
      Type.String({
        description: 'The regional format of a CSV statement.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias_monetary_account: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'ExportStatementRead' },
)

export type ExportStatementRead = Static<typeof ExportStatementReadSchema>

export const FeatureAnnouncementReadSchema = Type.Object(
  {
    avatar: Type.Optional(AvatarSchema),
    title: Type.Optional(
      Type.String({
        description: 'The event overview title of the feature display',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_title: Type.Optional(
      Type.String({
        description: 'The event overview subtitle of the feature display',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the feature announcement so apps can override with their own stuff if desired',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'FeatureAnnouncementRead' },
)

export type FeatureAnnouncementRead = Static<typeof FeatureAnnouncementReadSchema>

export const HealthCheckResultEntrySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'The type of HealthCheckResultEntry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the HealthCheckResultEntry',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'HealthCheckResultEntry' },
)

export type HealthCheckResultEntry = Static<typeof HealthCheckResultEntrySchema>

export const HealthCheckResultSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The result status of the health check.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    allEntry: Type.Optional(
      Type.Array(HealthCheckResultEntrySchema, {
        description: 'The entries on which the current status is based.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'HealthCheckResult' },
)

export type HealthCheckResult = Static<typeof HealthCheckResultSchema>

export const HealthCheckListingSchema = Type.Object(
  { HealthResult: Type.Optional(HealthCheckResultSchema) },
  { ref: 'HealthCheckListing' },
)

export type HealthCheckListing = Static<typeof HealthCheckListingSchema>

export const IdealMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'IdealMerchantTransactionCreate' },
)

export type IdealMerchantTransactionCreate = Static<typeof IdealMerchantTransactionCreateSchema>

export const IdealMerchantTransactionListingSchema = Type.Object(
  {
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this ideal merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount_guaranteed: Type.Optional(AmountSchema),
    amount_requested: Type.Optional(AmountSchema),
    expiration: Type.Optional(
      Type.String({
        description: 'When the transaction will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    issuer: Type.Optional(
      Type.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_name: Type.Optional(
      Type.String({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: Type.Optional(
      Type.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
    ),
    purchase_identifier: Type.Optional(
      Type.String({
        description: "The 'purchase ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_timestamp: Type.Optional(
      Type.String({
        description: 'When the status was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transaction_identifier: Type.Optional(
      Type.String({
        description: "The 'transaction ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'IdealMerchantTransactionListing' },
)

export type IdealMerchantTransactionListing = Static<typeof IdealMerchantTransactionListingSchema>

export const IdealMerchantTransactionReadSchema = Type.Object(
  {
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this ideal merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount_guaranteed: Type.Optional(AmountSchema),
    amount_requested: Type.Optional(AmountSchema),
    expiration: Type.Optional(
      Type.String({
        description: 'When the transaction will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    issuer: Type.Optional(
      Type.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_name: Type.Optional(
      Type.String({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: Type.Optional(
      Type.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
    ),
    purchase_identifier: Type.Optional(
      Type.String({
        description: "The 'purchase ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_timestamp: Type.Optional(
      Type.String({
        description: 'When the status was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transaction_identifier: Type.Optional(
      Type.String({
        description: "The 'transaction ID' of the iDEAL transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'IdealMerchantTransactionRead' },
)

export type IdealMerchantTransactionRead = Static<typeof IdealMerchantTransactionReadSchema>

export const InsightEventListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the event.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the event's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the event's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    action: Type.Optional(
      Type.String({
        description: 'The performed action. Can be: CREATE or UPDATE.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.String({
        description: 'The id of the user the event applied to (if it was a user event).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.String({
        description:
          'The id of the monetary account the event applied to (if it was a monetary account event).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(EventObjectSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InsightEventListing' },
)

export type InsightEventListing = Static<typeof InsightEventListingSchema>

export const InsightListingSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'The category.', readOnly: true, writeOnly: false }),
    ),
    category_translated: Type.Optional(
      Type.String({ description: 'The translated category.', readOnly: true, writeOnly: false }),
    ),
    category_color: Type.Optional(
      Type.String({ description: 'The color of the category.', readOnly: true, writeOnly: false }),
    ),
    category_icon: Type.Optional(
      Type.String({ description: 'The icon of the category.', readOnly: true, writeOnly: false }),
    ),
    amount_total: Type.Optional(AmountSchema),
    number_of_transactions: Type.Optional(
      Type.Integer({
        description: 'The number of the transactions in the category.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InsightListing' },
)

export type InsightListing = Static<typeof InsightListingSchema>

export const InsightPreferenceDateListingSchema = Type.Object(
  {
    day_of_month: Type.Optional(
      Type.Integer({
        description: 'The day of month at which budgeting/insights should start.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InsightPreferenceDateListing' },
)

export type InsightPreferenceDateListing = Static<typeof InsightPreferenceDateListingSchema>

export const InstallationSchema = Type.Object(
  {
    client_public_key: Type.String({
      description:
        'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'Installation' },
)

export type Installation = Static<typeof InstallationSchema>

export const InstallationTokenSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the Token.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the Token's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the Token's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InstallationToken' },
)

export type InstallationToken = Static<typeof InstallationTokenSchema>

export const InstallationServerPublicKeySchema = Type.Object(
  {
    server_public_key: Type.Optional(
      Type.String({
        description:
          'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InstallationServerPublicKey' },
)

export type InstallationServerPublicKey = Static<typeof InstallationServerPublicKeySchema>

export const InstallationCreateSchema = Type.Object(
  {
    Id: Type.Optional(BunqIdSchema),
    Token: Type.Optional(InstallationTokenSchema),
    ServerPublicKey: Type.Optional(InstallationServerPublicKeySchema),
  },
  { ref: 'InstallationCreate' },
)

export type InstallationCreate = Static<typeof InstallationCreateSchema>

export const InstallationListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InstallationListing' },
)

export type InstallationListing = Static<typeof InstallationListingSchema>

export const InstallationReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description:
          "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InstallationRead' },
)

export type InstallationRead = Static<typeof InstallationReadSchema>

export const InstallationServerPublicKeyListingSchema = Type.Object(
  {
    server_public_key: Type.Optional(
      Type.String({
        description: "The server's public key for this Installation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InstallationServerPublicKeyListing' },
)

export type InstallationServerPublicKeyListing = Static<
  typeof InstallationServerPublicKeyListingSchema
>

export const InvoiceByUserListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invoice_date: Type.Optional(
      Type.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
    ),
    group: Type.Optional(
      Type.Array(InvoiceItemGroupSchema, {
        description: 'The invoice item groups.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_vat_inclusive: Type.Optional(AmountSchema),
    total_vat_exclusive: Type.Optional(AmountSchema),
    total_vat: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    address: Type.Optional(AddressSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_address: Type.Optional(AddressSchema),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InvoiceByUserListing' },
)

export type InvoiceByUserListing = Static<typeof InvoiceByUserListingSchema>

export const InvoiceByUserReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invoice_date: Type.Optional(
      Type.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
    ),
    group: Type.Optional(
      Type.Array(InvoiceItemGroupSchema, {
        description: 'The invoice item groups.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_vat_inclusive: Type.Optional(AmountSchema),
    total_vat_exclusive: Type.Optional(AmountSchema),
    total_vat: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    address: Type.Optional(AddressSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_address: Type.Optional(AddressSchema),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InvoiceByUserRead' },
)

export type InvoiceByUserRead = Static<typeof InvoiceByUserReadSchema>

export const InvoiceExportPdfSchema = Type.Object({}, { ref: 'InvoiceExportPdf' })

export type InvoiceExportPdf = Static<typeof InvoiceExportPdfSchema>

export const InvoiceExportPdfContentListingSchema = Type.Object(
  {},
  { ref: 'InvoiceExportPdfContentListing' },
)

export type InvoiceExportPdfContentListing = Static<typeof InvoiceExportPdfContentListingSchema>

export const InvoiceExportPdfCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'InvoiceExportPdfCreate' },
)

export type InvoiceExportPdfCreate = Static<typeof InvoiceExportPdfCreateSchema>

export const InvoiceExportPdfDeleteSchema = Type.Object({}, { ref: 'InvoiceExportPdfDelete' })

export type InvoiceExportPdfDelete = Static<typeof InvoiceExportPdfDeleteSchema>

export const InvoiceExportPdfReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice export model.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice export's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice export's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the invoice export.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InvoiceExportPdfRead' },
)

export type InvoiceExportPdfRead = Static<typeof InvoiceExportPdfReadSchema>

export const InvoiceExportPdfUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'InvoiceExportPdfUpdate' },
)

export type InvoiceExportPdfUpdate = Static<typeof InvoiceExportPdfUpdateSchema>

export const InvoiceListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invoice_date: Type.Optional(
      Type.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
    ),
    category: Type.Optional(
      Type.String({
        description: 'The category to display to the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    group: Type.Optional(
      Type.Array(InvoiceItemGroupSchema, {
        description: 'The invoice item groups.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_vat_inclusive: Type.Optional(AmountSchema),
    total_vat_exclusive: Type.Optional(AmountSchema),
    total_vat: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    address: Type.Optional(AddressSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_address: Type.Optional(AddressSchema),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InvoiceListing' },
)

export type InvoiceListing = Static<typeof InvoiceListingSchema>

export const InvoiceReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the invoice object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the invoice object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    invoice_date: Type.Optional(
      Type.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
    ),
    invoice_number: Type.Optional(
      Type.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
    ),
    category: Type.Optional(
      Type.String({
        description: 'The category to display to the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    group: Type.Optional(
      Type.Array(InvoiceItemGroupSchema, {
        description: 'The invoice item groups.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_vat_inclusive: Type.Optional(AmountSchema),
    total_vat_exclusive: Type.Optional(AmountSchema),
    total_vat: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    address: Type.Optional(AddressSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_address: Type.Optional(AddressSchema),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    vat_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'InvoiceRead' },
)

export type InvoiceRead = Static<typeof InvoiceReadSchema>

export const MasterCardActionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MastercardAction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this action links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The id of the card this action links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_local: Type.Optional(AmountSchema),
    amount_converted: Type.Optional(AmountSchema),
    amount_billing: Type.Optional(AmountSchema),
    amount_original_local: Type.Optional(AmountSchema),
    amount_original_billing: Type.Optional(AmountSchema),
    amount_fee: Type.Optional(AmountSchema),
    card_authorisation_id_response: Type.Optional(
      Type.String({
        description:
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision: Type.Optional(
      Type.String({
        description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_status: Type.Optional(
      Type.String({
        description:
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_description: Type.Optional(
      Type.String({
        description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_description_translated: Type.Optional(
      Type.String({
        description:
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_together_url: Type.Optional(
      Type.String({
        description:
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    authorisation_status: Type.Optional(
      Type.String({
        description: 'The status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    authorisation_type: Type.Optional(
      Type.String({
        description: 'The type of transaction that was delivered using the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pan_entry_mode_user: Type.Optional(
      Type.String({
        description:
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    settlement_status: Type.Optional(
      Type.String({
        description: 'The setlement status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    clearing_status: Type.Optional(
      Type.String({
        description:
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    maturity_date: Type.Optional(
      Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
    ),
    city: Type.Optional(
      Type.String({
        description: 'The city where the message originates from as announced by the terminal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    label_card: Type.Optional(LabelCardSchema),
    merchant_id: Type.Optional(
      Type.String({
        description: 'The identification string of the merchant.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    token_status: Type.Optional(
      Type.String({
        description: 'If this is a tokenisation action, this shows the status of the token.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reservation_expiry_time: Type.Optional(
      Type.String({
        description: 'If this is a reservation, the moment the reservation will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    clearing_expiry_time: Type.Optional(
      Type.String({
        description:
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    applied_limit: Type.Optional(
      Type.String({
        description:
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    secure_code_id: Type.Optional(
      Type.Integer({
        description: 'The secure code id for this mastercard action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    wallet_provider_id: Type.Optional(
      Type.String({
        description:
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_tokenization_event: Type.Optional(EventSchema),
    all_mastercard_action_refund: Type.Optional(
      Type.Array(MasterCardActionRefundSchema, {
        description: 'A reference to the Refunds if they exist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pos_card_presence: Type.Optional(
      Type.String({
        description: 'The Card Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pos_card_holder_presence: Type.Optional(
      Type.String({
        description: 'The Card Holder Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    eligible_whitelist_id: Type.Optional(
      Type.Integer({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
    point_mutation: Type.Optional(PointMutationSchema),
    blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
    blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
    additional_authentication_status: Type.Optional(
      Type.String({
        description:
          'The status of the additional authentication performed (3ds) by the user for this transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pin_status: Type.Optional(
      Type.String({
        description: 'Status checking the provided PIN.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
    merchant_category_code: Type.Optional(
      Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
    ),
    company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
  },
  { ref: 'MasterCardActionListing' },
)

export type MasterCardActionListing = Static<typeof MasterCardActionListingSchema>

export const MasterCardActionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MastercardAction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this action links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description: 'The id of the card this action links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_local: Type.Optional(AmountSchema),
    amount_converted: Type.Optional(AmountSchema),
    amount_billing: Type.Optional(AmountSchema),
    amount_original_local: Type.Optional(AmountSchema),
    amount_original_billing: Type.Optional(AmountSchema),
    amount_fee: Type.Optional(AmountSchema),
    card_authorisation_id_response: Type.Optional(
      Type.String({
        description:
          'The response code by which authorised transaction can be identified as authorised by bunq.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision: Type.Optional(
      Type.String({
        description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_status: Type.Optional(
      Type.String({
        description:
          'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_description: Type.Optional(
      Type.String({
        description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_description_translated: Type.Optional(
      Type.String({
        description:
          "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_together_url: Type.Optional(
      Type.String({
        description:
          'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description for this transaction to display.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    authorisation_status: Type.Optional(
      Type.String({
        description: 'The status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    authorisation_type: Type.Optional(
      Type.String({
        description: 'The type of transaction that was delivered using the card.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pan_entry_mode_user: Type.Optional(
      Type.String({
        description:
          "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    settlement_status: Type.Optional(
      Type.String({
        description: 'The setlement status in the authorisation process.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    clearing_status: Type.Optional(
      Type.String({
        description:
          "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    maturity_date: Type.Optional(
      Type.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
    ),
    city: Type.Optional(
      Type.String({
        description: 'The city where the message originates from as announced by the terminal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    label_card: Type.Optional(LabelCardSchema),
    merchant_id: Type.Optional(
      Type.String({
        description: 'The identification string of the merchant.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    token_status: Type.Optional(
      Type.String({
        description: 'If this is a tokenisation action, this shows the status of the token.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reservation_expiry_time: Type.Optional(
      Type.String({
        description: 'If this is a reservation, the moment the reservation will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    clearing_expiry_time: Type.Optional(
      Type.String({
        description:
          'The time when the processing of the clearing is expired, refunding the authorisation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    applied_limit: Type.Optional(
      Type.String({
        description:
          'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    secure_code_id: Type.Optional(
      Type.Integer({
        description: 'The secure code id for this mastercard action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    wallet_provider_id: Type.Optional(
      Type.String({
        description:
          'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_tokenization_event: Type.Optional(EventSchema),
    all_mastercard_action_refund: Type.Optional(
      Type.Array(MasterCardActionRefundSchema, {
        description: 'A reference to the Refunds if they exist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pos_card_presence: Type.Optional(
      Type.String({
        description: 'The Card Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pos_card_holder_presence: Type.Optional(
      Type.String({
        description: 'The Card Holder Presence type of the POS.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    eligible_whitelist_id: Type.Optional(
      Type.Integer({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    cashback_payout_item: Type.Optional(CashbackPayoutItemSchema),
    point_mutation: Type.Optional(PointMutationSchema),
    blacklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
    blocklist: Type.Optional(UserBlocklistMasterCardMerchantSchema),
    additional_authentication_status: Type.Optional(
      Type.String({
        description:
          'The status of the additional authentication performed (3ds) by the user for this transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pin_status: Type.Optional(
      Type.String({
        description: 'Status checking the provided PIN.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mastercard_action_report: Type.Optional(MasterCardActionReportSchema),
    merchant_category_code: Type.Optional(
      Type.String({ description: 'The MCC provided.', readOnly: true, writeOnly: false }),
    ),
    company_employee_card_receipt: Type.Optional(CompanyEmployeeCardReceiptSchema),
  },
  { ref: 'MasterCardActionRead' },
)

export type MasterCardActionRead = Static<typeof MasterCardActionReadSchema>

export const MasterCardIdentityCheckChallengeRequestUserSchema = Type.Object(
  {
    status: Type.String({
      description:
        'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
      readOnly: false,
      writeOnly: false,
    }),
  },
  { ref: 'MasterCardIdentityCheckChallengeRequestUser' },
)

export type MasterCardIdentityCheckChallengeRequestUser = Static<
  typeof MasterCardIdentityCheckChallengeRequestUserSchema
>

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({ description: 'The transaction amount.', readOnly: true, writeOnly: false }),
    ),
    expiry_time: Type.Optional(
      Type.String({
        description: 'When the identity check expires.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the purchase. NULL if no description is given.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_description: Type.Optional(
      Type.String({
        description: 'Textual explanation of the decision.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    decision_description_translated: Type.Optional(
      Type.String({
        description: "Textual explanation of the decision in user's language.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    url_merchant_app: Type.Optional(
      Type.String({
        description:
          'The return url for the merchant app after the challenge is accepted or rejected.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    event_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the latest event for the identity check.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    card_id: Type.Optional(
      Type.Integer({
        description:
          'The ID of the card used for the authentication request of the identity check.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MasterCardIdentityCheckChallengeRequestUserRead' },
)

export type MasterCardIdentityCheckChallengeRequestUserRead = Static<
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema
>

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MasterCardIdentityCheckChallengeRequestUserUpdate' },
)

export type MasterCardIdentityCheckChallengeRequestUserUpdate = Static<
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema
>

export const MasterCardPaymentListingSchema = Type.Object({}, { ref: 'MasterCardPaymentListing' })

export type MasterCardPaymentListing = Static<typeof MasterCardPaymentListingSchema>

export const MonetaryAccountBankCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountBankCreate' },
)

export type MonetaryAccountBankCreate = Static<typeof MonetaryAccountBankCreateSchema>

export const MonetaryAccountBankListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountBank's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountBank's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountBank's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountBankListing' },
)

export type MonetaryAccountBankListing = Static<typeof MonetaryAccountBankListingSchema>

export const MonetaryAccountBankReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountBank's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountBank's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountBank's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountBank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountBankRead' },
)

export type MonetaryAccountBankRead = Static<typeof MonetaryAccountBankReadSchema>

export const MonetaryAccountBankUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountBankUpdate' },
)

export type MonetaryAccountBankUpdate = Static<typeof MonetaryAccountBankUpdateSchema>

export const MonetaryAccountCardListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountCard's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountCard's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    balance_real: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountCard's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountCardListing' },
)

export type MonetaryAccountCardListing = Static<typeof MonetaryAccountCardListingSchema>

export const MonetaryAccountCardReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountCard's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountCard's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    balance_real: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountCard's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountCard.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountCardRead' },
)

export type MonetaryAccountCardRead = Static<typeof MonetaryAccountCardReadSchema>

export const MonetaryAccountCardUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountCardUpdate' },
)

export type MonetaryAccountCardUpdate = Static<typeof MonetaryAccountCardUpdateSchema>

export const MonetaryAccountExternalCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountExternalCreate' },
)

export type MonetaryAccountExternalCreate = Static<typeof MonetaryAccountExternalCreateSchema>

export const MonetaryAccountExternalListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternal's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternal's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountExternal's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    service: Type.Optional(
      Type.String({
        description: 'The external service the Monetary Account is connected with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    open_banking_account: Type.Optional(OpenBankingAccountSchema),
  },
  { ref: 'MonetaryAccountExternalListing' },
)

export type MonetaryAccountExternalListing = Static<typeof MonetaryAccountExternalListingSchema>

export const MonetaryAccountExternalReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternal's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternal's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountExternal's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountExternal.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    service: Type.Optional(
      Type.String({
        description: 'The external service the Monetary Account is connected with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    open_banking_account: Type.Optional(OpenBankingAccountSchema),
  },
  { ref: 'MonetaryAccountExternalRead' },
)

export type MonetaryAccountExternalRead = Static<typeof MonetaryAccountExternalReadSchema>

export const MonetaryAccountExternalSavingsCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountExternalSavingsCreate' },
)

export type MonetaryAccountExternalSavingsCreate = Static<
  typeof MonetaryAccountExternalSavingsCreateSchema
>

export const MonetaryAccountExternalSavingsListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountExternalSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    savings_goal: Type.Optional(AmountSchema),
    savings_goal_progress: Type.Optional(
      Type.Integer({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_payment_remaining: Type.Optional(
      Type.String({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountExternalSavingsListing' },
)

export type MonetaryAccountExternalSavingsListing = Static<
  typeof MonetaryAccountExternalSavingsListingSchema
>

export const MonetaryAccountExternalSavingsReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternalSavings's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountExternalSavings's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountExternalSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The legal name of the user / company using this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    savings_goal: Type.Optional(AmountSchema),
    savings_goal_progress: Type.Optional(
      Type.Integer({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_payment_remaining: Type.Optional(
      Type.String({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountExternalSavingsRead' },
)

export type MonetaryAccountExternalSavingsRead = Static<
  typeof MonetaryAccountExternalSavingsReadSchema
>

export const MonetaryAccountExternalSavingsUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountExternalSavingsUpdate' },
)

export type MonetaryAccountExternalSavingsUpdate = Static<
  typeof MonetaryAccountExternalSavingsUpdateSchema
>

export const MonetaryAccountExternalUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountExternalUpdate' },
)

export type MonetaryAccountExternalUpdate = Static<typeof MonetaryAccountExternalUpdateSchema>

export const MonetaryAccountJointCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountJointCreate' },
)

export type MonetaryAccountJointCreate = Static<typeof MonetaryAccountJointCreateSchema>

export const MonetaryAccountJointListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountJoint's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountJoint's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountJoint's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountJointListing' },
)

export type MonetaryAccountJointListing = Static<typeof MonetaryAccountJointListingSchema>

export const MonetaryAccountJointReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountJoint's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountJoint's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    overdraft_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountJoint's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountJoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountJointRead' },
)

export type MonetaryAccountJointRead = Static<typeof MonetaryAccountJointReadSchema>

export const MonetaryAccountJointUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountJointUpdate' },
)

export type MonetaryAccountJointUpdate = Static<typeof MonetaryAccountJointUpdateSchema>

export const MonetaryAccountListingSchema = Type.Object(
  {
    MonetaryAccountLight: Type.Optional(MonetaryAccountLightSchema),
    MonetaryAccountBank: Type.Optional(MonetaryAccountBankSchema),
    MonetaryAccountExternal: Type.Optional(MonetaryAccountExternalSchema),
    MonetaryAccountInvestment: Type.Optional(MonetaryAccountInvestmentSchema),
    MonetaryAccountJoint: Type.Optional(MonetaryAccountJointSchema),
    MonetaryAccountSavings: Type.Optional(MonetaryAccountSavingsSchema),
    MonetaryAccountSwitchService: Type.Optional(MonetaryAccountSwitchServiceSchema),
    MonetaryAccountExternalSavings: Type.Optional(MonetaryAccountExternalSavingsSchema),
    MonetaryAccountCard: Type.Optional(MonetaryAccountCardSchema),
  },
  { ref: 'MonetaryAccountListing' },
)

export type MonetaryAccountListing = Static<typeof MonetaryAccountListingSchema>

export const MonetaryAccountReadSchema = Type.Object(
  {
    MonetaryAccountLight: Type.Optional(MonetaryAccountLightSchema),
    MonetaryAccountBank: Type.Optional(MonetaryAccountBankSchema),
    MonetaryAccountExternal: Type.Optional(MonetaryAccountExternalSchema),
    MonetaryAccountInvestment: Type.Optional(MonetaryAccountInvestmentSchema),
    MonetaryAccountJoint: Type.Optional(MonetaryAccountJointSchema),
    MonetaryAccountSavings: Type.Optional(MonetaryAccountSavingsSchema),
    MonetaryAccountSwitchService: Type.Optional(MonetaryAccountSwitchServiceSchema),
    MonetaryAccountExternalSavings: Type.Optional(MonetaryAccountExternalSavingsSchema),
    MonetaryAccountCard: Type.Optional(MonetaryAccountCardSchema),
  },
  { ref: 'MonetaryAccountRead' },
)

export type MonetaryAccountRead = Static<typeof MonetaryAccountReadSchema>

export const MonetaryAccountSavingsCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountSavingsCreate' },
)

export type MonetaryAccountSavingsCreate = Static<typeof MonetaryAccountSavingsCreateSchema>

export const MonetaryAccountSavingsListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountSavings's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountSavings's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    savings_goal: Type.Optional(AmountSchema),
    savings_goal_progress: Type.Optional(
      Type.Integer({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_payment_remaining: Type.Optional(
      Type.String({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountSavingsListing' },
)

export type MonetaryAccountSavingsListing = Static<typeof MonetaryAccountSavingsListingSchema>

export const MonetaryAccountSavingsReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountSavings's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the MonetaryAccountSavings's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    currency: Type.Optional(
      Type.String({
        description:
          'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit: Type.Optional(AmountSchema),
    balance: Type.Optional(AmountSchema),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The Aliases for the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The MonetaryAccountSavings's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    reason_description: Type.Optional(
      Type.String({
        description:
          'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_co_owner: Type.Optional(
      Type.Array(CoOwnerSchema, {
        description: 'The users the account will be joint with.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_id: Type.Optional(
      Type.Integer({
        description: 'The id of the User who owns the MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_profile: Type.Optional(MonetaryAccountProfileSchema),
    setting: Type.Optional(MonetaryAccountSettingSchema),
    savings_goal: Type.Optional(AmountSchema),
    savings_goal_progress: Type.Optional(
      Type.Integer({
        description:
          'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    number_of_payment_remaining: Type.Optional(
      Type.String({
        description: 'The number of payments that can be made from this savings account',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_auto_save_id: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The ids of the AutoSave.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'MonetaryAccountSavingsRead' },
)

export type MonetaryAccountSavingsRead = Static<typeof MonetaryAccountSavingsReadSchema>

export const MonetaryAccountSavingsUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'MonetaryAccountSavingsUpdate' },
)

export type MonetaryAccountSavingsUpdate = Static<typeof MonetaryAccountSavingsUpdateSchema>

export const NoteAttachmentAdyenCardTransactionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentAdyenCardTransaction' },
)

export type NoteAttachmentAdyenCardTransaction = Static<
  typeof NoteAttachmentAdyenCardTransactionSchema
>

export const NoteAttachmentAdyenCardTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentAdyenCardTransactionCreate' },
)

export type NoteAttachmentAdyenCardTransactionCreate = Static<
  typeof NoteAttachmentAdyenCardTransactionCreateSchema
>

export const NoteAttachmentAdyenCardTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentAdyenCardTransactionDelete' },
)

export type NoteAttachmentAdyenCardTransactionDelete = Static<
  typeof NoteAttachmentAdyenCardTransactionDeleteSchema
>

export const NoteAttachmentAdyenCardTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentAdyenCardTransactionListing' },
)

export type NoteAttachmentAdyenCardTransactionListing = Static<
  typeof NoteAttachmentAdyenCardTransactionListingSchema
>

export const NoteAttachmentAdyenCardTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentAdyenCardTransactionRead' },
)

export type NoteAttachmentAdyenCardTransactionRead = Static<
  typeof NoteAttachmentAdyenCardTransactionReadSchema
>

export const NoteAttachmentAdyenCardTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentAdyenCardTransactionUpdate' },
)

export type NoteAttachmentAdyenCardTransactionUpdate = Static<
  typeof NoteAttachmentAdyenCardTransactionUpdateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment' },
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPayment = Static<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate' },
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreate = Static<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete' },
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDelete = Static<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing' },
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListing = Static<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead' },
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentRead = Static<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate' },
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdate = Static<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteAttachmentBunqMeFundraiserResultSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentBunqMeFundraiserResult' },
)

export type NoteAttachmentBunqMeFundraiserResult = Static<
  typeof NoteAttachmentBunqMeFundraiserResultSchema
>

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentBunqMeFundraiserResultCreate' },
)

export type NoteAttachmentBunqMeFundraiserResultCreate = Static<
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema
>

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentBunqMeFundraiserResultDelete' },
)

export type NoteAttachmentBunqMeFundraiserResultDelete = Static<
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema
>

export const NoteAttachmentBunqMeFundraiserResultListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentBunqMeFundraiserResultListing' },
)

export type NoteAttachmentBunqMeFundraiserResultListing = Static<
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema
>

export const NoteAttachmentBunqMeFundraiserResultReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentBunqMeFundraiserResultRead' },
)

export type NoteAttachmentBunqMeFundraiserResultRead = Static<
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema
>

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentBunqMeFundraiserResultUpdate' },
)

export type NoteAttachmentBunqMeFundraiserResultUpdate = Static<
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema
>

export const NoteAttachmentDraftPaymentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentDraftPayment' },
)

export type NoteAttachmentDraftPayment = Static<typeof NoteAttachmentDraftPaymentSchema>

export const NoteAttachmentDraftPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentDraftPaymentCreate' },
)

export type NoteAttachmentDraftPaymentCreate = Static<typeof NoteAttachmentDraftPaymentCreateSchema>

export const NoteAttachmentDraftPaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentDraftPaymentDelete' },
)

export type NoteAttachmentDraftPaymentDelete = Static<typeof NoteAttachmentDraftPaymentDeleteSchema>

export const NoteAttachmentDraftPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentDraftPaymentListing' },
)

export type NoteAttachmentDraftPaymentListing = Static<
  typeof NoteAttachmentDraftPaymentListingSchema
>

export const NoteAttachmentDraftPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentDraftPaymentRead' },
)

export type NoteAttachmentDraftPaymentRead = Static<typeof NoteAttachmentDraftPaymentReadSchema>

export const NoteAttachmentDraftPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentDraftPaymentUpdate' },
)

export type NoteAttachmentDraftPaymentUpdate = Static<typeof NoteAttachmentDraftPaymentUpdateSchema>

export const NoteAttachmentIdealMerchantTransactionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentIdealMerchantTransaction' },
)

export type NoteAttachmentIdealMerchantTransaction = Static<
  typeof NoteAttachmentIdealMerchantTransactionSchema
>

export const NoteAttachmentIdealMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentIdealMerchantTransactionCreate' },
)

export type NoteAttachmentIdealMerchantTransactionCreate = Static<
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema
>

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentIdealMerchantTransactionDelete' },
)

export type NoteAttachmentIdealMerchantTransactionDelete = Static<
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema
>

export const NoteAttachmentIdealMerchantTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentIdealMerchantTransactionListing' },
)

export type NoteAttachmentIdealMerchantTransactionListing = Static<
  typeof NoteAttachmentIdealMerchantTransactionListingSchema
>

export const NoteAttachmentIdealMerchantTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentIdealMerchantTransactionRead' },
)

export type NoteAttachmentIdealMerchantTransactionRead = Static<
  typeof NoteAttachmentIdealMerchantTransactionReadSchema
>

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentIdealMerchantTransactionUpdate' },
)

export type NoteAttachmentIdealMerchantTransactionUpdate = Static<
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema
>

export const NoteAttachmentMasterCardActionSchema = Type.Object(
  {
    description: Type.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentMasterCardAction' },
)

export type NoteAttachmentMasterCardAction = Static<typeof NoteAttachmentMasterCardActionSchema>

export const NoteAttachmentMasterCardActionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentMasterCardActionCreate' },
)

export type NoteAttachmentMasterCardActionCreate = Static<
  typeof NoteAttachmentMasterCardActionCreateSchema
>

export const NoteAttachmentMasterCardActionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentMasterCardActionDelete' },
)

export type NoteAttachmentMasterCardActionDelete = Static<
  typeof NoteAttachmentMasterCardActionDeleteSchema
>

export const NoteAttachmentMasterCardActionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentMasterCardActionListing' },
)

export type NoteAttachmentMasterCardActionListing = Static<
  typeof NoteAttachmentMasterCardActionListingSchema
>

export const NoteAttachmentMasterCardActionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentMasterCardActionRead' },
)

export type NoteAttachmentMasterCardActionRead = Static<
  typeof NoteAttachmentMasterCardActionReadSchema
>

export const NoteAttachmentMasterCardActionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentMasterCardActionUpdate' },
)

export type NoteAttachmentMasterCardActionUpdate = Static<
  typeof NoteAttachmentMasterCardActionUpdateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentOpenBankingMerchantTransaction' },
)

export type NoteAttachmentOpenBankingMerchantTransaction = Static<
  typeof NoteAttachmentOpenBankingMerchantTransactionSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentOpenBankingMerchantTransactionCreate' },
)

export type NoteAttachmentOpenBankingMerchantTransactionCreate = Static<
  typeof NoteAttachmentOpenBankingMerchantTransactionCreateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentOpenBankingMerchantTransactionDelete' },
)

export type NoteAttachmentOpenBankingMerchantTransactionDelete = Static<
  typeof NoteAttachmentOpenBankingMerchantTransactionDeleteSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentOpenBankingMerchantTransactionListing' },
)

export type NoteAttachmentOpenBankingMerchantTransactionListing = Static<
  typeof NoteAttachmentOpenBankingMerchantTransactionListingSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentOpenBankingMerchantTransactionRead' },
)

export type NoteAttachmentOpenBankingMerchantTransactionRead = Static<
  typeof NoteAttachmentOpenBankingMerchantTransactionReadSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentOpenBankingMerchantTransactionUpdate' },
)

export type NoteAttachmentOpenBankingMerchantTransactionUpdate = Static<
  typeof NoteAttachmentOpenBankingMerchantTransactionUpdateSchema
>

export const NoteAttachmentPaymentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentPayment' },
)

export type NoteAttachmentPayment = Static<typeof NoteAttachmentPaymentSchema>

export const NoteAttachmentPaymentBatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentPaymentBatch' },
)

export type NoteAttachmentPaymentBatch = Static<typeof NoteAttachmentPaymentBatchSchema>

export const NoteAttachmentPaymentBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentPaymentBatchCreate' },
)

export type NoteAttachmentPaymentBatchCreate = Static<typeof NoteAttachmentPaymentBatchCreateSchema>

export const NoteAttachmentPaymentBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentPaymentBatchDelete' },
)

export type NoteAttachmentPaymentBatchDelete = Static<typeof NoteAttachmentPaymentBatchDeleteSchema>

export const NoteAttachmentPaymentBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentPaymentBatchListing' },
)

export type NoteAttachmentPaymentBatchListing = Static<
  typeof NoteAttachmentPaymentBatchListingSchema
>

export const NoteAttachmentPaymentBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentPaymentBatchRead' },
)

export type NoteAttachmentPaymentBatchRead = Static<typeof NoteAttachmentPaymentBatchReadSchema>

export const NoteAttachmentPaymentBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentPaymentBatchUpdate' },
)

export type NoteAttachmentPaymentBatchUpdate = Static<typeof NoteAttachmentPaymentBatchUpdateSchema>

export const NoteAttachmentPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentPaymentCreate' },
)

export type NoteAttachmentPaymentCreate = Static<typeof NoteAttachmentPaymentCreateSchema>

export const NoteAttachmentPaymentDelayedSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentPaymentDelayed' },
)

export type NoteAttachmentPaymentDelayed = Static<typeof NoteAttachmentPaymentDelayedSchema>

export const NoteAttachmentPaymentDelayedCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentPaymentDelayedCreate' },
)

export type NoteAttachmentPaymentDelayedCreate = Static<
  typeof NoteAttachmentPaymentDelayedCreateSchema
>

export const NoteAttachmentPaymentDelayedDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentPaymentDelayedDelete' },
)

export type NoteAttachmentPaymentDelayedDelete = Static<
  typeof NoteAttachmentPaymentDelayedDeleteSchema
>

export const NoteAttachmentPaymentDelayedListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentPaymentDelayedListing' },
)

export type NoteAttachmentPaymentDelayedListing = Static<
  typeof NoteAttachmentPaymentDelayedListingSchema
>

export const NoteAttachmentPaymentDelayedReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentPaymentDelayedRead' },
)

export type NoteAttachmentPaymentDelayedRead = Static<typeof NoteAttachmentPaymentDelayedReadSchema>

export const NoteAttachmentPaymentDelayedUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentPaymentDelayedUpdate' },
)

export type NoteAttachmentPaymentDelayedUpdate = Static<
  typeof NoteAttachmentPaymentDelayedUpdateSchema
>

export const NoteAttachmentPaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentPaymentDelete' },
)

export type NoteAttachmentPaymentDelete = Static<typeof NoteAttachmentPaymentDeleteSchema>

export const NoteAttachmentPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentPaymentListing' },
)

export type NoteAttachmentPaymentListing = Static<typeof NoteAttachmentPaymentListingSchema>

export const NoteAttachmentPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentPaymentRead' },
)

export type NoteAttachmentPaymentRead = Static<typeof NoteAttachmentPaymentReadSchema>

export const NoteAttachmentPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentPaymentUpdate' },
)

export type NoteAttachmentPaymentUpdate = Static<typeof NoteAttachmentPaymentUpdateSchema>

export const NoteAttachmentRequestInquirySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentRequestInquiry' },
)

export type NoteAttachmentRequestInquiry = Static<typeof NoteAttachmentRequestInquirySchema>

export const NoteAttachmentRequestInquiryBatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentRequestInquiryBatch' },
)

export type NoteAttachmentRequestInquiryBatch = Static<
  typeof NoteAttachmentRequestInquiryBatchSchema
>

export const NoteAttachmentRequestInquiryBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentRequestInquiryBatchCreate' },
)

export type NoteAttachmentRequestInquiryBatchCreate = Static<
  typeof NoteAttachmentRequestInquiryBatchCreateSchema
>

export const NoteAttachmentRequestInquiryBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentRequestInquiryBatchDelete' },
)

export type NoteAttachmentRequestInquiryBatchDelete = Static<
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema
>

export const NoteAttachmentRequestInquiryBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentRequestInquiryBatchListing' },
)

export type NoteAttachmentRequestInquiryBatchListing = Static<
  typeof NoteAttachmentRequestInquiryBatchListingSchema
>

export const NoteAttachmentRequestInquiryBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentRequestInquiryBatchRead' },
)

export type NoteAttachmentRequestInquiryBatchRead = Static<
  typeof NoteAttachmentRequestInquiryBatchReadSchema
>

export const NoteAttachmentRequestInquiryBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentRequestInquiryBatchUpdate' },
)

export type NoteAttachmentRequestInquiryBatchUpdate = Static<
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema
>

export const NoteAttachmentRequestInquiryCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentRequestInquiryCreate' },
)

export type NoteAttachmentRequestInquiryCreate = Static<
  typeof NoteAttachmentRequestInquiryCreateSchema
>

export const NoteAttachmentRequestInquiryDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentRequestInquiryDelete' },
)

export type NoteAttachmentRequestInquiryDelete = Static<
  typeof NoteAttachmentRequestInquiryDeleteSchema
>

export const NoteAttachmentRequestInquiryListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentRequestInquiryListing' },
)

export type NoteAttachmentRequestInquiryListing = Static<
  typeof NoteAttachmentRequestInquiryListingSchema
>

export const NoteAttachmentRequestInquiryReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentRequestInquiryRead' },
)

export type NoteAttachmentRequestInquiryRead = Static<typeof NoteAttachmentRequestInquiryReadSchema>

export const NoteAttachmentRequestInquiryUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentRequestInquiryUpdate' },
)

export type NoteAttachmentRequestInquiryUpdate = Static<
  typeof NoteAttachmentRequestInquiryUpdateSchema
>

export const NoteAttachmentRequestResponseSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentRequestResponse' },
)

export type NoteAttachmentRequestResponse = Static<typeof NoteAttachmentRequestResponseSchema>

export const NoteAttachmentRequestResponseCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentRequestResponseCreate' },
)

export type NoteAttachmentRequestResponseCreate = Static<
  typeof NoteAttachmentRequestResponseCreateSchema
>

export const NoteAttachmentRequestResponseDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentRequestResponseDelete' },
)

export type NoteAttachmentRequestResponseDelete = Static<
  typeof NoteAttachmentRequestResponseDeleteSchema
>

export const NoteAttachmentRequestResponseListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentRequestResponseListing' },
)

export type NoteAttachmentRequestResponseListing = Static<
  typeof NoteAttachmentRequestResponseListingSchema
>

export const NoteAttachmentRequestResponseReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentRequestResponseRead' },
)

export type NoteAttachmentRequestResponseRead = Static<
  typeof NoteAttachmentRequestResponseReadSchema
>

export const NoteAttachmentRequestResponseUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentRequestResponseUpdate' },
)

export type NoteAttachmentRequestResponseUpdate = Static<
  typeof NoteAttachmentRequestResponseUpdateSchema
>

export const NoteAttachmentScheduleInstanceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentScheduleInstance' },
)

export type NoteAttachmentScheduleInstance = Static<typeof NoteAttachmentScheduleInstanceSchema>

export const NoteAttachmentScheduleInstanceCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentScheduleInstanceCreate' },
)

export type NoteAttachmentScheduleInstanceCreate = Static<
  typeof NoteAttachmentScheduleInstanceCreateSchema
>

export const NoteAttachmentScheduleInstanceDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentScheduleInstanceDelete' },
)

export type NoteAttachmentScheduleInstanceDelete = Static<
  typeof NoteAttachmentScheduleInstanceDeleteSchema
>

export const NoteAttachmentScheduleInstanceListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentScheduleInstanceListing' },
)

export type NoteAttachmentScheduleInstanceListing = Static<
  typeof NoteAttachmentScheduleInstanceListingSchema
>

export const NoteAttachmentScheduleInstanceReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentScheduleInstanceRead' },
)

export type NoteAttachmentScheduleInstanceRead = Static<
  typeof NoteAttachmentScheduleInstanceReadSchema
>

export const NoteAttachmentScheduleInstanceUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentScheduleInstanceUpdate' },
)

export type NoteAttachmentScheduleInstanceUpdate = Static<
  typeof NoteAttachmentScheduleInstanceUpdateSchema
>

export const NoteAttachmentSchedulePaymentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentSchedulePayment' },
)

export type NoteAttachmentSchedulePayment = Static<typeof NoteAttachmentSchedulePaymentSchema>

export const NoteAttachmentSchedulePaymentBatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentSchedulePaymentBatch' },
)

export type NoteAttachmentSchedulePaymentBatch = Static<
  typeof NoteAttachmentSchedulePaymentBatchSchema
>

export const NoteAttachmentSchedulePaymentBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentSchedulePaymentBatchCreate' },
)

export type NoteAttachmentSchedulePaymentBatchCreate = Static<
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema
>

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentSchedulePaymentBatchDelete' },
)

export type NoteAttachmentSchedulePaymentBatchDelete = Static<
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema
>

export const NoteAttachmentSchedulePaymentBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentSchedulePaymentBatchListing' },
)

export type NoteAttachmentSchedulePaymentBatchListing = Static<
  typeof NoteAttachmentSchedulePaymentBatchListingSchema
>

export const NoteAttachmentSchedulePaymentBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentSchedulePaymentBatchRead' },
)

export type NoteAttachmentSchedulePaymentBatchRead = Static<
  typeof NoteAttachmentSchedulePaymentBatchReadSchema
>

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentSchedulePaymentBatchUpdate' },
)

export type NoteAttachmentSchedulePaymentBatchUpdate = Static<
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema
>

export const NoteAttachmentSchedulePaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentSchedulePaymentCreate' },
)

export type NoteAttachmentSchedulePaymentCreate = Static<
  typeof NoteAttachmentSchedulePaymentCreateSchema
>

export const NoteAttachmentSchedulePaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentSchedulePaymentDelete' },
)

export type NoteAttachmentSchedulePaymentDelete = Static<
  typeof NoteAttachmentSchedulePaymentDeleteSchema
>

export const NoteAttachmentSchedulePaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentSchedulePaymentListing' },
)

export type NoteAttachmentSchedulePaymentListing = Static<
  typeof NoteAttachmentSchedulePaymentListingSchema
>

export const NoteAttachmentSchedulePaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentSchedulePaymentRead' },
)

export type NoteAttachmentSchedulePaymentRead = Static<
  typeof NoteAttachmentSchedulePaymentReadSchema
>

export const NoteAttachmentSchedulePaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentSchedulePaymentUpdate' },
)

export type NoteAttachmentSchedulePaymentUpdate = Static<
  typeof NoteAttachmentSchedulePaymentUpdateSchema
>

export const NoteAttachmentScheduleRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentScheduleRequest' },
)

export type NoteAttachmentScheduleRequest = Static<typeof NoteAttachmentScheduleRequestSchema>

export const NoteAttachmentScheduleRequestBatchSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentScheduleRequestBatch' },
)

export type NoteAttachmentScheduleRequestBatch = Static<
  typeof NoteAttachmentScheduleRequestBatchSchema
>

export const NoteAttachmentScheduleRequestBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentScheduleRequestBatchCreate' },
)

export type NoteAttachmentScheduleRequestBatchCreate = Static<
  typeof NoteAttachmentScheduleRequestBatchCreateSchema
>

export const NoteAttachmentScheduleRequestBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentScheduleRequestBatchDelete' },
)

export type NoteAttachmentScheduleRequestBatchDelete = Static<
  typeof NoteAttachmentScheduleRequestBatchDeleteSchema
>

export const NoteAttachmentScheduleRequestBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentScheduleRequestBatchListing' },
)

export type NoteAttachmentScheduleRequestBatchListing = Static<
  typeof NoteAttachmentScheduleRequestBatchListingSchema
>

export const NoteAttachmentScheduleRequestBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentScheduleRequestBatchRead' },
)

export type NoteAttachmentScheduleRequestBatchRead = Static<
  typeof NoteAttachmentScheduleRequestBatchReadSchema
>

export const NoteAttachmentScheduleRequestBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentScheduleRequestBatchUpdate' },
)

export type NoteAttachmentScheduleRequestBatchUpdate = Static<
  typeof NoteAttachmentScheduleRequestBatchUpdateSchema
>

export const NoteAttachmentScheduleRequestCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentScheduleRequestCreate' },
)

export type NoteAttachmentScheduleRequestCreate = Static<
  typeof NoteAttachmentScheduleRequestCreateSchema
>

export const NoteAttachmentScheduleRequestDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentScheduleRequestDelete' },
)

export type NoteAttachmentScheduleRequestDelete = Static<
  typeof NoteAttachmentScheduleRequestDeleteSchema
>

export const NoteAttachmentScheduleRequestListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentScheduleRequestListing' },
)

export type NoteAttachmentScheduleRequestListing = Static<
  typeof NoteAttachmentScheduleRequestListingSchema
>

export const NoteAttachmentScheduleRequestReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentScheduleRequestRead' },
)

export type NoteAttachmentScheduleRequestRead = Static<
  typeof NoteAttachmentScheduleRequestReadSchema
>

export const NoteAttachmentScheduleRequestUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentScheduleRequestUpdate' },
)

export type NoteAttachmentScheduleRequestUpdate = Static<
  typeof NoteAttachmentScheduleRequestUpdateSchema
>

export const NoteAttachmentSofortMerchantTransactionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentSofortMerchantTransaction' },
)

export type NoteAttachmentSofortMerchantTransaction = Static<
  typeof NoteAttachmentSofortMerchantTransactionSchema
>

export const NoteAttachmentSofortMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentSofortMerchantTransactionCreate' },
)

export type NoteAttachmentSofortMerchantTransactionCreate = Static<
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema
>

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentSofortMerchantTransactionDelete' },
)

export type NoteAttachmentSofortMerchantTransactionDelete = Static<
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema
>

export const NoteAttachmentSofortMerchantTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentSofortMerchantTransactionListing' },
)

export type NoteAttachmentSofortMerchantTransactionListing = Static<
  typeof NoteAttachmentSofortMerchantTransactionListingSchema
>

export const NoteAttachmentSofortMerchantTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentSofortMerchantTransactionRead' },
)

export type NoteAttachmentSofortMerchantTransactionRead = Static<
  typeof NoteAttachmentSofortMerchantTransactionReadSchema
>

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentSofortMerchantTransactionUpdate' },
)

export type NoteAttachmentSofortMerchantTransactionUpdate = Static<
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema
>

export const NoteAttachmentWhitelistResultSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    attachment_id: Type.Integer({
      description: 'The reference to the uploaded file to attach to this note.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NoteAttachmentWhitelistResult' },
)

export type NoteAttachmentWhitelistResult = Static<typeof NoteAttachmentWhitelistResultSchema>

export const NoteAttachmentWhitelistResultCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentWhitelistResultCreate' },
)

export type NoteAttachmentWhitelistResultCreate = Static<
  typeof NoteAttachmentWhitelistResultCreateSchema
>

export const NoteAttachmentWhitelistResultDeleteSchema = Type.Object(
  {},
  { ref: 'NoteAttachmentWhitelistResultDelete' },
)

export type NoteAttachmentWhitelistResultDelete = Static<
  typeof NoteAttachmentWhitelistResultDeleteSchema
>

export const NoteAttachmentWhitelistResultListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentWhitelistResultListing' },
)

export type NoteAttachmentWhitelistResultListing = Static<
  typeof NoteAttachmentWhitelistResultListingSchema
>

export const NoteAttachmentWhitelistResultReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    description: Type.Optional(
      Type.String({
        description: 'Optional description of the attachment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The attachment attached to the note.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NoteAttachmentWhitelistResultRead' },
)

export type NoteAttachmentWhitelistResultRead = Static<
  typeof NoteAttachmentWhitelistResultReadSchema
>

export const NoteAttachmentWhitelistResultUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteAttachmentWhitelistResultUpdate' },
)

export type NoteAttachmentWhitelistResultUpdate = Static<
  typeof NoteAttachmentWhitelistResultUpdateSchema
>

export const NoteTextAdyenCardTransactionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextAdyenCardTransaction' },
)

export type NoteTextAdyenCardTransaction = Static<typeof NoteTextAdyenCardTransactionSchema>

export const NoteTextAdyenCardTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextAdyenCardTransactionCreate' },
)

export type NoteTextAdyenCardTransactionCreate = Static<
  typeof NoteTextAdyenCardTransactionCreateSchema
>

export const NoteTextAdyenCardTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextAdyenCardTransactionDelete' },
)

export type NoteTextAdyenCardTransactionDelete = Static<
  typeof NoteTextAdyenCardTransactionDeleteSchema
>

export const NoteTextAdyenCardTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextAdyenCardTransactionListing' },
)

export type NoteTextAdyenCardTransactionListing = Static<
  typeof NoteTextAdyenCardTransactionListingSchema
>

export const NoteTextAdyenCardTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextAdyenCardTransactionRead' },
)

export type NoteTextAdyenCardTransactionRead = Static<typeof NoteTextAdyenCardTransactionReadSchema>

export const NoteTextAdyenCardTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextAdyenCardTransactionUpdate' },
)

export type NoteTextAdyenCardTransactionUpdate = Static<
  typeof NoteTextAdyenCardTransactionUpdateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPayment' },
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPayment = Static<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate' },
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreate = Static<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete' },
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDelete = Static<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing' },
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListing = Static<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead' },
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentRead = Static<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate' },
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdate = Static<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteTextBunqMeFundraiserResultSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextBunqMeFundraiserResult' },
)

export type NoteTextBunqMeFundraiserResult = Static<typeof NoteTextBunqMeFundraiserResultSchema>

export const NoteTextBunqMeFundraiserResultCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextBunqMeFundraiserResultCreate' },
)

export type NoteTextBunqMeFundraiserResultCreate = Static<
  typeof NoteTextBunqMeFundraiserResultCreateSchema
>

export const NoteTextBunqMeFundraiserResultDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextBunqMeFundraiserResultDelete' },
)

export type NoteTextBunqMeFundraiserResultDelete = Static<
  typeof NoteTextBunqMeFundraiserResultDeleteSchema
>

export const NoteTextBunqMeFundraiserResultListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextBunqMeFundraiserResultListing' },
)

export type NoteTextBunqMeFundraiserResultListing = Static<
  typeof NoteTextBunqMeFundraiserResultListingSchema
>

export const NoteTextBunqMeFundraiserResultReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextBunqMeFundraiserResultRead' },
)

export type NoteTextBunqMeFundraiserResultRead = Static<
  typeof NoteTextBunqMeFundraiserResultReadSchema
>

export const NoteTextBunqMeFundraiserResultUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextBunqMeFundraiserResultUpdate' },
)

export type NoteTextBunqMeFundraiserResultUpdate = Static<
  typeof NoteTextBunqMeFundraiserResultUpdateSchema
>

export const NoteTextDraftPaymentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextDraftPayment' },
)

export type NoteTextDraftPayment = Static<typeof NoteTextDraftPaymentSchema>

export const NoteTextDraftPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextDraftPaymentCreate' },
)

export type NoteTextDraftPaymentCreate = Static<typeof NoteTextDraftPaymentCreateSchema>

export const NoteTextDraftPaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextDraftPaymentDelete' },
)

export type NoteTextDraftPaymentDelete = Static<typeof NoteTextDraftPaymentDeleteSchema>

export const NoteTextDraftPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextDraftPaymentListing' },
)

export type NoteTextDraftPaymentListing = Static<typeof NoteTextDraftPaymentListingSchema>

export const NoteTextDraftPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextDraftPaymentRead' },
)

export type NoteTextDraftPaymentRead = Static<typeof NoteTextDraftPaymentReadSchema>

export const NoteTextDraftPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextDraftPaymentUpdate' },
)

export type NoteTextDraftPaymentUpdate = Static<typeof NoteTextDraftPaymentUpdateSchema>

export const NoteTextIdealMerchantTransactionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextIdealMerchantTransaction' },
)

export type NoteTextIdealMerchantTransaction = Static<typeof NoteTextIdealMerchantTransactionSchema>

export const NoteTextIdealMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextIdealMerchantTransactionCreate' },
)

export type NoteTextIdealMerchantTransactionCreate = Static<
  typeof NoteTextIdealMerchantTransactionCreateSchema
>

export const NoteTextIdealMerchantTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextIdealMerchantTransactionDelete' },
)

export type NoteTextIdealMerchantTransactionDelete = Static<
  typeof NoteTextIdealMerchantTransactionDeleteSchema
>

export const NoteTextIdealMerchantTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextIdealMerchantTransactionListing' },
)

export type NoteTextIdealMerchantTransactionListing = Static<
  typeof NoteTextIdealMerchantTransactionListingSchema
>

export const NoteTextIdealMerchantTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextIdealMerchantTransactionRead' },
)

export type NoteTextIdealMerchantTransactionRead = Static<
  typeof NoteTextIdealMerchantTransactionReadSchema
>

export const NoteTextIdealMerchantTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextIdealMerchantTransactionUpdate' },
)

export type NoteTextIdealMerchantTransactionUpdate = Static<
  typeof NoteTextIdealMerchantTransactionUpdateSchema
>

export const NoteTextMasterCardActionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextMasterCardAction' },
)

export type NoteTextMasterCardAction = Static<typeof NoteTextMasterCardActionSchema>

export const NoteTextMasterCardActionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextMasterCardActionCreate' },
)

export type NoteTextMasterCardActionCreate = Static<typeof NoteTextMasterCardActionCreateSchema>

export const NoteTextMasterCardActionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextMasterCardActionDelete' },
)

export type NoteTextMasterCardActionDelete = Static<typeof NoteTextMasterCardActionDeleteSchema>

export const NoteTextMasterCardActionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextMasterCardActionListing' },
)

export type NoteTextMasterCardActionListing = Static<typeof NoteTextMasterCardActionListingSchema>

export const NoteTextMasterCardActionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextMasterCardActionRead' },
)

export type NoteTextMasterCardActionRead = Static<typeof NoteTextMasterCardActionReadSchema>

export const NoteTextMasterCardActionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextMasterCardActionUpdate' },
)

export type NoteTextMasterCardActionUpdate = Static<typeof NoteTextMasterCardActionUpdateSchema>

export const NoteTextOpenBankingMerchantTransactionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextOpenBankingMerchantTransaction' },
)

export type NoteTextOpenBankingMerchantTransaction = Static<
  typeof NoteTextOpenBankingMerchantTransactionSchema
>

export const NoteTextOpenBankingMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextOpenBankingMerchantTransactionCreate' },
)

export type NoteTextOpenBankingMerchantTransactionCreate = Static<
  typeof NoteTextOpenBankingMerchantTransactionCreateSchema
>

export const NoteTextOpenBankingMerchantTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextOpenBankingMerchantTransactionDelete' },
)

export type NoteTextOpenBankingMerchantTransactionDelete = Static<
  typeof NoteTextOpenBankingMerchantTransactionDeleteSchema
>

export const NoteTextOpenBankingMerchantTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextOpenBankingMerchantTransactionListing' },
)

export type NoteTextOpenBankingMerchantTransactionListing = Static<
  typeof NoteTextOpenBankingMerchantTransactionListingSchema
>

export const NoteTextOpenBankingMerchantTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextOpenBankingMerchantTransactionRead' },
)

export type NoteTextOpenBankingMerchantTransactionRead = Static<
  typeof NoteTextOpenBankingMerchantTransactionReadSchema
>

export const NoteTextOpenBankingMerchantTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextOpenBankingMerchantTransactionUpdate' },
)

export type NoteTextOpenBankingMerchantTransactionUpdate = Static<
  typeof NoteTextOpenBankingMerchantTransactionUpdateSchema
>

export const NoteTextPaymentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPayment' },
)

export type NoteTextPayment = Static<typeof NoteTextPaymentSchema>

export const NoteTextPaymentBatchSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentBatch' },
)

export type NoteTextPaymentBatch = Static<typeof NoteTextPaymentBatchSchema>

export const NoteTextPaymentBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextPaymentBatchCreate' },
)

export type NoteTextPaymentBatchCreate = Static<typeof NoteTextPaymentBatchCreateSchema>

export const NoteTextPaymentBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextPaymentBatchDelete' },
)

export type NoteTextPaymentBatchDelete = Static<typeof NoteTextPaymentBatchDeleteSchema>

export const NoteTextPaymentBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentBatchListing' },
)

export type NoteTextPaymentBatchListing = Static<typeof NoteTextPaymentBatchListingSchema>

export const NoteTextPaymentBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentBatchRead' },
)

export type NoteTextPaymentBatchRead = Static<typeof NoteTextPaymentBatchReadSchema>

export const NoteTextPaymentBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextPaymentBatchUpdate' },
)

export type NoteTextPaymentBatchUpdate = Static<typeof NoteTextPaymentBatchUpdateSchema>

export const NoteTextPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextPaymentCreate' },
)

export type NoteTextPaymentCreate = Static<typeof NoteTextPaymentCreateSchema>

export const NoteTextPaymentDelayedSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentDelayed' },
)

export type NoteTextPaymentDelayed = Static<typeof NoteTextPaymentDelayedSchema>

export const NoteTextPaymentDelayedCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextPaymentDelayedCreate' },
)

export type NoteTextPaymentDelayedCreate = Static<typeof NoteTextPaymentDelayedCreateSchema>

export const NoteTextPaymentDelayedDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextPaymentDelayedDelete' },
)

export type NoteTextPaymentDelayedDelete = Static<typeof NoteTextPaymentDelayedDeleteSchema>

export const NoteTextPaymentDelayedListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentDelayedListing' },
)

export type NoteTextPaymentDelayedListing = Static<typeof NoteTextPaymentDelayedListingSchema>

export const NoteTextPaymentDelayedReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentDelayedRead' },
)

export type NoteTextPaymentDelayedRead = Static<typeof NoteTextPaymentDelayedReadSchema>

export const NoteTextPaymentDelayedUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextPaymentDelayedUpdate' },
)

export type NoteTextPaymentDelayedUpdate = Static<typeof NoteTextPaymentDelayedUpdateSchema>

export const NoteTextPaymentDeleteSchema = Type.Object({}, { ref: 'NoteTextPaymentDelete' })

export type NoteTextPaymentDelete = Static<typeof NoteTextPaymentDeleteSchema>

export const NoteTextPaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentListing' },
)

export type NoteTextPaymentListing = Static<typeof NoteTextPaymentListingSchema>

export const NoteTextPaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextPaymentRead' },
)

export type NoteTextPaymentRead = Static<typeof NoteTextPaymentReadSchema>

export const NoteTextPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextPaymentUpdate' },
)

export type NoteTextPaymentUpdate = Static<typeof NoteTextPaymentUpdateSchema>

export const NoteTextRequestInquirySchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestInquiry' },
)

export type NoteTextRequestInquiry = Static<typeof NoteTextRequestInquirySchema>

export const NoteTextRequestInquiryBatchSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestInquiryBatch' },
)

export type NoteTextRequestInquiryBatch = Static<typeof NoteTextRequestInquiryBatchSchema>

export const NoteTextRequestInquiryBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextRequestInquiryBatchCreate' },
)

export type NoteTextRequestInquiryBatchCreate = Static<
  typeof NoteTextRequestInquiryBatchCreateSchema
>

export const NoteTextRequestInquiryBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextRequestInquiryBatchDelete' },
)

export type NoteTextRequestInquiryBatchDelete = Static<
  typeof NoteTextRequestInquiryBatchDeleteSchema
>

export const NoteTextRequestInquiryBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestInquiryBatchListing' },
)

export type NoteTextRequestInquiryBatchListing = Static<
  typeof NoteTextRequestInquiryBatchListingSchema
>

export const NoteTextRequestInquiryBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestInquiryBatchRead' },
)

export type NoteTextRequestInquiryBatchRead = Static<typeof NoteTextRequestInquiryBatchReadSchema>

export const NoteTextRequestInquiryBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextRequestInquiryBatchUpdate' },
)

export type NoteTextRequestInquiryBatchUpdate = Static<
  typeof NoteTextRequestInquiryBatchUpdateSchema
>

export const NoteTextRequestInquiryCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextRequestInquiryCreate' },
)

export type NoteTextRequestInquiryCreate = Static<typeof NoteTextRequestInquiryCreateSchema>

export const NoteTextRequestInquiryDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextRequestInquiryDelete' },
)

export type NoteTextRequestInquiryDelete = Static<typeof NoteTextRequestInquiryDeleteSchema>

export const NoteTextRequestInquiryListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestInquiryListing' },
)

export type NoteTextRequestInquiryListing = Static<typeof NoteTextRequestInquiryListingSchema>

export const NoteTextRequestInquiryReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestInquiryRead' },
)

export type NoteTextRequestInquiryRead = Static<typeof NoteTextRequestInquiryReadSchema>

export const NoteTextRequestInquiryUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextRequestInquiryUpdate' },
)

export type NoteTextRequestInquiryUpdate = Static<typeof NoteTextRequestInquiryUpdateSchema>

export const NoteTextRequestResponseSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestResponse' },
)

export type NoteTextRequestResponse = Static<typeof NoteTextRequestResponseSchema>

export const NoteTextRequestResponseCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextRequestResponseCreate' },
)

export type NoteTextRequestResponseCreate = Static<typeof NoteTextRequestResponseCreateSchema>

export const NoteTextRequestResponseDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextRequestResponseDelete' },
)

export type NoteTextRequestResponseDelete = Static<typeof NoteTextRequestResponseDeleteSchema>

export const NoteTextRequestResponseListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestResponseListing' },
)

export type NoteTextRequestResponseListing = Static<typeof NoteTextRequestResponseListingSchema>

export const NoteTextRequestResponseReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextRequestResponseRead' },
)

export type NoteTextRequestResponseRead = Static<typeof NoteTextRequestResponseReadSchema>

export const NoteTextRequestResponseUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextRequestResponseUpdate' },
)

export type NoteTextRequestResponseUpdate = Static<typeof NoteTextRequestResponseUpdateSchema>

export const NoteTextScheduleInstanceSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleInstance' },
)

export type NoteTextScheduleInstance = Static<typeof NoteTextScheduleInstanceSchema>

export const NoteTextScheduleInstanceCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextScheduleInstanceCreate' },
)

export type NoteTextScheduleInstanceCreate = Static<typeof NoteTextScheduleInstanceCreateSchema>

export const NoteTextScheduleInstanceDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextScheduleInstanceDelete' },
)

export type NoteTextScheduleInstanceDelete = Static<typeof NoteTextScheduleInstanceDeleteSchema>

export const NoteTextScheduleInstanceListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleInstanceListing' },
)

export type NoteTextScheduleInstanceListing = Static<typeof NoteTextScheduleInstanceListingSchema>

export const NoteTextScheduleInstanceReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleInstanceRead' },
)

export type NoteTextScheduleInstanceRead = Static<typeof NoteTextScheduleInstanceReadSchema>

export const NoteTextScheduleInstanceUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextScheduleInstanceUpdate' },
)

export type NoteTextScheduleInstanceUpdate = Static<typeof NoteTextScheduleInstanceUpdateSchema>

export const NoteTextSchedulePaymentSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSchedulePayment' },
)

export type NoteTextSchedulePayment = Static<typeof NoteTextSchedulePaymentSchema>

export const NoteTextSchedulePaymentBatchSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSchedulePaymentBatch' },
)

export type NoteTextSchedulePaymentBatch = Static<typeof NoteTextSchedulePaymentBatchSchema>

export const NoteTextSchedulePaymentBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextSchedulePaymentBatchCreate' },
)

export type NoteTextSchedulePaymentBatchCreate = Static<
  typeof NoteTextSchedulePaymentBatchCreateSchema
>

export const NoteTextSchedulePaymentBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextSchedulePaymentBatchDelete' },
)

export type NoteTextSchedulePaymentBatchDelete = Static<
  typeof NoteTextSchedulePaymentBatchDeleteSchema
>

export const NoteTextSchedulePaymentBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSchedulePaymentBatchListing' },
)

export type NoteTextSchedulePaymentBatchListing = Static<
  typeof NoteTextSchedulePaymentBatchListingSchema
>

export const NoteTextSchedulePaymentBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSchedulePaymentBatchRead' },
)

export type NoteTextSchedulePaymentBatchRead = Static<typeof NoteTextSchedulePaymentBatchReadSchema>

export const NoteTextSchedulePaymentBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextSchedulePaymentBatchUpdate' },
)

export type NoteTextSchedulePaymentBatchUpdate = Static<
  typeof NoteTextSchedulePaymentBatchUpdateSchema
>

export const NoteTextSchedulePaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextSchedulePaymentCreate' },
)

export type NoteTextSchedulePaymentCreate = Static<typeof NoteTextSchedulePaymentCreateSchema>

export const NoteTextSchedulePaymentDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextSchedulePaymentDelete' },
)

export type NoteTextSchedulePaymentDelete = Static<typeof NoteTextSchedulePaymentDeleteSchema>

export const NoteTextSchedulePaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSchedulePaymentListing' },
)

export type NoteTextSchedulePaymentListing = Static<typeof NoteTextSchedulePaymentListingSchema>

export const NoteTextSchedulePaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSchedulePaymentRead' },
)

export type NoteTextSchedulePaymentRead = Static<typeof NoteTextSchedulePaymentReadSchema>

export const NoteTextSchedulePaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextSchedulePaymentUpdate' },
)

export type NoteTextSchedulePaymentUpdate = Static<typeof NoteTextSchedulePaymentUpdateSchema>

export const NoteTextScheduleRequestSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleRequest' },
)

export type NoteTextScheduleRequest = Static<typeof NoteTextScheduleRequestSchema>

export const NoteTextScheduleRequestBatchSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleRequestBatch' },
)

export type NoteTextScheduleRequestBatch = Static<typeof NoteTextScheduleRequestBatchSchema>

export const NoteTextScheduleRequestBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextScheduleRequestBatchCreate' },
)

export type NoteTextScheduleRequestBatchCreate = Static<
  typeof NoteTextScheduleRequestBatchCreateSchema
>

export const NoteTextScheduleRequestBatchDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextScheduleRequestBatchDelete' },
)

export type NoteTextScheduleRequestBatchDelete = Static<
  typeof NoteTextScheduleRequestBatchDeleteSchema
>

export const NoteTextScheduleRequestBatchListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleRequestBatchListing' },
)

export type NoteTextScheduleRequestBatchListing = Static<
  typeof NoteTextScheduleRequestBatchListingSchema
>

export const NoteTextScheduleRequestBatchReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleRequestBatchRead' },
)

export type NoteTextScheduleRequestBatchRead = Static<typeof NoteTextScheduleRequestBatchReadSchema>

export const NoteTextScheduleRequestBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextScheduleRequestBatchUpdate' },
)

export type NoteTextScheduleRequestBatchUpdate = Static<
  typeof NoteTextScheduleRequestBatchUpdateSchema
>

export const NoteTextScheduleRequestCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextScheduleRequestCreate' },
)

export type NoteTextScheduleRequestCreate = Static<typeof NoteTextScheduleRequestCreateSchema>

export const NoteTextScheduleRequestDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextScheduleRequestDelete' },
)

export type NoteTextScheduleRequestDelete = Static<typeof NoteTextScheduleRequestDeleteSchema>

export const NoteTextScheduleRequestListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleRequestListing' },
)

export type NoteTextScheduleRequestListing = Static<typeof NoteTextScheduleRequestListingSchema>

export const NoteTextScheduleRequestReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextScheduleRequestRead' },
)

export type NoteTextScheduleRequestRead = Static<typeof NoteTextScheduleRequestReadSchema>

export const NoteTextScheduleRequestUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextScheduleRequestUpdate' },
)

export type NoteTextScheduleRequestUpdate = Static<typeof NoteTextScheduleRequestUpdateSchema>

export const NoteTextSofortMerchantTransactionSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSofortMerchantTransaction' },
)

export type NoteTextSofortMerchantTransaction = Static<
  typeof NoteTextSofortMerchantTransactionSchema
>

export const NoteTextSofortMerchantTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextSofortMerchantTransactionCreate' },
)

export type NoteTextSofortMerchantTransactionCreate = Static<
  typeof NoteTextSofortMerchantTransactionCreateSchema
>

export const NoteTextSofortMerchantTransactionDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextSofortMerchantTransactionDelete' },
)

export type NoteTextSofortMerchantTransactionDelete = Static<
  typeof NoteTextSofortMerchantTransactionDeleteSchema
>

export const NoteTextSofortMerchantTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSofortMerchantTransactionListing' },
)

export type NoteTextSofortMerchantTransactionListing = Static<
  typeof NoteTextSofortMerchantTransactionListingSchema
>

export const NoteTextSofortMerchantTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextSofortMerchantTransactionRead' },
)

export type NoteTextSofortMerchantTransactionRead = Static<
  typeof NoteTextSofortMerchantTransactionReadSchema
>

export const NoteTextSofortMerchantTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextSofortMerchantTransactionUpdate' },
)

export type NoteTextSofortMerchantTransactionUpdate = Static<
  typeof NoteTextSofortMerchantTransactionUpdateSchema
>

export const NoteTextWhitelistResultSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextWhitelistResult' },
)

export type NoteTextWhitelistResult = Static<typeof NoteTextWhitelistResultSchema>

export const NoteTextWhitelistResultCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextWhitelistResultCreate' },
)

export type NoteTextWhitelistResultCreate = Static<typeof NoteTextWhitelistResultCreateSchema>

export const NoteTextWhitelistResultDeleteSchema = Type.Object(
  {},
  { ref: 'NoteTextWhitelistResultDelete' },
)

export type NoteTextWhitelistResultDelete = Static<typeof NoteTextWhitelistResultDeleteSchema>

export const NoteTextWhitelistResultListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextWhitelistResultListing' },
)

export type NoteTextWhitelistResultListing = Static<typeof NoteTextWhitelistResultListingSchema>

export const NoteTextWhitelistResultReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the note.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label_user_creator: Type.Optional(LabelUserSchema),
    content: Type.Optional(
      Type.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'NoteTextWhitelistResultRead' },
)

export type NoteTextWhitelistResultRead = Static<typeof NoteTextWhitelistResultReadSchema>

export const NoteTextWhitelistResultUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NoteTextWhitelistResultUpdate' },
)

export type NoteTextWhitelistResultUpdate = Static<typeof NoteTextWhitelistResultUpdateSchema>

export const NotificationFilterEmailSchema = Type.Cyclic(
  {
    NotificationFilterEmailSchema: Type.Object({
      notification_filters: Type.Optional(
        Type.Array(Type.Ref('NotificationFilterEmailSchema'), {
          description:
            'The types of notifications that will result in a email notification for this user.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
  },
  'NotificationFilterEmailSchema',
  { ref: 'NotificationFilterEmail' },
)

export type NotificationFilterEmail = Static<typeof NotificationFilterEmailSchema>

export const NotificationFilterEmailCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NotificationFilterEmailCreate' },
)

export type NotificationFilterEmailCreate = Static<typeof NotificationFilterEmailCreateSchema>

export const NotificationFilterEmailListingSchema = Type.Object(
  {
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterEmailSchema, {
        description:
          'The types of notifications that will result in a email notification for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilterEmailListing' },
)

export type NotificationFilterEmailListing = Static<typeof NotificationFilterEmailListingSchema>

export const NotificationFilterFailureSchema = Type.Object(
  {
    notification_filter_failed_ids: Type.String({
      description: 'The IDs to retry.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'NotificationFilterFailure' },
)

export type NotificationFilterFailure = Static<typeof NotificationFilterFailureSchema>

export const NotificationFilterFailureCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NotificationFilterFailureCreate' },
)

export type NotificationFilterFailureCreate = Static<typeof NotificationFilterFailureCreateSchema>

export const NotificationFilterFailureListingSchema = Type.Object(
  {
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterSchema, {
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    category: Type.Optional(
      Type.String({
        description: 'The category of the failed notification.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    event_type: Type.Optional(
      Type.String({
        description: 'The event type of the failed notification.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object_id: Type.Optional(
      Type.Integer({
        description: 'The object id used to generate the body of the notification.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    exception_message: Type.Optional(
      Type.String({
        description: 'The exception bunq encountered when processing the callback.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    response_code: Type.Optional(
      Type.Integer({
        description: 'The response code (or null) received from the endpoint.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilterFailureListing' },
)

export type NotificationFilterFailureListing = Static<typeof NotificationFilterFailureListingSchema>

export const NotificationFilterPushSchema = Type.Cyclic(
  {
    NotificationFilterPushSchema: Type.Object({
      notification_filters: Type.Optional(
        Type.Array(Type.Ref('NotificationFilterPushSchema'), {
          description:
            'The types of notifications that will result in a push notification for this user.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
  },
  'NotificationFilterPushSchema',
  { ref: 'NotificationFilterPush' },
)

export type NotificationFilterPush = Static<typeof NotificationFilterPushSchema>

export const NotificationFilterPushCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NotificationFilterPushCreate' },
)

export type NotificationFilterPushCreate = Static<typeof NotificationFilterPushCreateSchema>

export const NotificationFilterPushListingSchema = Type.Object(
  {
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterPushSchema, {
        description:
          'The types of notifications that will result in a push notification for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilterPushListing' },
)

export type NotificationFilterPushListing = Static<typeof NotificationFilterPushListingSchema>

export const NotificationFilterUrlSchema = Type.Cyclic(
  {
    NotificationFilterUrlSchema: Type.Object({
      notification_filters: Type.Optional(
        Type.Array(Type.Ref('NotificationFilterUrlSchema'), {
          description:
            'The types of notifications that will result in a url notification for this user.',
          readOnly: false,
          writeOnly: false,
        }),
      ),
    }),
  },
  'NotificationFilterUrlSchema',
  { ref: 'NotificationFilterUrl' },
)

export type NotificationFilterUrl = Static<typeof NotificationFilterUrlSchema>

export const NotificationFilterUrlCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NotificationFilterUrlCreate' },
)

export type NotificationFilterUrlCreate = Static<typeof NotificationFilterUrlCreateSchema>

export const NotificationFilterUrlListingSchema = Type.Object(
  {
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterUrlSchema, {
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilterUrlListing' },
)

export type NotificationFilterUrlListing = Static<typeof NotificationFilterUrlListingSchema>

export const NotificationFilterUrlMonetaryAccountSchema = Type.Object(
  {
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterUrlSchema, {
        description:
          'The types of notifications that will result in a url notification for this monetary account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilterUrlMonetaryAccount' },
)

export type NotificationFilterUrlMonetaryAccount = Static<
  typeof NotificationFilterUrlMonetaryAccountSchema
>

export const NotificationFilterUrlMonetaryAccountCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'NotificationFilterUrlMonetaryAccountCreate' },
)

export type NotificationFilterUrlMonetaryAccountCreate = Static<
  typeof NotificationFilterUrlMonetaryAccountCreateSchema
>

export const NotificationFilterUrlMonetaryAccountListingSchema = Type.Object(
  {
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterUrlSchema, {
        description:
          'The types of notifications that will result in a url notification for this monetary account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'NotificationFilterUrlMonetaryAccountListing' },
)

export type NotificationFilterUrlMonetaryAccountListing = Static<
  typeof NotificationFilterUrlMonetaryAccountListingSchema
>

export const OauthCallbackUrlSchema = Type.Object(
  {
    url: Type.String({
      description: 'The URL for this callback.',
      readOnly: false,
      writeOnly: false,
    }),
  },
  { ref: 'OauthCallbackUrl' },
)

export type OauthCallbackUrl = Static<typeof OauthCallbackUrlSchema>

export const OauthCallbackUrlCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'OauthCallbackUrlCreate' },
)

export type OauthCallbackUrlCreate = Static<typeof OauthCallbackUrlCreateSchema>

export const OauthCallbackUrlDeleteSchema = Type.Object({}, { ref: 'OauthCallbackUrlDelete' })

export type OauthCallbackUrlDelete = Static<typeof OauthCallbackUrlDeleteSchema>

export const OauthCallbackUrlListingSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({ description: 'The URL for this callback.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'OauthCallbackUrlListing' },
)

export type OauthCallbackUrlListing = Static<typeof OauthCallbackUrlListingSchema>

export const OauthCallbackUrlReadSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({ description: 'The URL for this callback.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'OauthCallbackUrlRead' },
)

export type OauthCallbackUrlRead = Static<typeof OauthCallbackUrlReadSchema>

export const OauthCallbackUrlUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'OauthCallbackUrlUpdate' },
)

export type OauthCallbackUrlUpdate = Static<typeof OauthCallbackUrlUpdateSchema>

export const OauthClientSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'OauthClient' },
)

export type OauthClient = Static<typeof OauthClientSchema>

export const OauthClientCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'OauthClientCreate' },
)

export type OauthClientCreate = Static<typeof OauthClientCreateSchema>

export const OauthClientListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Id of the client.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name of this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The Client ID associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description: 'Secret associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    callback_url: Type.Optional(
      Type.Array(OauthCallbackUrlSchema, {
        description: 'The callback URLs which are bound to this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'OauthClientListing' },
)

export type OauthClientListing = Static<typeof OauthClientListingSchema>

export const OauthClientReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'Id of the client.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name of this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description: 'The Client ID associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description: 'Secret associated with this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    callback_url: Type.Optional(
      Type.Array(OauthCallbackUrlSchema, {
        description: 'The callback URLs which are bound to this Oauth Client',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'OauthClientRead' },
)

export type OauthClientRead = Static<typeof OauthClientReadSchema>

export const OauthClientUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'OauthClientUpdate' },
)

export type OauthClientUpdate = Static<typeof OauthClientUpdateSchema>

export const PaymentAutoAllocateDefinitionSchema = Type.Object(
  {
    type: Type.String({ description: 'The type of definition.', readOnly: false, writeOnly: true }),
    counterparty_alias: Type.Optional(PointerSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description for the payment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(AmountSchema),
    fraction: Type.Optional(
      Type.Integer({
        description: "The percentage of the triggering payment's amount to allocate.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentAutoAllocateDefinition.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentAutoAllocateDefinition' },
)

export type PaymentAutoAllocateDefinition = Static<typeof PaymentAutoAllocateDefinitionSchema>

export const PaymentAutoAllocateSchema = Type.Object(
  {
    payment_id: Type.Integer({
      description:
        'The payment that should be used to define the triggers for the payment auto allocate.',
      readOnly: false,
      writeOnly: true,
    }),
    type: Type.String({
      description: 'Whether a payment should be sorted ONCE or RECURRING.',
      readOnly: false,
      writeOnly: false,
    }),
    definition: Type.Array(PaymentAutoAllocateDefinitionSchema, {
      description: 'The definition of how the money should be allocated.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'PaymentAutoAllocate' },
)

export type PaymentAutoAllocate = Static<typeof PaymentAutoAllocateSchema>

export const PaymentAutoAllocateCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentAutoAllocateCreate' },
)

export type PaymentAutoAllocateCreate = Static<typeof PaymentAutoAllocateCreateSchema>

export const PaymentAutoAllocateDefinitionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentAutoAllocateDefinition.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(PointerSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description for the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(AmountSchema),
    fraction: Type.Optional(
      Type.Integer({
        description: "The percentage of the triggering payment's amount to allocate.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentAutoAllocateDefinitionListing' },
)

export type PaymentAutoAllocateDefinitionListing = Static<
  typeof PaymentAutoAllocateDefinitionListingSchema
>

export const PaymentAutoAllocateDeleteSchema = Type.Object({}, { ref: 'PaymentAutoAllocateDelete' })

export type PaymentAutoAllocateDelete = Static<typeof PaymentAutoAllocateDeleteSchema>

export const PaymentAutoAllocateInstanceListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentAutoAllocateInstance.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_auto_allocate_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the payment auto allocate this instance belongs to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The error message, if the payment auto allocating failed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_batch: Type.Optional(PaymentBatchSchema),
    payment_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the payment that triggered the allocating of the payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_ginmon_transaction_order: Type.Optional(
      Type.Array(GinmonTransactionSchema, {
        description: 'All Ginmon transaction orders executed with this instance.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentAutoAllocateInstanceListing' },
)

export type PaymentAutoAllocateInstanceListing = Static<
  typeof PaymentAutoAllocateInstanceListingSchema
>

export const PaymentAutoAllocateInstanceReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentAutoAllocateInstance.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_auto_allocate_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the payment auto allocate this instance belongs to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The error message, if the payment auto allocating failed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_batch: Type.Optional(PaymentBatchSchema),
    payment_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the payment that triggered the allocating of the payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_ginmon_transaction_order: Type.Optional(
      Type.Array(GinmonTransactionSchema, {
        description: 'All Ginmon transaction orders executed with this instance.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentAutoAllocateInstanceRead' },
)

export type PaymentAutoAllocateInstanceRead = Static<typeof PaymentAutoAllocateInstanceReadSchema>

export const PaymentAutoAllocateListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentAutoAllocate.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocate was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocate was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status.', readOnly: true, writeOnly: false }),
    ),
    trigger_amount: Type.Optional(AmountSchema),
    payment: Type.Optional(PaymentSchema),
    payment_original: Type.Optional(PaymentSchema),
    payment_latest: Type.Optional(PaymentSchema),
  },
  { ref: 'PaymentAutoAllocateListing' },
)

export type PaymentAutoAllocateListing = Static<typeof PaymentAutoAllocateListingSchema>

export const PaymentAutoAllocateReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentAutoAllocate.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocate was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp when the PaymentAutoAllocate was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status.', readOnly: true, writeOnly: false }),
    ),
    trigger_amount: Type.Optional(AmountSchema),
    payment: Type.Optional(PaymentSchema),
    payment_original: Type.Optional(PaymentSchema),
    payment_latest: Type.Optional(PaymentSchema),
  },
  { ref: 'PaymentAutoAllocateRead' },
)

export type PaymentAutoAllocateRead = Static<typeof PaymentAutoAllocateReadSchema>

export const PaymentAutoAllocateUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentAutoAllocateUpdate' },
)

export type PaymentAutoAllocateUpdate = Static<typeof PaymentAutoAllocateUpdateSchema>

export const PaymentAutoAllocateUserListingSchema = Type.Object(
  { PaymentAutoAllocate: Type.Optional(PaymentAutoAllocateSchema) },
  { ref: 'PaymentAutoAllocateUserListing' },
)

export type PaymentAutoAllocateUserListing = Static<typeof PaymentAutoAllocateUserListingSchema>

export const PaymentBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentBatchCreate' },
)

export type PaymentBatchCreate = Static<typeof PaymentBatchCreateSchema>

export const PaymentBatchListingSchema = Type.Object(
  { payments: Type.Optional(PaymentBatchAnchoredPaymentSchema) },
  { ref: 'PaymentBatchListing' },
)

export type PaymentBatchListing = Static<typeof PaymentBatchListingSchema>

export const PaymentBatchReadSchema = Type.Object(
  { payments: Type.Optional(PaymentBatchAnchoredPaymentSchema) },
  { ref: 'PaymentBatchRead' },
)

export type PaymentBatchRead = Static<typeof PaymentBatchReadSchema>

export const PaymentBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentBatchUpdate' },
)

export type PaymentBatchUpdate = Static<typeof PaymentBatchUpdateSchema>

export const PaymentCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created Payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentCreate' },
)

export type PaymentCreate = Static<typeof PaymentCreateSchema>

export const PaymentListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created Payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the Payment was done.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description:
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description:
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_arrival_expected: Type.Optional(PaymentArrivalExpectedSchema),
    bunqto_status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_sub_status: Type.Optional(
      Type.String({
        description: 'The sub status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_share_url: Type.Optional(
      Type.String({
        description: 'The status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_expiry: Type.Optional(
      Type.String({
        description: 'When bunq.to payment is about to expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the bunq.to payment was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The Attachments attached to the Payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    batch_id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentBatch if this Payment was part of one.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_id: Type.Optional(
      Type.Integer({
        description: 'The id of the JobScheduled if the Payment was scheduled.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    geolocation: Type.Optional(GeolocationSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    balance_after_mutation: Type.Optional(AmountSchema),
    payment_auto_allocate_instance: Type.Optional(PaymentAutoAllocateInstanceSchema),
    payment_suspended_outgoing: Type.Optional(PaymentSuspendedOutgoingSchema),
    payment_fee: Type.Optional(PaymentFeeSchema),
  },
  { ref: 'PaymentListing' },
)

export type PaymentListing = Static<typeof PaymentListingSchema>

export const PaymentReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created Payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the Payment was done.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description:
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description:
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_arrival_expected: Type.Optional(PaymentArrivalExpectedSchema),
    bunqto_status: Type.Optional(
      Type.String({
        description: 'The status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_sub_status: Type.Optional(
      Type.String({
        description: 'The sub status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_share_url: Type.Optional(
      Type.String({
        description: 'The status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_expiry: Type.Optional(
      Type.String({
        description: 'When bunq.to payment is about to expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the bunq.to payment was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The Attachments attached to the Payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    batch_id: Type.Optional(
      Type.Integer({
        description: 'The id of the PaymentBatch if this Payment was part of one.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_id: Type.Optional(
      Type.Integer({
        description: 'The id of the JobScheduled if the Payment was scheduled.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    geolocation: Type.Optional(GeolocationSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    balance_after_mutation: Type.Optional(AmountSchema),
    payment_auto_allocate_instance: Type.Optional(PaymentAutoAllocateInstanceSchema),
    payment_suspended_outgoing: Type.Optional(PaymentSuspendedOutgoingSchema),
    payment_fee: Type.Optional(PaymentFeeSchema),
  },
  { ref: 'PaymentRead' },
)

export type PaymentRead = Static<typeof PaymentReadSchema>

export const PaymentServiceProviderCredentialSchema = Type.Object(
  {
    client_payment_service_provider_certificate: Type.String({
      description: 'Payment Services Directive 2 compatible QSEAL certificate',
      readOnly: false,
      writeOnly: true,
    }),
    client_payment_service_provider_certificate_chain: Type.String({
      description: 'Intermediate and root certificate belonging to the provided certificate.',
      readOnly: false,
      writeOnly: true,
    }),
    client_public_key_signature: Type.String({
      description:
        'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'PaymentServiceProviderCredential' },
)

export type PaymentServiceProviderCredential = Static<typeof PaymentServiceProviderCredentialSchema>

export const PaymentServiceProviderCredentialCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentServiceProviderCredentialCreate' },
)

export type PaymentServiceProviderCredentialCreate = Static<
  typeof PaymentServiceProviderCredentialCreateSchema
>

export const PermittedDeviceSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the device that may use the credential.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    ip: Type.Optional(
      Type.String({
        description: 'The IP address of the device that may use the credential.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PermittedDevice' },
)

export type PermittedDevice = Static<typeof PermittedDeviceSchema>

export const PaymentServiceProviderCredentialReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the credential.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the credential object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the credential object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the credential.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_time: Type.Optional(
      Type.String({
        description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    token_value: Type.Optional(
      Type.String({
        description: 'When the status is PENDING_FIRST_USE: the value of the token.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    permitted_device: Type.Optional(PermittedDeviceSchema),
  },
  { ref: 'PaymentServiceProviderCredentialRead' },
)

export type PaymentServiceProviderCredentialRead = Static<
  typeof PaymentServiceProviderCredentialReadSchema
>

export const PaymentServiceProviderDraftPaymentSchema = Type.Object(
  {
    sender_iban: Type.String({
      description: 'The IBAN of the sender.',
      readOnly: false,
      writeOnly: false,
    }),
    sender_name: Type.Optional(
      Type.String({ description: 'The name of the sender.', readOnly: false, writeOnly: true }),
    ),
    counterparty_iban: Type.String({
      description: 'The IBAN of the counterparty.',
      readOnly: false,
      writeOnly: true,
    }),
    counterparty_name: Type.String({
      description: 'The name of the counterparty.',
      readOnly: false,
      writeOnly: true,
    }),
    description: Type.String({
      description: 'Description of the payment.',
      readOnly: false,
      writeOnly: true,
    }),
    amount: AmountSchema,
    status: Type.Optional(
      Type.String({
        description:
          'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentServiceProviderDraftPayment' },
)

export type PaymentServiceProviderDraftPayment = Static<
  typeof PaymentServiceProviderDraftPaymentSchema
>

export const PaymentServiceProviderDraftPaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentServiceProviderDraftPaymentCreate' },
)

export type PaymentServiceProviderDraftPaymentCreate = Static<
  typeof PaymentServiceProviderDraftPaymentCreateSchema
>

export const PaymentServiceProviderDraftPaymentListingSchema = Type.Object(
  {
    sender_iban: Type.Optional(
      Type.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
    ),
    receiver_iban: Type.Optional(
      Type.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
    ),
    amount: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the draft payment',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentServiceProviderDraftPaymentListing' },
)

export type PaymentServiceProviderDraftPaymentListing = Static<
  typeof PaymentServiceProviderDraftPaymentListingSchema
>

export const PaymentServiceProviderDraftPaymentReadSchema = Type.Object(
  {
    sender_iban: Type.Optional(
      Type.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
    ),
    receiver_iban: Type.Optional(
      Type.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
    ),
    amount: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.String({
        description: 'The status of the draft payment',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentServiceProviderDraftPaymentRead' },
)

export type PaymentServiceProviderDraftPaymentRead = Static<
  typeof PaymentServiceProviderDraftPaymentReadSchema
>

export const PaymentServiceProviderDraftPaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentServiceProviderDraftPaymentUpdate' },
)

export type PaymentServiceProviderDraftPaymentUpdate = Static<
  typeof PaymentServiceProviderDraftPaymentUpdateSchema
>

export const PaymentServiceProviderIssuerTransactionSchema = Type.Object(
  {
    counterparty_alias: PointerSchema,
    amount: AmountSchema,
    description: Type.String({
      description:
        'The description of this transaction, to be shown to the user and to the counter party.',
      readOnly: false,
      writeOnly: false,
    }),
    url_redirect: Type.String({
      description:
        'The url to which the user should be redirected once the transaction is accepted or rejected.',
      readOnly: false,
      writeOnly: false,
    }),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the transaction. Can only be used for cancelling the transaction.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PaymentServiceProviderIssuerTransaction' },
)

export type PaymentServiceProviderIssuerTransaction = Static<
  typeof PaymentServiceProviderIssuerTransactionSchema
>

export const PaymentServiceProviderIssuerTransactionCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentServiceProviderIssuerTransactionCreate' },
)

export type PaymentServiceProviderIssuerTransactionCreate = Static<
  typeof PaymentServiceProviderIssuerTransactionCreateSchema
>

export const PaymentServiceProviderIssuerTransactionListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of this transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The time this transaction was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The time this transaction was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: 'The public uuid used to identify this transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description of this transaction, to be shown to the user and to the counter party.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    url_redirect: Type.Optional(
      Type.String({
        description:
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the transaction. Can only be used for cancelling the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'PaymentServiceProviderIssuerTransactionListing' },
)

export type PaymentServiceProviderIssuerTransactionListing = Static<
  typeof PaymentServiceProviderIssuerTransactionListingSchema
>

export const PaymentServiceProviderIssuerTransactionReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of this transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The time this transaction was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The time this transaction was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: 'The public uuid used to identify this transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount: Type.Optional(AmountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description of this transaction, to be shown to the user and to the counter party.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    url_redirect: Type.Optional(
      Type.String({
        description:
          'The url to which the user should be redirected once the transaction is accepted or rejected.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the transaction. Can only be used for cancelling the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
  },
  { ref: 'PaymentServiceProviderIssuerTransactionRead' },
)

export type PaymentServiceProviderIssuerTransactionRead = Static<
  typeof PaymentServiceProviderIssuerTransactionReadSchema
>

export const PaymentServiceProviderIssuerTransactionUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PaymentServiceProviderIssuerTransactionUpdate' },
)

export type PaymentServiceProviderIssuerTransactionUpdate = Static<
  typeof PaymentServiceProviderIssuerTransactionUpdateSchema
>

export const PermittedIpSchema = Type.Object(
  {
    ip: Type.String({ description: 'The IP address.', readOnly: false, writeOnly: false }),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PermittedIp' },
)

export type PermittedIp = Static<typeof PermittedIpSchema>

export const PermittedIpCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PermittedIpCreate' },
)

export type PermittedIpCreate = Static<typeof PermittedIpCreateSchema>

export const PermittedIpListingSchema = Type.Object(
  {
    ip: Type.Optional(
      Type.String({ description: 'The IP address.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PermittedIpListing' },
)

export type PermittedIpListing = Static<typeof PermittedIpListingSchema>

export const PermittedIpReadSchema = Type.Object(
  {
    ip: Type.Optional(
      Type.String({ description: 'The IP address.', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'PermittedIpRead' },
)

export type PermittedIpRead = Static<typeof PermittedIpReadSchema>

export const PermittedIpUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'PermittedIpUpdate' },
)

export type PermittedIpUpdate = Static<typeof PermittedIpUpdateSchema>

export const RequestInquiryBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'RequestInquiryBatchCreate' },
)

export type RequestInquiryBatchCreate = Static<typeof RequestInquiryBatchCreateSchema>

export const RequestInquiryBatchListingSchema = Type.Object(
  {
    request_inquiries: Type.Optional(
      Type.Array(RequestInquirySchema, {
        description: 'The list of requests that were made.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_amount_inquired: Type.Optional(AmountSchema),
    reference_split_the_bill: Type.Optional(RequestReferenceSplitTheBillAnchorObjectSchema),
  },
  { ref: 'RequestInquiryBatchListing' },
)

export type RequestInquiryBatchListing = Static<typeof RequestInquiryBatchListingSchema>

export const RequestInquiryBatchReadSchema = Type.Object(
  {
    request_inquiries: Type.Optional(
      Type.Array(RequestInquirySchema, {
        description: 'The list of requests that were made.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    total_amount_inquired: Type.Optional(AmountSchema),
    reference_split_the_bill: Type.Optional(RequestReferenceSplitTheBillAnchorObjectSchema),
  },
  { ref: 'RequestInquiryBatchRead' },
)

export type RequestInquiryBatchRead = Static<typeof RequestInquiryBatchReadSchema>

export const RequestInquiryBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'RequestInquiryBatchUpdate' },
)

export type RequestInquiryBatchUpdate = Static<typeof RequestInquiryBatchUpdateSchema>

export const RequestInquiryCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'RequestInquiryCreate' },
)

export type RequestInquiryCreate = Static<typeof RequestInquiryCreateSchema>

export const RequestInquiryListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    amount_responded: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    user_alias_revoked: Type.Optional(LabelUserSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description of the inquiry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The attachments attached to the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the request.', readOnly: true, writeOnly: false }),
    ),
    batch_id: Type.Optional(
      Type.Integer({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_id: Type.Optional(
      Type.Integer({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqme_share_url: Type.Optional(
      Type.String({
        description: 'The url that points to the bunq.me request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    geolocation: Type.Optional(GeolocationSchema),
    reference_split_the_bill: Type.Optional(RequestReferenceSplitTheBillAnchorObjectSchema),
  },
  { ref: 'RequestInquiryListing' },
)

export type RequestInquiryListing = Static<typeof RequestInquiryListingSchema>

export const RequestInquiryReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the created RequestInquiry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    amount_responded: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    user_alias_revoked: Type.Optional(LabelUserSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description of the inquiry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The attachments attached to the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the request.', readOnly: true, writeOnly: false }),
    ),
    batch_id: Type.Optional(
      Type.Integer({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_id: Type.Optional(
      Type.Integer({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqme_share_url: Type.Optional(
      Type.String({
        description: 'The url that points to the bunq.me request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    geolocation: Type.Optional(GeolocationSchema),
    reference_split_the_bill: Type.Optional(RequestReferenceSplitTheBillAnchorObjectSchema),
  },
  { ref: 'RequestInquiryRead' },
)

export type RequestInquiryRead = Static<typeof RequestInquiryReadSchema>

export const RequestInquiryUpdateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the payment request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the payment request's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the payment request's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the payment request was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the payment request expired.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account the request response applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    amount_responded: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    user_alias_revoked: Type.Optional(LabelUserSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description: 'The description of the inquiry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_reference: Type.Optional(
      Type.String({
        description:
          "The client's custom reference that was attached to the request and the mutation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(BunqIdSchema, {
        description: 'The attachments attached to the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status of the request.', readOnly: true, writeOnly: false }),
    ),
    batch_id: Type.Optional(
      Type.Integer({
        description: 'The id of the batch if the request was part of a batch.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_id: Type.Optional(
      Type.Integer({
        description: 'The id of the scheduled job if the request was scheduled.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestInquiry must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    geolocation: Type.Optional(GeolocationSchema),
    reference_split_the_bill: Type.Optional(RequestReferenceSplitTheBillAnchorObjectSchema),
  },
  { ref: 'RequestInquiryUpdate' },
)

export type RequestInquiryUpdate = Static<typeof RequestInquiryUpdateSchema>

export const RequestResponseListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the Request Response.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the Request Response was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description:
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_refund_requested: Type.Optional(
      Type.String({
        description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_refunded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was refunded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_refund_requested: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    amount_responded: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    attachment: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    geolocation: Type.Optional(GeolocationSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description:
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_billing: Type.Optional(AddressSchema),
    address_shipping: Type.Optional(AddressSchema),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description:
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    registration_action: Type.Optional(
      Type.String({
        description:
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    eligible_whitelist_id: Type.Optional(
      Type.Integer({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    event_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the latest event for the request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_preferred_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the monetary account this user prefers to pay the request from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'RequestResponseListing' },
)

export type RequestResponseListing = Static<typeof RequestResponseListingSchema>

export const RequestResponseReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the Request Response.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp when the Request Response was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description:
          'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_refund_requested: Type.Optional(
      Type.String({
        description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_refunded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was refunded.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    user_refund_requested: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    amount_responded: Type.Optional(AmountSchema),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    attachment: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    geolocation: Type.Optional(GeolocationSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description:
          'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_billing: Type.Optional(AddressSchema),
    address_shipping: Type.Optional(AddressSchema),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description:
          'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    registration_action: Type.Optional(
      Type.String({
        description:
          'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    eligible_whitelist_id: Type.Optional(
      Type.Integer({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    event_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the latest event for the request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_preferred_id: Type.Optional(
      Type.Integer({
        description: 'The ID of the monetary account this user prefers to pay the request from.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'RequestResponseRead' },
)

export type RequestResponseRead = Static<typeof RequestResponseReadSchema>

export const RequestResponseUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'RequestResponseUpdate' },
)

export type RequestResponseUpdate = Static<typeof RequestResponseUpdateSchema>

export const SandboxUserCompanySchema = Type.Object({}, { ref: 'SandboxUserCompany' })

export type SandboxUserCompany = Static<typeof SandboxUserCompanySchema>

export const SandboxUserCompanyCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'SandboxUserCompanyCreate' },
)

export type SandboxUserCompanyCreate = Static<typeof SandboxUserCompanyCreateSchema>

export const SandboxUserPersonSchema = Type.Object({}, { ref: 'SandboxUserPerson' })

export type SandboxUserPerson = Static<typeof SandboxUserPersonSchema>

export const SandboxUserPersonCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'SandboxUserPersonCreate' },
)

export type SandboxUserPersonCreate = Static<typeof SandboxUserPersonCreateSchema>

export const ScheduleInstanceListingSchema = Type.Object(
  {
    state: Type.Optional(
      Type.String({
        description:
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_start: Type.Optional(
      Type.String({
        description: 'The schedule start time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The schedule end time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'The message when the scheduled instance has run and failed due to user error.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_object: Type.Optional(ScheduleAnchorObjectSchema),
    result_object: Type.Optional(ScheduleInstanceAnchorObjectSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ScheduleInstanceListing' },
)

export type ScheduleInstanceListing = Static<typeof ScheduleInstanceListingSchema>

export const ScheduleInstanceReadSchema = Type.Object(
  {
    state: Type.Optional(
      Type.String({
        description:
          'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_start: Type.Optional(
      Type.String({
        description: 'The schedule start time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The schedule end time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description:
          'The message when the scheduled instance has run and failed due to user error.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_object: Type.Optional(ScheduleAnchorObjectSchema),
    result_object: Type.Optional(ScheduleInstanceAnchorObjectSchema),
    request_reference_split_the_bill: Type.Optional(
      Type.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ScheduleInstanceRead' },
)

export type ScheduleInstanceRead = Static<typeof ScheduleInstanceReadSchema>

export const ScheduleInstanceUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ScheduleInstanceUpdate' },
)

export type ScheduleInstanceUpdate = Static<typeof ScheduleInstanceUpdateSchema>

export const ScheduleListingSchema = Type.Object(
  {
    time_start: Type.Optional(
      Type.String({
        description: 'The schedule start time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The schedule end time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    recurrence_unit: Type.Optional(
      Type.String({
        description:
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    recurrence_size: Type.Optional(
      Type.Integer({
        description:
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(ScheduleAnchorObjectSchema),
  },
  { ref: 'ScheduleListing' },
)

export type ScheduleListing = Static<typeof ScheduleListingSchema>

export const SchedulePaymentBatchCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'SchedulePaymentBatchCreate' },
)

export type SchedulePaymentBatchCreate = Static<typeof SchedulePaymentBatchCreateSchema>

export const SchedulePaymentBatchDeleteSchema = Type.Object(
  {},
  { ref: 'SchedulePaymentBatchDelete' },
)

export type SchedulePaymentBatchDelete = Static<typeof SchedulePaymentBatchDeleteSchema>

export const SchedulePaymentBatchReadSchema = Type.Object(
  {
    payments: Type.Optional(
      Type.Array(SchedulePaymentEntrySchema, {
        description: 'The payment details.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    schedule: Type.Optional(ScheduleSchema),
  },
  { ref: 'SchedulePaymentBatchRead' },
)

export type SchedulePaymentBatchRead = Static<typeof SchedulePaymentBatchReadSchema>

export const SchedulePaymentBatchUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'SchedulePaymentBatchUpdate' },
)

export type SchedulePaymentBatchUpdate = Static<typeof SchedulePaymentBatchUpdateSchema>

export const SchedulePaymentCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'SchedulePaymentCreate' },
)

export type SchedulePaymentCreate = Static<typeof SchedulePaymentCreateSchema>

export const SchedulePaymentDeleteSchema = Type.Object({}, { ref: 'SchedulePaymentDelete' })

export type SchedulePaymentDelete = Static<typeof SchedulePaymentDeleteSchema>

export const SchedulePaymentListingSchema = Type.Object(
  {
    payment: Type.Optional(SchedulePaymentEntrySchema),
    schedule: Type.Optional(ScheduleSchema),
    status: Type.Optional(
      Type.String({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    purpose: Type.Optional(
      Type.String({ description: 'The schedule purpose.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'SchedulePaymentListing' },
)

export type SchedulePaymentListing = Static<typeof SchedulePaymentListingSchema>

export const SchedulePaymentReadSchema = Type.Object(
  {
    payment: Type.Optional(SchedulePaymentEntrySchema),
    schedule: Type.Optional(ScheduleSchema),
    status: Type.Optional(
      Type.String({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    purpose: Type.Optional(
      Type.String({ description: 'The schedule purpose.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'SchedulePaymentRead' },
)

export type SchedulePaymentRead = Static<typeof SchedulePaymentReadSchema>

export const SchedulePaymentUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'SchedulePaymentUpdate' },
)

export type SchedulePaymentUpdate = Static<typeof SchedulePaymentUpdateSchema>

export const ScheduleReadSchema = Type.Object(
  {
    time_start: Type.Optional(
      Type.String({
        description: 'The schedule start time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_end: Type.Optional(
      Type.String({
        description: 'The schedule end time (UTC).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    recurrence_unit: Type.Optional(
      Type.String({
        description:
          'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    recurrence_size: Type.Optional(
      Type.Integer({
        description:
          'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    object: Type.Optional(ScheduleAnchorObjectSchema),
  },
  { ref: 'ScheduleRead' },
)

export type ScheduleRead = Static<typeof ScheduleReadSchema>

export const ScheduleUserListingSchema = Type.Object({}, { ref: 'ScheduleUserListing' })

export type ScheduleUserListing = Static<typeof ScheduleUserListingSchema>

export const ServerErrorSchema = Type.Object({}, { ref: 'ServerError' })

export type ServerError = Static<typeof ServerErrorSchema>

export const ServerErrorCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ServerErrorCreate' },
)

export type ServerErrorCreate = Static<typeof ServerErrorCreateSchema>

export const SessionDeleteSchema = Type.Object({}, { ref: 'SessionDelete' })

export type SessionDelete = Static<typeof SessionDeleteSchema>

export const SessionServerSchema = Type.Object(
  {
    secret: Type.String({
      description:
        'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'SessionServer' },
)

export type SessionServer = Static<typeof SessionServerSchema>

export const SessionServerTokenSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the Token.', readOnly: true, writeOnly: false }),
    ),
    token: Type.Optional(
      Type.String({
        description:
          'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'SessionServerToken' },
)

export type SessionServerToken = Static<typeof SessionServerTokenSchema>

export const UserPersonSchema = Type.Object(
  {
    subscription_type: Type.Optional(
      Type.String({
        description: 'The subscription type the user should start on.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    first_name: Type.Optional(
      Type.String({ description: "The person's first name.", readOnly: false, writeOnly: false }),
    ),
    middle_name: Type.Optional(
      Type.String({ description: "The person's middle name.", readOnly: false, writeOnly: false }),
    ),
    last_name: Type.Optional(
      Type.String({ description: "The person's last name.", readOnly: false, writeOnly: false }),
    ),
    public_nick_name: Type.Optional(
      Type.String({
        description: 'The public nick name for the person.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    address_main: Type.Optional(AddressSchema),
    address_postal: Type.Optional(AddressSchema),
    avatar_uuid: Type.Optional(
      Type.String({
        description: "The public UUID of the user's avatar.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
    tax_resident: Type.Optional(
      Type.Array(TaxResidentSchema, {
        description: "The user's tax residence numbers for different countries.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    document_type: Type.Optional(
      Type.String({
        description: 'The type of identification document the person registered with.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    document_number: Type.Optional(
      Type.String({
        description: 'The identification document number the person registered with.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    document_country_of_issuance: Type.Optional(
      Type.String({
        description:
          'The country which issued the identification document the person registered with.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    document_front_attachment_id: Type.Optional(
      Type.Integer({
        description:
          'The reference to the uploaded picture/scan of the front side of the identification document.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    document_back_attachment_id: Type.Optional(
      Type.Integer({
        description:
          'The reference to the uploaded picture/scan of the back side of the identification document.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    date_of_birth: Type.Optional(
      Type.String({
        description: "The person's date of birth. Accepts ISO8601 date formats.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    nationality: Type.Optional(
      Type.String({
        description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    all_nationality: Type.Optional(
      Type.Array(Type.String(), {
        description: "All of the person's nationalities.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
        readOnly: false,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    legal_guardian_alias: Type.Optional(PointerSchema),
    session_timeout: Type.Optional(
      Type.Integer({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    daily_limit_without_confirmation_login: Type.Optional(AmountSchema),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name for the person.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    signup_track_type: Type.Optional(
      Type.String({
        description: 'The type of signup track the user is following.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the modified person object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the person object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the person object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({ description: "The person's public UUID.", readOnly: true, writeOnly: false }),
    ),
    legal_name: Type.Optional(
      Type.String({ description: "The person's legal name.", readOnly: true, writeOnly: false }),
    ),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases of the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    place_of_birth: Type.Optional(
      Type.String({
        description: "The person's place of birth.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    country_of_birth: Type.Optional(
      Type.String({
        description:
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    version_terms_of_service: Type.Optional(
      Type.String({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterSchema, {
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relations: Type.Optional(
      Type.Array(RelationUserSchema, {
        description: 'The relations for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserPerson' },
)

export type UserPerson = Static<typeof UserPersonSchema>

export const UserPaymentServiceProviderSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the user.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the user object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the user object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    certificate_distinguished_name: Type.Optional(
      Type.String({
        description: 'The distinguished name from the certificate used to identify this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases of the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    status: Type.Optional(
      Type.String({
        description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description: 'The user sub-status. Can be: NONE',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The providers's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name for the provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_nick_name: Type.Optional(
      Type.String({
        description: 'The public nick name for the provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    session_timeout: Type.Optional(
      Type.Integer({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserPaymentServiceProvider' },
)

export type UserPaymentServiceProvider = Static<typeof UserPaymentServiceProviderSchema>

export const UserApiKeyAnchoredUserSchema = Type.Object(
  {
    UserPerson: Type.Optional(UserPersonSchema),
    UserCompany: Type.Optional(UserCompanySchema),
    UserPaymentServiceProvider: Type.Optional(UserPaymentServiceProviderSchema),
  },
  { ref: 'UserApiKeyAnchoredUser' },
)

export type UserApiKeyAnchoredUser = Static<typeof UserApiKeyAnchoredUserSchema>

export const UserApiKeySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the user.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the user object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the user object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    requested_by_user: Type.Optional(UserApiKeyAnchoredUserSchema),
    granted_by_user: Type.Optional(UserApiKeyAnchoredUserSchema),
  },
  { ref: 'UserApiKey' },
)

export type UserApiKey = Static<typeof UserApiKeySchema>

export const SessionServerCreateSchema = Type.Object(
  {
    Id: Type.Optional(BunqIdSchema),
    Token: Type.Optional(SessionServerTokenSchema),
    UserCompany: Type.Optional(UserCompanySchema),
    UserPerson: Type.Optional(UserPersonSchema),
    UserApiKey: Type.Optional(UserApiKeySchema),
    UserPaymentServiceProvider: Type.Optional(UserPaymentServiceProviderSchema),
  },
  { ref: 'SessionServerCreate' },
)

export type SessionServerCreate = Static<typeof SessionServerCreateSchema>

export const ShareInviteMonetaryAccountInquiryCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountInquiryCreate' },
)

export type ShareInviteMonetaryAccountInquiryCreate = Static<
  typeof ShareInviteMonetaryAccountInquiryCreateSchema
>

export const ShareInviteMonetaryAccountInquiryListingSchema = Type.Object(
  {
    alias: Type.Optional(LabelMonetaryAccountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    user_alias_revoked: Type.Optional(LabelUserSchema),
    counter_user_alias: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account the share applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    access_type: Type.Optional(
      Type.String({
        description: 'Type of access that is in place.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relationship: Type.Optional(
      Type.String({
        description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountInquiryListing' },
)

export type ShareInviteMonetaryAccountInquiryListing = Static<
  typeof ShareInviteMonetaryAccountInquiryListingSchema
>

export const ShareInviteMonetaryAccountInquiryReadSchema = Type.Object(
  {
    alias: Type.Optional(LabelMonetaryAccountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    user_alias_revoked: Type.Optional(LabelUserSchema),
    counter_user_alias: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account the share applies to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    access_type: Type.Optional(
      Type.String({
        description: 'Type of access that is in place.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relationship: Type.Optional(
      Type.String({
        description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the newly created share invite.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountInquiryRead' },
)

export type ShareInviteMonetaryAccountInquiryRead = Static<
  typeof ShareInviteMonetaryAccountInquiryReadSchema
>

export const ShareInviteMonetaryAccountInquiryUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ShareInviteMonetaryAccountInquiryUpdate' },
)

export type ShareInviteMonetaryAccountInquiryUpdate = Static<
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema
>

export const ShareInviteMonetaryAccountResponseListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the ShareInviteBankResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp of the ShareInviteBankResponse creation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp of the ShareInviteBankResponse last update.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counter_alias: Type.Optional(LabelMonetaryAccountSchema),
    user_alias_cancelled: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    draft_share_invite_bank_id: Type.Optional(
      Type.Integer({
        description: 'The id of the draft share invite bank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    share_detail: Type.Optional(ShareDetailSchema),
    access_type: Type.Optional(
      Type.String({
        description:
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relation_user: Type.Optional(RelationUserSchema),
    share_type: Type.Optional(
      Type.String({
        description: 'The share type, either STANDARD or MUTUAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'The start date of this share.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'The expiration date of this share.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of this share. It is basically the monetary account description.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountResponseListing' },
)

export type ShareInviteMonetaryAccountResponseListing = Static<
  typeof ShareInviteMonetaryAccountResponseListingSchema
>

export const ShareInviteMonetaryAccountResponseReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the ShareInviteBankResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: 'The timestamp of the ShareInviteBankResponse creation.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The timestamp of the ShareInviteBankResponse last update.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counter_alias: Type.Optional(LabelMonetaryAccountSchema),
    user_alias_cancelled: Type.Optional(LabelUserSchema),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description:
          'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    draft_share_invite_bank_id: Type.Optional(
      Type.Integer({
        description: 'The id of the draft share invite bank.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    share_detail: Type.Optional(ShareDetailSchema),
    access_type: Type.Optional(
      Type.String({
        description:
          'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relation_user: Type.Optional(RelationUserSchema),
    share_type: Type.Optional(
      Type.String({
        description: 'The share type, either STANDARD or MUTUAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    start_date: Type.Optional(
      Type.String({
        description: 'The start date of this share.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    end_date: Type.Optional(
      Type.String({
        description: 'The expiration date of this share.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of this share. It is basically the monetary account description.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'ShareInviteMonetaryAccountResponseRead' },
)

export type ShareInviteMonetaryAccountResponseRead = Static<
  typeof ShareInviteMonetaryAccountResponseReadSchema
>

export const ShareInviteMonetaryAccountResponseUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'ShareInviteMonetaryAccountResponseUpdate' },
)

export type ShareInviteMonetaryAccountResponseUpdate = Static<
  typeof ShareInviteMonetaryAccountResponseUpdateSchema
>

export const SofortMerchantTransactionListingSchema = Type.Object(
  {
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this sofort merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount_guaranteed: Type.Optional(AmountSchema),
    amount_requested: Type.Optional(AmountSchema),
    issuer: Type.Optional(
      Type.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: Type.Optional(
      Type.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The error message of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transaction_identifier: Type.Optional(
      Type.String({
        description: "The 'transaction ID' of the Sofort transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'SofortMerchantTransactionListing' },
)

export type SofortMerchantTransactionListing = Static<typeof SofortMerchantTransactionListingSchema>

export const SofortMerchantTransactionReadSchema = Type.Object(
  {
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the monetary account this sofort merchant transaction links to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    amount_guaranteed: Type.Optional(AmountSchema),
    amount_requested: Type.Optional(AmountSchema),
    issuer: Type.Optional(
      Type.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: Type.Optional(
      Type.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: Type.Optional(
      Type.Array(ErrorSchema, {
        description: 'The error message of the transaction.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    transaction_identifier: Type.Optional(
      Type.String({
        description: "The 'transaction ID' of the Sofort transaction.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'SofortMerchantTransactionRead' },
)

export type SofortMerchantTransactionRead = Static<typeof SofortMerchantTransactionReadSchema>

export const TokenQrRequestIdealSchema = Type.Object(
  {
    token: Type.String({
      description: 'The token passed from a site or read from a QR code.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'TokenQrRequestIdeal' },
)

export type TokenQrRequestIdeal = Static<typeof TokenQrRequestIdealSchema>

export const TokenQrRequestIdealCreateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_responded: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The timestamp of when the RequestResponse expired or will expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_id: Type.Optional(
      Type.Integer({
        description: 'The id of the MonetaryAccount the RequestResponse was received on.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_inquired: Type.Optional(AmountSchema),
    amount_responded: Type.Optional(AmountSchema),
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    description: Type.Optional(
      Type.String({
        description:
          'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    attachment: Type.Optional(
      Type.Array(AttachmentSchema, {
        description: 'The Attachments attached to the RequestResponse.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the created RequestResponse. Can only be PENDING.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    minimum_age: Type.Optional(
      Type.Integer({
        description: 'The minimum age the user accepting the RequestResponse must have.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    require_address: Type.Optional(
      Type.String({
        description: 'Whether or not an address must be provided on accept.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_shipping: Type.Optional(AddressSchema),
    address_billing: Type.Optional(AddressSchema),
    geolocation: Type.Optional(GeolocationSchema),
    redirect_url: Type.Optional(
      Type.String({
        description: 'The URL which the user is sent to after accepting or rejecting the Request.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the RequestResponse. Can be only be IDEAL.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: Type.Optional(
      Type.String({
        description: 'The subtype of the RequestResponse. Can be only be NONE.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    eligible_whitelist_id: Type.Optional(
      Type.Integer({
        description: 'The whitelist id for this action or null.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TokenQrRequestIdealCreate' },
)

export type TokenQrRequestIdealCreate = Static<typeof TokenQrRequestIdealCreateSchema>

export const TokenQrRequestSofortSchema = Type.Object(
  {
    token: Type.String({
      description: 'The token passed from a site or read from a QR code.',
      readOnly: false,
      writeOnly: true,
    }),
  },
  { ref: 'TokenQrRequestSofort' },
)

export type TokenQrRequestSofort = Static<typeof TokenQrRequestSofortSchema>

export const TokenQrRequestSofortCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TokenQrRequestSofortCreate' },
)

export type TokenQrRequestSofortCreate = Static<typeof TokenQrRequestSofortCreateSchema>

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'The parameter key.', readOnly: true, writeOnly: false }),
    ),
    parameter_name: Type.Optional(
      Type.String({ description: 'The parameter label.', readOnly: true, writeOnly: false }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description: 'Shows whether the parameter is required or not.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TransferwiseRequirementFieldGroupValidationAsyncParams' },
)

export type TransferwiseRequirementFieldGroupValidationAsyncParams = Static<
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema
>

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description: 'The url to be used to validate user input.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    params: Type.Optional(TransferwiseRequirementFieldGroupValidationAsyncParamsSchema),
  },
  { ref: 'TransferwiseRequirementFieldGroupValidationAsync' },
)

export type TransferwiseRequirementFieldGroupValidationAsync = Static<
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema
>

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'The key.', readOnly: true, writeOnly: false })),
    name: Type.Optional(
      Type.String({ description: 'The label.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'TransferwiseRequirementFieldGroupValuesAllowed' },
)

export type TransferwiseRequirementFieldGroupValuesAllowed = Static<
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema
>

export const TransferwiseRequirementFieldGroupSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'The key of the field. This is the value to send as input.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The field\'s input type: "text", "select" or "radio".',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The field name.', readOnly: true, writeOnly: false }),
    ),
    refresh_requirements_on_change: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the field is required.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    display_format: Type.Optional(
      Type.String({
        description: 'Formatting mask to guide user input.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    example: Type.Optional(
      Type.String({
        description: 'An example value for this field.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    min_length: Type.Optional(
      Type.String({
        description: "The minimum length of the field's value.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    max_length: Type.Optional(
      Type.String({
        description: "The maximum length of the field's value.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    validation_regexp: Type.Optional(
      Type.String({
        description: 'A regular expression which may be used to validate the user input.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    validation_async: Type.Optional(TransferwiseRequirementFieldGroupValidationAsyncSchema),
    values_allowed: Type.Optional(TransferwiseRequirementFieldGroupValuesAllowedSchema),
  },
  { ref: 'TransferwiseRequirementFieldGroup' },
)

export type TransferwiseRequirementFieldGroup = Static<
  typeof TransferwiseRequirementFieldGroupSchema
>

export const TransferwiseRequirementFieldSchema = Type.Object(
  {
    key: Type.String({
      description: 'The name of the required field.',
      readOnly: false,
      writeOnly: true,
    }),
    value: Type.String({
      description: 'The value of the required field.',
      readOnly: false,
      writeOnly: true,
    }),
    name: Type.Optional(
      Type.String({
        description: 'The descriptive label of the field.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    group: Type.Optional(TransferwiseRequirementFieldGroupSchema),
  },
  { ref: 'TransferwiseRequirementField' },
)

export type TransferwiseRequirementField = Static<typeof TransferwiseRequirementFieldSchema>

export const TransferwiseAccountQuoteSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The country of the receiving account.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    name_account_holder: Type.String({
      description: 'The name of the account holder.',
      readOnly: false,
      writeOnly: false,
    }),
    type: Type.String({
      description:
        'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
      readOnly: false,
      writeOnly: true,
    }),
    detail: Type.Optional(
      Type.Array(TransferwiseRequirementFieldSchema, {
        description:
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'TransferwiseAccountQuote' },
)

export type TransferwiseAccountQuote = Static<typeof TransferwiseAccountQuoteSchema>

export const TransferwiseAccountQuoteCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseAccountQuoteCreate' },
)

export type TransferwiseAccountQuoteCreate = Static<typeof TransferwiseAccountQuoteCreateSchema>

export const TransferwiseAccountQuoteDeleteSchema = Type.Object(
  {},
  { ref: 'TransferwiseAccountQuoteDelete' },
)

export type TransferwiseAccountQuoteDelete = Static<typeof TransferwiseAccountQuoteDeleteSchema>

export const TransferwiseAccountQuoteListingSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description: "Transferwise's id of the account.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency the account.', readOnly: true, writeOnly: false }),
    ),
    country: Type.Optional(
      Type.String({ description: 'The country of the account.', readOnly: true, writeOnly: false }),
    ),
    name_account_holder: Type.Optional(
      Type.String({
        description: 'The name of the account holder.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    account_number: Type.Optional(
      Type.String({ description: 'The account number.', readOnly: true, writeOnly: false }),
    ),
    bank_code: Type.Optional(
      Type.String({ description: 'The bank code.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'TransferwiseAccountQuoteListing' },
)

export type TransferwiseAccountQuoteListing = Static<typeof TransferwiseAccountQuoteListingSchema>

export const TransferwiseAccountQuoteReadSchema = Type.Object(
  {
    account_id: Type.Optional(
      Type.String({
        description: "Transferwise's id of the account.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'The currency the account.', readOnly: true, writeOnly: false }),
    ),
    country: Type.Optional(
      Type.String({ description: 'The country of the account.', readOnly: true, writeOnly: false }),
    ),
    name_account_holder: Type.Optional(
      Type.String({
        description: 'The name of the account holder.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    account_number: Type.Optional(
      Type.String({ description: 'The account number.', readOnly: true, writeOnly: false }),
    ),
    bank_code: Type.Optional(
      Type.String({ description: 'The bank code.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'TransferwiseAccountQuoteRead' },
)

export type TransferwiseAccountQuoteRead = Static<typeof TransferwiseAccountQuoteReadSchema>

export const TransferwiseAccountRequirementSchema = Type.Object(
  {
    country: Type.Optional(
      Type.String({
        description: 'The country of the receiving account.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    name_account_holder: Type.String({
      description: 'The name of the account holder.',
      readOnly: false,
      writeOnly: true,
    }),
    type: Type.String({
      description:
        'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
      readOnly: false,
      writeOnly: false,
    }),
    detail: Type.Optional(
      Type.Array(TransferwiseRequirementFieldSchema, {
        description:
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'TransferwiseAccountRequirement' },
)

export type TransferwiseAccountRequirement = Static<typeof TransferwiseAccountRequirementSchema>

export const TransferwiseAccountRequirementCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseAccountRequirementCreate' },
)

export type TransferwiseAccountRequirementCreate = Static<
  typeof TransferwiseAccountRequirementCreateSchema
>

export const TransferwiseAccountRequirementListingSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'A possible recipient account type.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'The label of the possible recipient account type to show to the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    fields: Type.Optional(
      Type.Array(TransferwiseRequirementFieldSchema, {
        description: 'The fields which the user needs to fill.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TransferwiseAccountRequirementListing' },
)

export type TransferwiseAccountRequirementListing = Static<
  typeof TransferwiseAccountRequirementListingSchema
>

export const TransferwiseCurrencyListingSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({ description: 'The currency code.', readOnly: true, writeOnly: false }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The currency name.', readOnly: true, writeOnly: false }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country code associated with the currency.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TransferwiseCurrencyListing' },
)

export type TransferwiseCurrencyListing = Static<typeof TransferwiseCurrencyListingSchema>

export const TransferwiseQuoteCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseQuoteCreate' },
)

export type TransferwiseQuoteCreate = Static<typeof TransferwiseQuoteCreateSchema>

export const TransferwiseQuoteReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the quote.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the quote's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the quote's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description: 'The expiration timestamp of the quote.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quote_id: Type.Optional(
      Type.String({
        description: 'The quote id Transferwise needs.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    amount_fee: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The rate.', readOnly: true, writeOnly: false }),
    ),
    time_delivery_estimate: Type.Optional(
      Type.String({
        description: 'The estimated delivery time.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TransferwiseQuoteRead' },
)

export type TransferwiseQuoteRead = Static<typeof TransferwiseQuoteReadSchema>

export const TransferwiseQuoteTemporarySchema = Type.Object(
  {
    currency_source: Type.String({
      description: 'The source currency.',
      readOnly: false,
      writeOnly: true,
    }),
    currency_target: Type.String({
      description: 'The target currency.',
      readOnly: false,
      writeOnly: true,
    }),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
  },
  { ref: 'TransferwiseQuoteTemporary' },
)

export type TransferwiseQuoteTemporary = Static<typeof TransferwiseQuoteTemporarySchema>

export const TransferwiseQuoteTemporaryCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseQuoteTemporaryCreate' },
)

export type TransferwiseQuoteTemporaryCreate = Static<typeof TransferwiseQuoteTemporaryCreateSchema>

export const TransferwiseQuoteTemporaryReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the quote.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the note's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the note's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_expiry: Type.Optional(
      Type.String({
        description:
          'The expiration timestamp of the quote. Will always be null for temporary quotes.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quote_id: Type.Optional(
      Type.String({
        description: 'The quote id Transferwise needs. Will always be null for temporary quotes.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The rate.', readOnly: true, writeOnly: false }),
    ),
  },
  { ref: 'TransferwiseQuoteTemporaryRead' },
)

export type TransferwiseQuoteTemporaryRead = Static<typeof TransferwiseQuoteTemporaryReadSchema>

export const TransferwiseTransferCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseTransferCreate' },
)

export type TransferwiseTransferCreate = Static<typeof TransferwiseTransferCreateSchema>

export const TransferwiseTransferListingSchema = Type.Object(
  {
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    status: Type.Optional(
      Type.String({ description: 'The status.', readOnly: true, writeOnly: false }),
    ),
    sub_status: Type.Optional(
      Type.String({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
    ),
    status_transferwise: Type.Optional(
      Type.String({
        description: 'The status as Transferwise reports it.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_transferwise_issue: Type.Optional(
      Type.String({
        description:
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The rate of the payment.', readOnly: true, writeOnly: false }),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'The reference of the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pay_in_reference: Type.Optional(
      Type.String({
        description: 'The Pay-In reference of the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_delivery_estimate: Type.Optional(
      Type.String({
        description: 'The estimated delivery time.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quote: Type.Optional(TransferwiseQuoteSchema),
  },
  { ref: 'TransferwiseTransferListing' },
)

export type TransferwiseTransferListing = Static<typeof TransferwiseTransferListingSchema>

export const TransferwiseTransferReadSchema = Type.Object(
  {
    alias: Type.Optional(LabelMonetaryAccountSchema),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    status: Type.Optional(
      Type.String({ description: 'The status.', readOnly: true, writeOnly: false }),
    ),
    sub_status: Type.Optional(
      Type.String({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
    ),
    status_transferwise: Type.Optional(
      Type.String({
        description: 'The status as Transferwise reports it.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status_transferwise_issue: Type.Optional(
      Type.String({
        description:
          'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    amount_source: Type.Optional(AmountSchema),
    amount_target: Type.Optional(AmountSchema),
    rate: Type.Optional(
      Type.String({ description: 'The rate of the payment.', readOnly: true, writeOnly: false }),
    ),
    reference: Type.Optional(
      Type.String({
        description: 'The reference of the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    pay_in_reference: Type.Optional(
      Type.String({
        description: 'The Pay-In reference of the payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    time_delivery_estimate: Type.Optional(
      Type.String({
        description: 'The estimated delivery time.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    quote: Type.Optional(TransferwiseQuoteSchema),
  },
  { ref: 'TransferwiseTransferRead' },
)

export type TransferwiseTransferRead = Static<typeof TransferwiseTransferReadSchema>

export const TransferwiseTransferRequirementSchema = Type.Object(
  {
    recipient_id: Type.String({
      description: 'The id of the target account.',
      readOnly: false,
      writeOnly: true,
    }),
    detail: Type.Optional(
      Type.Array(TransferwiseRequirementFieldSchema, {
        description:
          'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'TransferwiseTransferRequirement' },
)

export type TransferwiseTransferRequirement = Static<typeof TransferwiseTransferRequirementSchema>

export const TransferwiseTransferRequirementCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseTransferRequirementCreate' },
)

export type TransferwiseTransferRequirementCreate = Static<
  typeof TransferwiseTransferRequirementCreateSchema
>

export const TransferwiseUserSchema = Type.Object(
  {
    oauth_code: Type.Optional(
      Type.String({
        description:
          "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
        readOnly: false,
        writeOnly: true,
      }),
    ),
  },
  { ref: 'TransferwiseUser' },
)

export type TransferwiseUser = Static<typeof TransferwiseUserSchema>

export const TransferwiseUserCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'TransferwiseUserCreate' },
)

export type TransferwiseUserCreate = Static<typeof TransferwiseUserCreateSchema>

export const TransferwiseUserListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the TransferwiseUser.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the TransferwiseUser's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the TransferwiseUser's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name the user is registered with at TransferWise.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'The email the user is registered with at TransferWise.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    source: Type.Optional(
      Type.String({
        description: 'The source of the user at TransferWise.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'TransferwiseUserListing' },
)

export type TransferwiseUserListing = Static<typeof TransferwiseUserListingSchema>

export const TreeProgressListingSchema = Type.Object(
  {
    number_of_tree: Type.Optional(
      Type.Integer({
        description: 'The number of trees this user and all users have planted.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    progress_tree_next: Type.Optional(
      Type.Integer({
        description: 'The progress towards the next tree.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    url_invite_profile: Type.Optional(
      Type.String({ description: 'URL of the invite profile.', readOnly: true, writeOnly: false }),
    ),
    label_user: Type.Optional(LabelUserSchema),
  },
  { ref: 'TreeProgressListing' },
)

export type TreeProgressListing = Static<typeof TreeProgressListingSchema>

export const UserCompanyNameListingSchema = Type.Object(
  {
    name_array: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All known (trade) names for a user company.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserCompanyNameListing' },
)

export type UserCompanyNameListing = Static<typeof UserCompanyNameListingSchema>

export const UserCompanyReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the modified company.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the company object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the company object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({ description: "The company's public UUID.", readOnly: true, writeOnly: false }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The company name.', readOnly: true, writeOnly: false }),
    ),
    display_name: Type.Optional(
      Type.String({ description: "The company's display name.", readOnly: true, writeOnly: false }),
    ),
    public_nick_name: Type.Optional(
      Type.String({
        description: "The company's public nick name.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases of the account.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    chamber_of_commerce_number: Type.Optional(
      Type.String({
        description: "The company's chamber of commerce number.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    legal_form: Type.Optional(
      Type.String({ description: "The company's legal form.", readOnly: true, writeOnly: false }),
    ),
    type_of_business_entity: Type.Optional(
      Type.String({
        description: 'The type of business entity.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sector_of_industry: Type.Optional(
      Type.String({ description: 'The sector of industry.', readOnly: true, writeOnly: false }),
    ),
    counter_bank_iban: Type.Optional(
      Type.String({
        description: "The company's other bank account IBAN, through which we verify it.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    address_main: Type.Optional(AddressSchema),
    address_postal: Type.Optional(AddressSchema),
    address_shipping: Type.Optional(AddressSchema),
    version_terms_of_service: Type.Optional(
      Type.String({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    directors: Type.Optional(
      Type.Array(LabelUserSchema, {
        description: "The existing bunq aliases for the company's directors.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'The country as an ISO 3166-1 alpha-2 country code.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    ubo: Type.Optional(
      Type.Array(UboSchema, {
        description:
          "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    session_timeout: Type.Optional(
      Type.Integer({
        description: 'The setting for the session timeout of the company in seconds.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit_without_confirmation_login: Type.Optional(AmountSchema),
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterSchema, {
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    customer: Type.Optional(CustomerSchema),
    customer_limit: Type.Optional(CustomerLimitSchema),
    billing_contract: Type.Optional(
      Type.Array(BillingContractSubscriptionSchema, {
        description: 'The subscription of the company.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    deny_reason: Type.Optional(
      Type.String({ description: 'The user deny reason.', readOnly: true, writeOnly: false }),
    ),
    relations: Type.Optional(
      Type.Array(RelationUserSchema, {
        description: 'The relations for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    tax_resident: Type.Optional(
      Type.Array(TaxResidentSchema, {
        description: "The user's tax residence numbers for different countries.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserCompanyRead' },
)

export type UserCompanyRead = Static<typeof UserCompanyReadSchema>

export const UserCompanyUpdateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the modified company.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserCompanyUpdate' },
)

export type UserCompanyUpdate = Static<typeof UserCompanyUpdateSchema>

export const UserCredentialPasswordIpListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the credential.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the credential object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the credential object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the credential.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_time: Type.Optional(
      Type.String({
        description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    token_value: Type.Optional(
      Type.String({
        description: 'When the status is PENDING_FIRST_USE: the value of the token.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    permitted_device: Type.Optional(PermittedDeviceSchema),
  },
  { ref: 'UserCredentialPasswordIpListing' },
)

export type UserCredentialPasswordIpListing = Static<typeof UserCredentialPasswordIpListingSchema>

export const UserCredentialPasswordIpReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the credential.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the credential object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the credential object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the credential.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    expiry_time: Type.Optional(
      Type.String({
        description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    token_value: Type.Optional(
      Type.String({
        description: 'When the status is PENDING_FIRST_USE: the value of the token.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    permitted_device: Type.Optional(PermittedDeviceSchema),
  },
  { ref: 'UserCredentialPasswordIpRead' },
)

export type UserCredentialPasswordIpRead = Static<typeof UserCredentialPasswordIpReadSchema>

export const UserLegalNameListingSchema = Type.Object(
  {
    legal_names: Type.Optional(
      Type.Array(Type.String(), {
        description: 'All legal names that can be used by the user',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserLegalNameListing' },
)

export type UserLegalNameListing = Static<typeof UserLegalNameListingSchema>

export const UserListingSchema = Type.Object(
  {
    UserPerson: Type.Optional(UserPersonSchema),
    UserCompany: Type.Optional(UserCompanySchema),
    UserApiKey: Type.Optional(UserApiKeySchema),
    UserPaymentServiceProvider: Type.Optional(UserPaymentServiceProviderSchema),
  },
  { ref: 'UserListing' },
)

export type UserListing = Static<typeof UserListingSchema>

export const UserPaymentServiceProviderReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({ description: 'The id of the user.', readOnly: true, writeOnly: false }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the user object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the user object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    certificate_distinguished_name: Type.Optional(
      Type.String({
        description: 'The distinguished name from the certificate used to identify this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases of the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    status: Type.Optional(
      Type.String({
        description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description: 'The user sub-status. Can be: NONE',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({
        description: "The providers's public UUID.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name for the provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_nick_name: Type.Optional(
      Type.String({
        description: 'The public nick name for the provider.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    session_timeout: Type.Optional(
      Type.Integer({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserPaymentServiceProviderRead' },
)

export type UserPaymentServiceProviderRead = Static<typeof UserPaymentServiceProviderReadSchema>

export const UserPersonReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the modified person object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    created: Type.Optional(
      Type.String({
        description: "The timestamp of the person object's creation.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: Type.Optional(
      Type.String({
        description: "The timestamp of the person object's last update.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_uuid: Type.Optional(
      Type.String({ description: "The person's public UUID.", readOnly: true, writeOnly: false }),
    ),
    first_name: Type.Optional(
      Type.String({ description: "The person's first name.", readOnly: true, writeOnly: false }),
    ),
    middle_name: Type.Optional(
      Type.String({ description: "The person's middle name.", readOnly: true, writeOnly: false }),
    ),
    last_name: Type.Optional(
      Type.String({ description: "The person's last name.", readOnly: true, writeOnly: false }),
    ),
    legal_name: Type.Optional(
      Type.String({ description: "The person's legal name.", readOnly: true, writeOnly: false }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The display name for the person.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    public_nick_name: Type.Optional(
      Type.String({
        description: 'The public nick name for the person.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    alias: Type.Optional(
      Type.Array(PointerSchema, {
        description: 'The aliases of the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    tax_resident: Type.Optional(
      Type.Array(TaxResidentSchema, {
        description: "The user's tax residence numbers for different countries.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    address_main: Type.Optional(AddressSchema),
    address_postal: Type.Optional(AddressSchema),
    address_shipping: Type.Optional(AddressSchema),
    date_of_birth: Type.Optional(
      Type.String({
        description: "The person's date of birth. Accepts ISO8601 date formats.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    place_of_birth: Type.Optional(
      Type.String({
        description: "The person's place of birth.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    country_of_birth: Type.Optional(
      Type.String({
        description:
          "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    nationality: Type.Optional(
      Type.String({
        description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    all_nationality: Type.Optional(
      Type.Array(Type.String(), {
        description: "All of the person's nationalities.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    language: Type.Optional(
      Type.String({
        description:
          "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    gender: Type.Optional(
      Type.String({
        description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    avatar: Type.Optional(AvatarSchema),
    version_terms_of_service: Type.Optional(
      Type.String({
        description: 'The version of the terms of service accepted by the user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_status: Type.Optional(
      Type.String({
        description:
          'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    session_timeout: Type.Optional(
      Type.Integer({
        description: 'The setting for the session timeout of the user in seconds.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    daily_limit_without_confirmation_login: Type.Optional(AmountSchema),
    notification_filters: Type.Optional(
      Type.Array(NotificationFilterSchema, {
        description:
          'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    relations: Type.Optional(
      Type.Array(RelationUserSchema, {
        description: 'The relations for this user.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserPersonRead' },
)

export type UserPersonRead = Static<typeof UserPersonReadSchema>

export const UserPersonUpdateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The id of the modified person object.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'UserPersonUpdate' },
)

export type UserPersonUpdate = Static<typeof UserPersonUpdateSchema>

export const UserReadSchema = Type.Object(
  {
    UserPerson: Type.Optional(UserPersonSchema),
    UserCompany: Type.Optional(UserCompanySchema),
    UserApiKey: Type.Optional(UserApiKeySchema),
    UserPaymentServiceProvider: Type.Optional(UserPaymentServiceProviderSchema),
  },
  { ref: 'UserRead' },
)

export type UserRead = Static<typeof UserReadSchema>

export const WhitelistSddListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
  },
  { ref: 'WhitelistSddListing' },
)

export type WhitelistSddListing = Static<typeof WhitelistSddListingSchema>

export const WhitelistSddMonetaryAccountPayingListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
  },
  { ref: 'WhitelistSddMonetaryAccountPayingListing' },
)

export type WhitelistSddMonetaryAccountPayingListing = Static<
  typeof WhitelistSddMonetaryAccountPayingListingSchema
>

export const WhitelistSddMonetaryAccountPayingReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
  },
  { ref: 'WhitelistSddMonetaryAccountPayingRead' },
)

export type WhitelistSddMonetaryAccountPayingRead = Static<
  typeof WhitelistSddMonetaryAccountPayingReadSchema
>

export const WhitelistSddOneOffSchema = Type.Object(
  {
    monetary_account_paying_id: Type.Integer({
      description: 'ID of the monetary account of which you want to pay from.',
      readOnly: false,
      writeOnly: false,
    }),
    request_id: Type.Integer({
      description: 'ID of the request for which you want to whitelist the originating SDD.',
      readOnly: false,
      writeOnly: true,
    }),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    maximum_amount_per_payment: Type.Optional(AmountSchema),
    routing_type: Type.Optional(
      Type.String({
        description:
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistSddOneOff' },
)

export type WhitelistSddOneOff = Static<typeof WhitelistSddOneOffSchema>

export const WhitelistSddOneOffCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'WhitelistSddOneOffCreate' },
)

export type WhitelistSddOneOffCreate = Static<typeof WhitelistSddOneOffCreateSchema>

export const WhitelistSddOneOffDeleteSchema = Type.Object({}, { ref: 'WhitelistSddOneOffDelete' })

export type WhitelistSddOneOffDelete = Static<typeof WhitelistSddOneOffDeleteSchema>

export const WhitelistSddOneOffListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    maximum_amount_per_payment: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    routing_type: Type.Optional(
      Type.String({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistSddOneOffListing' },
)

export type WhitelistSddOneOffListing = Static<typeof WhitelistSddOneOffListingSchema>

export const WhitelistSddOneOffReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    maximum_amount_per_payment: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    routing_type: Type.Optional(
      Type.String({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistSddOneOffRead' },
)

export type WhitelistSddOneOffRead = Static<typeof WhitelistSddOneOffReadSchema>

export const WhitelistSddOneOffUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'WhitelistSddOneOffUpdate' },
)

export type WhitelistSddOneOffUpdate = Static<typeof WhitelistSddOneOffUpdateSchema>

export const WhitelistSddReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
  },
  { ref: 'WhitelistSddRead' },
)

export type WhitelistSddRead = Static<typeof WhitelistSddReadSchema>

export const WhitelistSddRecurringSchema = Type.Object(
  {
    monetary_account_paying_id: Type.Integer({
      description: 'ID of the monetary account of which you want to pay from.',
      readOnly: false,
      writeOnly: false,
    }),
    request_id: Type.Integer({
      description: 'ID of the request for which you want to whitelist the originating SDD.',
      readOnly: false,
      writeOnly: true,
    }),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    maximum_amount_per_payment: Type.Optional(AmountSchema),
    routing_type: Type.Optional(
      Type.String({
        description:
          'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistSddRecurring' },
)

export type WhitelistSddRecurring = Static<typeof WhitelistSddRecurringSchema>

export const WhitelistSddRecurringCreateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'WhitelistSddRecurringCreate' },
)

export type WhitelistSddRecurringCreate = Static<typeof WhitelistSddRecurringCreateSchema>

export const WhitelistSddRecurringDeleteSchema = Type.Object(
  {},
  { ref: 'WhitelistSddRecurringDelete' },
)

export type WhitelistSddRecurringDelete = Static<typeof WhitelistSddRecurringDeleteSchema>

export const WhitelistSddRecurringListingSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    maximum_amount_per_payment: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    routing_type: Type.Optional(
      Type.String({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistSddRecurringListing' },
)

export type WhitelistSddRecurringListing = Static<typeof WhitelistSddRecurringListingSchema>

export const WhitelistSddRecurringReadSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'The ID of the whitelist entry.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_incoming_id: Type.Optional(
      Type.Integer({
        description:
          "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
        readOnly: true,
        writeOnly: false,
      }),
    ),
    monetary_account_paying_id: Type.Optional(
      Type.Integer({
        description:
          'The account from which payments will be deducted when a transaction is matched with this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the SDD whitelist, can be CORE or B2B.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'The status of the whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    credit_scheme_identifier: Type.Optional(
      Type.String({
        description: 'The credit scheme ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    mandate_identifier: Type.Optional(
      Type.String({
        description: 'The mandate ID provided by the counterparty.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: Type.Optional(LabelMonetaryAccountSchema),
    maximum_amount_per_month: Type.Optional(AmountSchema),
    maximum_amount_per_payment: Type.Optional(AmountSchema),
    user_alias_created: Type.Optional(LabelUserSchema),
    routing_type: Type.Optional(
      Type.String({
        description: 'The type of routing for this whitelist.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  },
  { ref: 'WhitelistSddRecurringRead' },
)

export type WhitelistSddRecurringRead = Static<typeof WhitelistSddRecurringReadSchema>

export const WhitelistSddRecurringUpdateSchema = Type.Object(
  { Id: Type.Optional(BunqIdSchema) },
  { ref: 'WhitelistSddRecurringUpdate' },
)

export type WhitelistSddRecurringUpdate = Static<typeof WhitelistSddRecurringUpdateSchema>

export const CacheControlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserAgentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqLanguageParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqRegionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqClientRequestIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqGeolocationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqClientSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqClientAuthenticationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqAttachmentDescriptionParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const XBunqClientRequestIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqClientResponseIdHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XBunqServerSignatureHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const GenericErrorResponse = {
  description: 'This is how the error response looks like for 4XX response codes',
  headers: {
    'X-Bunq-Client-Response-Id': { $ref: '#/components/headers/X-Bunq-Client-Response-Id' },
    'X-Bunq-Client-Request-Id': { $ref: '#/components/headers/X-Bunq-Client-Request-Id' },
    'X-Bunq-Server-Signature': { $ref: '#/components/headers/X-Bunq-Server-Signature' },
  },
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Object({ Error: Type.Optional(ErrorSchema) }))),
    },
  },
}
