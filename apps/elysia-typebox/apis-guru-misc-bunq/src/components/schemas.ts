import { t } from 'elysia'

export const AttachmentMasterCardActionRefundSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the attached Attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const AdditionalInformationSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMasterCardActionRefundSchema, {
      description: 'The Attachments to attach to the refund request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  category: t.ReadonlyOptional(
    t.String({
      description: 'The category of the refund, required for chargeback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  comment: t.ReadonlyOptional(
    t.String({ description: 'Comment about the refund.', readOnly: true, writeOnly: false }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description: 'The reason to refund, required for chargeback.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  terms_and_conditions: t.ReadonlyOptional(
    t.String({
      description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const AddressSchema = t.Object({
  city: t.Optional(t.String({ description: 'The city.', readOnly: false, writeOnly: false })),
  country: t.Optional(
    t.String({
      description: 'The country as an ISO 3166-1 alpha-2 country code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  extra: t.Optional(
    t.String({
      description: 'The apartment, building or other extra information for addresses.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  house_number: t.Optional(
    t.String({ description: 'The house number.', readOnly: false, writeOnly: false }),
  ),
  is_user_address_updated: t.ReadonlyOptional(
    t.Boolean({
      description: 'To show whether user created or updated her address for app event listing.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mailbox_name: t.Optional(
    t.String({
      description: 'The name on the mailbox (only used for Postal addresses).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  po_box: t.Optional(t.String({ description: 'The PO box.', readOnly: false, writeOnly: false })),
  postal_code: t.Optional(
    t.String({ description: 'The postal code.', readOnly: false, writeOnly: false }),
  ),
  province: t.ReadonlyOptional(
    t.String({
      description: 'The province according to local standard.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  street: t.Optional(t.String({ description: 'The street.', readOnly: false, writeOnly: false })),
})

export const AmountSchema = t.Object({
  currency: t.Optional(
    t.String({
      description: 'The currency of the amount. It is an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  value: t.Optional(
    t.String({
      description: 'The amount formatted to two decimal places.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const AttachmentUrlSchema = t.Object({
  type: t.ReadonlyOptional(
    t.String({ description: 'The file type of attachment.', readOnly: true, writeOnly: false }),
  ),
  url: t.ReadonlyOptional(
    t.String({
      description: 'The URL where the attachment can be downloaded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const AttachmentSchema = t.Object({
  content_type: t.ReadonlyOptional(
    t.String({
      description: "The content type of the attachment's file.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  urls: t.ReadonlyOptional(
    t.Array(AttachmentUrlSchema, {
      description: 'The URLs where the file can be downloaded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const AttachmentConversationContentListingSchema = t.Object({})

export const AttachmentMonetaryAccountSchema = t.Object({})

export const AttachmentMonetaryAccountContentListingSchema = t.Object({})

export const AttachmentMonetaryAccountCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the attachment created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const AttachmentMonetaryAccountPaymentSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the attached Attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount this Attachment is attached from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const AttachmentPublicSchema = t.Object({})

export const AttachmentPublicContentListingSchema = t.Object({})

export const BunqIdSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'An integer ID of an object. Unique per object type.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const AttachmentPublicCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const AttachmentPublicReadSchema = t.Object({
  attachment: t.ReadonlyOptional(AttachmentSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the attachment's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the attachment's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  uuid: t.ReadonlyOptional(
    t.String({ description: 'The UUID of the attachment.', readOnly: true, writeOnly: false }),
  ),
})

export const AttachmentUserContentListingSchema = t.Object({})

export const AttachmentUserReadSchema = t.Object({
  attachment: t.ReadonlyOptional(AttachmentSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the attachment's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the attachment's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ImageSchema = t.Object({
  attachment_public_uuid: t.ReadonlyOptional(
    t.String({
      description: 'The public UUID of the public attachment containing the image.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  content_type: t.ReadonlyOptional(
    t.String({
      description: 'The content-type as a MIME filetype.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  height: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The image height in pixels.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  width: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The image width in pixels.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const AvatarSchema = t.Object({
  anchor_uuid: t.ReadonlyOptional(
    t.String({
      description: 'The public UUID of object this avatar is anchored to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  image: t.ReadonlyOptional(
    t.Array(ImageSchema, {
      description: 'The actual image information of this avatar.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  style: t.ReadonlyOptional(
    t.String({
      description: 'The style (if applicable) for this Avatar.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  uuid: t.Optional(
    t.String({ description: 'The public UUID of the avatar.', readOnly: false, writeOnly: false }),
  ),
})

export const AvatarCreateSchema = t.Object({
  uuid: t.ReadonlyOptional(
    t.String({ description: 'The UUID of the created avatar.', readOnly: true, writeOnly: false }),
  ),
})

export const AvatarReadSchema = t.Object({
  image: t.ReadonlyOptional(
    t.Array(ImageSchema, {
      description: 'The content type of the image.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  uuid: t.ReadonlyOptional(
    t.String({ description: 'The UUID of the created avatar.', readOnly: true, writeOnly: false }),
  ),
})

export const PointerSchema = t.Object({
  name: t.Optional(t.String({ description: 'The alias name.', readOnly: false, writeOnly: false })),
  service: t.Optional(
    t.String({
      description: 'The pointer service. Only required for external counterparties.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  type: t.Optional(
    t.String({
      description: 'The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  value: t.Optional(
    t.String({ description: 'The alias value.', readOnly: false, writeOnly: false }),
  ),
})

export const LabelUserSchema = t.Object({
  avatar: t.ReadonlyOptional(AvatarSchema),
  country: t.Optional(
    t.String({
      description: 'The country of the user. 000 stands for "unknown"',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: t.Optional(
    t.String({
      description: 'The name to be displayed for this user, as it was given on the request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  public_nick_name: t.ReadonlyOptional(
    t.String({
      description: 'The current nickname of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  uuid: t.Optional(
    t.String({
      description: 'The public UUID of the label-user.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const LabelMonetaryAccountSchema = t.Object({
  avatar: t.ReadonlyOptional(AvatarSchema),
  bunq_me: t.ReadonlyOptional(PointerSchema),
  country: t.ReadonlyOptional(
    t.String({
      description: 'The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The name to display with this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  iban: t.ReadonlyOptional(
    t.String({
      description: 'The IBAN of the monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  is_light: t.ReadonlyOptional(
    t.Boolean({
      description: 'Whether or not the monetary account is light.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user: t.ReadonlyOptional(LabelUserSchema),
  merchant_category_code: t.ReadonlyOptional(
    t.String({ description: 'The merchant category code.', readOnly: true, writeOnly: false }),
  ),
  swift_account_number: t.ReadonlyOptional(
    t.String({
      description: 'The account number used for a SWIFT payment. May or may not be an IBAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  swift_bic: t.ReadonlyOptional(
    t.String({
      description: 'The BIC used for a SWIFT payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transferwise_account_number: t.ReadonlyOptional(
    t.String({
      description: 'The account number used for a Transferwise payment. May or may not be an IBAN.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transferwise_bank_code: t.ReadonlyOptional(
    t.String({
      description: 'The bank code used for a Transferwise payment. May or may not be a BIC.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BankSwitchServiceNetherlandsIncomingSchema = t.Object({
  alias: t.Optional(LabelMonetaryAccountSchema),
  attachment: t.ReadonlyOptional(AttachmentSchema),
  counterparty_alias: t.Optional(LabelMonetaryAccountSchema),
  status: t.Optional(
    t.String({
      description: 'The status of the switch service.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The sub status of the switch service.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the switch service ends.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_start_actual: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the switch service actually starts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_start_desired: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the switch service desired to be start.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias: t.ReadonlyOptional(LabelUserSchema),
})

export const GeolocationSchema = t.Object({
  altitude: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The altitude for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  latitude: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The latitude for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  longitude: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The longitude for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  radius: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The radius for a geolocation restriction.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const ErrorSchema = t.Array(
  t.Object({
    error_description: t.Optional(t.String({ description: 'The error description in English.' })),
    error_description_translated: t.Optional(
      t.String({ description: "The error description translated to the user's language." }),
    ),
  }),
)

export const RequestInquiryReferenceSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the request inquiry (batch).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

const PaymentBatchAnchoredPaymentModule = t.Module({
  PaymentBatchAnchoredPayment: t.Object({
    Payment: t.ReadonlyOptional(
      t.Array(t.Ref('Payment'), { description: '', readOnly: true, writeOnly: false }),
    ),
  }),
  PaymentBatch: t.Object({ payments: t.Optional(t.Ref('PaymentBatchAnchoredPayment')) }),
  PaymentAutoAllocateInstance: t.Object({
    created: t.ReadonlyOptional(
      t.String({
        description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    error_message: t.ReadonlyOptional(
      t.Array(ErrorSchema, {
        description: 'The error message, if the payment auto allocating failed.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the PaymentAutoAllocateInstance.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_auto_allocate_id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The ID of the payment auto allocate this instance belongs to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_batch: t.ReadonlyOptional(t.Ref('PaymentBatch')),
    payment_id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The ID of the payment that triggered the allocating of the payments.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    status: t.ReadonlyOptional(
      t.String({
        description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: t.ReadonlyOptional(
      t.String({
        description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  }),
  Payment: t.Object({
    address_billing: t.ReadonlyOptional(AddressSchema),
    address_shipping: t.ReadonlyOptional(AddressSchema),
    alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
    allow_bunqto: t.Optional(
      t.Boolean({
        description: 'Whether or not sending a bunq.to payment is allowed.',
        readOnly: false,
        writeOnly: true,
      }),
    ),
    amount: t.Optional(AmountSchema),
    attachment: t.Optional(
      t.Array(AttachmentMonetaryAccountPaymentSchema, {
        description: 'The Attachments attached to the Payment.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    balance_after_mutation: t.ReadonlyOptional(AmountSchema),
    batch_id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the PaymentBatch if this Payment was part of one.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_expiry: t.ReadonlyOptional(
      t.String({
        description: 'When bunq.to payment is about to expire.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_share_url: t.ReadonlyOptional(
      t.String({
        description: 'The status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_status: t.ReadonlyOptional(
      t.String({
        description: 'The status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_sub_status: t.ReadonlyOptional(
      t.String({
        description: 'The sub status of the bunq.to payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    bunqto_time_responded: t.ReadonlyOptional(
      t.String({
        description: 'The timestamp of when the bunq.to payment was responded to.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    counterparty_alias: t.Optional(LabelMonetaryAccountSchema),
    created: t.ReadonlyOptional(
      t.String({
        description: 'The timestamp when the Payment was done.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    geolocation: t.ReadonlyOptional(GeolocationSchema),
    id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the created Payment.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    merchant_reference: t.Optional(
      t.String({
        description: 'Optional data included with the Payment specific to the merchant.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
    monetary_account_id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    payment_auto_allocate_instance: t.ReadonlyOptional(t.Ref('PaymentAutoAllocateInstance')),
    request_reference_split_the_bill: t.ReadonlyOptional(
      t.Array(RequestInquiryReferenceSchema, {
        description:
          'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    scheduled_id: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The id of the JobScheduled if the Payment was scheduled.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    sub_type: t.ReadonlyOptional(
      t.String({
        description:
          'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    type: t.ReadonlyOptional(
      t.String({
        description:
          'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
    updated: t.ReadonlyOptional(
      t.String({
        description:
          'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
        readOnly: true,
        writeOnly: false,
      }),
    ),
  }),
})

export const PaymentBatchAnchoredPaymentSchema = PaymentBatchAnchoredPaymentModule.Import(
  'PaymentBatchAnchoredPayment',
)

export const PaymentBatchSchema = PaymentBatchAnchoredPaymentModule.Import('PaymentBatch')

export const PaymentAutoAllocateInstanceSchema = PaymentBatchAnchoredPaymentModule.Import(
  'PaymentAutoAllocateInstance',
)

export const PaymentSchema = PaymentBatchAnchoredPaymentModule.Import('Payment')

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = t.Object({
  bank_switch_service: t.ReadonlyOptional(BankSwitchServiceNetherlandsIncomingSchema),
  payment: t.ReadonlyOptional(PaymentSchema),
})

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = t.Object({
  bank_switch_service: t.ReadonlyOptional(BankSwitchServiceNetherlandsIncomingSchema),
  payment: t.ReadonlyOptional(PaymentSchema),
})

export const BillingContractSubscriptionSchema = t.Object({
  contract_date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_version: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the billing contract was made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The subscription status.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subscription substatus.', readOnly: true, writeOnly: false }),
  ),
  subscription_type: t.Optional(
    t.String({
      description:
        'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  subscription_type_downgrade: t.ReadonlyOptional(
    t.String({
      description:
        'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the billing contract was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BillingContractSubscriptionListingSchema = t.Object({
  contract_date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when the billing contract is valid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  contract_version: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the billing contract was made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the billing contract.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The subscription status.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subscription substatus.', readOnly: true, writeOnly: false }),
  ),
  subscription_type: t.ReadonlyOptional(
    t.String({
      description:
        'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  subscription_type_downgrade: t.ReadonlyOptional(
    t.String({
      description:
        'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the billing contract was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BirdeePortfolioAllocationSchema = t.Object({
  amount: t.ReadonlyOptional(
    t.String({
      description: 'Monetary amount of the financial instrument in the portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_asset_class: t.ReadonlyOptional(
    t.String({ description: 'Asset Class of the instrument.', readOnly: true, writeOnly: false }),
  ),
  instrument_asset_class_name: t.ReadonlyOptional(
    t.String({ description: 'Name of the asset class.', readOnly: true, writeOnly: false }),
  ),
  instrument_currency: t.ReadonlyOptional(
    t.String({ description: 'Currency of the instrument.', readOnly: true, writeOnly: false }),
  ),
  instrument_isin: t.ReadonlyOptional(
    t.String({ description: 'ISIN code of the instrument.', readOnly: true, writeOnly: false }),
  ),
  instrument_key_information_document_uri: t.ReadonlyOptional(
    t.String({
      description: 'Key Information Document of the instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  instrument_name: t.ReadonlyOptional(
    t.String({ description: 'Name of the instrument.', readOnly: true, writeOnly: false }),
  ),
  instrument_region_name: t.ReadonlyOptional(
    t.String({
      description: 'Name of the geographical region covered by the instrument',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  price: t.ReadonlyOptional(
    t.String({
      description: 'Unit price of the financial instrument.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quantity: t.ReadonlyOptional(
    t.String({
      description: 'Quantity of the financial instrument in the portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  weight: t.ReadonlyOptional(
    t.String({
      description: 'Weight of the financial instrument in the model portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BirdeeInvestmentPortfolioBalanceSchema = t.Object({
  amount_available: t.ReadonlyOptional(AmountSchema),
  amount_deposit_pending: t.ReadonlyOptional(AmountSchema),
  amount_deposit_total: t.ReadonlyOptional(AmountSchema),
  amount_fee_total: t.ReadonlyOptional(AmountSchema),
  amount_profit: t.ReadonlyOptional(AmountSchema),
  amount_withdrawal_pending: t.ReadonlyOptional(AmountSchema),
  amount_withdrawal_total: t.ReadonlyOptional(AmountSchema),
})

export const BirdeeInvestmentPortfolioGoalSchema = t.Object({
  amount_target: t.Optional(AmountSchema),
  time_end: t.Optional(
    t.String({ description: 'The investment goal end time.', readOnly: false, writeOnly: false }),
  ),
})

export const BirdeeInvestmentPortfolioSchema = t.Object({
  allocations: t.ReadonlyOptional(
    t.Array(BirdeePortfolioAllocationSchema, {
      description: 'The allocations of the investment portfolio.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance: t.ReadonlyOptional(BirdeeInvestmentPortfolioBalanceSchema),
  goal: t.Optional(BirdeeInvestmentPortfolioGoalSchema),
  investment_theme: t.Optional(
    t.String({ description: 'The investment theme.', readOnly: false, writeOnly: false }),
  ),
  name: t.Optional(
    t.String({
      description: 'The name associated with the investment portfolio.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  number_of_strategy_change_annual_maximum: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of strategy changes in a year.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  number_of_strategy_change_annual_used: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of strategy changes used.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  risk_profile_type: t.Optional(
    t.String({
      description: 'The type of risk profile associated with the portfolio.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'Status of the portfolio.', readOnly: true, writeOnly: false }),
  ),
})

export const BunqMeFundraiserProfileSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  attachment: t.ReadonlyOptional(AttachmentPublicSchema),
  color: t.ReadonlyOptional(
    t.String({
      description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invite_profile_name: t.ReadonlyOptional(
    t.String({
      description: 'Provided if the user has enabled their invite link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pointer: t.Optional(PointerSchema),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeFundraiserProfileUserListingSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  attachment: t.ReadonlyOptional(AttachmentPublicSchema),
  color: t.ReadonlyOptional(
    t.String({
      description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Id of the monetary account on which you want to receive bunq.me payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  owner_user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Id of the user owning the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pointer: t.ReadonlyOptional(PointerSchema),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeFundraiserProfileUserReadSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  attachment: t.ReadonlyOptional(AttachmentPublicSchema),
  color: t.ReadonlyOptional(
    t.String({
      description: 'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Id of the monetary account on which you want to receive bunq.me payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  owner_user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Id of the user owning the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pointer: t.ReadonlyOptional(PointerSchema),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeFundraiserResultSchema = t.Object({
  bunqme_fundraiser_profile: t.ReadonlyOptional(BunqMeFundraiserProfileSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payments: t.ReadonlyOptional(
    t.Array(PaymentSchema, {
      description: 'The list of payments, paid to the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeFundraiserResultReadSchema = t.Object({
  bunqme_fundraiser_profile: t.ReadonlyOptional(BunqMeFundraiserProfileSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payments: t.ReadonlyOptional(
    t.Array(PaymentSchema, {
      description: 'The list of payments, paid to the bunq.me fundraiser profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeMerchantAvailableSchema = t.Object({
  available: t.ReadonlyOptional(
    t.Boolean({
      description: 'Whether or not the merchant is available for the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_type: t.ReadonlyOptional(
    t.String({
      description: 'A merchant type supported by bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeTabEntrySchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_inquired: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: 'The description for the bunq.me. Maximum 9000 characters.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  invite_profile_name: t.ReadonlyOptional(
    t.String({
      description: 'Provided if the user has enabled their invite link.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_available: t.ReadonlyOptional(
    t.Array(BunqMeMerchantAvailableSchema, {
      description: 'List of available merchants.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.Optional(
    t.String({
      description: 'The URL which the user is sent to when a payment is completed.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  uuid: t.ReadonlyOptional(
    t.String({ description: 'The uuid of the bunq.me.', readOnly: true, writeOnly: false }),
  ),
})

export const BunqMeTabSchema = t.Object({
  bunqme_tab_entry: BunqMeTabEntrySchema,
  status: t.Optional(
    t.String({
      description:
        'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const BunqMeTabCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeTabResultInquirySchema = t.Object({
  bunq_me_tab_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: t.ReadonlyOptional(PaymentSchema),
})

export const BunqMeTabListingSchema = t.Object({
  alias_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  bunqme_tab_entries: t.ReadonlyOptional(
    t.Array(BunqMeTabEntrySchema, {
      description: 'The bunq.me tab entries attached to this bunq.me Tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_entry: t.ReadonlyOptional(BunqMeTabEntrySchema),
  bunqme_tab_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The url that points to the bunq.me page.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the bunq.me was sent from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_inquiries: t.ReadonlyOptional(
    t.Array(BunqMeTabResultInquirySchema, {
      description: 'The list of bunq.me result Inquiries successfully made and paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the bunq.me expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeTabReadSchema = t.Object({
  alias_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  bunqme_tab_entries: t.ReadonlyOptional(
    t.Array(BunqMeTabEntrySchema, {
      description: 'The bunq.me tab entries attached to this bunq.me Tab.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_tab_entry: t.ReadonlyOptional(BunqMeTabEntrySchema),
  bunqme_tab_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The url that points to the bunq.me page.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created bunq.me.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the bunq.me was sent from.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_inquiries: t.ReadonlyOptional(
    t.Array(BunqMeTabResultInquirySchema, {
      description: 'The list of bunq.me result Inquiries successfully made and paid.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the bunq.me expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the bunq.me Tab. Should be BUNQ_ME',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the bunq.me was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const BunqMeTabResultResponseSchema = t.Object({
  payment: t.ReadonlyOptional(PaymentSchema),
})

export const BunqMeTabResultResponseReadSchema = t.Object({
  payment: t.ReadonlyOptional(PaymentSchema),
})

export const BunqMeTabUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CardCountryPermissionSchema = t.Object({
  country: t.Optional(
    t.String({
      description: 'The country to allow transactions in (e.g. NL, DE).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  expiry_time: t.Optional(
    t.String({ description: 'Expiry time of this rule.', readOnly: false, writeOnly: true }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the card country permission entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardPinAssignmentSchema = t.Object({
  monetary_account_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the monetary account to assign to this pin for the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  pin_code: t.Optional(
    t.String({
      description: 'The 4 digit PIN to be assigned to this account.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  routing_type: t.Optional(
    t.String({
      description: 'Routing type. Can be MANUAL or AUTOMATIC',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  type: t.Optional(
    t.String({
      description: 'PIN type. Can be PRIMARY, SECONDARY or TERTIARY',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const CardPrimaryAccountNumberSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'The description for this PAN.', readOnly: false, writeOnly: false }),
  ),
  four_digit: t.ReadonlyOptional(
    t.String({ description: 'The last four digits of the PAN.', readOnly: true, writeOnly: false }),
  ),
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID for this Virtual PAN.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the monetary account to assign to this PAN, only for Online Cards.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'The status for this PAN, only for Online Cards.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  uuid: t.ReadonlyOptional(
    t.String({ description: 'The UUID for this Virtual PAN.', readOnly: true, writeOnly: false }),
  ),
})

export const CardSchema = t.Object({
  activation_code: t.Optional(
    t.String({
      description:
        'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  card_limit: t.Optional(AmountSchema),
  card_limit_atm: t.Optional(AmountSchema),
  country_permission: t.Optional(
    t.Array(CardCountryPermissionSchema, {
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id_fallback: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  order_status: t.Optional(
    t.String({
      description:
        'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  pin_code: t.Optional(
    t.String({
      description: 'The plaintext pin code. Requests require encryption to be enabled.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  pin_code_assignment: t.Optional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  primary_account_numbers: t.Optional(
    t.Array(CardPrimaryAccountNumberSchema, {
      description: 'Array of PANs and their attributes.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const CardBatchEntrySchema = t.Object({
  card_limit: t.Optional(AmountSchema),
  card_limit_atm: t.Optional(AmountSchema),
  country_permission: t.Optional(
    t.Array(CardCountryPermissionSchema, {
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: t.Integer({
    maximum: 9007199254740991,
    description: 'The ID of the card that needs to be updated.',
    readOnly: false,
    writeOnly: true,
  }),
  monetary_account_id_fallback: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
})

export const CardBatchSchema = t.Object({
  cards: t.Array(CardBatchEntrySchema, {
    description: 'The cards that need to be updated.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const CardBatchCreateSchema = t.Object({
  updated_card_ids: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the cards that have been updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardBatchReplaceEntrySchema = t.Object({
  id: t.Integer({
    maximum: 9007199254740991,
    description: 'The ID of the card that needs to be replaced.',
    readOnly: false,
    writeOnly: true,
  }),
  name_on_card: t.Optional(
    t.String({
      description:
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  pin_code_assignment: t.Optional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  second_line: t.Optional(
    t.String({ description: 'The second line on the card.', readOnly: false, writeOnly: true }),
  ),
})

export const CardBatchReplaceSchema = t.Object({
  cards: t.Array(CardBatchReplaceEntrySchema, {
    description: 'The cards that need to be replaced.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const CardBatchReplaceCreateSchema = t.Object({
  updated_card_ids: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the cards that have been replaced.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardCreditSchema = t.Object({
  alias: t.Optional(PointerSchema),
  monetary_account_id_fallback: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  name_on_card: t.String({
    description:
      "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
    readOnly: false,
    writeOnly: false,
  }),
  order_status: t.Optional(
    t.String({
      description:
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: t.Optional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  preferred_name_on_card: t.Optional(
    t.String({
      description: "The user's preferred name that can be put on the card.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  product_type: t.String({
    description: 'The product type of the card to order.',
    readOnly: false,
    writeOnly: false,
  }),
  second_line: t.String({
    description:
      'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
    readOnly: false,
    writeOnly: false,
  }),
  type: t.String({
    description: 'The type of card to order. Can be MASTERCARD.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const CardCreditCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CardDebitSchema = t.Object({
  alias: t.Optional(PointerSchema),
  monetary_account_id_fallback: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  name_on_card: t.String({
    description:
      "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
    readOnly: false,
    writeOnly: false,
  }),
  order_status: t.Optional(
    t.String({
      description:
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: t.Optional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  preferred_name_on_card: t.Optional(
    t.String({
      description: "The user's preferred name that can be put on the card.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  product_type: t.String({
    description: 'The product type of the card to order.',
    readOnly: false,
    writeOnly: true,
  }),
  second_line: t.String({
    description:
      'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
    readOnly: false,
    writeOnly: false,
  }),
  type: t.String({
    description: 'The type of card to order. Can be MAESTRO or MASTERCARD.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const CardDebitCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CardGeneratedCvc2Schema = t.Object({
  type: t.Optional(
    t.String({
      description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const CardGeneratedCvc2CreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CardGeneratedCvc2ListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the cvc code's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cvc2: t.ReadonlyOptional(
    t.String({ description: 'The cvc2 code.', readOnly: true, writeOnly: false }),
  ),
  expiry_time: t.ReadonlyOptional(
    t.String({ description: 'Expiry time of the cvc2.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the cvc code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the cvc code's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardGeneratedCvc2ReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the cvc code's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  cvc2: t.ReadonlyOptional(
    t.String({ description: 'The cvc2 code.', readOnly: true, writeOnly: false }),
  ),
  expiry_time: t.ReadonlyOptional(
    t.String({ description: 'Expiry time of the cvc2.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the cvc code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of generated cvc2. Can be STATIC or GENERATED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the cvc code's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardGeneratedCvc2UpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CardListingSchema = t.Object({
  card_limit: t.ReadonlyOptional(AmountSchema),
  card_limit_atm: t.ReadonlyOptional(AmountSchema),
  card_shipment_tracking_url: t.ReadonlyOptional(
    t.String({
      description: 'A tracking link provided by our shipment provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: t.ReadonlyOptional(
    t.String({
      description:
        'The country that is domestic to the card. Defaults to country of residence of user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country_permission: t.ReadonlyOptional(
    t.Array(CardCountryPermissionSchema, {
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the card's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_date: t.ReadonlyOptional(
    t.String({ description: 'Expiry date of the card.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account_current: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  label_monetary_account_ordered: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  monetary_account_id_fallback: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name_on_card: t.ReadonlyOptional(
    t.String({ description: "The user's name on the card.", readOnly: true, writeOnly: false }),
  ),
  order_status: t.ReadonlyOptional(
    t.String({
      description:
        'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_account_reference: t.ReadonlyOptional(
    t.String({
      description: 'The payment account reference number associated with the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: t.ReadonlyOptional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  primary_account_numbers: t.ReadonlyOptional(
    t.Array(CardPrimaryAccountNumberSchema, {
      description: 'Array of PANs and their attributes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: 'The public UUID of the card.', readOnly: true, writeOnly: false }),
  ),
  second_line: t.ReadonlyOptional(
    t.String({
      description: 'The second line of text on the card',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The sub-status of the card. Can be NONE or REPLACED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({ description: 'The sub-type of the card.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the card's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the user who is owner of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardNameListingSchema = t.Object({
  possible_card_name_array: t.ReadonlyOptional(
    t.Array(t.String(), {
      description:
        "All possible variations (of suitable length) of user's legal name for the debit card.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardReadSchema = t.Object({
  card_limit: t.ReadonlyOptional(AmountSchema),
  card_limit_atm: t.ReadonlyOptional(AmountSchema),
  card_shipment_tracking_url: t.ReadonlyOptional(
    t.String({
      description: 'A tracking link provided by our shipment provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: t.ReadonlyOptional(
    t.String({
      description:
        'The country that is domestic to the card. Defaults to country of residence of user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country_permission: t.ReadonlyOptional(
    t.Array(CardCountryPermissionSchema, {
      description: 'The countries for which to grant (temporary) permissions to use the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the card's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_date: t.ReadonlyOptional(
    t.String({ description: 'Expiry date of the card.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account_current: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  label_monetary_account_ordered: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  monetary_account_id_fallback: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name_on_card: t.ReadonlyOptional(
    t.String({ description: "The user's name on the card.", readOnly: true, writeOnly: false }),
  ),
  order_status: t.ReadonlyOptional(
    t.String({
      description:
        'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_account_reference: t.ReadonlyOptional(
    t.String({
      description: 'The payment account reference number associated with the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pin_code_assignment: t.ReadonlyOptional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  primary_account_numbers: t.ReadonlyOptional(
    t.Array(CardPrimaryAccountNumberSchema, {
      description: 'Array of PANs and their attributes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: 'The public UUID of the card.', readOnly: true, writeOnly: false }),
  ),
  second_line: t.ReadonlyOptional(
    t.String({
      description: 'The second line of text on the card',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The sub-status of the card. Can be NONE or REPLACED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({ description: 'The sub-type of the card.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the card. Can be MAESTRO, MASTERCARD.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the card's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the user who is owner of the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CardReplaceSchema = t.Object({
  name_on_card: t.Optional(
    t.String({
      description:
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  pin_code_assignment: t.Optional(
    t.Array(CardPinAssignmentSchema, {
      description: 'Array of Types, PINs, account IDs assigned to the card.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  preferred_name_on_card: t.Optional(
    t.String({
      description: "The user's preferred name that can be put on the card.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  second_line: t.Optional(
    t.String({ description: 'The second line on the card.', readOnly: false, writeOnly: true }),
  ),
})

export const CardReplaceCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CardUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CertificateSchema = t.Object({
  certificate: t.Optional(
    t.String({
      description: 'A single certificate in the chain in .PEM format.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const CertificatePinnedSchema = t.Object({
  certificate_chain: t.Array(CertificateSchema, {
    description: 'The certificate chain in .PEM format.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const CertificatePinnedCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id generated for the pinned certificate chain.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CertificatePinnedDeleteSchema = t.Object({})

export const CertificatePinnedListingSchema = t.Object({
  certificate_chain: t.ReadonlyOptional(
    t.String({
      description:
        'The certificate chain in .PEM format. Certificates are glued with newline characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id generated for the pinned certificate chain.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CertificatePinnedReadSchema = t.Object({
  certificate_chain: t.ReadonlyOptional(
    t.String({
      description:
        'The certificate chain in .PEM format. Certificates are glued with newline characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id generated for the pinned certificate chain.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CoOwnerSchema = t.Object({
  alias: t.Optional(LabelUserSchema),
  status: t.ReadonlyOptional(
    t.String({
      description: 'Can be: ACCEPTED, REJECTED, PENDING or REVOKED',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UboSchema = t.Object({
  date_of_birth: t.Optional(
    t.String({
      description: 'The date of birth of the ultimate beneficiary owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  name: t.Optional(
    t.String({
      description: 'The name of the ultimate beneficiary owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  nationality: t.Optional(
    t.String({
      description: 'The nationality of the ultimate beneficiary owner.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const CompanyVatNumberSchema = t.Object({
  country: t.Optional(
    t.String({
      description: 'The country of the VAT identification number.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  value: t.Optional(
    t.String({
      description: 'The VAT identification number number.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const CompanySchema = t.Object({
  address_main: AddressSchema,
  address_postal: AddressSchema,
  avatar_uuid: t.Optional(
    t.String({
      description: "The public UUID of the company's avatar.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  chamber_of_commerce_number: t.Optional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  country: t.String({
    description: 'The country where the company is registered.',
    readOnly: false,
    writeOnly: true,
  }),
  legal_form: t.String({
    description: "The company's legal form.",
    readOnly: false,
    writeOnly: true,
  }),
  name: t.String({ description: 'The company name.', readOnly: false, writeOnly: true }),
  signup_track_type: t.Optional(
    t.String({
      description: 'The type of signup track the user is following.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  subscription_type: t.String({
    description: 'The subscription type for the company.',
    readOnly: false,
    writeOnly: true,
  }),
  ubo: t.Optional(
    t.Array(UboSchema, {
      description:
        "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  vat_number: t.Optional(CompanyVatNumberSchema),
})

export const CompanyCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CustomerSchema = t.Object({
  billing_account_id: t.Optional(
    t.String({
      description: "The primary billing account account's id.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the customer object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_notification_preference: t.Optional(
    t.String({
      description: 'The preferred notification type for invoices.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the customer object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CustomerLimitSchema = t.Object({
  limit_amount_monthly: t.ReadonlyOptional(AmountSchema),
  limit_card_debit_maestro: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of Maestro cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_mastercard: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_wildcard: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_replacement: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of free replacement cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_wildcard: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_monetary_account: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of monetary accounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_monetary_account_remaining: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of additional monetary accounts you can create.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  spent_amount_monthly: t.ReadonlyOptional(AmountSchema),
})

export const NotificationFilterSchema = t.Object({
  category: t.Optional(
    t.String({
      description:
        'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  notification_delivery_method: t.Optional(
    t.String({
      description:
        'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  notification_target: t.Optional(
    t.String({
      description:
        'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const RelationUserSchema = t.Object({
  counter_label_user: t.ReadonlyOptional(LabelUserSchema),
  counter_user_id: t.ReadonlyOptional(
    t.String({ description: "The counter user's ID.", readOnly: true, writeOnly: false }),
  ),
  counter_user_status: t.ReadonlyOptional(
    t.String({ description: 'The account status of a user', readOnly: true, writeOnly: false }),
  ),
  label_user: t.ReadonlyOptional(LabelUserSchema),
  relationship: t.ReadonlyOptional(
    t.String({ description: 'The requested relation type.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: "The request's status, only for UPDATE.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({ description: "The user's ID.", readOnly: true, writeOnly: false }),
  ),
  user_status: t.ReadonlyOptional(
    t.String({ description: 'The account status of a user', readOnly: true, writeOnly: false }),
  ),
})

export const TaxResidentSchema = t.Object({
  country: t.Optional(
    t.String({ description: 'The country of the tax number.', readOnly: false, writeOnly: false }),
  ),
  status: t.Optional(
    t.String({
      description: 'The status of the tax number. Either CONFIRMED or UNCONFIRMED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  tax_number: t.Optional(
    t.String({ description: 'The tax number.', readOnly: false, writeOnly: false }),
  ),
})

export const UserCompanySchema = t.Object({
  address_main: t.Optional(AddressSchema),
  address_postal: t.Optional(AddressSchema),
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The aliases of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  avatar_uuid: t.Optional(
    t.String({
      description: "The public UUID of the company's avatar.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  billing_contract: t.ReadonlyOptional(
    t.Array(BillingContractSubscriptionSchema, {
      description: 'The subscription of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: t.Optional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counter_bank_iban: t.ReadonlyOptional(
    t.String({
      description: "The company's other bank account IBAN, through which we verify it.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: t.Optional(
    t.String({
      description: 'The country as an ISO 3166-1 alpha-2 country code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the company object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  customer: t.ReadonlyOptional(CustomerSchema),
  customer_limit: t.ReadonlyOptional(CustomerLimitSchema),
  daily_limit_without_confirmation_login: t.Optional(AmountSchema),
  deny_reason: t.ReadonlyOptional(
    t.String({ description: 'The user deny reason.', readOnly: true, writeOnly: false }),
  ),
  directors: t.ReadonlyOptional(
    t.Array(LabelUserSchema, {
      description: "The existing bunq aliases for the company's directors.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({ description: "The company's display name.", readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the modified company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: t.Optional(
    t.String({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  legal_form: t.Optional(
    t.String({ description: "The company's legal form.", readOnly: false, writeOnly: false }),
  ),
  name: t.Optional(
    t.String({ description: 'The company name.', readOnly: false, writeOnly: false }),
  ),
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterSchema, {
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: t.Optional(
    t.String({ description: "The company's public nick name.", readOnly: false, writeOnly: false }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: "The company's public UUID.", readOnly: true, writeOnly: false }),
  ),
  region: t.Optional(
    t.String({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  relations: t.ReadonlyOptional(
    t.Array(RelationUserSchema, {
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sector_of_industry: t.ReadonlyOptional(
    t.String({ description: 'The sector of industry.', readOnly: true, writeOnly: false }),
  ),
  session_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The setting for the session timeout of the company in seconds.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  tax_resident: t.ReadonlyOptional(
    t.Array(TaxResidentSchema, {
      description: "The user's tax residence numbers for different countries.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_of_business_entity: t.ReadonlyOptional(
    t.String({ description: 'The type of business entity.', readOnly: true, writeOnly: false }),
  ),
  ubo: t.Optional(
    t.Array(UboSchema, {
      description:
        "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the company object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  version_terms_of_service: t.ReadonlyOptional(
    t.String({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CompanyListingSchema = t.Object({ UserCompany: t.ReadonlyOptional(UserCompanySchema) })

export const CompanyReadSchema = t.Object({ UserCompany: t.ReadonlyOptional(UserCompanySchema) })

export const CompanyUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ConfirmationOfFundsSchema = t.Object({
  amount: AmountSchema,
  pointer_iban: PointerSchema,
})

export const ConfirmationOfFundsCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const CurrencyCloudBeneficiarySchema = t.Object({
  all_field: t.Array(t.String(), {
    description:
      'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
    readOnly: false,
    writeOnly: true,
  }),
  country: t.String({
    description: 'The country of the beneficiary.',
    readOnly: false,
    writeOnly: true,
  }),
  currency: t.String({
    description: 'The currency of the beneficiary.',
    readOnly: false,
    writeOnly: false,
  }),
  legal_entity_type: t.String({
    description: 'The legal entity type of the beneficiary.',
    readOnly: false,
    writeOnly: true,
  }),
  name: t.String({
    description: 'The name of the beneficiary.',
    readOnly: false,
    writeOnly: false,
  }),
  payment_type: t.String({
    description: 'The payment type this requirement is for.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const CurrencyCloudBeneficiaryCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const CurrencyCloudBeneficiaryListingSchema = t.Object({
  account_number: t.ReadonlyOptional(
    t.String({
      description: 'The account number to display for the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the beneficiaries creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({ description: 'The currency of the beneficiary.', readOnly: true, writeOnly: false }),
  ),
  external_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The external identifier of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'The name of the beneficiary.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the beneficiaries last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CurrencyCloudBeneficiaryReadSchema = t.Object({
  account_number: t.ReadonlyOptional(
    t.String({
      description: 'The account number to display for the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the beneficiaries creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({ description: 'The currency of the beneficiary.', readOnly: true, writeOnly: false }),
  ),
  external_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The external identifier of the beneficiary.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the profile.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'The name of the beneficiary.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the beneficiaries last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CurrencyCloudBeneficiaryRequirementFieldSchema = t.Object({
  input_type: t.ReadonlyOptional(
    t.String({
      description: 'The type of data to input. Determines the keyboard to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label: t.ReadonlyOptional(
    t.String({
      description: 'The label to display for the field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'The name of the field.', readOnly: true, writeOnly: false }),
  ),
  validation_expression: t.ReadonlyOptional(
    t.String({
      description: 'The expression to validate field input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CurrencyCloudBeneficiaryRequirementListingSchema = t.Object({
  all_field: t.ReadonlyOptional(
    t.Array(CurrencyCloudBeneficiaryRequirementFieldSchema, {
      description: 'The fields that are required.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  legal_entity_type: t.ReadonlyOptional(
    t.String({
      description: 'The entity type this requirement is for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_type: t.ReadonlyOptional(
    t.String({
      description: 'The payment type this requirement is for.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CurrencyCloudPaymentQuoteSchema = t.Object({
  pointers: t.Array(PointerSchema, {
    description: 'The points we want to know the fees for.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const CurrencyCloudPaymentQuoteCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const CurrencyConversionListingSchema = t.Object({
  amount: t.ReadonlyOptional(AmountSchema),
  counter_amount: t.ReadonlyOptional(AmountSchema),
  counter_label_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the conversion's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_delivery_expected: t.ReadonlyOptional(
    t.String({
      description: 'The expected delivery date of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group_uuid: t.ReadonlyOptional(
    t.String({
      description: 'The group uuid of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  payment: t.ReadonlyOptional(PaymentSchema),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the conversion.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of this conversion in the pair.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the conversion's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CurrencyConversionQuoteSchema = t.Object({
  amount: AmountSchema,
  counterparty_alias: PointerSchema,
  currency_source: t.String({
    description: 'The currency we are converting.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_target: t.String({
    description: 'The currency we are converting towards.',
    readOnly: false,
    writeOnly: true,
  }),
  status: t.Optional(
    t.String({ description: 'The status of the quote.', readOnly: false, writeOnly: false }),
  ),
})

export const CurrencyConversionQuoteCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const CurrencyConversionQuoteReadSchema = t.Object({
  amount_source: t.ReadonlyOptional(AmountSchema),
  amount_target: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the quote's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The conversion rate.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the quote.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'Timestamp for when this quote expires and the user should request a new one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the quote's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CurrencyConversionQuoteUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const CurrencyConversionReadSchema = t.Object({
  amount: t.ReadonlyOptional(AmountSchema),
  counter_amount: t.ReadonlyOptional(AmountSchema),
  counter_label_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the conversion's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_delivery_expected: t.ReadonlyOptional(
    t.String({
      description: 'The expected delivery date of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group_uuid: t.ReadonlyOptional(
    t.String({
      description: 'The group uuid of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the conversion.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  payment: t.ReadonlyOptional(PaymentSchema),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate of the conversion.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the conversion.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of this conversion in the pair.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the conversion's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const CustomerLimitListingSchema = t.Object({
  limit_amount_monthly: t.ReadonlyOptional(AmountSchema),
  limit_card_debit_maestro: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of Maestro cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_mastercard: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_debit_wildcard: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_replacement: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of free replacement cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_card_wildcard: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of wildcards, e.g. Maestro or MasterCard cards.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_monetary_account: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The limit of monetary accounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  limit_monetary_account_remaining: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The amount of additional monetary accounts you can create.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  spent_amount_monthly: t.ReadonlyOptional(AmountSchema),
})

export const DeviceServerSchema = t.Object({
  description: t.String({
    description:
      'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
    readOnly: false,
    writeOnly: false,
  }),
  permitted_ips: t.Optional(
    t.Array(t.String(), {
      description:
        'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  secret: t.String({
    description: 'The API key. You can request an API key in the bunq app.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const DeviceListingSchema = t.Object({
  DeviceServer: t.ReadonlyOptional(DeviceServerSchema),
})

export const DeviceReadSchema = t.Object({ DeviceServer: t.ReadonlyOptional(DeviceServerSchema) })

export const DeviceServerCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the DeviceServer as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const DeviceServerListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the DeviceServer's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the DeviceServer as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ip: t.ReadonlyOptional(
    t.String({
      description: 'The ip address which was used to create the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the DeviceServer's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const DeviceServerReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the DeviceServer's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the DeviceServer as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ip: t.ReadonlyOptional(
    t.String({
      description: 'The ip address which was used to create the DeviceServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the DeviceServer's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const DraftPaymentEntrySchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.Optional(AmountSchema),
  attachment: t.Optional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The Attachments attached to the DraftPayment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.Optional(LabelMonetaryAccountSchema),
  description: t.Optional(
    t.String({
      description:
        'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the draft payment entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.Optional(
    t.String({
      description: 'Optional data to be included with the Payment specific to the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the draft payment entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ScheduleAnchorObjectSchema = t.Object({
  Payment: t.ReadonlyOptional(PaymentSchema),
  PaymentBatch: t.ReadonlyOptional(PaymentBatchSchema),
})

export const ScheduleSchema = t.Object({
  object: t.ReadonlyOptional(ScheduleAnchorObjectSchema),
  recurrence_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  recurrence_unit: t.Optional(
    t.String({
      description:
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: t.Optional(
    t.String({ description: 'The schedule end time (UTC).', readOnly: false, writeOnly: false }),
  ),
  time_start: t.Optional(
    t.String({ description: 'The schedule start time (UTC).', readOnly: false, writeOnly: false }),
  ),
})

export const DraftPaymentSchema = t.Object({
  entries: t.Array(DraftPaymentEntrySchema, {
    description:
      'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
    readOnly: false,
    writeOnly: false,
  }),
  number_of_required_accepts: t.Integer({
    maximum: 9007199254740991,
    description:
      'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
    readOnly: false,
    writeOnly: true,
  }),
  previous_updated_timestamp: t.Optional(
    t.String({
      description:
        'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  schedule: t.Optional(ScheduleSchema),
  status: t.Optional(
    t.String({ description: 'The status of the DraftPayment.', readOnly: false, writeOnly: false }),
  ),
})

export const DraftPaymentAnchorObjectSchema = t.Object({
  Payment: t.ReadonlyOptional(PaymentSchema),
  PaymentBatch: t.ReadonlyOptional(PaymentBatchSchema),
})

export const DraftPaymentCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const DraftPaymentResponseSchema = t.Object({
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status with which was responded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const DraftPaymentListingSchema = t.Object({
  entries: t.ReadonlyOptional(
    t.Array(DraftPaymentEntrySchema, {
      description: 'The entries in the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the DraftPayment applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: t.ReadonlyOptional(DraftPaymentAnchorObjectSchema),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  responses: t.ReadonlyOptional(
    t.Array(DraftPaymentResponseSchema, {
      description: 'All responses to this draft payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: t.ReadonlyOptional(ScheduleSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the DraftPayment.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the DraftPayment.', readOnly: true, writeOnly: false }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const DraftPaymentReadSchema = t.Object({
  entries: t.ReadonlyOptional(
    t.Array(DraftPaymentEntrySchema, {
      description: 'The entries in the DraftPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the DraftPayment applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: t.ReadonlyOptional(DraftPaymentAnchorObjectSchema),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  responses: t.ReadonlyOptional(
    t.Array(DraftPaymentResponseSchema, {
      description: 'All responses to this draft payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: t.ReadonlyOptional(ScheduleSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the DraftPayment.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the DraftPayment.', readOnly: true, writeOnly: false }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const DraftPaymentUpdateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created DrafPayment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const FeatureAnnouncementSchema = t.Object({
  avatar: t.ReadonlyOptional(AvatarSchema),
  sub_title: t.ReadonlyOptional(
    t.String({
      description: 'The event overview subtitle of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  title: t.ReadonlyOptional(
    t.String({
      description: 'The event overview title of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the feature announcement so apps can override with their own stuff if desired',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const IdealMerchantTransactionSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_guaranteed: t.ReadonlyOptional(AmountSchema),
  amount_requested: t.Optional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  expiration: t.ReadonlyOptional(
    t.String({
      description: 'When the transaction will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: t.Optional(
    t.String({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false }),
  ),
  issuer_authentication_url: t.ReadonlyOptional(
    t.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
  ),
  issuer_name: t.ReadonlyOptional(
    t.String({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this ideal merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purchase_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'purchase ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the transaction.', readOnly: true, writeOnly: false }),
  ),
  status_timestamp: t.ReadonlyOptional(
    t.String({
      description: 'When the status was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'transaction ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceItemSchema = t.Object({
  billing_date: t.ReadonlyOptional(
    t.String({ description: 'The billing date of the item.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the invoice item.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quantity: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of items priced.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  total_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  type_description: t.ReadonlyOptional(
    t.String({ description: 'The price description.', readOnly: true, writeOnly: false }),
  ),
  type_description_translated: t.ReadonlyOptional(
    t.String({
      description: 'The translated price description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  unit_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  unit_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  vat: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The VAT tax fraction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceItemGroupSchema = t.Object({
  instance_description: t.ReadonlyOptional(
    t.String({
      description: 'The identifier of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  item: t.ReadonlyOptional(
    t.Array(InvoiceItemSchema, {
      description: 'The invoice items in the group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  product_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  product_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the type of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_description_translated: t.ReadonlyOptional(
    t.String({
      description: 'The translated description of the type of the invoice item group.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceSchema = t.Object({
  address: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  category: t.ReadonlyOptional(
    t.String({
      description: 'The category to display to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: t.ReadonlyOptional(AddressSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.String({
    description: 'The description provided by the admin.',
    readOnly: false,
    writeOnly: true,
  }),
  external_url: t.String({
    description: 'The external url provided by the admin.',
    readOnly: false,
    writeOnly: true,
  }),
  group: t.ReadonlyOptional(
    t.Array(InvoiceItemGroupSchema, {
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: t.ReadonlyOptional(
    t.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: t.ReadonlyOptional(
    t.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({ description: 'The invoice status.', readOnly: false, writeOnly: false }),
  ),
  total_vat: t.ReadonlyOptional(AmountSchema),
  total_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  total_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const LabelCardSchema = t.Object({
  expiry_date: t.ReadonlyOptional(
    t.String({ description: 'The date this card will expire.', readOnly: true, writeOnly: false }),
  ),
  label_user: t.ReadonlyOptional(LabelUserSchema),
  second_line: t.ReadonlyOptional(
    t.String({ description: 'The second line on the card.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the card.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the card.', readOnly: true, writeOnly: false }),
  ),
  uuid: t.ReadonlyOptional(
    t.String({ description: 'The public UUID.', readOnly: true, writeOnly: false }),
  ),
})

export const MasterCardActionReferenceSchema = t.Object({
  event_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MasterCardActionRefundSchema = t.Object({
  additional_information: t.ReadonlyOptional(AdditionalInformationSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.Optional(AmountSchema),
  attachment: t.Optional(
    t.Array(AttachmentMasterCardActionRefundSchema, {
      description: 'The Attachments to attach to the refund request.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  category: t.Optional(
    t.String({
      description: 'The category of the refund, required for chargeback.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  comment: t.Optional(
    t.String({ description: 'Comment about the refund.', readOnly: false, writeOnly: true }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the refund's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the refund.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: t.ReadonlyOptional(LabelCardSchema),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  mastercard_action_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of mastercard action being refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reference_mastercard_action_event: t.ReadonlyOptional(
    t.Array(MasterCardActionReferenceSchema, {
      description: 'The reference to the object this refund applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_description: t.ReadonlyOptional(
    t.String({
      description: "Description of the refund's current status.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_description_translated: t.ReadonlyOptional(
    t.String({
      description: "Description of the refund's current status, translated in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_together_url: t.ReadonlyOptional(
    t.String({
      description: "Together topic concerning the refund's current status.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.Optional(
    t.String({
      description:
        'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  terms_and_conditions: t.Optional(
    t.String({
      description: 'Proof that the user acknowledged the terms and conditions for chargebacks.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  time_refund: t.ReadonlyOptional(
    t.String({
      description: 'The time the refund will take place.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.Optional(
    t.String({
      description: 'Type of this refund. Can de REFUND or CHARGEBACK',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the refund's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MasterCardActionSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  all_mastercard_action_refund: t.ReadonlyOptional(
    t.Array(MasterCardActionRefundSchema, {
      description: 'A reference to the Refunds if they exist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: t.ReadonlyOptional(AmountSchema),
  amount_converted: t.ReadonlyOptional(AmountSchema),
  amount_fee: t.ReadonlyOptional(AmountSchema),
  amount_local: t.ReadonlyOptional(AmountSchema),
  amount_original_billing: t.ReadonlyOptional(AmountSchema),
  amount_original_local: t.ReadonlyOptional(AmountSchema),
  applied_limit: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_status: t.ReadonlyOptional(
    t.String({
      description: 'The status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_type: t.ReadonlyOptional(
    t.String({
      description: 'The type of transaction that was delivered using the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_authorisation_id_response: t.ReadonlyOptional(
    t.String({
      description:
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the card this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  city: t.ReadonlyOptional(
    t.String({
      description: 'The city where the message originates from as announced by the terminal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_expiry_time: t.ReadonlyOptional(
    t.String({
      description:
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_status: t.ReadonlyOptional(
    t.String({
      description:
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  decision: t.ReadonlyOptional(
    t.String({
      description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: t.ReadonlyOptional(
    t.String({
      description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: t.ReadonlyOptional(
    t.String({
      description:
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_together_url: t.ReadonlyOptional(
    t.String({
      description:
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MastercardAction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: t.ReadonlyOptional(LabelCardSchema),
  maturity_date: t.ReadonlyOptional(
    t.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pan_entry_mode_user: t.ReadonlyOptional(
    t.String({
      description:
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_status: t.ReadonlyOptional(
    t.String({
      description:
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_holder_presence: t.ReadonlyOptional(
    t.String({
      description: 'The Card Holder Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_presence: t.ReadonlyOptional(
    t.String({
      description: 'The Card Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reservation_expiry_time: t.ReadonlyOptional(
    t.String({
      description: 'If this is a reservation, the moment the reservation will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secure_code_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The secure code id for this mastercard action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settlement_status: t.ReadonlyOptional(
    t.String({
      description: 'The setlement status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_status: t.ReadonlyOptional(
    t.String({
      description: 'If this is a tokenisation action, this shows the status of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  wallet_provider_id: t.ReadonlyOptional(
    t.String({
      description:
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RequestResponseSchema = t.Object({
  address_billing: t.Optional(AddressSchema),
  address_shipping: t.Optional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.Optional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentSchema, {
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the Request Response was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the latest event for the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the Request Response.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({
      description:
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund_requested: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refunded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description:
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_refund_requested: t.ReadonlyOptional(LabelUserSchema),
})

export const ScheduleInstanceAnchorObjectSchema = t.Object({
  Payment: t.ReadonlyOptional(PaymentSchema),
  PaymentBatch: t.ReadonlyOptional(PaymentBatchSchema),
})

export const ScheduleInstanceSchema = t.Object({
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The message when the scheduled instance has run and failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_object: t.ReadonlyOptional(ScheduleInstanceAnchorObjectSchema),
  scheduled_object: t.ReadonlyOptional(ScheduleAnchorObjectSchema),
  state: t.Optional(
    t.String({
      description:
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  time_end: t.ReadonlyOptional(
    t.String({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false }),
  ),
  time_start: t.ReadonlyOptional(
    t.String({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseQuoteSchema = t.Object({
  amount_fee: t.ReadonlyOptional(AmountSchema),
  amount_source: t.Optional(AmountSchema),
  amount_target: t.Optional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the quote's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency_source: t.String({
    description: 'The source currency.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_target: t.String({
    description: 'The target currency.',
    readOnly: false,
    writeOnly: true,
  }),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote_id: t.ReadonlyOptional(
    t.String({ description: 'The quote id Transferwise needs.', readOnly: true, writeOnly: false }),
  ),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: t.ReadonlyOptional(
    t.String({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The expiration timestamp of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the quote's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TransferwiseTransferSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_source: t.ReadonlyOptional(AmountSchema),
  amount_target: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  monetary_account_id: t.String({
    description: 'The id of the monetary account the payment should be made from.',
    readOnly: false,
    writeOnly: true,
  }),
  pay_in_reference: t.ReadonlyOptional(
    t.String({
      description: 'The Pay-In reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote: t.ReadonlyOptional(TransferwiseQuoteSchema),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate of the payment.', readOnly: true, writeOnly: false }),
  ),
  recipient_id: t.String({
    description: 'The id of the target account.',
    readOnly: false,
    writeOnly: true,
  }),
  reference: t.ReadonlyOptional(
    t.String({ description: 'The reference of the payment.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  status_transferwise: t.ReadonlyOptional(
    t.String({
      description: 'The status as Transferwise reports it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_transferwise_issue: t.ReadonlyOptional(
    t.String({
      description:
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: t.ReadonlyOptional(
    t.String({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false }),
  ),
})

export const WhitelistResultViewAnchoredObjectSchema = t.Object({
  draftPayment: t.ReadonlyOptional(DraftPaymentSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  requestResponse: t.ReadonlyOptional(RequestResponseSchema),
})

export const WhitelistSchema = t.Object({})

export const WhitelistResultSchema = t.Object({
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The message when the whitelist result has failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: t.ReadonlyOptional(WhitelistResultViewAnchoredObjectSchema),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the WhitelistResult.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The subStatus of the WhitelistResult.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  whitelist: t.ReadonlyOptional(WhitelistSchema),
})

export const RequestReferenceSplitTheBillAnchorObjectSchema = t.Object({
  BillingInvoice: t.ReadonlyOptional(InvoiceSchema),
  DraftPayment: t.ReadonlyOptional(DraftPaymentSchema),
  MasterCardAction: t.ReadonlyOptional(MasterCardActionSchema),
  Payment: t.ReadonlyOptional(PaymentSchema),
  PaymentBatch: t.ReadonlyOptional(PaymentBatchSchema),
  RequestResponse: t.ReadonlyOptional(RequestResponseSchema),
  ScheduleInstance: t.ReadonlyOptional(ScheduleInstanceSchema),
  TransferwisePayment: t.ReadonlyOptional(TransferwiseTransferSchema),
  WhitelistResult: t.ReadonlyOptional(WhitelistResultSchema),
})

export const RequestInquirySchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  allow_amount_higher: t.Optional(
    t.Boolean({
      description:
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  allow_amount_lower: t.Optional(
    t.Boolean({
      description:
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  allow_bunqme: t.Boolean({
    description: 'Whether or not sending a bunq.me request is allowed.',
    readOnly: false,
    writeOnly: true,
  }),
  amount_inquired: t.Optional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.Optional(
    t.Array(BunqIdSchema, {
      description: 'The attachments attached to the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  batch_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The url that points to the bunq.me request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.Optional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.Optional(
    t.String({ description: 'The description of the inquiry.', readOnly: false, writeOnly: false }),
  ),
  event_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The ID of the associated event if the request was made using 'split the bill'.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.Optional(
    t.String({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  minimum_age: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.Optional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  require_address: t.Optional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  scheduled_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({ description: 'The status of the request.', readOnly: false, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
  want_tip: t.Optional(
    t.Boolean({
      description:
        '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
})

export const RequestInquiryBatchSchema = t.Object({
  event_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The ID of the associated event if the request batch was made using 'split the bill'.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  request_inquiries: t.Optional(
    t.Array(RequestInquirySchema, {
      description: 'The list of requests that were made.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({ description: 'The status of the request.', readOnly: false, writeOnly: true }),
  ),
  total_amount_inquired: t.Optional(AmountSchema),
})

export const RewardRecipientSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RewardSenderSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SchedulePaymentEntrySchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  allow_bunqto: t.Optional(
    t.Boolean({
      description: 'Whether or not sending a bunq.to payment is allowed.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  amount: t.Optional(AmountSchema),
  attachment: t.Optional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The Attachments attached to the Payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.Optional(LabelMonetaryAccountSchema),
  description: t.Optional(
    t.String({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.Optional(
    t.String({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const SchedulePaymentSchema = t.Object({
  payment: t.Optional(SchedulePaymentEntrySchema),
  schedule: t.Optional(ScheduleSchema),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SchedulePaymentBatchSchema = t.Object({
  payments: t.Optional(
    t.Array(SchedulePaymentEntrySchema, {
      description: 'The payment details.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  schedule: t.Optional(ScheduleSchema),
})

export const ShareDetailDraftPaymentSchema = t.Object({
  make_draft_payments: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to make draft payments from the shared account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_balance: t.Optional(
    t.Boolean({
      description: 'If set to true, the invited user will be able to view the account balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_new_events: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_old_events: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to view events from before the share was active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const ShareDetailPaymentSchema = t.Object({
  make_draft_payments: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to make draft payments from the shared account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  make_payments: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to make payments from the shared account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_balance: t.Optional(
    t.Boolean({
      description: 'If set to true, the invited user will be able to view the account balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_new_events: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_old_events: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to view events from before the share was active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const ShareDetailReadOnlySchema = t.Object({
  view_balance: t.Optional(
    t.Boolean({
      description: 'If set to true, the invited user will be able to view the account balance.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_new_events: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  view_old_events: t.Optional(
    t.Boolean({
      description:
        'If set to true, the invited user will be able to view events from before the share was active.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const ShareDetailSchema = t.Object({
  draft_payment: t.Optional(ShareDetailDraftPaymentSchema),
  payment: t.Optional(ShareDetailPaymentSchema),
  read_only: t.Optional(ShareDetailReadOnlySchema),
})

export const ShareInviteMonetaryAccountInquirySchema = t.Object({
  access_type: t.Optional(
    t.String({
      description: 'Type of access that is in place.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  counter_user_alias: t.Optional(LabelUserSchema),
  draft_share_invite_bank_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  end_date: t.Optional(
    t.String({
      description: 'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the share applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relationship: t.Optional(
    t.String({
      description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  share_detail: t.Optional(ShareDetailSchema),
  share_type: t.Optional(
    t.String({
      description:
        'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  start_date: t.Optional(
    t.String({
      description: 'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: t.Optional(
    t.String({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
})

export const ShareInviteMonetaryAccountResponseSchema = t.Object({
  access_type: t.ReadonlyOptional(
    t.String({
      description:
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  counter_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the ShareInviteBankResponse creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description of this share. It is basically the monetary account description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the draft share invite bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  end_date: t.ReadonlyOptional(
    t.String({
      description: 'The expiration date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the ShareInviteBankResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: t.ReadonlyOptional(RelationUserSchema),
  share_detail: t.ReadonlyOptional(ShareDetailSchema),
  share_type: t.ReadonlyOptional(
    t.String({
      description: 'The share type, either STANDARD or MUTUAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  start_date: t.ReadonlyOptional(
    t.String({ description: 'The start date of this share.', readOnly: true, writeOnly: false }),
  ),
  status: t.Optional(
    t.String({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the ShareInviteBankResponse last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_cancelled: t.ReadonlyOptional(LabelUserSchema),
})

export const SofortMerchantTransactionSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_guaranteed: t.ReadonlyOptional(AmountSchema),
  amount_requested: t.Optional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The error message of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: t.Optional(
    t.String({ description: 'The BIC of the issuer.', readOnly: false, writeOnly: false }),
  ),
  issuer_authentication_url: t.ReadonlyOptional(
    t.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this sofort merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the transaction.', readOnly: true, writeOnly: false }),
  ),
  transaction_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'transaction ID' of the Sofort transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const EventObjectSchema = t.Object({
  BankSwitchServiceNetherlandsIncomingPayment: t.ReadonlyOptional(
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  ),
  BunqMeFundraiserResult: t.ReadonlyOptional(BunqMeFundraiserResultSchema),
  BunqMeTab: t.ReadonlyOptional(BunqMeTabSchema),
  BunqMeTabResultResponse: t.ReadonlyOptional(BunqMeTabResultResponseSchema),
  Card: t.ReadonlyOptional(CardSchema),
  CardDebit: t.ReadonlyOptional(CardDebitSchema),
  DraftPayment: t.ReadonlyOptional(DraftPaymentSchema),
  FeatureAnnouncement: t.ReadonlyOptional(FeatureAnnouncementSchema),
  IdealMerchantTransaction: t.ReadonlyOptional(IdealMerchantTransactionSchema),
  Invoice: t.ReadonlyOptional(InvoiceSchema),
  MasterCardAction: t.ReadonlyOptional(MasterCardActionSchema),
  Payment: t.ReadonlyOptional(PaymentSchema),
  PaymentBatch: t.ReadonlyOptional(PaymentBatchSchema),
  RequestInquiry: t.ReadonlyOptional(RequestInquirySchema),
  RequestInquiryBatch: t.ReadonlyOptional(RequestInquiryBatchSchema),
  RequestResponse: t.ReadonlyOptional(RequestResponseSchema),
  RewardRecipient: t.ReadonlyOptional(RewardRecipientSchema),
  RewardSender: t.ReadonlyOptional(RewardSenderSchema),
  ScheduledInstance: t.ReadonlyOptional(ScheduleInstanceSchema),
  ScheduledPayment: t.ReadonlyOptional(SchedulePaymentSchema),
  ScheduledPaymentBatch: t.ReadonlyOptional(SchedulePaymentBatchSchema),
  ShareInviteBankInquiry: t.ReadonlyOptional(ShareInviteMonetaryAccountInquirySchema),
  ShareInviteBankResponse: t.ReadonlyOptional(ShareInviteMonetaryAccountResponseSchema),
  SofortMerchantTransaction: t.ReadonlyOptional(SofortMerchantTransactionSchema),
  TransferwisePayment: t.ReadonlyOptional(TransferwiseTransferSchema),
})

export const EventListingSchema = t.Object({
  action: t.ReadonlyOptional(
    t.String({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.String({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: t.ReadonlyOptional(EventObjectSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const EventReadSchema = t.Object({
  action: t.ReadonlyOptional(
    t.String({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.String({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: t.ReadonlyOptional(EventObjectSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportAnnualOverviewSchema = t.Object({
  year: t.Integer({
    maximum: 9007199254740991,
    description: 'The year for which the overview is.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const ExportAnnualOverviewContentListingSchema = t.Object({})

export const ExportAnnualOverviewCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the annual overview as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportAnnualOverviewDeleteSchema = t.Object({})

export const ExportAnnualOverviewListingSchema = t.Object({
  alias_user: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the annual overview 's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the annual overview as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the annual overview 's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  year: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The year for which the overview is.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportAnnualOverviewReadSchema = t.Object({
  alias_user: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the annual overview 's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the annual overview as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the annual overview 's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  year: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The year for which the overview is.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportRibSchema = t.Object({})

export const ExportRibContentListingSchema = t.Object({})

export const ExportRibCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the rib as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportRibDeleteSchema = t.Object({})

export const ExportRibListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RIB's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the rib as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RIB's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportRibReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RIB's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the rib as created on the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RIB's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementSchema = t.Object({
  date_end: t.String({
    description: 'The end date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  date_start: t.String({
    description: 'The start date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  include_attachment: t.Optional(
    t.Boolean({
      description:
        'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  regional_format: t.Optional(
    t.String({
      description:
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  statement_format: t.String({
    description: 'The format type of statement. Allowed values: MT940, CSV, PDF.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const ExportStatementCardContentListingSchema = t.Object({})

export const ExportStatementCardCsvSchema = t.Object({
  date_end: t.String({
    description: 'The end date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  date_start: t.String({
    description: 'The start date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  regional_format: t.String({
    description:
      'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
    readOnly: false,
    writeOnly: false,
  }),
})

export const ExportStatementCardCsvCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ExportStatementCardCsvDeleteSchema = t.Object({})

export const ExportStatementCardCsvListingSchema = t.Object({
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: t.ReadonlyOptional(
    t.String({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementCardCsvReadSchema = t.Object({
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: t.ReadonlyOptional(
    t.String({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementCardListingSchema = t.Object({
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: t.ReadonlyOptional(
    t.String({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementCardPdfSchema = t.Object({
  date_end: t.String({
    description: 'The end date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
  date_start: t.String({
    description: 'The start date for making statements.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const ExportStatementCardPdfCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ExportStatementCardPdfDeleteSchema = t.Object({})

export const ExportStatementCardPdfListingSchema = t.Object({
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementCardPdfReadSchema = t.Object({
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementCardReadSchema = t.Object({
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The card for which this statement was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: t.ReadonlyOptional(
    t.String({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementContentListingSchema = t.Object({})

export const ExportStatementCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ExportStatementDeleteSchema = t.Object({})

export const ExportStatementListingSchema = t.Object({
  alias_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: t.ReadonlyOptional(
    t.String({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  statement_format: t.ReadonlyOptional(
    t.String({ description: 'The format of statement.', readOnly: true, writeOnly: false }),
  ),
  statement_number: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'MT940 Statement number. Unique per monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementPaymentSchema = t.Object({})

export const ExportStatementPaymentContentListingSchema = t.Object({})

export const ExportStatementPaymentCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ExportStatementPaymentReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the single payment statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ExportStatementReadSchema = t.Object({
  alias_monetary_account: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_end: t.ReadonlyOptional(
    t.String({
      description: 'The date until which statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  date_start: t.ReadonlyOptional(
    t.String({
      description: 'The date from when this statement shows transactions.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the customer statement model.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  regional_format: t.ReadonlyOptional(
    t.String({
      description: 'The regional format of a CSV statement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  statement_format: t.ReadonlyOptional(
    t.String({ description: 'The format of statement.', readOnly: true, writeOnly: false }),
  ),
  statement_number: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'MT940 Statement number. Unique per monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the export.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the statement model's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const FeatureAnnouncementReadSchema = t.Object({
  avatar: t.ReadonlyOptional(AvatarSchema),
  sub_title: t.ReadonlyOptional(
    t.String({
      description: 'The event overview subtitle of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  title: t.ReadonlyOptional(
    t.String({
      description: 'The event overview title of the feature display',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the feature announcement so apps can override with their own stuff if desired',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const IdealMerchantTransactionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const IdealMerchantTransactionListingSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_guaranteed: t.ReadonlyOptional(AmountSchema),
  amount_requested: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  expiration: t.ReadonlyOptional(
    t.String({
      description: 'When the transaction will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: t.ReadonlyOptional(
    t.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
  ),
  issuer_authentication_url: t.ReadonlyOptional(
    t.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
  ),
  issuer_name: t.ReadonlyOptional(
    t.String({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this ideal merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purchase_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'purchase ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the transaction.', readOnly: true, writeOnly: false }),
  ),
  status_timestamp: t.ReadonlyOptional(
    t.String({
      description: 'When the status was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'transaction ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const IdealMerchantTransactionReadSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_guaranteed: t.ReadonlyOptional(AmountSchema),
  amount_requested: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  expiration: t.ReadonlyOptional(
    t.String({
      description: 'When the transaction will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: t.ReadonlyOptional(
    t.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
  ),
  issuer_authentication_url: t.ReadonlyOptional(
    t.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
  ),
  issuer_name: t.ReadonlyOptional(
    t.String({ description: 'The Name of the issuer.', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this ideal merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  purchase_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'purchase ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the transaction.', readOnly: true, writeOnly: false }),
  ),
  status_timestamp: t.ReadonlyOptional(
    t.String({
      description: 'When the status was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  transaction_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'transaction ID' of the iDEAL transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InsightEventListingSchema = t.Object({
  action: t.ReadonlyOptional(
    t.String({
      description: 'The performed action. Can be: CREATE or UPDATE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the event's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.String({
      description:
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  object: t.ReadonlyOptional(EventObjectSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the event's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.String({
      description: 'The id of the user the event applied to (if it was a user event).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InsightListingSchema = t.Object({
  amount_total: t.ReadonlyOptional(AmountSchema),
  category: t.ReadonlyOptional(
    t.String({ description: 'The category.', readOnly: true, writeOnly: false }),
  ),
  category_translated: t.ReadonlyOptional(
    t.String({ description: 'The translated category.', readOnly: true, writeOnly: false }),
  ),
  number_of_transactions: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of the transactions in the category.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InsightPreferenceDateListingSchema = t.Object({
  day_of_month: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The day of month at which budgeting/insights should start.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InstallationSchema = t.Object({
  client_public_key: t.String({
    description:
      'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const InstallationServerPublicKeySchema = t.Object({
  server_public_key: t.ReadonlyOptional(
    t.String({
      description:
        'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InstallationTokenSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the Token's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the Token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token: t.ReadonlyOptional(
    t.String({
      description:
        'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the Token's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InstallationCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
  ServerPublicKey: t.ReadonlyOptional(InstallationServerPublicKeySchema),
  Token: t.ReadonlyOptional(InstallationTokenSchema),
})

export const InstallationListingSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InstallationReadSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InstallationServerPublicKeyListingSchema = t.Object({
  server_public_key: t.ReadonlyOptional(
    t.String({
      description: "The server's public key for this Installation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceByUserListingSchema = t.Object({
  address: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  chamber_of_commerce_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: t.ReadonlyOptional(AddressSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: t.ReadonlyOptional(
    t.Array(InvoiceItemGroupSchema, {
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: t.ReadonlyOptional(
    t.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: t.ReadonlyOptional(
    t.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
  ),
  total_vat: t.ReadonlyOptional(AmountSchema),
  total_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  total_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceByUserReadSchema = t.Object({
  address: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  chamber_of_commerce_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: t.ReadonlyOptional(AddressSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: t.ReadonlyOptional(
    t.Array(InvoiceItemGroupSchema, {
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: t.ReadonlyOptional(
    t.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: t.ReadonlyOptional(
    t.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
  ),
  total_vat: t.ReadonlyOptional(AmountSchema),
  total_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  total_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceExportPdfContentListingSchema = t.Object({})

export const InvoiceListingSchema = t.Object({
  address: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  category: t.ReadonlyOptional(
    t.String({
      description: 'The category to display to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: t.ReadonlyOptional(AddressSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: t.ReadonlyOptional(
    t.Array(InvoiceItemGroupSchema, {
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: t.ReadonlyOptional(
    t.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: t.ReadonlyOptional(
    t.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
  ),
  total_vat: t.ReadonlyOptional(AmountSchema),
  total_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  total_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const InvoiceReadSchema = t.Object({
  address: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  category: t.ReadonlyOptional(
    t.String({
      description: 'The category to display to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_address: t.ReadonlyOptional(AddressSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  group: t.ReadonlyOptional(
    t.Array(InvoiceItemGroupSchema, {
      description: 'The invoice item groups.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the invoice object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  invoice_date: t.ReadonlyOptional(
    t.String({ description: 'The invoice date.', readOnly: true, writeOnly: false }),
  ),
  invoice_number: t.ReadonlyOptional(
    t.String({ description: 'The invoice number.', readOnly: true, writeOnly: false }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The invoice status.', readOnly: true, writeOnly: false }),
  ),
  total_vat: t.ReadonlyOptional(AmountSchema),
  total_vat_exclusive: t.ReadonlyOptional(AmountSchema),
  total_vat_inclusive: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the invoice object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  vat_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const IssuerSchema = t.Object({
  bic: t.Optional(t.String({ description: 'The BIC code.', readOnly: false, writeOnly: false })),
  name: t.Optional(
    t.String({ description: 'The name of the bank.', readOnly: false, writeOnly: false }),
  ),
})

export const MasterCardActionListingSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  all_mastercard_action_refund: t.ReadonlyOptional(
    t.Array(MasterCardActionRefundSchema, {
      description: 'A reference to the Refunds if they exist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: t.ReadonlyOptional(AmountSchema),
  amount_converted: t.ReadonlyOptional(AmountSchema),
  amount_fee: t.ReadonlyOptional(AmountSchema),
  amount_local: t.ReadonlyOptional(AmountSchema),
  amount_original_billing: t.ReadonlyOptional(AmountSchema),
  amount_original_local: t.ReadonlyOptional(AmountSchema),
  applied_limit: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_status: t.ReadonlyOptional(
    t.String({
      description: 'The status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_type: t.ReadonlyOptional(
    t.String({
      description: 'The type of transaction that was delivered using the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_authorisation_id_response: t.ReadonlyOptional(
    t.String({
      description:
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the card this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  city: t.ReadonlyOptional(
    t.String({
      description: 'The city where the message originates from as announced by the terminal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_expiry_time: t.ReadonlyOptional(
    t.String({
      description:
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_status: t.ReadonlyOptional(
    t.String({
      description:
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  decision: t.ReadonlyOptional(
    t.String({
      description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: t.ReadonlyOptional(
    t.String({
      description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: t.ReadonlyOptional(
    t.String({
      description:
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_together_url: t.ReadonlyOptional(
    t.String({
      description:
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MastercardAction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: t.ReadonlyOptional(LabelCardSchema),
  maturity_date: t.ReadonlyOptional(
    t.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pan_entry_mode_user: t.ReadonlyOptional(
    t.String({
      description:
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_status: t.ReadonlyOptional(
    t.String({
      description:
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_holder_presence: t.ReadonlyOptional(
    t.String({
      description: 'The Card Holder Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_presence: t.ReadonlyOptional(
    t.String({
      description: 'The Card Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reservation_expiry_time: t.ReadonlyOptional(
    t.String({
      description: 'If this is a reservation, the moment the reservation will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secure_code_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The secure code id for this mastercard action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settlement_status: t.ReadonlyOptional(
    t.String({
      description: 'The setlement status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_status: t.ReadonlyOptional(
    t.String({
      description: 'If this is a tokenisation action, this shows the status of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  wallet_provider_id: t.ReadonlyOptional(
    t.String({
      description:
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MasterCardActionReadSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  all_mastercard_action_refund: t.ReadonlyOptional(
    t.Array(MasterCardActionRefundSchema, {
      description: 'A reference to the Refunds if they exist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  amount_billing: t.ReadonlyOptional(AmountSchema),
  amount_converted: t.ReadonlyOptional(AmountSchema),
  amount_fee: t.ReadonlyOptional(AmountSchema),
  amount_local: t.ReadonlyOptional(AmountSchema),
  amount_original_billing: t.ReadonlyOptional(AmountSchema),
  amount_original_local: t.ReadonlyOptional(AmountSchema),
  applied_limit: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_status: t.ReadonlyOptional(
    t.String({
      description: 'The status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  authorisation_type: t.ReadonlyOptional(
    t.String({
      description: 'The type of transaction that was delivered using the card.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_authorisation_id_response: t.ReadonlyOptional(
    t.String({
      description:
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  card_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the card this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  city: t.ReadonlyOptional(
    t.String({
      description: 'The city where the message originates from as announced by the terminal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_expiry_time: t.ReadonlyOptional(
    t.String({
      description:
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  clearing_status: t.ReadonlyOptional(
    t.String({
      description:
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  decision: t.ReadonlyOptional(
    t.String({
      description: 'Why the transaction was denied, if it was denied, or just ALLOWED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description: t.ReadonlyOptional(
    t.String({
      description: 'Empty if allowed, otherwise a textual explanation of why it was denied.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_description_translated: t.ReadonlyOptional(
    t.String({
      description:
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  decision_together_url: t.ReadonlyOptional(
    t.String({
      description:
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description for this transaction to display.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MastercardAction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_card: t.ReadonlyOptional(LabelCardSchema),
  maturity_date: t.ReadonlyOptional(
    t.String({ description: 'The maturity date.', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this action links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pan_entry_mode_user: t.ReadonlyOptional(
    t.String({
      description:
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_status: t.ReadonlyOptional(
    t.String({
      description:
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_holder_presence: t.ReadonlyOptional(
    t.String({
      description: 'The Card Holder Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  pos_card_presence: t.ReadonlyOptional(
    t.String({
      description: 'The Card Presence type of the POS.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reservation_expiry_time: t.ReadonlyOptional(
    t.String({
      description: 'If this is a reservation, the moment the reservation will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secure_code_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The secure code id for this mastercard action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settlement_status: t.ReadonlyOptional(
    t.String({
      description: 'The setlement status in the authorisation process.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token_status: t.ReadonlyOptional(
    t.String({
      description: 'If this is a tokenisation action, this shows the status of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  wallet_provider_id: t.ReadonlyOptional(
    t.String({
      description:
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MasterCardIdentityCheckChallengeRequestUserSchema = t.Object({
  status: t.String({
    description:
      'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = t.Object({
  amount: t.ReadonlyOptional(
    t.String({ description: 'The transaction amount.', readOnly: true, writeOnly: false }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the purchase. NULL if no description is given.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the latest event for the identity check.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: t.ReadonlyOptional(
    t.String({ description: 'When the identity check expires.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const MasterCardPaymentListingSchema = t.Object({})

export const MonetaryAccountSettingSchema = t.Object({
  color: t.Optional(
    t.String({
      description: 'The color chosen for the MonetaryAccount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  default_avatar_status: t.Optional(
    t.String({
      description:
        'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  icon: t.Optional(
    t.String({
      description: 'The icon chosen for the MonetaryAccount.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  restriction_chat: t.Optional(
    t.String({
      description: 'The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sdd_expiration_action: t.Optional(
    t.String({
      description:
        'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountBankSchema = t.Object({
  avatar_uuid: t.Optional(
    t.String({
      description: 'The UUID of the Avatar of the MonetaryAccountBank.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  country_iban: t.Optional(
    t.String({
      description: 'The country of the monetary account IBAN.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  currency: t.String({
    description: 'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
    readOnly: false,
    writeOnly: false,
  }),
  daily_limit: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: t.Optional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: t.Optional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: t.Optional(MonetaryAccountSettingSchema),
  status: t.Optional(
    t.String({
      description:
        'The status of the MonetaryAccountBank. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountBank. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountBankCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const MonetaryAccountProfileDrainSchema = t.Object({
  balance_preferred: t.Optional(AmountSchema),
  balance_threshold_high: t.Optional(AmountSchema),
  savings_account_alias: t.Optional(LabelMonetaryAccountSchema),
  status: t.Optional(
    t.String({ description: 'The status of the profile.', readOnly: false, writeOnly: false }),
  ),
})

export const MonetaryAccountProfileFillSchema = t.Object({
  balance_preferred: t.Optional(AmountSchema),
  balance_threshold_low: t.Optional(AmountSchema),
  issuer: t.Optional(IssuerSchema),
  method_fill: t.Optional(
    t.String({
      description:
        'The method used to fill the monetary account. Currently only iDEAL is supported, and it is the default one.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status: t.Optional(
    t.String({ description: 'The status of the profile.', readOnly: false, writeOnly: false }),
  ),
})

export const MonetaryAccountProfileSchema = t.Object({
  profile_drain: t.Optional(MonetaryAccountProfileDrainSchema),
  profile_fill: t.Optional(MonetaryAccountProfileFillSchema),
})

export const MonetaryAccountBankListingSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountBank's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountBank's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountBank's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountBankReadSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountBank's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountBank's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountBank's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountBank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountBankUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const MonetaryAccountExternalSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  avatar_uuid: t.Optional(
    t.String({
      description: 'The UUID of the Avatar of the MonetaryAccountExternal.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountExternal's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.Optional(
    t.String({
      description:
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: t.Optional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountExternal's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: t.Optional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: t.Optional(MonetaryAccountSettingSchema),
  status: t.Optional(
    t.String({
      description:
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountExternal's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountExternalListingSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountExternal's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountExternal's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountExternal's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountExternalReadSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountExternal's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountExternal's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountExternal's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountExternal.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountInvestmentSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  avatar_uuid: t.Optional(
    t.String({
      description: 'The UUID of the Avatar of the MonetaryAccountInvestment.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  balance: t.ReadonlyOptional(AmountSchema),
  birdee_investment_portfolio: t.Optional(BirdeeInvestmentPortfolioSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountInvestment's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.Optional(
    t.String({
      description:
        'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: t.Optional(
    t.String({
      description: 'The legal name of the user / company using this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  provider: t.String({
    description: 'The provider of the investment service.',
    readOnly: false,
    writeOnly: true,
  }),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountInvestment's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: t.Optional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: t.Optional(MonetaryAccountSettingSchema),
  status: t.Optional(
    t.String({
      description:
        'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountInvestment's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountInvestment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountJointSchema = t.Object({
  alias: t.Optional(
    t.Array(PointerSchema, {
      description:
        'The Aliases to add to MonetaryAccountJoint. Must all be confirmed first. Can mostly be ignored.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  all_co_owner: t.Array(CoOwnerSchema, {
    description: 'The users the account will be joint with.',
    readOnly: false,
    writeOnly: false,
  }),
  avatar_uuid: t.Optional(
    t.String({
      description: 'The UUID of the Avatar of the MonetaryAccountJoint.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  currency: t.String({
    description: 'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
    readOnly: false,
    writeOnly: false,
  }),
  daily_limit: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  overdraft_limit: t.Optional(AmountSchema),
  reason: t.Optional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: t.Optional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: t.Optional(MonetaryAccountSettingSchema),
  status: t.Optional(
    t.String({
      description:
        'The status of the MonetaryAccountJoint. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountJoint. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountJointCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const MonetaryAccountJointListingSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: t.ReadonlyOptional(
    t.Array(CoOwnerSchema, {
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountJoint's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountJoint's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountJoint's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountJointReadSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: t.ReadonlyOptional(
    t.Array(CoOwnerSchema, {
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountJoint's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountJoint's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountJoint's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountJoint.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountJointUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const MonetaryAccountLightSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  avatar_uuid: t.Optional(
    t.String({
      description: 'The UUID of the Avatar of the MonetaryAccountLight.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  balance: t.ReadonlyOptional(AmountSchema),
  balance_maximum: t.ReadonlyOptional(AmountSchema),
  budget_month_maximum: t.ReadonlyOptional(AmountSchema),
  budget_month_used: t.ReadonlyOptional(AmountSchema),
  budget_withdrawal_year_maximum: t.ReadonlyOptional(AmountSchema),
  budget_withdrawal_year_used: t.ReadonlyOptional(AmountSchema),
  budget_year_maximum: t.ReadonlyOptional(AmountSchema),
  budget_year_used: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountLight's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.Optional(
    t.String({
      description:
        'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  daily_limit: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: "The description of the MonetaryAccountLight. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountLight's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: t.Optional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  setting: t.Optional(MonetaryAccountSettingSchema),
  status: t.Optional(
    t.String({
      description:
        'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountLight's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountLight.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountSavingsSchema = t.Object({
  all_co_owner: t.Optional(
    t.Array(CoOwnerSchema, {
      description: 'The users the account will be joint with.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  avatar_uuid: t.Optional(
    t.String({
      description: 'The UUID of the Avatar of the MonetaryAccountSavings.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  currency: t.String({
    description:
      'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
    readOnly: false,
    writeOnly: false,
  }),
  daily_limit: t.Optional(AmountSchema),
  description: t.Optional(
    t.String({
      description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason: t.Optional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER. Should only be specified if updating the status to CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  reason_description: t.Optional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message. Should only be specified if updating the status to CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  savings_goal: t.Optional(AmountSchema),
  setting: t.Optional(MonetaryAccountSettingSchema),
  status: t.Optional(
    t.String({
      description:
        'The status of the MonetaryAccountSavings. Ignored in POST requests (always set to ACTIVE) can be CANCELLED or PENDING_REOPEN in PUT requests to cancel (close) or reopen the MonetaryAccountSavings. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Should be ignored for POST requests. In case of PUT requests with status CANCELLED it can only be REDEMPTION_VOLUNTARY, while with status PENDING_REOPEN it can only be NONE. When updating the status and/or sub_status no other fields can be updated in the same request (and vice versa).',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountListingSchema = t.Object({
  MonetaryAccountBank: t.ReadonlyOptional(MonetaryAccountBankSchema),
  MonetaryAccountExternal: t.ReadonlyOptional(MonetaryAccountExternalSchema),
  MonetaryAccountInvestment: t.ReadonlyOptional(MonetaryAccountInvestmentSchema),
  MonetaryAccountJoint: t.ReadonlyOptional(MonetaryAccountJointSchema),
  MonetaryAccountLight: t.ReadonlyOptional(MonetaryAccountLightSchema),
  MonetaryAccountSavings: t.ReadonlyOptional(MonetaryAccountSavingsSchema),
})

export const MonetaryAccountReadSchema = t.Object({
  MonetaryAccountBank: t.ReadonlyOptional(MonetaryAccountBankSchema),
  MonetaryAccountExternal: t.ReadonlyOptional(MonetaryAccountExternalSchema),
  MonetaryAccountInvestment: t.ReadonlyOptional(MonetaryAccountInvestmentSchema),
  MonetaryAccountJoint: t.ReadonlyOptional(MonetaryAccountJointSchema),
  MonetaryAccountLight: t.ReadonlyOptional(MonetaryAccountLightSchema),
  MonetaryAccountSavings: t.ReadonlyOptional(MonetaryAccountSavingsSchema),
})

export const MonetaryAccountSavingsCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const MonetaryAccountSavingsListingSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: t.ReadonlyOptional(
    t.Array(CoOwnerSchema, {
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal: t.ReadonlyOptional(AmountSchema),
  savings_goal_progress: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountSavingsReadSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The Aliases for the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_auto_save_id: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The ids of the AutoSave.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  all_co_owner: t.ReadonlyOptional(
    t.Array(CoOwnerSchema, {
      description: 'The users the account will be joint with.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  balance: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountSavings's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({
      description:
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_profile: t.ReadonlyOptional(MonetaryAccountProfileSchema),
  overdraft_limit: t.ReadonlyOptional(AmountSchema),
  public_uuid: t.ReadonlyOptional(
    t.String({
      description: "The MonetaryAccountSavings's public UUID.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason: t.ReadonlyOptional(
    t.String({
      description:
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reason_description: t.ReadonlyOptional(
    t.String({
      description:
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  savings_goal: t.ReadonlyOptional(AmountSchema),
  savings_goal_progress: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  setting: t.ReadonlyOptional(MonetaryAccountSettingSchema),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the MonetaryAccountSavings's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the User who owns the MonetaryAccountSavings.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const MonetaryAccountSavingsUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = t.Object({})

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentBunqMeFundraiserResultSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = t.Object({})

export const NoteAttachmentBunqMeFundraiserResultListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentBunqMeFundraiserResultReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentDraftPaymentSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentDraftPaymentCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentDraftPaymentDeleteSchema = t.Object({})

export const NoteAttachmentDraftPaymentListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentDraftPaymentReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentDraftPaymentUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentIdealMerchantTransactionSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentIdealMerchantTransactionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = t.Object({})

export const NoteAttachmentIdealMerchantTransactionListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentIdealMerchantTransactionReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentMasterCardActionSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentMasterCardActionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentMasterCardActionDeleteSchema = t.Object({})

export const NoteAttachmentMasterCardActionListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentMasterCardActionReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentMasterCardActionUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentPaymentSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentPaymentBatchSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentPaymentBatchCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentPaymentBatchDeleteSchema = t.Object({})

export const NoteAttachmentPaymentBatchListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentPaymentBatchReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentPaymentBatchUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentPaymentCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteAttachmentPaymentDeleteSchema = t.Object({})

export const NoteAttachmentPaymentListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentPaymentReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentPaymentUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteAttachmentRequestInquirySchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestInquiryBatchSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestInquiryBatchCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentRequestInquiryBatchDeleteSchema = t.Object({})

export const NoteAttachmentRequestInquiryBatchListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestInquiryBatchReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestInquiryBatchUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentRequestInquiryCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentRequestInquiryDeleteSchema = t.Object({})

export const NoteAttachmentRequestInquiryListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestInquiryReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestInquiryUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentRequestResponseSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestResponseCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentRequestResponseDeleteSchema = t.Object({})

export const NoteAttachmentRequestResponseListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestResponseReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentRequestResponseUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentScheduleInstanceSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentScheduleInstanceCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentScheduleInstanceDeleteSchema = t.Object({})

export const NoteAttachmentScheduleInstanceListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentScheduleInstanceReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentScheduleInstanceUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentSchedulePaymentSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSchedulePaymentBatchSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSchedulePaymentBatchCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = t.Object({})

export const NoteAttachmentSchedulePaymentBatchListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSchedulePaymentBatchReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentSchedulePaymentCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentSchedulePaymentDeleteSchema = t.Object({})

export const NoteAttachmentSchedulePaymentListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSchedulePaymentReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSchedulePaymentUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentSofortMerchantTransactionSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSofortMerchantTransactionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = t.Object({})

export const NoteAttachmentSofortMerchantTransactionListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSofortMerchantTransactionReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentWhitelistResultSchema = t.Object({
  attachment_id: t.Integer({
    maximum: 9007199254740991,
    description: 'The reference to the uploaded file to attach to this note.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.Optional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentWhitelistResultCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteAttachmentWhitelistResultDeleteSchema = t.Object({})

export const NoteAttachmentWhitelistResultListingSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentWhitelistResultReadSchema = t.Object({
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The attachment attached to the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Optional description of the attachment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteAttachmentWhitelistResultUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = t.Object({})

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextBunqMeFundraiserResultSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextBunqMeFundraiserResultCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextBunqMeFundraiserResultDeleteSchema = t.Object({})

export const NoteTextBunqMeFundraiserResultListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextBunqMeFundraiserResultReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextBunqMeFundraiserResultUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextDraftPaymentSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextDraftPaymentCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextDraftPaymentDeleteSchema = t.Object({})

export const NoteTextDraftPaymentListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextDraftPaymentReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextDraftPaymentUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextIdealMerchantTransactionSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextIdealMerchantTransactionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextIdealMerchantTransactionDeleteSchema = t.Object({})

export const NoteTextIdealMerchantTransactionListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextIdealMerchantTransactionReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextIdealMerchantTransactionUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextMasterCardActionSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextMasterCardActionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextMasterCardActionDeleteSchema = t.Object({})

export const NoteTextMasterCardActionListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextMasterCardActionReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextMasterCardActionUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextPaymentSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextPaymentBatchSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextPaymentBatchCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextPaymentBatchDeleteSchema = t.Object({})

export const NoteTextPaymentBatchListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextPaymentBatchReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextPaymentBatchUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextPaymentCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextPaymentDeleteSchema = t.Object({})

export const NoteTextPaymentListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextPaymentReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextPaymentUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextRequestInquirySchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextRequestInquiryBatchSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextRequestInquiryBatchCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextRequestInquiryBatchDeleteSchema = t.Object({})

export const NoteTextRequestInquiryBatchListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextRequestInquiryBatchReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextRequestInquiryBatchUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextRequestInquiryCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextRequestInquiryDeleteSchema = t.Object({})

export const NoteTextRequestInquiryListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextRequestInquiryReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextRequestInquiryUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NoteTextRequestResponseSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextRequestResponseCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextRequestResponseDeleteSchema = t.Object({})

export const NoteTextRequestResponseListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextRequestResponseReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextRequestResponseUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextScheduleInstanceSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextScheduleInstanceCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextScheduleInstanceDeleteSchema = t.Object({})

export const NoteTextScheduleInstanceListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextScheduleInstanceReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextScheduleInstanceUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextSchedulePaymentSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextSchedulePaymentBatchSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextSchedulePaymentBatchCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextSchedulePaymentBatchDeleteSchema = t.Object({})

export const NoteTextSchedulePaymentBatchListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextSchedulePaymentBatchReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextSchedulePaymentBatchUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextSchedulePaymentCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextSchedulePaymentDeleteSchema = t.Object({})

export const NoteTextSchedulePaymentListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextSchedulePaymentReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextSchedulePaymentUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextSofortMerchantTransactionSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextSofortMerchantTransactionCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextSofortMerchantTransactionDeleteSchema = t.Object({})

export const NoteTextSofortMerchantTransactionListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextSofortMerchantTransactionReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextSofortMerchantTransactionUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextWhitelistResultSchema = t.Object({
  content: t.Optional(
    t.String({ description: 'The content of the note.', readOnly: false, writeOnly: false }),
  ),
})

export const NoteTextWhitelistResultCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NoteTextWhitelistResultDeleteSchema = t.Object({})

export const NoteTextWhitelistResultListingSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextWhitelistResultReadSchema = t.Object({
  content: t.ReadonlyOptional(
    t.String({ description: 'The content of the note.', readOnly: true, writeOnly: false }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the note.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label_user_creator: t.ReadonlyOptional(LabelUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NoteTextWhitelistResultUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NotificationFilterEmailSchema = t.Recursive((Self) =>
  t.Object({
    notification_filters: t.Optional(
      t.Array(Self, {
        description:
          'The types of notifications that will result in a email notification for this user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  }),
)

export const NotificationFilterEmailCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NotificationFilterEmailListingSchema = t.Object({
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterEmailSchema, {
      description:
        'The types of notifications that will result in a email notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NotificationFilterPushSchema = t.Recursive((Self) =>
  t.Object({
    notification_filters: t.Optional(
      t.Array(Self, {
        description:
          'The types of notifications that will result in a push notification for this user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  }),
)

export const NotificationFilterPushCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NotificationFilterPushListingSchema = t.Object({
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterPushSchema, {
      description:
        'The types of notifications that will result in a push notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NotificationFilterUrlSchema = t.Recursive((Self) =>
  t.Object({
    notification_filters: t.Optional(
      t.Array(Self, {
        description:
          'The types of notifications that will result in a url notification for this user.',
        readOnly: false,
        writeOnly: false,
      }),
    ),
  }),
)

export const NotificationFilterUrlCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const NotificationFilterUrlListingSchema = t.Object({
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterUrlSchema, {
      description:
        'The types of notifications that will result in a url notification for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const NotificationFilterUrlMonetaryAccountSchema = t.Object({
  notification_filters: t.Optional(
    t.Array(NotificationFilterUrlSchema, {
      description:
        'The types of notifications that will result in a url notification for this monetary account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const NotificationFilterUrlMonetaryAccountCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const NotificationFilterUrlMonetaryAccountListingSchema = t.Object({
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterUrlSchema, {
      description:
        'The types of notifications that will result in a url notification for this monetary account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const OauthCallbackUrlSchema = t.Object({
  url: t.String({ description: 'The URL for this callback.', readOnly: false, writeOnly: false }),
})

export const OauthCallbackUrlCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const OauthCallbackUrlDeleteSchema = t.Object({})

export const OauthCallbackUrlListingSchema = t.Object({
  url: t.ReadonlyOptional(
    t.String({ description: 'The URL for this callback.', readOnly: true, writeOnly: false }),
  ),
})

export const OauthCallbackUrlReadSchema = t.Object({
  url: t.ReadonlyOptional(
    t.String({ description: 'The URL for this callback.', readOnly: true, writeOnly: false }),
  ),
})

export const OauthCallbackUrlUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const OauthClientSchema = t.Object({
  status: t.Optional(
    t.String({
      description: 'The status of the Oauth Client, can be ACTIVE or CANCELLED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const OauthClientCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const OauthClientListingSchema = t.Object({
  callback_url: t.ReadonlyOptional(
    t.Array(OauthCallbackUrlSchema, {
      description: 'The callback URLs which are bound to this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  client_id: t.ReadonlyOptional(
    t.String({
      description: 'The Client ID associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The display name of this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Id of the client.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secret: t.ReadonlyOptional(
    t.String({
      description: 'Secret associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const OauthClientReadSchema = t.Object({
  callback_url: t.ReadonlyOptional(
    t.Array(OauthCallbackUrlSchema, {
      description: 'The callback URLs which are bound to this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  client_id: t.ReadonlyOptional(
    t.String({
      description: 'The Client ID associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The display name of this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Id of the client.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  secret: t.ReadonlyOptional(
    t.String({
      description: 'Secret associated with this Oauth Client',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const OauthClientUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PaymentAutoAllocateDefinitionSchema = t.Object({
  amount: t.Optional(AmountSchema),
  counterparty_alias: t.Optional(PointerSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.Optional(
    t.String({
      description: 'The description for the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  fraction: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The percentage of the triggering payment's amount to allocate.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentAutoAllocateDefinition.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.String({ description: 'The type of definition.', readOnly: false, writeOnly: true }),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentAutoAllocateSchema = t.Object({
  definition: t.Array(PaymentAutoAllocateDefinitionSchema, {
    description: 'The definition of how the money should be allocated.',
    readOnly: false,
    writeOnly: true,
  }),
  payment_id: t.Integer({
    maximum: 9007199254740991,
    description:
      'The payment that should be used to define the triggers for the payment auto allocate.',
    readOnly: false,
    writeOnly: true,
  }),
  type: t.String({
    description: 'Whether a payment should be sorted ONCE or RECURRING.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const PaymentAutoAllocateCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PaymentAutoAllocateDefinitionListingSchema = t.Object({
  amount: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(PointerSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({ description: 'The description for the payment.', readOnly: true, writeOnly: false }),
  ),
  fraction: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The percentage of the triggering payment's amount to allocate.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentAutoAllocateDefinition.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentAutoAllocateDeleteSchema = t.Object({})

export const PaymentAutoAllocateInstanceListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The error message, if the payment auto allocating failed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentAutoAllocateInstance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the payment auto allocate this instance belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_batch: t.ReadonlyOptional(PaymentBatchSchema),
  payment_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the payment that triggered the allocating of the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentAutoAllocateInstanceReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateInstance was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The error message, if the payment auto allocating failed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentAutoAllocateInstance.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the payment auto allocate this instance belongs to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_batch: t.ReadonlyOptional(PaymentBatchSchema),
  payment_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the payment that triggered the allocating of the payments.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocateInstance was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentAutoAllocateListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocate was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentAutoAllocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: t.ReadonlyOptional(PaymentSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  trigger_amount: t.ReadonlyOptional(AmountSchema),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocate was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentAutoAllocateReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocate was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentAutoAllocate.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment: t.ReadonlyOptional(PaymentSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  trigger_amount: t.ReadonlyOptional(AmountSchema),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the PaymentAutoAllocate was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentAutoAllocateUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PaymentAutoAllocateUserListingSchema = t.Object({
  PaymentAutoAllocate: t.ReadonlyOptional(PaymentAutoAllocateSchema),
})

export const PaymentBatchCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PaymentBatchListingSchema = t.Object({
  payments: t.ReadonlyOptional(PaymentBatchAnchoredPaymentSchema),
})

export const PaymentBatchReadSchema = t.Object({
  payments: t.ReadonlyOptional(PaymentBatchAnchoredPaymentSchema),
})

export const PaymentBatchUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PaymentCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentListingSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The Attachments attached to the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_after_mutation: t.ReadonlyOptional(AmountSchema),
  batch_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentBatch if this Payment was part of one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_expiry: t.ReadonlyOptional(
    t.String({
      description: 'When bunq.to payment is about to expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The sub status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the bunq.to payment was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the Payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.ReadonlyOptional(
    t.String({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_instance: t.ReadonlyOptional(PaymentAutoAllocateInstanceSchema),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the JobScheduled if the Payment was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description:
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentReadSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The Attachments attached to the Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  balance_after_mutation: t.ReadonlyOptional(AmountSchema),
  batch_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the PaymentBatch if this Payment was part of one.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_expiry: t.ReadonlyOptional(
    t.String({
      description: 'When bunq.to payment is about to expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The sub status of the bunq.to payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqto_time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the bunq.to payment was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the Payment was done.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created Payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.ReadonlyOptional(
    t.String({
      description: 'Optional data included with the Payment specific to the merchant.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payment_auto_allocate_instance: t.ReadonlyOptional(PaymentAutoAllocateInstanceSchema),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the JobScheduled if the Payment was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({
      description:
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description:
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentServiceProviderCredentialSchema = t.Object({
  client_payment_service_provider_certificate: t.String({
    description: 'Payment Services Directive 2 compatible QSEAL certificate',
    readOnly: false,
    writeOnly: true,
  }),
  client_payment_service_provider_certificate_chain: t.String({
    description: 'Intermediate and root certificate belonging to the provided certificate.',
    readOnly: false,
    writeOnly: true,
  }),
  client_public_key_signature: t.String({
    description:
      'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const PaymentServiceProviderCredentialCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const PermittedDeviceSchema = t.Object({
  description: t.ReadonlyOptional(
    t.String({
      description: 'The description of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  ip: t.ReadonlyOptional(
    t.String({
      description: 'The IP address of the device that may use the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentServiceProviderCredentialReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the credential object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: t.ReadonlyOptional(
    t.String({
      description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  permitted_device: t.ReadonlyOptional(PermittedDeviceSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the credential.', readOnly: true, writeOnly: false }),
  ),
  token_value: t.ReadonlyOptional(
    t.String({
      description: 'When the status is PENDING_FIRST_USE: the value of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the credential object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PaymentServiceProviderDraftPaymentSchema = t.Object({
  amount: AmountSchema,
  counterparty_iban: t.String({
    description: 'The IBAN of the counterparty.',
    readOnly: false,
    writeOnly: true,
  }),
  counterparty_name: t.String({
    description: 'The name of the counterparty.',
    readOnly: false,
    writeOnly: true,
  }),
  description: t.String({
    description: 'Description of the payment.',
    readOnly: false,
    writeOnly: true,
  }),
  sender_iban: t.String({
    description: 'The IBAN of the sender.',
    readOnly: false,
    writeOnly: false,
  }),
  sender_name: t.Optional(
    t.String({ description: 'The name of the sender.', readOnly: false, writeOnly: true }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const PaymentServiceProviderDraftPaymentCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const PaymentServiceProviderDraftPaymentListingSchema = t.Object({
  amount: t.ReadonlyOptional(AmountSchema),
  receiver_iban: t.ReadonlyOptional(
    t.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  sender_iban: t.ReadonlyOptional(
    t.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the draft payment', readOnly: true, writeOnly: false }),
  ),
})

export const PaymentServiceProviderDraftPaymentReadSchema = t.Object({
  amount: t.ReadonlyOptional(AmountSchema),
  receiver_iban: t.ReadonlyOptional(
    t.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  sender_iban: t.ReadonlyOptional(
    t.String({ description: 'The sender IBAN.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the draft payment', readOnly: true, writeOnly: false }),
  ),
})

export const PaymentServiceProviderDraftPaymentUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const PermittedIpSchema = t.Object({
  ip: t.String({ description: 'The IP address.', readOnly: false, writeOnly: false }),
  status: t.Optional(
    t.String({
      description:
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
})

export const PermittedIpCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PermittedIpListingSchema = t.Object({
  ip: t.ReadonlyOptional(
    t.String({ description: 'The IP address.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PermittedIpReadSchema = t.Object({
  ip: t.ReadonlyOptional(
    t.String({ description: 'The IP address.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const PermittedIpUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const PlacePhotoLookupContentListingSchema = t.Object({})

export const RegistryMembershipSchema = t.Object({
  alias: t.Optional(LabelMonetaryAccountSchema),
  auto_add_card_transaction: t.Optional(
    t.String({
      description: 'The setting for for adding automatically card transactions to the registry.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  balance: t.ReadonlyOptional(AmountSchema),
  invitor: t.ReadonlyOptional(LabelUserSchema),
  registry_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The registry id.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  registry_title: t.ReadonlyOptional(
    t.String({ description: 'The registry title.', readOnly: true, writeOnly: false }),
  ),
  status: t.Optional(
    t.String({
      description: 'The status of the RegistryMembership.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  status_settlement: t.ReadonlyOptional(
    t.String({
      description: 'The status of the settlement of the Registry. Can be PENDING or SETTLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_spent: t.ReadonlyOptional(AmountSchema),
  uuid: t.Optional(
    t.String({ description: 'The UUID of the membership.', readOnly: false, writeOnly: false }),
  ),
})

export const RegistrySettlementSchema = t.Object({})

export const RegistrySettlementCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const RegistrySettlementItemSchema = t.Object({
  amount: t.ReadonlyOptional(AmountSchema),
  membership_paying: t.ReadonlyOptional(RegistryMembershipSchema),
  membership_receiving: t.ReadonlyOptional(RegistryMembershipSchema),
  paying_user_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  receiving_user_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
})

export const RegistrySettlementListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RegistrySettlement's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the RegistrySettlement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  items: t.ReadonlyOptional(
    t.Array(RegistrySettlementItemSchema, {
      description: 'List of RegistrySettlementItems',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  membership_settled: t.ReadonlyOptional(RegistryMembershipSchema),
  number_of_entries: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The number of RegistryEntry's associated with this RegistrySettlement.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settled_by_alias: t.ReadonlyOptional(RegistryMembershipSchema),
  settlement_time: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the Registry's settlement.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_spent: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RegistrySettlement's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RegistrySettlementReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RegistrySettlement's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the RegistrySettlement.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  items: t.ReadonlyOptional(
    t.Array(RegistrySettlementItemSchema, {
      description: 'List of RegistrySettlementItems',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  membership_settled: t.ReadonlyOptional(RegistryMembershipSchema),
  number_of_entries: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The number of RegistryEntry's associated with this RegistrySettlement.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  settled_by_alias: t.ReadonlyOptional(RegistryMembershipSchema),
  settlement_time: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the Registry's settlement.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_spent: t.ReadonlyOptional(AmountSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the RegistrySettlement's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RequestInquiryBatchCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const RequestInquiryBatchListingSchema = t.Object({
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  request_inquiries: t.ReadonlyOptional(
    t.Array(RequestInquirySchema, {
      description: 'The list of requests that were made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_inquired: t.ReadonlyOptional(AmountSchema),
})

export const RequestInquiryBatchReadSchema = t.Object({
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  request_inquiries: t.ReadonlyOptional(
    t.Array(RequestInquirySchema, {
      description: 'The list of requests that were made.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  total_amount_inquired: t.ReadonlyOptional(AmountSchema),
})

export const RequestInquiryBatchUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const RequestInquiryCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RequestInquiryListingSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The attachments attached to the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The url that points to the bunq.me request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({ description: 'The description of the inquiry.', readOnly: true, writeOnly: false }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.ReadonlyOptional(
    t.String({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the request.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
})

export const RequestInquiryReadSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The attachments attached to the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  bunqme_share_url: t.ReadonlyOptional(
    t.String({
      description: 'The url that points to the bunq.me request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({ description: 'The description of the inquiry.', readOnly: true, writeOnly: false }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the created RequestInquiry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.ReadonlyOptional(
    t.String({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the request.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
})

export const RequestInquiryUpdateSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(BunqIdSchema, {
      description: 'The attachments attached to the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  batch_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the batch if the request was part of a batch.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({ description: 'The description of the inquiry.', readOnly: true, writeOnly: false }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the payment request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.ReadonlyOptional(
    t.String({
      description:
        "The client's custom reference that was attached to the request and the mutation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestInquiry must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the request response applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  reference_split_the_bill: t.ReadonlyOptional(RequestReferenceSplitTheBillAnchorObjectSchema),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  scheduled_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the scheduled job if the request was scheduled.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the request.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request expired.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the payment request was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the payment request's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
})

export const RequestResponseListingSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentSchema, {
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the Request Response was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the latest event for the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the Request Response.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({
      description:
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund_requested: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refunded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description:
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_refund_requested: t.ReadonlyOptional(LabelUserSchema),
})

export const RequestResponseReadSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentSchema, {
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp when the Request Response was created.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  event_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the latest event for the request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the Request Response.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({
      description:
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refund_requested: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when a refund request for the RequestResponse was claimed.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_refunded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was refunded.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description:
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description:
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_refund_requested: t.ReadonlyOptional(LabelUserSchema),
})

export const RequestResponseUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const RewardListingSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RewardReadSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RewardRecipientListingSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RewardRecipientReadSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RewardSenderListingSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const RewardSenderReadSchema = t.Object({
  amount_reward: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelUserSchema),
  created: t.ReadonlyOptional(
    t.String({ description: 'The time the reward was created.', readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the reward.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the reward.', readOnly: true, writeOnly: false }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus of the reward.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the reward.', readOnly: true, writeOnly: false }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The time the reward was last updated.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SandboxUserCompanySchema = t.Object({})

export const SandboxUserCompanyCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const SandboxUserPersonSchema = t.Object({})

export const SandboxUserPersonCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ScheduleInstanceListingSchema = t.Object({
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The message when the scheduled instance has run and failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_object: t.ReadonlyOptional(ScheduleInstanceAnchorObjectSchema),
  scheduled_object: t.ReadonlyOptional(ScheduleAnchorObjectSchema),
  state: t.ReadonlyOptional(
    t.String({
      description:
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: t.ReadonlyOptional(
    t.String({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false }),
  ),
  time_start: t.ReadonlyOptional(
    t.String({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false }),
  ),
})

export const ScheduleInstanceReadSchema = t.Object({
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The message when the scheduled instance has run and failed due to user error.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  request_reference_split_the_bill: t.ReadonlyOptional(
    t.Array(RequestInquiryReferenceSchema, {
      description:
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  result_object: t.ReadonlyOptional(ScheduleInstanceAnchorObjectSchema),
  scheduled_object: t.ReadonlyOptional(ScheduleAnchorObjectSchema),
  state: t.ReadonlyOptional(
    t.String({
      description:
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: t.ReadonlyOptional(
    t.String({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false }),
  ),
  time_start: t.ReadonlyOptional(
    t.String({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false }),
  ),
})

export const ScheduleInstanceUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ScheduleListingSchema = t.Object({
  object: t.ReadonlyOptional(ScheduleAnchorObjectSchema),
  recurrence_size: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  recurrence_unit: t.ReadonlyOptional(
    t.String({
      description:
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: t.ReadonlyOptional(
    t.String({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false }),
  ),
  time_start: t.ReadonlyOptional(
    t.String({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false }),
  ),
})

export const SchedulePaymentBatchCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const SchedulePaymentBatchDeleteSchema = t.Object({})

export const SchedulePaymentBatchReadSchema = t.Object({
  payments: t.ReadonlyOptional(
    t.Array(SchedulePaymentEntrySchema, {
      description: 'The payment details.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  schedule: t.ReadonlyOptional(ScheduleSchema),
})

export const SchedulePaymentBatchUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const SchedulePaymentCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const SchedulePaymentDeleteSchema = t.Object({})

export const SchedulePaymentListingSchema = t.Object({
  payment: t.ReadonlyOptional(SchedulePaymentEntrySchema),
  schedule: t.ReadonlyOptional(ScheduleSchema),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SchedulePaymentReadSchema = t.Object({
  payment: t.ReadonlyOptional(SchedulePaymentEntrySchema),
  schedule: t.ReadonlyOptional(ScheduleSchema),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SchedulePaymentUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const ScheduleReadSchema = t.Object({
  object: t.ReadonlyOptional(ScheduleAnchorObjectSchema),
  recurrence_size: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  recurrence_unit: t.ReadonlyOptional(
    t.String({
      description:
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The schedule status, options: ACTIVE, FINISHED, CANCELLED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_end: t.ReadonlyOptional(
    t.String({ description: 'The schedule end time (UTC).', readOnly: true, writeOnly: false }),
  ),
  time_start: t.ReadonlyOptional(
    t.String({ description: 'The schedule start time (UTC).', readOnly: true, writeOnly: false }),
  ),
})

export const ScheduleUserListingSchema = t.Object({})

export const ServerErrorSchema = t.Object({})

export const ServerErrorCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const SessionDeleteSchema = t.Object({})

export const SessionServerSchema = t.Object({
  secret: t.String({
    description:
      'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const SessionServerTokenSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the Token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  token: t.ReadonlyOptional(
    t.String({
      description:
        'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserPaymentServiceProviderSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  certificate_distinguished_name: t.ReadonlyOptional(
    t.String({
      description: 'The distinguished name from the certificate used to identify this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the user object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The display name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: t.ReadonlyOptional(
    t.String({
      description:
        "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: t.ReadonlyOptional(
    t.String({
      description: 'The public nick name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: "The providers's public UUID.", readOnly: true, writeOnly: false }),
  ),
  region: t.ReadonlyOptional(
    t.String({
      description:
        "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The user sub-status. Can be: NONE',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the user object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserPersonSchema = t.Object({
  address_main: t.Optional(AddressSchema),
  address_postal: t.Optional(AddressSchema),
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  avatar_uuid: t.Optional(
    t.String({
      description: "The public UUID of the user's avatar.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
  country_of_birth: t.ReadonlyOptional(
    t.String({
      description: "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the person object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit_without_confirmation_login: t.Optional(AmountSchema),
  date_of_birth: t.Optional(
    t.String({
      description: "The person's date of birth. Accepts ISO8601 date formats.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  display_name: t.Optional(
    t.String({
      description: 'The display name for the person.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  document_back_attachment_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The reference to the uploaded picture/scan of the back side of the identification document.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_country_of_issuance: t.Optional(
    t.String({
      description:
        'The country which issued the identification document the person registered with.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_front_attachment_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The reference to the uploaded picture/scan of the front side of the identification document.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_number: t.Optional(
    t.String({
      description: 'The identification document number the person registered with.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  document_type: t.Optional(
    t.String({
      description: 'The type of identification document the person registered with.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  first_name: t.Optional(
    t.String({ description: "The person's first name.", readOnly: false, writeOnly: false }),
  ),
  gender: t.Optional(
    t.String({
      description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the modified person object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: t.Optional(
    t.String({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  last_name: t.Optional(
    t.String({ description: "The person's last name.", readOnly: false, writeOnly: false }),
  ),
  legal_guardian_alias: t.Optional(PointerSchema),
  legal_name: t.ReadonlyOptional(
    t.String({ description: "The person's legal name.", readOnly: true, writeOnly: false }),
  ),
  middle_name: t.Optional(
    t.String({ description: "The person's middle name.", readOnly: false, writeOnly: false }),
  ),
  nationality: t.Optional(
    t.String({
      description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterSchema, {
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  place_of_birth: t.ReadonlyOptional(
    t.String({ description: "The person's place of birth.", readOnly: true, writeOnly: false }),
  ),
  public_nick_name: t.Optional(
    t.String({
      description: 'The public nick name for the person.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: "The person's public UUID.", readOnly: true, writeOnly: false }),
  ),
  region: t.Optional(
    t.String({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  relations: t.ReadonlyOptional(
    t.Array(RelationUserSchema, {
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  signup_track_type: t.Optional(
    t.String({
      description: 'The type of signup track the user is following.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  sub_status: t.Optional(
    t.String({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  subscription_type: t.Optional(
    t.String({
      description: 'The subscription type the user should start on.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  tax_resident: t.Optional(
    t.Array(TaxResidentSchema, {
      description: "The user's tax residence numbers for different countries.",
      readOnly: false,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the person object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  version_terms_of_service: t.ReadonlyOptional(
    t.String({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserApiKeyAnchoredUserSchema = t.Object({
  UserCompany: t.ReadonlyOptional(UserCompanySchema),
  UserPaymentServiceProvider: t.ReadonlyOptional(UserPaymentServiceProviderSchema),
  UserPerson: t.ReadonlyOptional(UserPersonSchema),
})

export const UserApiKeySchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the user object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  granted_by_user: t.ReadonlyOptional(UserApiKeyAnchoredUserSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  requested_by_user: t.ReadonlyOptional(UserApiKeyAnchoredUserSchema),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the user object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SessionServerCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
  Token: t.ReadonlyOptional(SessionServerTokenSchema),
  UserApiKey: t.ReadonlyOptional(UserApiKeySchema),
  UserCompany: t.ReadonlyOptional(UserCompanySchema),
  UserPaymentServiceProvider: t.ReadonlyOptional(UserPaymentServiceProviderSchema),
  UserPerson: t.ReadonlyOptional(UserPersonSchema),
})

export const ShareInviteMonetaryAccountInquiryCreateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const ShareInviteMonetaryAccountInquiryListingSchema = t.Object({
  access_type: t.ReadonlyOptional(
    t.String({ description: 'Type of access that is in place.', readOnly: true, writeOnly: false }),
  ),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  counter_user_alias: t.ReadonlyOptional(LabelUserSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the share applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relationship: t.ReadonlyOptional(
    t.String({
      description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
})

export const ShareInviteMonetaryAccountInquiryReadSchema = t.Object({
  access_type: t.ReadonlyOptional(
    t.String({ description: 'Type of access that is in place.', readOnly: true, writeOnly: false }),
  ),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  counter_user_alias: t.ReadonlyOptional(LabelUserSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the newly created share invite.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the share applies to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relationship: t.ReadonlyOptional(
    t.String({
      description: 'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
  user_alias_revoked: t.ReadonlyOptional(LabelUserSchema),
})

export const ShareInviteMonetaryAccountInquiryUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const ShareInviteMonetaryAccountResponseListingSchema = t.Object({
  access_type: t.ReadonlyOptional(
    t.String({
      description:
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the ShareInviteBankResponse creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description of this share. It is basically the monetary account description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the draft share invite bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  end_date: t.ReadonlyOptional(
    t.String({
      description: 'The expiration date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the ShareInviteBankResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: t.ReadonlyOptional(RelationUserSchema),
  share_detail: t.ReadonlyOptional(ShareDetailSchema),
  share_type: t.ReadonlyOptional(
    t.String({
      description: 'The share type, either STANDARD or MUTUAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  start_date: t.ReadonlyOptional(
    t.String({ description: 'The start date of this share.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the ShareInviteBankResponse last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_cancelled: t.ReadonlyOptional(LabelUserSchema),
})

export const ShareInviteMonetaryAccountResponseReadSchema = t.Object({
  access_type: t.ReadonlyOptional(
    t.String({
      description:
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the ShareInviteBankResponse creation.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description of this share. It is basically the monetary account description.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  draft_share_invite_bank_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the draft share invite bank.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  end_date: t.ReadonlyOptional(
    t.String({
      description: 'The expiration date of this share.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the ShareInviteBankResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relation_user: t.ReadonlyOptional(RelationUserSchema),
  share_detail: t.ReadonlyOptional(ShareDetailSchema),
  share_type: t.ReadonlyOptional(
    t.String({
      description: 'The share type, either STANDARD or MUTUAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  start_date: t.ReadonlyOptional(
    t.String({ description: 'The start date of this share.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the share. Can be ACTIVE, REVOKED, REJECTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of the ShareInviteBankResponse last update.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_cancelled: t.ReadonlyOptional(LabelUserSchema),
})

export const ShareInviteMonetaryAccountResponseUpdateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const SofortMerchantTransactionListingSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_guaranteed: t.ReadonlyOptional(AmountSchema),
  amount_requested: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The error message of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: t.ReadonlyOptional(
    t.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
  ),
  issuer_authentication_url: t.ReadonlyOptional(
    t.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this sofort merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the transaction.', readOnly: true, writeOnly: false }),
  ),
  transaction_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'transaction ID' of the Sofort transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const SofortMerchantTransactionReadSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_guaranteed: t.ReadonlyOptional(AmountSchema),
  amount_requested: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  error_message: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The error message of the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  issuer: t.ReadonlyOptional(
    t.String({ description: 'The BIC of the issuer.', readOnly: true, writeOnly: false }),
  ),
  issuer_authentication_url: t.ReadonlyOptional(
    t.String({ description: 'The URL to visit to ', readOnly: true, writeOnly: false }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the monetary account this sofort merchant transaction links to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the transaction.', readOnly: true, writeOnly: false }),
  ),
  transaction_identifier: t.ReadonlyOptional(
    t.String({
      description: "The 'transaction ID' of the Sofort transaction.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TokenQrRequestIdealSchema = t.Object({
  token: t.String({
    description: 'The token passed from a site or read from a QR code.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const TokenQrRequestIdealCreateSchema = t.Object({
  address_billing: t.ReadonlyOptional(AddressSchema),
  address_shipping: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_inquired: t.ReadonlyOptional(AmountSchema),
  amount_responded: t.ReadonlyOptional(AmountSchema),
  attachment: t.ReadonlyOptional(
    t.Array(AttachmentSchema, {
      description: 'The Attachments attached to the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description:
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  eligible_whitelist_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The whitelist id for this action or null.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  geolocation: t.ReadonlyOptional(GeolocationSchema),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the RequestResponse.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  minimum_age: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The minimum age the user accepting the RequestResponse must have.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the MonetaryAccount the RequestResponse was received on.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  redirect_url: t.ReadonlyOptional(
    t.String({
      description: 'The URL which the user is sent to after accepting or rejecting the Request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  require_address: t.ReadonlyOptional(
    t.String({
      description: 'Whether or not an address must be provided on accept.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the created RequestResponse. Can only be PENDING.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_type: t.ReadonlyOptional(
    t.String({
      description: 'The subtype of the RequestResponse. Can be only be NONE.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse expired or will expire.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  time_responded: t.ReadonlyOptional(
    t.String({
      description: 'The timestamp of when the RequestResponse was responded to.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the RequestResponse. Can be only be IDEAL.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TokenQrRequestSofortSchema = t.Object({
  token: t.String({
    description: 'The token passed from a site or read from a QR code.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const TokenQrRequestSofortCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = t.Object({
  key: t.ReadonlyOptional(
    t.String({ description: 'The parameter key.', readOnly: true, writeOnly: false }),
  ),
  parameter_name: t.ReadonlyOptional(
    t.String({ description: 'The parameter label.', readOnly: true, writeOnly: false }),
  ),
  required: t.ReadonlyOptional(
    t.Boolean({
      description: 'Shows whether the parameter is required or not.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = t.Object({
  params: t.ReadonlyOptional(TransferwiseRequirementFieldGroupValidationAsyncParamsSchema),
  url: t.ReadonlyOptional(
    t.String({
      description: 'The url to be used to validate user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = t.Object({
  key: t.ReadonlyOptional(t.String({ description: 'The key.', readOnly: true, writeOnly: false })),
  name: t.ReadonlyOptional(
    t.String({ description: 'The label.', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseRequirementFieldGroupSchema = t.Object({
  display_format: t.ReadonlyOptional(
    t.String({
      description: 'Formatting mask to guide user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  example: t.ReadonlyOptional(
    t.String({ description: 'An example value for this field.', readOnly: true, writeOnly: false }),
  ),
  key: t.ReadonlyOptional(
    t.String({
      description: 'The key of the field. This is the value to send as input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  max_length: t.ReadonlyOptional(
    t.String({
      description: "The maximum length of the field's value.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  min_length: t.ReadonlyOptional(
    t.String({
      description: "The minimum length of the field's value.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'The field name.', readOnly: true, writeOnly: false }),
  ),
  refresh_requirements_on_change: t.ReadonlyOptional(
    t.Boolean({
      description:
        'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  required: t.ReadonlyOptional(
    t.Boolean({
      description: 'Whether or not the field is required.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The field\'s input type: "text", "select" or "radio".',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  validation_async: t.ReadonlyOptional(TransferwiseRequirementFieldGroupValidationAsyncSchema),
  validation_regexp: t.ReadonlyOptional(
    t.String({
      description: 'A regular expression which may be used to validate the user input.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  values_allowed: t.ReadonlyOptional(TransferwiseRequirementFieldGroupValuesAllowedSchema),
})

export const TransferwiseRequirementFieldSchema = t.Object({
  group: t.ReadonlyOptional(TransferwiseRequirementFieldGroupSchema),
  key: t.String({
    description: 'The name of the required field.',
    readOnly: false,
    writeOnly: true,
  }),
  name: t.ReadonlyOptional(
    t.String({
      description: 'The descriptive label of the field.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  value: t.String({
    description: 'The value of the required field.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const TransferwiseAccountQuoteSchema = t.Object({
  country: t.Optional(
    t.String({
      description: 'The country of the receiving account.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  detail: t.Optional(
    t.Array(TransferwiseRequirementFieldSchema, {
      description:
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  name_account_holder: t.String({
    description: 'The name of the account holder.',
    readOnly: false,
    writeOnly: false,
  }),
  type: t.String({
    description:
      'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const TransferwiseAccountQuoteCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const TransferwiseAccountQuoteDeleteSchema = t.Object({})

export const TransferwiseAccountQuoteListingSchema = t.Object({
  account_id: t.ReadonlyOptional(
    t.String({
      description: "Transferwise's id of the account.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  account_number: t.ReadonlyOptional(
    t.String({ description: 'The account number.', readOnly: true, writeOnly: false }),
  ),
  bank_code: t.ReadonlyOptional(
    t.String({ description: 'The bank code.', readOnly: true, writeOnly: false }),
  ),
  country: t.ReadonlyOptional(
    t.String({ description: 'The country of the account.', readOnly: true, writeOnly: false }),
  ),
  currency: t.ReadonlyOptional(
    t.String({ description: 'The currency the account.', readOnly: true, writeOnly: false }),
  ),
  name_account_holder: t.ReadonlyOptional(
    t.String({ description: 'The name of the account holder.', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseAccountQuoteReadSchema = t.Object({
  account_id: t.ReadonlyOptional(
    t.String({
      description: "Transferwise's id of the account.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  account_number: t.ReadonlyOptional(
    t.String({ description: 'The account number.', readOnly: true, writeOnly: false }),
  ),
  bank_code: t.ReadonlyOptional(
    t.String({ description: 'The bank code.', readOnly: true, writeOnly: false }),
  ),
  country: t.ReadonlyOptional(
    t.String({ description: 'The country of the account.', readOnly: true, writeOnly: false }),
  ),
  currency: t.ReadonlyOptional(
    t.String({ description: 'The currency the account.', readOnly: true, writeOnly: false }),
  ),
  name_account_holder: t.ReadonlyOptional(
    t.String({ description: 'The name of the account holder.', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseAccountRequirementSchema = t.Object({
  country: t.Optional(
    t.String({
      description: 'The country of the receiving account.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  detail: t.Optional(
    t.Array(TransferwiseRequirementFieldSchema, {
      description:
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  name_account_holder: t.String({
    description: 'The name of the account holder.',
    readOnly: false,
    writeOnly: true,
  }),
  type: t.String({
    description:
      'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const TransferwiseAccountRequirementCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const TransferwiseAccountRequirementListingSchema = t.Object({
  fields: t.ReadonlyOptional(
    t.Array(TransferwiseRequirementFieldSchema, {
      description: 'The fields which the user needs to fill.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  label: t.ReadonlyOptional(
    t.String({
      description: 'The label of the possible recipient account type to show to the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'A possible recipient account type.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TransferwiseCurrencyListingSchema = t.Object({
  country: t.ReadonlyOptional(
    t.String({
      description: 'The country code associated with the currency.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  currency: t.ReadonlyOptional(
    t.String({ description: 'The currency code.', readOnly: true, writeOnly: false }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'The currency name.', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseQuoteCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const TransferwiseQuoteReadSchema = t.Object({
  amount_fee: t.ReadonlyOptional(AmountSchema),
  amount_source: t.ReadonlyOptional(AmountSchema),
  amount_target: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the quote's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote_id: t.ReadonlyOptional(
    t.String({ description: 'The quote id Transferwise needs.', readOnly: true, writeOnly: false }),
  ),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: t.ReadonlyOptional(
    t.String({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description: 'The expiration timestamp of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the quote's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TransferwiseQuoteTemporarySchema = t.Object({
  amount_source: t.Optional(AmountSchema),
  amount_target: t.Optional(AmountSchema),
  currency_source: t.String({
    description: 'The source currency.',
    readOnly: false,
    writeOnly: true,
  }),
  currency_target: t.String({
    description: 'The target currency.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const TransferwiseQuoteTemporaryCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const TransferwiseQuoteTemporaryReadSchema = t.Object({
  amount_source: t.ReadonlyOptional(AmountSchema),
  amount_target: t.ReadonlyOptional(AmountSchema),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the quote.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote_id: t.ReadonlyOptional(
    t.String({
      description: 'The quote id Transferwise needs. Will always be null for temporary quotes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate.', readOnly: true, writeOnly: false }),
  ),
  time_expiry: t.ReadonlyOptional(
    t.String({
      description:
        'The expiration timestamp of the quote. Will always be null for temporary quotes.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the note's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TransferwiseTransferCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const TransferwiseTransferListingSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_source: t.ReadonlyOptional(AmountSchema),
  amount_target: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  pay_in_reference: t.ReadonlyOptional(
    t.String({
      description: 'The Pay-In reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote: t.ReadonlyOptional(TransferwiseQuoteSchema),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate of the payment.', readOnly: true, writeOnly: false }),
  ),
  reference: t.ReadonlyOptional(
    t.String({ description: 'The reference of the payment.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  status_transferwise: t.ReadonlyOptional(
    t.String({
      description: 'The status as Transferwise reports it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_transferwise_issue: t.ReadonlyOptional(
    t.String({
      description:
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: t.ReadonlyOptional(
    t.String({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseTransferReadSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount_source: t.ReadonlyOptional(AmountSchema),
  amount_target: t.ReadonlyOptional(AmountSchema),
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  pay_in_reference: t.ReadonlyOptional(
    t.String({
      description: 'The Pay-In reference of the payment.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  quote: t.ReadonlyOptional(TransferwiseQuoteSchema),
  rate: t.ReadonlyOptional(
    t.String({ description: 'The rate of the payment.', readOnly: true, writeOnly: false }),
  ),
  reference: t.ReadonlyOptional(
    t.String({ description: 'The reference of the payment.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status.', readOnly: true, writeOnly: false }),
  ),
  status_transferwise: t.ReadonlyOptional(
    t.String({
      description: 'The status as Transferwise reports it.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status_transferwise_issue: t.ReadonlyOptional(
    t.String({
      description:
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({ description: 'The subStatus.', readOnly: true, writeOnly: false }),
  ),
  time_delivery_estimate: t.ReadonlyOptional(
    t.String({ description: 'The estimated delivery time.', readOnly: true, writeOnly: false }),
  ),
})

export const TransferwiseTransferRequirementSchema = t.Object({
  detail: t.Optional(
    t.Array(TransferwiseRequirementFieldSchema, {
      description:
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      readOnly: false,
      writeOnly: true,
    }),
  ),
  recipient_id: t.String({
    description: 'The id of the target account.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const TransferwiseTransferRequirementCreateSchema = t.Object({
  Id: t.ReadonlyOptional(BunqIdSchema),
})

export const TransferwiseUserSchema = t.Object({
  oauth_code: t.Optional(
    t.String({
      description:
        "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
      readOnly: false,
      writeOnly: true,
    }),
  ),
})

export const TransferwiseUserCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const TransferwiseUserListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the TransferwiseUser's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  email: t.ReadonlyOptional(
    t.String({
      description: 'The email the user is registered with at TransferWise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the TransferwiseUser.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  name: t.ReadonlyOptional(
    t.String({
      description: 'The name the user is registered with at TransferWise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  source: t.ReadonlyOptional(
    t.String({
      description: 'The source of the user at TransferWise.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the TransferwiseUser's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TranslinkTransactionSchema = t.Object({
  description: t.String({
    description: 'Description of the payment request.',
    readOnly: false,
    writeOnly: false,
  }),
  payments: t.Array(PaymentSchema, {
    description: 'The list of payments we want to send in a single transaction.',
    readOnly: false,
    writeOnly: false,
  }),
  reference: t.String({ description: 'The request reference.', readOnly: false, writeOnly: false }),
  type: t.String({
    description: 'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
    readOnly: false,
    writeOnly: false,
  }),
})

export const TranslinkTransactionCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const TranslinkTransactionEntrySchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.Optional(AmountSchema),
  attachment: t.Optional(
    t.Array(AttachmentMonetaryAccountPaymentSchema, {
      description: 'The Attachments attached to the payment.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  counterparty_alias: t.Optional(LabelMonetaryAccountSchema),
  description: t.Optional(
    t.String({
      description:
        'The description for the payment. Maximum 140 characters for payments to external IBANs, 9000 characters for payments to only other bunq MonetaryAccounts.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the payment entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  merchant_reference: t.Optional(
    t.String({
      description: 'Optional data to be included with the Payment specific to the merchant.',
      readOnly: false,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({ description: 'The type of the payment entry.', readOnly: true, writeOnly: false }),
  ),
})

export const TranslinkTransactionListingSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Description of the payment request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  entries: t.ReadonlyOptional(
    t.Array(TranslinkTransactionEntrySchema, {
      description: 'The list of entries in the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  failure_reason: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The reason why the transaction FAILED processing.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payments: t.ReadonlyOptional(PaymentBatchAnchoredPaymentSchema),
  reference: t.ReadonlyOptional(
    t.String({ description: 'The request reference.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the transaction. Can be CREATED, SETTLED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TranslinkTransactionReadSchema = t.Object({
  alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  amount: t.ReadonlyOptional(AmountSchema),
  description: t.ReadonlyOptional(
    t.String({
      description: 'Description of the payment request.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  entries: t.ReadonlyOptional(
    t.Array(TranslinkTransactionEntrySchema, {
      description: 'The list of entries in the transaction.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  failure_reason: t.ReadonlyOptional(
    t.Array(ErrorSchema, {
      description: 'The reason why the transaction FAILED processing.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  payments: t.ReadonlyOptional(PaymentBatchAnchoredPaymentSchema),
  reference: t.ReadonlyOptional(
    t.String({ description: 'The request reference.', readOnly: true, writeOnly: false }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The status of the transaction. Can be CREATED, SETTLED or FAILED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'Type of transaction, can be TRIP, REFUND, WITHDRAWAL or TOP_UP.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const TreeProgressListingSchema = t.Object({
  label_user: t.ReadonlyOptional(LabelUserSchema),
  number_of_tree: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of trees this user and all users have planted.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  progress_tree_next: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The progress towards the next tree.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  url_invite_profile: t.ReadonlyOptional(
    t.String({ description: 'URL of the invite profile.', readOnly: true, writeOnly: false }),
  ),
})

export const UserCompanyNameListingSchema = t.Object({
  name_array: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'All known (trade) names for a user company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserCompanyReadSchema = t.Object({
  address_main: t.ReadonlyOptional(AddressSchema),
  address_postal: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The aliases of the account.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  billing_contract: t.ReadonlyOptional(
    t.Array(BillingContractSubscriptionSchema, {
      description: 'The subscription of the company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  chamber_of_commerce_number: t.ReadonlyOptional(
    t.String({
      description: "The company's chamber of commerce number.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  counter_bank_iban: t.ReadonlyOptional(
    t.String({
      description: "The company's other bank account IBAN, through which we verify it.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  country: t.ReadonlyOptional(
    t.String({
      description: 'The country as an ISO 3166-1 alpha-2 country code.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the company object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  customer: t.ReadonlyOptional(CustomerSchema),
  customer_limit: t.ReadonlyOptional(CustomerLimitSchema),
  daily_limit_without_confirmation_login: t.ReadonlyOptional(AmountSchema),
  deny_reason: t.ReadonlyOptional(
    t.String({ description: 'The user deny reason.', readOnly: true, writeOnly: false }),
  ),
  directors: t.ReadonlyOptional(
    t.Array(LabelUserSchema, {
      description: "The existing bunq aliases for the company's directors.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({ description: "The company's display name.", readOnly: true, writeOnly: false }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the modified company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: t.ReadonlyOptional(
    t.String({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  legal_form: t.ReadonlyOptional(
    t.String({ description: "The company's legal form.", readOnly: true, writeOnly: false }),
  ),
  name: t.ReadonlyOptional(
    t.String({ description: 'The company name.', readOnly: true, writeOnly: false }),
  ),
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterSchema, {
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: t.ReadonlyOptional(
    t.String({ description: "The company's public nick name.", readOnly: true, writeOnly: false }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: "The company's public UUID.", readOnly: true, writeOnly: false }),
  ),
  region: t.ReadonlyOptional(
    t.String({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relations: t.ReadonlyOptional(
    t.Array(RelationUserSchema, {
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sector_of_industry: t.ReadonlyOptional(
    t.String({ description: 'The sector of industry.', readOnly: true, writeOnly: false }),
  ),
  session_timeout: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The setting for the session timeout of the company in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The user status. Can be: ACTIVE, SIGNUP, RECOVERY.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  tax_resident: t.ReadonlyOptional(
    t.Array(TaxResidentSchema, {
      description: "The user's tax residence numbers for different countries.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  type_of_business_entity: t.ReadonlyOptional(
    t.String({ description: 'The type of business entity.', readOnly: true, writeOnly: false }),
  ),
  ubo: t.ReadonlyOptional(
    t.Array(UboSchema, {
      description:
        "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the company object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  version_terms_of_service: t.ReadonlyOptional(
    t.String({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserCompanyUpdateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the modified company.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserCredentialPasswordIpListingSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the credential object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: t.ReadonlyOptional(
    t.String({
      description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  permitted_device: t.ReadonlyOptional(PermittedDeviceSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the credential.', readOnly: true, writeOnly: false }),
  ),
  token_value: t.ReadonlyOptional(
    t.String({
      description: 'When the status is PENDING_FIRST_USE: the value of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the credential object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserCredentialPasswordIpReadSchema = t.Object({
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the credential object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  expiry_time: t.ReadonlyOptional(
    t.String({
      description: 'When the status is PENDING_FIRST_USE: when the credential expires.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the credential.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  permitted_device: t.ReadonlyOptional(PermittedDeviceSchema),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the credential.', readOnly: true, writeOnly: false }),
  ),
  token_value: t.ReadonlyOptional(
    t.String({
      description: 'When the status is PENDING_FIRST_USE: the value of the token.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the credential object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserLegalNameListingSchema = t.Object({
  legal_names: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'All legal names that can be used by the user',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserListingSchema = t.Object({
  UserApiKey: t.ReadonlyOptional(UserApiKeySchema),
  UserCompany: t.ReadonlyOptional(UserCompanySchema),
  UserPaymentServiceProvider: t.ReadonlyOptional(UserPaymentServiceProviderSchema),
  UserPerson: t.ReadonlyOptional(UserPersonSchema),
})

export const UserPaymentServiceProviderReadSchema = t.Object({
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  certificate_distinguished_name: t.ReadonlyOptional(
    t.String({
      description: 'The distinguished name from the certificate used to identify this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the user object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({
      description: 'The display name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: t.ReadonlyOptional(
    t.String({
      description:
        "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_nick_name: t.ReadonlyOptional(
    t.String({
      description: 'The public nick name for the provider.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: "The providers's public UUID.", readOnly: true, writeOnly: false }),
  ),
  region: t.ReadonlyOptional(
    t.String({
      description:
        "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description: 'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description: 'The user sub-status. Can be: NONE',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the user object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserPersonReadSchema = t.Object({
  address_main: t.ReadonlyOptional(AddressSchema),
  address_postal: t.ReadonlyOptional(AddressSchema),
  alias: t.ReadonlyOptional(
    t.Array(PointerSchema, {
      description: 'The aliases of the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  avatar: t.ReadonlyOptional(AvatarSchema),
  country_of_birth: t.ReadonlyOptional(
    t.String({
      description: "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  created: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the person object's creation.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  daily_limit_without_confirmation_login: t.ReadonlyOptional(AmountSchema),
  date_of_birth: t.ReadonlyOptional(
    t.String({
      description: "The person's date of birth. Accepts ISO8601 date formats.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  display_name: t.ReadonlyOptional(
    t.String({ description: 'The display name for the person.', readOnly: true, writeOnly: false }),
  ),
  first_name: t.ReadonlyOptional(
    t.String({ description: "The person's first name.", readOnly: true, writeOnly: false }),
  ),
  gender: t.ReadonlyOptional(
    t.String({
      description: "The person's gender. Can be MALE, FEMALE or UNKNOWN.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the modified person object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  language: t.ReadonlyOptional(
    t.String({
      description:
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  last_name: t.ReadonlyOptional(
    t.String({ description: "The person's last name.", readOnly: true, writeOnly: false }),
  ),
  legal_name: t.ReadonlyOptional(
    t.String({ description: "The person's legal name.", readOnly: true, writeOnly: false }),
  ),
  middle_name: t.ReadonlyOptional(
    t.String({ description: "The person's middle name.", readOnly: true, writeOnly: false }),
  ),
  nationality: t.ReadonlyOptional(
    t.String({
      description: "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  notification_filters: t.ReadonlyOptional(
    t.Array(NotificationFilterSchema, {
      description:
        'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  place_of_birth: t.ReadonlyOptional(
    t.String({ description: "The person's place of birth.", readOnly: true, writeOnly: false }),
  ),
  public_nick_name: t.ReadonlyOptional(
    t.String({
      description: 'The public nick name for the person.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  public_uuid: t.ReadonlyOptional(
    t.String({ description: "The person's public UUID.", readOnly: true, writeOnly: false }),
  ),
  region: t.ReadonlyOptional(
    t.String({
      description:
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  relations: t.ReadonlyOptional(
    t.Array(RelationUserSchema, {
      description: 'The relations for this user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  session_timeout: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The setting for the session timeout of the user in seconds.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({
      description:
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  sub_status: t.ReadonlyOptional(
    t.String({
      description:
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  tax_resident: t.ReadonlyOptional(
    t.Array(TaxResidentSchema, {
      description: "The user's tax residence numbers for different countries.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  updated: t.ReadonlyOptional(
    t.String({
      description: "The timestamp of the person object's last update.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  version_terms_of_service: t.ReadonlyOptional(
    t.String({
      description: 'The version of the terms of service accepted by the user.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserPersonUpdateSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The id of the modified person object.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
})

export const UserReadSchema = t.Object({
  UserApiKey: t.ReadonlyOptional(UserApiKeySchema),
  UserCompany: t.ReadonlyOptional(UserCompanySchema),
  UserPaymentServiceProvider: t.ReadonlyOptional(UserPaymentServiceProviderSchema),
  UserPerson: t.ReadonlyOptional(UserPersonSchema),
})

export const WhitelistSddListingSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddMonetaryAccountPayingListingSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddMonetaryAccountPayingReadSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddOneOffSchema = t.Object({
  maximum_amount_per_month: t.Optional(AmountSchema),
  monetary_account_paying_id: t.Integer({
    maximum: 9007199254740991,
    description: 'ID of the monetary account of which you want to pay from.',
    readOnly: false,
    writeOnly: false,
  }),
  request_id: t.Integer({
    maximum: 9007199254740991,
    description: 'ID of the request for which you want to whitelist the originating SDD.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const WhitelistSddOneOffCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const WhitelistSddOneOffDeleteSchema = t.Object({})

export const WhitelistSddOneOffListingSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddOneOffReadSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddOneOffUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const WhitelistSddReadSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddRecurringSchema = t.Object({
  maximum_amount_per_month: t.Optional(AmountSchema),
  monetary_account_paying_id: t.Integer({
    maximum: 9007199254740991,
    description: 'ID of the monetary account of which you want to pay from.',
    readOnly: false,
    writeOnly: false,
  }),
  request_id: t.Integer({
    maximum: 9007199254740991,
    description: 'ID of the request for which you want to whitelist the originating SDD.',
    readOnly: false,
    writeOnly: true,
  }),
})

export const WhitelistSddRecurringCreateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })

export const WhitelistSddRecurringDeleteSchema = t.Object({})

export const WhitelistSddRecurringListingSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddRecurringReadSchema = t.Object({
  counterparty_alias: t.ReadonlyOptional(LabelMonetaryAccountSchema),
  credit_scheme_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The credit scheme ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the whitelist entry.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  mandate_identifier: t.ReadonlyOptional(
    t.String({
      description: 'The mandate ID provided by the counterparty.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  maximum_amount_per_month: t.ReadonlyOptional(AmountSchema),
  monetary_account_incoming_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      readOnly: true,
      writeOnly: false,
    }),
  ),
  monetary_account_paying_id: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  status: t.ReadonlyOptional(
    t.String({ description: 'The status of the whitelist.', readOnly: true, writeOnly: false }),
  ),
  type: t.ReadonlyOptional(
    t.String({
      description: 'The type of the SDD whitelist, can be CORE or B2B.',
      readOnly: true,
      writeOnly: false,
    }),
  ),
  user_alias_created: t.ReadonlyOptional(LabelUserSchema),
})

export const WhitelistSddRecurringUpdateSchema = t.Object({ Id: t.ReadonlyOptional(BunqIdSchema) })
