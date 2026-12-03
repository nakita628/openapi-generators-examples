import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivitySchema = z.object({
  EstimationId: z.int32().exactOptional(),
  EstimationNumber: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  InvoiceNumber: z.string().exactOptional(),
  Link: z.string().exactOptional(),
  Message: z.string().exactOptional(),
  OrderId: z.int32().exactOptional(),
  OrderNumber: z.string().exactOptional(),
  Type: z
    .enum([
      'Created',
      'Draft',
      'Cloned',
      'SentViaEmail',
      'SentViaSms',
      'SentReminderViaEmail',
      'SentReminderViaSms',
      'Opened',
      'Viewed',
      'Rejected',
      'Updated',
      'Paid',
      'Unpaid',
      'Overdue',
      'NewManualPayment',
      'NewPaymentWithPaypal',
      'NewPaymentWithStripe',
      'NewPaymentWithPayoneer',
      'SentToAccountant',
      'DownloadedAsPdf',
      'MarkAsPaidByTheClient',
      'OpenedAttachment',
      'NewPaymentWithSquare',
      'NewPaymentWithKlikAndPay',
      'NewPaymentWithRazorpay',
      'NewPaymentWithWepay',
      'NewPaymentWithHalkbank',
      'ChangeStatus',
      'OrderUpdated',
      'OrderCreated',
      'NewPaymentWithTwoCheckout',
      'NewPaymentWithPaymentWall',
      'NewPaymentWithBamboraEU',
      'NewPaymentWithBamboraNA',
      'Void',
      'NewPaymentWithNlb',
      'NewPaymentWithAuthorizeNet',
      'NewPaymentWithBraintree',
      'EstimationCreated',
      'EstimationDraft',
      'EstimationCloned',
      'EstimationSentViaEmail',
      'EstimationOpened',
      'EstimationViewed',
      'EstimationAccepted',
      'EstimationRejected',
      'EstimationUpdated',
      'EstimationDownloadedAsPdf',
      'InvoiceDigitallySigned',
    ])
    .exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type Activity = z.infer<typeof ActivitySchema>

export const ClientSchema = z.object({
  Address: z.string().exactOptional(),
  ClientCountryId: z.int32().exactOptional(),
  ClientCurrencyId: z.int32().exactOptional(),
  CompanyRegistrationNumber: z.string().exactOptional(),
  DefaultDueDateInDays: z.int32().exactOptional(),
  Email: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  PhoneNumber: z.string().exactOptional(),
  UiLanguageId: z.int32().exactOptional(),
  UserId: z.int32().exactOptional(),
  Vat: z.string().exactOptional(),
})

export type Client = z.infer<typeof ClientSchema>

export const AdditionalClientEmailSchema = z.object({
  Client: ClientSchema.exactOptional(),
  ClientId: z.int32().exactOptional(),
  Email: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
})

export type AdditionalClientEmail = z.infer<typeof AdditionalClientEmailSchema>

export const AdditionalClientEmailApiModelSchema = z.object({
  Email: z.string().meta({ description: 'CC' }).exactOptional(),
})

export type AdditionalClientEmailApiModel = z.infer<typeof AdditionalClientEmailApiModelSchema>

export const ChangeOrderStatusApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Order Id' }).exactOptional(),
  Reason: z.string().meta({ description: 'Reason for status change' }).exactOptional(),
  Status: z
    .enum([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ])
    .meta({ description: 'New status of the order' })
    .exactOptional(),
})

export type ChangeOrderStatusApiModel = z.infer<typeof ChangeOrderStatusApiModelSchema>

export const ChangeStatusApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Invoice Id' }).exactOptional(),
  Status: z
    .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
    .meta({ description: 'New status of the invoice' })
    .exactOptional(),
})

export type ChangeStatusApiModel = z.infer<typeof ChangeStatusApiModelSchema>

export const ClientCreateApiModelSchema = z.object({
  AdditionalEmails: z
    .array(AdditionalClientEmailApiModelSchema)
    .meta({ description: 'Client additional emails contact for CC' })
    .exactOptional(),
  Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
  ClientCountryId: z
    .int32()
    .meta({ description: 'Indicates the country where the clients is from' })
    .exactOptional(),
  ClientCurrencyId: z
    .int32()
    .meta({ description: 'Indicates the default system currency used by the user for the client' })
    .exactOptional(),
  CompanyRegistrationNumber: z
    .string()
    .meta({ description: "Client's Company Registration Number" })
    .exactOptional(),
  DefaultDueDateInDays: z
    .int32()
    .meta({ description: 'Client custom payment terms' })
    .exactOptional(),
  Email: z.string().meta({ description: 'Client email' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
  PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
  UiLanguageId: z
    .int32()
    .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
    .exactOptional(),
  Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
})

export type ClientCreateApiModel = z.infer<typeof ClientCreateApiModelSchema>

export const ClientDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of client to be deleted' }).exactOptional(),
})

export type ClientDeleteApiModel = z.infer<typeof ClientDeleteApiModelSchema>

export const ClientDetailsApiModelSchema = z.object({
  AdditionalEmails: z
    .array(AdditionalClientEmailApiModelSchema)
    .meta({ description: 'Client additional emails contact for CC' })
    .exactOptional(),
  Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
  ClientCountryId: z
    .int32()
    .meta({ description: 'Indicates the country where the clients is from' })
    .exactOptional(),
  ClientCurrencyId: z
    .int32()
    .meta({ description: 'Indicates the default system currency used by the user for the client' })
    .exactOptional(),
  CompanyRegistrationNumber: z
    .string()
    .meta({ description: "Client's Company Registration Number" })
    .exactOptional(),
  CreatedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date of creation' })
    .exactOptional(),
  DefaultDueDateInDays: z
    .int32()
    .meta({ description: 'Client custom payment terms' })
    .exactOptional(),
  Email: z.string().meta({ description: 'Client email' }).exactOptional(),
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
  PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
  UiLanguageId: z
    .int32()
    .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
    .exactOptional(),
  Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
})

export type ClientDetailsApiModel = z.infer<typeof ClientDetailsApiModelSchema>

export const ClientUpdateApiModelSchema = z.object({
  AdditionalEmails: z
    .array(AdditionalClientEmailApiModelSchema)
    .meta({ description: 'Client additional emails contact for CC' })
    .exactOptional(),
  Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
  ClientCountryId: z
    .int32()
    .meta({ description: 'Indicates the country where the clients is from' })
    .exactOptional(),
  ClientCurrencyId: z
    .int32()
    .meta({ description: 'Indicates the default system currency used by the user for the client' })
    .exactOptional(),
  CompanyRegistrationNumber: z
    .string()
    .meta({ description: "Client's Company Registration Number" })
    .exactOptional(),
  DefaultDueDateInDays: z
    .int32()
    .meta({ description: 'Client custom payment terms' })
    .exactOptional(),
  Email: z.string().meta({ description: 'Client email' }).exactOptional(),
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
  PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
  UiLanguageId: z
    .int32()
    .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
    .exactOptional(),
  Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
})

export type ClientUpdateApiModel = z.infer<typeof ClientUpdateApiModelSchema>

export const CountrySchema = z.object({
  Id: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  Value: z.string().exactOptional(),
})

export type Country = z.infer<typeof CountrySchema>

export const CountryDetailsApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the country' }).exactOptional(),
  Value: z.string().meta({ description: 'Country short code' }).exactOptional(),
})

export type CountryDetailsApiModel = z.infer<typeof CountryDetailsApiModelSchema>

export const CurrencySchema = z.object({
  Code: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  Symbol: z.string().exactOptional(),
  Value: z.string().exactOptional(),
})

export type Currency = z.infer<typeof CurrencySchema>

export const CurrencyApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Name of the currency' }).exactOptional(),
  Value: z.string().meta({ description: 'Currency short code' }).exactOptional(),
})

export type CurrencyApiModel = z.infer<typeof CurrencyApiModelSchema>

export const CurrencyDetailsApiModelSchema = z.object({
  Code: z.string().meta({ description: 'Currency short numeric code' }).exactOptional(),
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the country' }).exactOptional(),
  Symbol: z.string().meta({ description: 'Currency symbol' }).exactOptional(),
  Value: z.string().meta({ description: 'Currency short alpha code' }).exactOptional(),
})

export type CurrencyDetailsApiModel = z.infer<typeof CurrencyDetailsApiModelSchema>

export const EstimationActivityApiModelSchema = z.object({
  EstimationNumber: z
    .string()
    .meta({ description: 'Indicates to which estimation this activity refers to' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Id of estimation activity' }).exactOptional(),
  Link: z
    .string()
    .meta({
      description:
        'Url which point out to a certain activity action. Ex: Click to view the payment',
    })
    .exactOptional(),
  Message: z.string().meta({ description: 'Message associated with the activity' }).exactOptional(),
  Type: z
    .enum([
      'Created',
      'Draft',
      'Cloned',
      'SentViaEmail',
      'SentViaSms',
      'SentReminderViaEmail',
      'SentReminderViaSms',
      'Opened',
      'Viewed',
      'Rejected',
      'Updated',
      'Paid',
      'Unpaid',
      'Overdue',
      'NewManualPayment',
      'NewPaymentWithPaypal',
      'NewPaymentWithStripe',
      'NewPaymentWithPayoneer',
      'SentToAccountant',
      'DownloadedAsPdf',
      'MarkAsPaidByTheClient',
      'OpenedAttachment',
      'NewPaymentWithSquare',
      'NewPaymentWithKlikAndPay',
      'NewPaymentWithRazorpay',
      'NewPaymentWithWepay',
      'NewPaymentWithHalkbank',
      'ChangeStatus',
      'OrderUpdated',
      'OrderCreated',
      'NewPaymentWithTwoCheckout',
      'NewPaymentWithPaymentWall',
      'NewPaymentWithBamboraEU',
      'NewPaymentWithBamboraNA',
      'Void',
      'NewPaymentWithNlb',
      'NewPaymentWithAuthorizeNet',
      'NewPaymentWithBraintree',
      'EstimationCreated',
      'EstimationDraft',
      'EstimationCloned',
      'EstimationSentViaEmail',
      'EstimationOpened',
      'EstimationViewed',
      'EstimationAccepted',
      'EstimationRejected',
      'EstimationUpdated',
      'EstimationDownloadedAsPdf',
      'InvoiceDigitallySigned',
    ])
    .meta({ description: 'Type of the activity' })
    .exactOptional(),
})

export type EstimationActivityApiModel = z.infer<typeof EstimationActivityApiModelSchema>

export const EstimationAttachmentApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of estimation attachment' }).exactOptional(),
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type EstimationAttachmentApiModel = z.infer<typeof EstimationAttachmentApiModelSchema>

export const EstimationChangeStatusApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Estimation Id' }).exactOptional(),
  Status: z
    .enum(['Draft', 'Accepted', 'Rejected'])
    .meta({ description: 'New status of the estimation' })
    .exactOptional(),
})

export type EstimationChangeStatusApiModel = z.infer<typeof EstimationChangeStatusApiModelSchema>

export const EstimationCreateAttachmentApiModelSchema = z.object({
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type EstimationCreateAttachmentApiModel = z.infer<
  typeof EstimationCreateAttachmentApiModelSchema
>

export const EstimationCreateItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Amount per unit' }).exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Additional description attached to the estimation item' })
    .exactOptional(),
  DiscountPercentage: z
    .number()
    .meta({ description: 'Discount percentage for the overall amount' })
    .exactOptional(),
  Quantity: z
    .number()
    .meta({ description: 'Quantity in total used for the work type' })
    .exactOptional(),
  TaxId: z.int32().meta({ description: 'Tax applied on the item' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Work type (Name of the service)' }).exactOptional(),
})

export type EstimationCreateItemApiModel = z.infer<typeof EstimationCreateItemApiModelSchema>

export const EstimationGatewayApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Name of the payment gateway' }).exactOptional(),
})

export type EstimationGatewayApiModel = z.infer<typeof EstimationGatewayApiModelSchema>

export const EstimationCreateApiModelSchema = z.object({
  Attachments: z
    .array(EstimationCreateAttachmentApiModelSchema)
    .meta({ description: 'List of estimation attachments' })
    .exactOptional(),
  ClientId: z
    .int32()
    .meta({ description: 'The client to whom this estimation is assigned' })
    .exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which estimation this estimation has been cloned from' })
    .exactOptional(),
  CurrencyId: z
    .int32()
    .meta({ description: 'Id of the currency for the estimation amounts' })
    .exactOptional(),
  ExpiresOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation will be proclamed as due' })
    .exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation was issued' })
    .exactOptional(),
  Items: z
    .array(EstimationCreateItemApiModelSchema)
    .meta({ description: 'List of estimation items' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the estimation' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
  PaymentGateways: z
    .array(EstimationGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this estimation' })
    .exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Accepted', 'Rejected'])
    .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
    .exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
})

export type EstimationCreateApiModel = z.infer<typeof EstimationCreateApiModelSchema>

export const EstimationDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of estimation to be deleted' }).exactOptional(),
})

export type EstimationDeleteApiModel = z.infer<typeof EstimationDeleteApiModelSchema>

export const EstimationDetailsApiModelSchema = z.object({
  AccessToken: z
    .string()
    .meta({ description: 'Security access token used for accessing the estimation anonymously' })
    .exactOptional(),
  Client: ClientDetailsApiModelSchema.exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which estimation this estimation has been cloned from' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  DiscountAmount: z
    .number()
    .meta({ description: 'Amount that goes as a discount' })
    .exactOptional(),
  ExpiresOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation will be proclamed as due' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Estimation id' }).exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation was issued' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the estimation' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Accepted', 'Rejected'])
    .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
    .exactOptional(),
  SubTotalAmount: z
    .number()
    .meta({ description: 'Total amount of the estimation without tax' })
    .exactOptional(),
  TaxAmount: z.number().meta({ description: 'Amount that goes to the tax' }).exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  TotalAmount: z
    .number()
    .meta({ description: 'Total amount of the estimation with tax' })
    .exactOptional(),
})

export type EstimationDetailsApiModel = z.infer<typeof EstimationDetailsApiModelSchema>

export const EstimationItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Amount per unit' }).exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Additional description attached to the estimation item' })
    .exactOptional(),
  DiscountAmount: z
    .number()
    .meta({ description: 'Amount that goes as a discount' })
    .exactOptional(),
  DiscountPercentage: z
    .number()
    .meta({ description: 'Discount percentage for the overall amount' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Id of estimation item' }).exactOptional(),
  Quantity: z
    .number()
    .meta({ description: 'Quantity in total used for the work type' })
    .exactOptional(),
  SubTotalAmount: z
    .number()
    .meta({ description: 'Sub-Total amount of the estimation item (Amount without tax)' })
    .exactOptional(),
  TaxAmount: z.number().meta({ description: 'Amount that goes to the tax' }).exactOptional(),
  TaxId: z.int32().meta({ description: 'Tax applied on the item' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
  TotalAmount: z
    .number()
    .meta({ description: 'Total amount of the estimation item' })
    .exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Work type (Name of the service)' }).exactOptional(),
})

export type EstimationItemApiModel = z.infer<typeof EstimationItemApiModelSchema>

export const EstimationFullDetailsApiModelSchema = z.object({
  AccessToken: z
    .string()
    .meta({ description: 'Security access token used for accessing the estimation anonymously' })
    .exactOptional(),
  Activities: z
    .array(EstimationActivityApiModelSchema)
    .meta({ description: 'List of estimation activities. estimation audit log' })
    .exactOptional(),
  Attachments: z
    .array(EstimationAttachmentApiModelSchema)
    .meta({ description: 'List of estimation attachments' })
    .exactOptional(),
  Client: ClientDetailsApiModelSchema.exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which estimation this estimation has been cloned from' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  DiscountAmount: z
    .number()
    .meta({ description: 'Amount that goes as a discount' })
    .exactOptional(),
  ExpiresOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation will be proclamed as due' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Estimation id' }).exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation was issued' })
    .exactOptional(),
  Items: z
    .array(EstimationItemApiModelSchema)
    .meta({ description: 'List of estimation items' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the estimation' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
  PaymentGateways: z
    .array(EstimationGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this estimation' })
    .exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Accepted', 'Rejected'])
    .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
    .exactOptional(),
  SubTotalAmount: z
    .number()
    .meta({ description: 'Total amount of the estimation without tax' })
    .exactOptional(),
  TaxAmount: z.number().meta({ description: 'Amount that goes to the tax' }).exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  TotalAmount: z
    .number()
    .meta({ description: 'Total amount of the estimation with tax' })
    .exactOptional(),
})

export type EstimationFullDetailsApiModel = z.infer<typeof EstimationFullDetailsApiModelSchema>

export const EstimationUpdateAttachmentApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of estimation attachment' }).exactOptional(),
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type EstimationUpdateAttachmentApiModel = z.infer<
  typeof EstimationUpdateAttachmentApiModelSchema
>

export const EstimationUpdateItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Amount per unit' }).exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Additional description attached to the estimation item' })
    .exactOptional(),
  DiscountPercentage: z
    .number()
    .meta({ description: 'Discount percentage for the overall amount' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Id of estimation item' }).exactOptional(),
  Quantity: z
    .number()
    .meta({ description: 'Quantity in total used for the work type' })
    .exactOptional(),
  TaxId: z.int32().meta({ description: 'Tax applied on the item' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Work type (Name of the service)' }).exactOptional(),
})

export type EstimationUpdateItemApiModel = z.infer<typeof EstimationUpdateItemApiModelSchema>

export const EstimationUpdateApiModelSchema = z.object({
  Attachments: z
    .array(EstimationUpdateAttachmentApiModelSchema)
    .meta({ description: 'List of estimation attachments' })
    .exactOptional(),
  ClientId: z
    .int32()
    .meta({ description: 'The client to whom this estimation is assigned' })
    .exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which estimation this estimation has been cloned from' })
    .exactOptional(),
  CurrencyId: z
    .int32()
    .meta({ description: 'Id of the currency for the estimation amounts' })
    .exactOptional(),
  ExpiresOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation will be proclamed as due' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'estimation id' }).exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the estimation was issued' })
    .exactOptional(),
  Items: z
    .array(EstimationUpdateItemApiModelSchema)
    .meta({ description: 'List of estimation items' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the estimation' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
  PaymentGateways: z
    .array(EstimationGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this estimation' })
    .exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Accepted', 'Rejected'])
    .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
    .exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
})

export type EstimationUpdateApiModel = z.infer<typeof EstimationUpdateApiModelSchema>

export const EstimationUriApiModelSchema = z.object({
  Link: z.string().meta({ description: 'Unique link to the estimation' }).exactOptional(),
})

export type EstimationUriApiModel = z.infer<typeof EstimationUriApiModelSchema>

export const ExternalConnectionSchema = z.object({
  AccessToken: z.string().exactOptional(),
  AccessTokenSecret: z.string().exactOptional(),
  Data: z.string().exactOptional(),
  ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
  ExternalUserId: z.string().exactOptional(),
  ExternalUsername: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
  Provider: z.string().exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type ExternalConnection = z.infer<typeof ExternalConnectionSchema>

export const IErrorInfoSchema = z.object({
  Code: z.string().meta({ readOnly: true }).exactOptional(),
  FaultMessage: z.string().meta({ readOnly: true }).exactOptional(),
  Group: z.string().meta({ readOnly: true }).exactOptional(),
  UserVisibleMessage: z.string().meta({ readOnly: true }).exactOptional(),
})

export type IErrorInfo = z.infer<typeof IErrorInfoSchema>

export const InvoiceAttachmentSchema = z.object({
  Id: z.int32().exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  Link: z.string().exactOptional(),
  ObfuscatedFileName: z.string().exactOptional(),
  OriginalFileName: z.string().exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Type: z.enum(['External', 'Uploaded']).exactOptional(),
})

export type InvoiceAttachment = z.infer<typeof InvoiceAttachmentSchema>

export const InvoiceItemSchema = z.object({
  Cost: z.number().exactOptional(),
  Description: z.string().exactOptional(),
  DiscountAmount: z.number().exactOptional(),
  DiscountPercentage: z.number().exactOptional(),
  Id: z.int32().exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  Quantity: z.number().exactOptional(),
  SubTotalAmount: z.number().exactOptional(),
  TaxAmount: z.number().exactOptional(),
  TaxId: z.int32().exactOptional(),
  TaxPercentage: z.number().exactOptional(),
  TotalAmount: z.number().exactOptional(),
  WorkTypeId: z.int32().exactOptional(),
})

export type InvoiceItem = z.infer<typeof InvoiceItemSchema>

export const PaymentGatewayForInvoiceSchema = z.object({
  Id: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
})

export type PaymentGatewayForInvoice = z.infer<typeof PaymentGatewayForInvoiceSchema>

type InvoiceType = {
  AccessToken?: string
  Activities?: z.infer<typeof ActivitySchema>[]
  Attachments?: z.infer<typeof InvoiceAttachmentSchema>[]
  ClientId?: number
  ClonedFromId?: number
  CurrencyId?: number
  DiscountAmount?: number
  Duedate?: string
  EnablePartialPayments?: boolean
  EstimationId?: number
  Id?: number
  InvoiceCategoryId?: number
  IsDigitallySigned?: boolean
  IssuedOn?: string
  Items?: z.infer<typeof InvoiceItemSchema>[]
  Notes?: string
  Number?: string
  OrderId?: number
  PaymentGateways?: z.infer<typeof PaymentGatewayForInvoiceSchema>[]
  PaymentLinkId?: number
  Payments?: z.infer<typeof PaymentSchema>[]
  PoNumber?: string
  RecurringProfileId?: number
  ShouldSendReminders?: boolean
  Status?: 'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'
  SubTotalAmount?: number
  TaxAmount?: number
  Terms?: string
  TotalAmount?: number
  UserId?: number
}

export const InvoiceSchema: z.ZodType<InvoiceType> = z.object({
  AccessToken: z.string().exactOptional(),
  Activities: z.array(ActivitySchema).exactOptional(),
  Attachments: z.array(InvoiceAttachmentSchema).exactOptional(),
  ClientId: z.int32().exactOptional(),
  ClonedFromId: z.int32().exactOptional(),
  CurrencyId: z.int32().exactOptional(),
  DiscountAmount: z.number().exactOptional(),
  Duedate: z.iso.datetime({ offset: true }).exactOptional(),
  EnablePartialPayments: z.boolean().exactOptional(),
  EstimationId: z.int32().exactOptional(),
  Id: z.int32().exactOptional(),
  InvoiceCategoryId: z.int32().exactOptional(),
  IsDigitallySigned: z.boolean().exactOptional(),
  IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
  Items: z.array(InvoiceItemSchema).exactOptional(),
  Notes: z.string().exactOptional(),
  Number: z.string().exactOptional(),
  OrderId: z.int32().exactOptional(),
  PaymentGateways: z.array(PaymentGatewayForInvoiceSchema).exactOptional(),
  PaymentLinkId: z.int32().exactOptional(),
  Payments: z.array(z.lazy(() => PaymentSchema)).exactOptional(),
  PoNumber: z.string().exactOptional(),
  RecurringProfileId: z.int32().exactOptional(),
  ShouldSendReminders: z.boolean().exactOptional(),
  Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
  SubTotalAmount: z.number().exactOptional(),
  TaxAmount: z.number().exactOptional(),
  Terms: z.string().exactOptional(),
  TotalAmount: z.number().exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type Invoice = z.infer<typeof InvoiceSchema>

type PaymentType = {
  Amount?: number
  Id?: number
  Invoice?: z.infer<typeof InvoiceSchema>
  InvoiceId?: number
  IsAutomatic?: boolean
  Note?: string
  PaidOn?: string
  ReferenceId?: string
  Type?:
    | 'Other'
    | 'Paypal'
    | 'Stripe'
    | 'Payoneer'
    | 'Bank'
    | 'Cash'
    | 'Cheque'
    | 'Ach'
    | 'Sepa'
    | 'Square'
    | 'KlikAndPay'
    | 'Razorpay'
    | 'Wepay'
    | 'Halkbank'
    | 'TwoCheckout'
    | 'PaymentWall'
    | 'BamboraEU'
    | 'BamboraNA'
    | 'Nlb'
    | 'AuthorizeNet'
    | 'Braintree'
}

export const PaymentSchema: z.ZodType<PaymentType> = z.object({
  Amount: z.number().exactOptional(),
  Id: z.int32().exactOptional(),
  Invoice: z.lazy(() => InvoiceSchema).exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  IsAutomatic: z.boolean().exactOptional(),
  Note: z.string().exactOptional(),
  PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
  ReferenceId: z.string().exactOptional(),
  Type: z
    .enum([
      'Other',
      'Paypal',
      'Stripe',
      'Payoneer',
      'Bank',
      'Cash',
      'Cheque',
      'Ach',
      'Sepa',
      'Square',
      'KlikAndPay',
      'Razorpay',
      'Wepay',
      'Halkbank',
      'TwoCheckout',
      'PaymentWall',
      'BamboraEU',
      'BamboraNA',
      'Nlb',
      'AuthorizeNet',
      'Braintree',
    ])
    .exactOptional(),
})

export type Payment = z.infer<typeof PaymentSchema>

export const InvoiceActivityApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of invoice activity' }).exactOptional(),
  InvoiceNumber: z
    .string()
    .meta({ description: 'Indicates to which invoice this activity refers to' })
    .exactOptional(),
  Link: z
    .string()
    .meta({
      description:
        'Url which point out to a certain activity action. Ex: Click to view the payment',
    })
    .exactOptional(),
  Message: z.string().meta({ description: 'Message associated with the activity' }).exactOptional(),
  Type: z
    .enum([
      'Created',
      'Draft',
      'Cloned',
      'SentViaEmail',
      'SentViaSms',
      'SentReminderViaEmail',
      'SentReminderViaSms',
      'Opened',
      'Viewed',
      'Rejected',
      'Updated',
      'Paid',
      'Unpaid',
      'Overdue',
      'NewManualPayment',
      'NewPaymentWithPaypal',
      'NewPaymentWithStripe',
      'NewPaymentWithPayoneer',
      'SentToAccountant',
      'DownloadedAsPdf',
      'MarkAsPaidByTheClient',
      'OpenedAttachment',
      'NewPaymentWithSquare',
      'NewPaymentWithKlikAndPay',
      'NewPaymentWithRazorpay',
      'NewPaymentWithWepay',
      'NewPaymentWithHalkbank',
      'ChangeStatus',
      'OrderUpdated',
      'OrderCreated',
      'NewPaymentWithTwoCheckout',
      'NewPaymentWithPaymentWall',
      'NewPaymentWithBamboraEU',
      'NewPaymentWithBamboraNA',
      'Void',
      'NewPaymentWithNlb',
      'NewPaymentWithAuthorizeNet',
      'NewPaymentWithBraintree',
      'EstimationCreated',
      'EstimationDraft',
      'EstimationCloned',
      'EstimationSentViaEmail',
      'EstimationOpened',
      'EstimationViewed',
      'EstimationAccepted',
      'EstimationRejected',
      'EstimationUpdated',
      'EstimationDownloadedAsPdf',
      'InvoiceDigitallySigned',
    ])
    .meta({ description: 'Type of the activity' })
    .exactOptional(),
})

export type InvoiceActivityApiModel = z.infer<typeof InvoiceActivityApiModelSchema>

export const InvoiceAttachmentApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of invoice attachment' }).exactOptional(),
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type InvoiceAttachmentApiModel = z.infer<typeof InvoiceAttachmentApiModelSchema>

export const InvoiceCategoryApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Category name' }).exactOptional(),
})

export type InvoiceCategoryApiModel = z.infer<typeof InvoiceCategoryApiModelSchema>

export const InvoiceCategoryCreateApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Category name' }).exactOptional(),
})

export type InvoiceCategoryCreateApiModel = z.infer<typeof InvoiceCategoryCreateApiModelSchema>

export const InvoiceCategoryDeleteApiModelSchema = z.object({ Id: z.int32().exactOptional() })

export type InvoiceCategoryDeleteApiModel = z.infer<typeof InvoiceCategoryDeleteApiModelSchema>

export const InvoiceCategoryUpdateApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Category name' }).exactOptional(),
})

export type InvoiceCategoryUpdateApiModel = z.infer<typeof InvoiceCategoryUpdateApiModelSchema>

export const InvoiceCreateAttachmentApiModelSchema = z.object({
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type InvoiceCreateAttachmentApiModel = z.infer<typeof InvoiceCreateAttachmentApiModelSchema>

export const InvoiceCreateItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Amount per unit' }).exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Additional description attached to the invoice item' })
    .exactOptional(),
  DiscountPercentage: z
    .number()
    .meta({ description: 'Discount percentage for the overall amount' })
    .exactOptional(),
  Quantity: z
    .number()
    .meta({ description: 'Quantity in total used for the work type' })
    .exactOptional(),
  TaxId: z.int32().meta({ description: 'Tax applied on the item' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Work type (Name of the service)' }).exactOptional(),
})

export type InvoiceCreateItemApiModel = z.infer<typeof InvoiceCreateItemApiModelSchema>

export const InvoiceGatewayApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Name of the payment gateway' }).exactOptional(),
})

export type InvoiceGatewayApiModel = z.infer<typeof InvoiceGatewayApiModelSchema>

export const InvoiceRecurringApiModelSchema = z
  .object({
    DayOfMonth: z
      .int32()
      .meta({ description: 'Day of month when the recurrance should happen' })
      .exactOptional(),
    DayOfWeek: z
      .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
      .meta({ description: 'Day when the recurrance should happen' })
      .exactOptional(),
    DueDateInDays: z
      .int32()
      .meta({
        description: 'Total number of days for the client to pay the invoice after issuing it',
      })
      .exactOptional(),
    EndOfRecurrance: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indcate the date when the recurrance should stop' })
      .exactOptional(),
    Month: z
      .int32()
      .meta({ description: 'Month when the recurrance should happen' })
      .exactOptional(),
    RecurrancePattern: z
      .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
      .meta({ description: 'How often the recurrance occurs' })
      .exactOptional(),
    RecurranceValue: z
      .int32()
      .meta({ description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week' })
      .exactOptional(),
    StartOfRecurrance: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indcate the date when the recurrance has started' })
      .exactOptional(),
    Status: z
      .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
      .meta({ description: 'The status of the recurrance' })
      .exactOptional(),
    Title: z
      .string()
      .meta({
        description:
          'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
      })
      .exactOptional(),
  })
  .meta({ description: 'Definition of invoice recurring profile' })

export type InvoiceRecurringApiModel = z.infer<typeof InvoiceRecurringApiModelSchema>

export const InvoiceCreateApiModelSchema = z.object({
  Attachments: z
    .array(InvoiceCreateAttachmentApiModelSchema)
    .meta({ description: 'List of invoice attachments' })
    .exactOptional(),
  ClientId: z
    .int32()
    .meta({ description: 'The client to whom this invoice is assigned' })
    .exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
    .exactOptional(),
  CurrencyId: z
    .int32()
    .meta({ description: 'Id of the currency for the invoice amounts' })
    .exactOptional(),
  Duedate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice will be proclamed as due' })
    .exactOptional(),
  InvoiceCategoryId: z
    .int32()
    .meta({ description: 'Hold the id of the invoice category' })
    .exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice was issued' })
    .exactOptional(),
  Items: z
    .array(InvoiceCreateItemApiModelSchema)
    .meta({ description: 'List of invoice items' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the invoice' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
  PaymentGateways: z
    .array(InvoiceGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this invoice' })
    .exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  RecurringProfile: InvoiceRecurringApiModelSchema.exactOptional(),
  RecurringProfileId: z
    .int32()
    .meta({ description: 'Hold the id of the recurring profile' })
    .exactOptional(),
  ShouldSendReminders: z
    .boolean()
    .meta({ description: 'Should send email reminders to client?' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
    .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
    .exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
})

export type InvoiceCreateApiModel = z.infer<typeof InvoiceCreateApiModelSchema>

export const InvoiceDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of invoice to be deleted' }).exactOptional(),
})

export type InvoiceDeleteApiModel = z.infer<typeof InvoiceDeleteApiModelSchema>

export const InvoiceDetailsApiModelSchema = z.object({
  AccessToken: z
    .string()
    .meta({ description: 'Security access token used for accessing the invoice anonymously' })
    .exactOptional(),
  Client: ClientDetailsApiModelSchema.exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  DiscountAmount: z
    .number()
    .meta({ description: 'Amount that goes as a discount' })
    .exactOptional(),
  Duedate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice will be proclamed as due' })
    .exactOptional(),
  EnablePartialPayments: z
    .boolean()
    .meta({ description: 'Indicate that the invoice allows the user to pay the invoice partially' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Invoice id' }).exactOptional(),
  InvoiceCategoryId: z
    .int32()
    .meta({ description: 'Hold the id of the invoice category' })
    .exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice was issued' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the invoice' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  RecurringProfile: InvoiceRecurringApiModelSchema.exactOptional(),
  RecurringProfileId: z
    .int32()
    .meta({ description: 'Hold the id of the recurring profile' })
    .exactOptional(),
  ShouldSendReminders: z
    .boolean()
    .meta({ description: 'Should send email reminders to client?' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
    .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
    .exactOptional(),
  SubTotalAmount: z
    .number()
    .meta({ description: 'Total amount of the invoice without tax' })
    .exactOptional(),
  TaxAmount: z.number().meta({ description: 'Amount that goes to the tax' }).exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  TotalAmount: z
    .number()
    .meta({ description: 'Total amount of the invoice with tax' })
    .exactOptional(),
})

export type InvoiceDetailsApiModel = z.infer<typeof InvoiceDetailsApiModelSchema>

export const InvoiceItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Amount per unit' }).exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Additional description attached to the invoice item' })
    .exactOptional(),
  DiscountAmount: z
    .number()
    .meta({ description: 'Amount that goes as a discount' })
    .exactOptional(),
  DiscountPercentage: z
    .number()
    .meta({ description: 'Discount percentage for the overall amount' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Id of invoice item' }).exactOptional(),
  Quantity: z
    .number()
    .meta({ description: 'Quantity in total used for the work type' })
    .exactOptional(),
  SubTotalAmount: z
    .number()
    .meta({ description: 'Sub-Total amount of the invoice item (Amount without tax)' })
    .exactOptional(),
  TaxAmount: z.number().meta({ description: 'Amount that goes to the tax' }).exactOptional(),
  TaxId: z.int32().meta({ description: 'Tax applied on the item' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount of the invoice item' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Work type (Name of the service)' }).exactOptional(),
})

export type InvoiceItemApiModel = z.infer<typeof InvoiceItemApiModelSchema>

export const InvoicePaymentApiModelSchema = z.object({
  Amount: z.number().meta({ description: 'Total amount of the payment' }).exactOptional(),
  Id: z.int32().meta({ description: 'Id of invoice payment' }).exactOptional(),
  IsAutomatic: z
    .boolean()
    .meta({ description: 'Indicate if the payment is automatic or manual' })
    .exactOptional(),
  Note: z.string().meta({ description: 'Internal payment note' }).exactOptional(),
  PaidOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When the payment was done by the client' })
    .exactOptional(),
  ReferenceId: z.string().meta({ description: 'Id of the payment' }).exactOptional(),
  Type: z
    .enum([
      'Other',
      'Paypal',
      'Stripe',
      'Payoneer',
      'Bank',
      'Cash',
      'Cheque',
      'Ach',
      'Sepa',
      'Square',
      'KlikAndPay',
      'Razorpay',
      'Wepay',
      'Halkbank',
      'TwoCheckout',
      'PaymentWall',
      'BamboraEU',
      'BamboraNA',
      'Nlb',
      'AuthorizeNet',
      'Braintree',
    ])
    .meta({ description: 'Type of payment' })
    .exactOptional(),
})

export type InvoicePaymentApiModel = z.infer<typeof InvoicePaymentApiModelSchema>

export const InvoiceFullDetailsApiModelSchema = z.object({
  AccessToken: z
    .string()
    .meta({ description: 'Security access token used for accessing the invoice anonymously' })
    .exactOptional(),
  Activities: z
    .array(InvoiceActivityApiModelSchema)
    .meta({ description: 'List of invoice activities. Invoice audit log' })
    .exactOptional(),
  Attachments: z
    .array(InvoiceAttachmentApiModelSchema)
    .meta({ description: 'List of invoice attachments' })
    .exactOptional(),
  Client: ClientDetailsApiModelSchema.exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  DiscountAmount: z
    .number()
    .meta({ description: 'Amount that goes as a discount' })
    .exactOptional(),
  Duedate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice will be proclamed as due' })
    .exactOptional(),
  EnablePartialPayments: z
    .boolean()
    .meta({ description: 'Indicate that the invoice allows the user to pay the invoice partially' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Invoice id' }).exactOptional(),
  InvoiceCategoryId: z
    .int32()
    .meta({ description: 'Hold the id of the invoice category' })
    .exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice was issued' })
    .exactOptional(),
  Items: z
    .array(InvoiceItemApiModelSchema)
    .meta({ description: 'List of invoice items' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the invoice' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
  PaymentGateways: z
    .array(InvoiceGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this invoice' })
    .exactOptional(),
  Payments: z
    .array(InvoicePaymentApiModelSchema)
    .meta({ description: 'List of invoice payments' })
    .exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  RecurringProfile: InvoiceRecurringApiModelSchema.exactOptional(),
  RecurringProfileId: z
    .int32()
    .meta({ description: 'Hold the id of the recurring profile' })
    .exactOptional(),
  ShouldSendReminders: z
    .boolean()
    .meta({ description: 'Should send email reminders to client?' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
    .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
    .exactOptional(),
  SubTotalAmount: z
    .number()
    .meta({ description: 'Total amount of the invoice without tax' })
    .exactOptional(),
  TaxAmount: z.number().meta({ description: 'Amount that goes to the tax' }).exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  TotalAmount: z
    .number()
    .meta({ description: 'Total amount of the invoice with tax' })
    .exactOptional(),
})

export type InvoiceFullDetailsApiModel = z.infer<typeof InvoiceFullDetailsApiModelSchema>

export const InvoiceMessageSchema = z.object({
  AttachPdf: z.boolean().exactOptional(),
  Id: z.int32().exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  Message: z.string().exactOptional(),
  SendToSelf: z.boolean().exactOptional(),
  Subject: z.string().exactOptional(),
  Type: z.enum(['SendInvoice', 'SendInvoiceReminder']).exactOptional(),
})

export type InvoiceMessage = z.infer<typeof InvoiceMessageSchema>

export const InvoiceUpdateAttachmentApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of invoice attachment' }).exactOptional(),
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type InvoiceUpdateAttachmentApiModel = z.infer<typeof InvoiceUpdateAttachmentApiModelSchema>

export const InvoiceUpdateItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Amount per unit' }).exactOptional(),
  Description: z
    .string()
    .meta({ description: 'Additional description attached to the invoice item' })
    .exactOptional(),
  DiscountPercentage: z
    .number()
    .meta({ description: 'Discount percentage for the overall amount' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Id of invoice item' }).exactOptional(),
  Quantity: z
    .number()
    .meta({ description: 'Quantity in total used for the work type' })
    .exactOptional(),
  TaxId: z.int32().meta({ description: 'Tax applied on the item' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Work type (Name of the service)' }).exactOptional(),
})

export type InvoiceUpdateItemApiModel = z.infer<typeof InvoiceUpdateItemApiModelSchema>

export const InvoiceUpdateApiModelSchema = z.object({
  Attachments: z
    .array(InvoiceUpdateAttachmentApiModelSchema)
    .meta({ description: 'List of invoice attachments' })
    .exactOptional(),
  ClientId: z
    .int32()
    .meta({ description: 'The client to whom this invoice is assigned' })
    .exactOptional(),
  ClonedFromId: z
    .int32()
    .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
    .exactOptional(),
  CurrencyId: z
    .int32()
    .meta({ description: 'Id of the currency for the invoice amounts' })
    .exactOptional(),
  Duedate: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice will be proclamed as due' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Invoice id' }).exactOptional(),
  InvoiceCategoryId: z
    .int32()
    .meta({ description: 'Hold the id of the invoice category' })
    .exactOptional(),
  IssuedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Indicates when the invoice was issued' })
    .exactOptional(),
  Items: z
    .array(InvoiceUpdateItemApiModelSchema)
    .meta({ description: 'List of invoice items' })
    .exactOptional(),
  Notes: z.string().meta({ description: 'Internal note regarding the invoice' }).exactOptional(),
  Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
  PaymentGateways: z
    .array(InvoiceGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this invoice' })
    .exactOptional(),
  PoNumber: z
    .string()
    .meta({ description: 'Unique number generated by the buyer' })
    .exactOptional(),
  RecurringProfile: InvoiceRecurringApiModelSchema.exactOptional(),
  RecurringProfileId: z
    .int32()
    .meta({ description: 'Hold the id of the recurring profile' })
    .exactOptional(),
  ShouldSendReminders: z
    .boolean()
    .meta({ description: 'Should send email reminders to client?' })
    .exactOptional(),
  Status: z
    .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
    .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
    .exactOptional(),
  Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
})

export type InvoiceUpdateApiModel = z.infer<typeof InvoiceUpdateApiModelSchema>

export const InvoiceUriApiModelSchema = z.object({
  Link: z.string().meta({ description: 'Unique link to the invoice' }).exactOptional(),
})

export type InvoiceUriApiModel = z.infer<typeof InvoiceUriApiModelSchema>

export const ListResultEstimationDetailsApiModelSchema = z.object({
  Count: z.int32().meta({ readOnly: true }).exactOptional(),
  ErrorMessages: z.array(IErrorInfoSchema).exactOptional(),
  IsFaulted: z.boolean().exactOptional(),
  Result: z.array(EstimationDetailsApiModelSchema).exactOptional(),
  TotalCount: z.int32().exactOptional(),
})

export type ListResultEstimationDetailsApiModel = z.infer<
  typeof ListResultEstimationDetailsApiModelSchema
>

export const ListResultInvoiceCategoryApiModelSchema = z.object({
  Count: z.int32().meta({ readOnly: true }).exactOptional(),
  ErrorMessages: z.array(IErrorInfoSchema).exactOptional(),
  IsFaulted: z.boolean().exactOptional(),
  Result: z.array(InvoiceCategoryApiModelSchema).exactOptional(),
  TotalCount: z.int32().exactOptional(),
})

export type ListResultInvoiceCategoryApiModel = z.infer<
  typeof ListResultInvoiceCategoryApiModelSchema
>

export const ListResultInvoiceDetailsApiModelSchema = z.object({
  Count: z.int32().meta({ readOnly: true }).exactOptional(),
  ErrorMessages: z.array(IErrorInfoSchema).exactOptional(),
  IsFaulted: z.boolean().exactOptional(),
  Result: z.array(InvoiceDetailsApiModelSchema).exactOptional(),
  TotalCount: z.int32().exactOptional(),
})

export type ListResultInvoiceDetailsApiModel = z.infer<
  typeof ListResultInvoiceDetailsApiModelSchema
>

export const OrderBillingDetailsApiModelSchema = z.object({
  Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
  CountryId: z.int32().meta({ description: 'Client country id' }).exactOptional(),
  Email: z.string().meta({ description: 'Client email' }).exactOptional(),
  Name: z.string().meta({ description: 'Client name' }).exactOptional(),
  PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
})

export type OrderBillingDetailsApiModel = z.infer<typeof OrderBillingDetailsApiModelSchema>

export const OrderShippingDetailsApiModelSchema = z.object({
  Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
  CountryId: z.int32().meta({ description: 'Client country id' }).exactOptional(),
  Email: z.string().meta({ description: 'Client email' }).exactOptional(),
  Name: z.string().meta({ description: 'Client name' }).exactOptional(),
  PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
})

export type OrderShippingDetailsApiModel = z.infer<typeof OrderShippingDetailsApiModelSchema>

export const OrderDetailsApiModelSchema = z.object({
  AccessToken: z.string().meta({ description: 'Product short link' }).exactOptional(),
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  CouponCode: z
    .string()
    .meta({ description: 'Coupon to apply in order to get the discount' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  DiscountAmount: z.number().meta({ description: 'Discount amount' }).exactOptional(),
  Id: z.int32().meta({ description: 'Order id' }).exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  Note: z.string().meta({ description: 'Customer note to seller' }).exactOptional(),
  OrderBillingDetails: OrderBillingDetailsApiModelSchema.exactOptional(),
  OrderShippingDetails: OrderShippingDetailsApiModelSchema.exactOptional(),
  ProductId: z.int32().meta({ description: 'Product id' }).exactOptional(),
  Referral: z
    .string()
    .meta({ description: 'Represent the referral for this order' })
    .exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ])
    .meta({ description: 'Order status' })
    .exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Sub total amount' }).exactOptional(),
  TaxAmount: z.number().meta({ description: 'Tax amount' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount' }).exactOptional(),
  TotalWithShipping: z.number().meta({ description: 'Total amount with shipping' }).exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type OrderDetailsApiModel = z.infer<typeof OrderDetailsApiModelSchema>

export const ListResultOrderDetailsApiModelSchema = z.object({
  Count: z.int32().meta({ readOnly: true }).exactOptional(),
  ErrorMessages: z.array(IErrorInfoSchema).exactOptional(),
  IsFaulted: z.boolean().exactOptional(),
  Result: z.array(OrderDetailsApiModelSchema).exactOptional(),
  TotalCount: z.int32().exactOptional(),
})

export type ListResultOrderDetailsApiModel = z.infer<typeof ListResultOrderDetailsApiModelSchema>

export const TaxSchema = z.object({
  Id: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  Percentage: z.number().exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type Tax = z.infer<typeof TaxSchema>

export const WorkTypeSchema = z.object({
  Id: z.int32().exactOptional(),
  Title: z.string().exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type WorkType = z.infer<typeof WorkTypeSchema>

export const PaymentLinkItemSchema = z.object({
  Cost: z.number().exactOptional(),
  DiscountAmount: z.number().exactOptional(),
  DiscountPercentage: z.number().exactOptional(),
  Id: z.int32().exactOptional(),
  PaymentLinkId: z.int32().exactOptional(),
  Quantity: z.number().exactOptional(),
  SubTotalAmount: z.number().exactOptional(),
  Tax: TaxSchema.exactOptional(),
  TaxAmount: z.number().exactOptional(),
  TaxId: z.int32().exactOptional(),
  TaxPercentage: z.number().exactOptional(),
  TotalAmount: z.number().exactOptional(),
  WorkType: WorkTypeSchema.exactOptional(),
  WorkTypeId: z.int32().exactOptional(),
})

export type PaymentLinkItem = z.infer<typeof PaymentLinkItemSchema>

export const UiLanguageSchema = z.object({
  Id: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  UiCulture: z.string().exactOptional(),
})

export type UiLanguage = z.infer<typeof UiLanguageSchema>

export const UserSettingsSchema = z.object({
  AccountantEmail: z.string().exactOptional(),
  Address: z.string().exactOptional(),
  ApiKey: z.string().exactOptional(),
  ApiSecret: z.string().exactOptional(),
  BackgroundImage: z.string().exactOptional(),
  Bank: z.string().exactOptional(),
  BankAccount: z.string().exactOptional(),
  Cname: z.string().exactOptional(),
  CompanyRegistrationNumber: z.string().exactOptional(),
  Country: CountrySchema.exactOptional(),
  CountryId: z.int32().exactOptional(),
  Currency: CurrencySchema.exactOptional(),
  CurrencyId: z.int32().exactOptional(),
  CurrencySymbol: z.string().exactOptional(),
  DefaultDateFormat: z.string().exactOptional(),
  DefaultDueDateInDays: z.int32().exactOptional(),
  DoNotTrack: z.boolean().exactOptional(),
  EnableClientPortal: z.boolean().exactOptional(),
  EnablePredictiveInvoicing: z.boolean().exactOptional(),
  EnableRecurringInvoicing: z.boolean().exactOptional(),
  HasInvoiceLogo: z.boolean().exactOptional(),
  Iban: z.string().exactOptional(),
  Id: z.int32().exactOptional(),
  InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
  InvoiceTemplateColorHex: z.string().exactOptional(),
  PhoneNumber: z.string().exactOptional(),
  Profession: z
    .enum([
      'Other',
      'DesignAndCreative',
      'SoftwareDevelopment',
      'ContentWritingAndMarketing',
      'Freelancers',
      'Consultants',
      'Smes',
      'Enterprise',
      'ECommerce',
      'Individual',
    ])
    .exactOptional(),
  ReceiveSmsNotifications: z.boolean().exactOptional(),
  ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
  StoreCheckoutFields: z.enum(['ShowMinimumRequiredFields', 'ShowAllFields']).exactOptional(),
  StoreColorHex: z.string().exactOptional(),
  StoreCurrency: CurrencySchema.exactOptional(),
  StoreCurrencyId: z.int32().exactOptional(),
  StoreCustomJavaScript: z.string().exactOptional(),
  StoreDescription: z.string().exactOptional(),
  StoreEmail: z.string().exactOptional(),
  StoreLanguage: UiLanguageSchema.exactOptional(),
  StoreLanguageId: z.int32().exactOptional(),
  StoreName: z.string().exactOptional(),
  StorePurchaseEmailMessage: z.string().exactOptional(),
  StorePurchaseThankYouMessage: z.string().exactOptional(),
  StoreTextColorHex: z.string().exactOptional(),
  StoreUrl: z.string().exactOptional(),
  SubscribeToProductEmails: z.boolean().exactOptional(),
  Swift: z.string().exactOptional(),
  Terms: z.string().exactOptional(),
  UserId: z.int32().exactOptional(),
  UserSignature: z.string().exactOptional(),
  VatNumber: z.string().exactOptional(),
  YearsOfExperience: z.int32().exactOptional(),
})

export type UserSettings = z.infer<typeof UserSettingsSchema>

export const SubscriptionPlanSchema = z.object({
  CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
  CouponCode: z.string().exactOptional(),
  CurrencyCode: z.string().exactOptional(),
  ExternalIdentifier: z.string().exactOptional(),
  Features: z
    .array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname']))
    .exactOptional(),
  HasDuePayment: z.boolean().exactOptional(),
  HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
  Id: z.int32().exactOptional(),
  Identifier: z.string().exactOptional(),
  IsActive: z.boolean().exactOptional(),
  IsLifetime: z.boolean().exactOptional(),
  LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
  MaxClients: z.int32().exactOptional(),
  Name: z.string().exactOptional(),
  OnHold: z.boolean().exactOptional(),
  OrderIdentifier: z.string().exactOptional(),
  Price: z.number().exactOptional(),
  Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
  SaleId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  Status: z
    .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
    .exactOptional(),
  SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
  TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
  TrialNumberOfDays: z.int32().exactOptional(),
  TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
  UserId: z.int32().exactOptional(),
  Version: z.int32().exactOptional(),
})

export type SubscriptionPlan = z.infer<typeof SubscriptionPlanSchema>

export const UserSchema = z.object({
  ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
  Email: z.string().exactOptional(),
  ExternalConnections: z.array(ExternalConnectionSchema).exactOptional(),
  HasBeenOnboarded: z.boolean().exactOptional(),
  Id: z.int32().exactOptional(),
  IsLocked: z.boolean().exactOptional(),
  IsVerified: z.boolean().exactOptional(),
  KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
  LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
  Name: z.string().exactOptional(),
  Password: z.string().exactOptional(),
  PasswordSalt: z.string().exactOptional(),
  ReferralPath: z.string().exactOptional(),
  ReferredUsers: z.int32().exactOptional(),
  ReferrerKey: z.string().exactOptional(),
  Settings: UserSettingsSchema.exactOptional(),
  Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
  SubscriptionPlan: SubscriptionPlanSchema.exactOptional(),
  Type: z.enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']).exactOptional(),
  Username: z.string().exactOptional(),
  VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
  YearsOfExperience: z.enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']).exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const PaymentLinkSchema = z.object({
  AccessToken: z.string().exactOptional(),
  Client: ClientSchema.exactOptional(),
  ClientId: z.int32().exactOptional(),
  Currency: CurrencySchema.exactOptional(),
  CurrencyId: z.int32().exactOptional(),
  DiscountAmount: z.number().exactOptional(),
  Id: z.int32().exactOptional(),
  Invoice: InvoiceSchema.exactOptional(),
  Items: z.array(PaymentLinkItemSchema).exactOptional(),
  Number: z.string().exactOptional(),
  SubTotalAmount: z.number().exactOptional(),
  TaxAmount: z.number().exactOptional(),
  TotalAmount: z.number().exactOptional(),
  User: UserSchema.exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type PaymentLink = z.infer<typeof PaymentLinkSchema>

export const ListResultPaymentLinkSchema = z.object({
  Count: z.int32().meta({ readOnly: true }).exactOptional(),
  ErrorMessages: z.array(IErrorInfoSchema).exactOptional(),
  IsFaulted: z.boolean().exactOptional(),
  Result: z.array(PaymentLinkSchema).exactOptional(),
  TotalCount: z.int32().exactOptional(),
})

export type ListResultPaymentLink = z.infer<typeof ListResultPaymentLinkSchema>

export const ProductDetailsApiModelSchema = z.object({
  AccessToken: z.string().meta({ description: 'Product short link' }).exactOptional(),
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  ButtonCallToAction: z
    .string()
    .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  Id: z.int32().meta({ description: 'Product id' }).exactOptional(),
  IsFeatured: z
    .boolean()
    .meta({ description: 'Indicate that the product is set as featured' })
    .exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum(['Active', 'NotAvailable', 'Inactive'])
    .meta({ description: 'Product availability status' })
    .exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Subtotal amount of product' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount of product' }).exactOptional(),
  TotalWithShipping: z
    .number()
    .meta({ description: 'Total amount of product with shipping' })
    .exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type ProductDetailsApiModel = z.infer<typeof ProductDetailsApiModelSchema>

export const ListResultProductDetailsApiModelSchema = z.object({
  Count: z.int32().meta({ readOnly: true }).exactOptional(),
  ErrorMessages: z.array(IErrorInfoSchema).exactOptional(),
  IsFaulted: z.boolean().exactOptional(),
  Result: z.array(ProductDetailsApiModelSchema).exactOptional(),
  TotalCount: z.int32().exactOptional(),
})

export type ListResultProductDetailsApiModel = z.infer<
  typeof ListResultProductDetailsApiModelSchema
>

export const OrderAttachmentApiModelSchema = z.object({
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type OrderAttachmentApiModel = z.infer<typeof OrderAttachmentApiModelSchema>

export const OrderItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Work item cost' }).exactOptional(),
  Description: z.string().meta({ description: 'General description' }).exactOptional(),
  ProductItemId: z.int32().meta({ description: 'Foreign key product item id' }).exactOptional(),
  Quantity: z.number().meta({ description: 'Work item quantity' }).exactOptional(),
  ReferenceId: z.string().meta({ description: 'Order SKU' }).exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Subtotal amount of product' }).exactOptional(),
  TaxAmount: z.number().meta({ description: 'Tax amount' }).exactOptional(),
  TaxId: z.int32().meta({ description: 'Foreign key Tax id' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Tax percentage' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount of product' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Foreign key work type id' }).exactOptional(),
})

export type OrderItemApiModel = z.infer<typeof OrderItemApiModelSchema>

export const OrderCreateApiModelSchema = z.object({
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  Attachments: z
    .array(OrderAttachmentApiModelSchema)
    .meta({ description: 'List of Order attachments' })
    .exactOptional(),
  CouponCode: z
    .string()
    .meta({ description: 'Coupon to apply in order to get the discount' })
    .exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  DiscountAmount: z.number().meta({ description: 'Discount amount' }).exactOptional(),
  Items: z
    .array(OrderItemApiModelSchema)
    .meta({ description: 'List of Order items' })
    .exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  Note: z.string().meta({ description: 'Customer note to seller' }).exactOptional(),
  OrderBillingDetails: OrderBillingDetailsApiModelSchema.exactOptional(),
  OrderShippingDetails: OrderShippingDetailsApiModelSchema.exactOptional(),
  ProductId: z.int32().meta({ description: 'Product id' }).exactOptional(),
  Referral: z
    .string()
    .meta({ description: 'Represent the referral for this order' })
    .exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ])
    .meta({ description: 'Order status' })
    .exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Sub total amount' }).exactOptional(),
  TaxAmount: z.number().meta({ description: 'Tax amount' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount' }).exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type OrderCreateApiModel = z.infer<typeof OrderCreateApiModelSchema>

export const OrderDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of order to be deleted' }).exactOptional(),
})

export type OrderDeleteApiModel = z.infer<typeof OrderDeleteApiModelSchema>

export const OrderFullDetailsApiModelSchema = z.object({
  AccessToken: z.string().meta({ description: 'Product short link' }).exactOptional(),
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  Attachments: z
    .array(OrderAttachmentApiModelSchema)
    .meta({ description: 'List of Order attachments' })
    .exactOptional(),
  CouponCode: z
    .string()
    .meta({ description: 'Coupon to apply in order to get the discount' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  DiscountAmount: z.number().meta({ description: 'Discount amount' }).exactOptional(),
  Id: z.int32().meta({ description: 'Order id' }).exactOptional(),
  Items: z
    .array(OrderItemApiModelSchema)
    .meta({ description: 'List of Order items' })
    .exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  Note: z.string().meta({ description: 'Customer note to seller' }).exactOptional(),
  OrderBillingDetails: OrderBillingDetailsApiModelSchema.exactOptional(),
  OrderShippingDetails: OrderShippingDetailsApiModelSchema.exactOptional(),
  ProductId: z.int32().meta({ description: 'Product id' }).exactOptional(),
  Referral: z
    .string()
    .meta({ description: 'Represent the referral for this order' })
    .exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ])
    .meta({ description: 'Order status' })
    .exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Sub total amount' }).exactOptional(),
  TaxAmount: z.number().meta({ description: 'Tax amount' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount' }).exactOptional(),
  TotalWithShipping: z.number().meta({ description: 'Total amount with shipping' }).exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type OrderFullDetailsApiModel = z.infer<typeof OrderFullDetailsApiModelSchema>

export const PaymentGatewayInputFieldSchema = z.object({
  IsConfigurable: z.boolean().exactOptional(),
  Name: z.string().exactOptional(),
  Type: z.enum(['Input', 'Dropdown']).exactOptional(),
  Value: z.string().exactOptional(),
  Values: z.array(z.string()).exactOptional(),
})

export type PaymentGatewayInputField = z.infer<typeof PaymentGatewayInputFieldSchema>

export const PaymentGatewaySchema = z.object({
  CanDisconnect: z.boolean().exactOptional(),
  ClientImportUri: z.string().exactOptional(),
  ConnectionType: z.enum(['OAuth', 'InputFields', 'Dropdown']).exactOptional(),
  ExternalConnectionId: z.int32().exactOptional(),
  Fields: z.array(PaymentGatewayInputFieldSchema).exactOptional(),
  IsConnected: z.boolean().exactOptional(),
  IsEnabled: z.boolean().exactOptional(),
  MaximumAmount: z.number().exactOptional(),
  MinimumAmount: z.number().exactOptional(),
  Name: z.string().exactOptional(),
  OAuthUri: z.string().exactOptional(),
  RefundUri: z.string().exactOptional(),
  SupportedCurrencies: z.array(CurrencySchema).exactOptional(),
  SupportsClientsImport: z.boolean().exactOptional(),
  SupportsInstantCheckout: z.boolean().exactOptional(),
  SupportsRefund: z.boolean().exactOptional(),
})

export type PaymentGateway = z.infer<typeof PaymentGatewaySchema>

export const PaymentGatewayDetailsApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Name of the payment gateway' }).exactOptional(),
  SupportedCurrencies: z
    .array(CurrencyApiModelSchema)
    .meta({ description: 'List of supported currencies.' })
    .exactOptional(),
})

export type PaymentGatewayDetailsApiModel = z.infer<typeof PaymentGatewayDetailsApiModelSchema>

export const PaymentLinkUriApiModelSchema = z.object({
  Link: z.string().meta({ description: 'Unique link to the invoice' }).exactOptional(),
})

export type PaymentLinkUriApiModel = z.infer<typeof PaymentLinkUriApiModelSchema>

export const ProductAttachmentApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Product attachment id' }).exactOptional(),
  Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
  ObfuscatedFileName: z
    .string()
    .meta({ description: 'Hashed file name to avoid url wildguessing' })
    .exactOptional(),
  OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
  Size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'File size number in bytes' })
    .exactOptional(),
  Type: z
    .enum(['External', 'Uploaded'])
    .meta({ description: 'Type of the link (Attached or external)' })
    .exactOptional(),
})

export type ProductAttachmentApiModel = z.infer<typeof ProductAttachmentApiModelSchema>

export const ProductCouponApiModelSchema = z.object({
  Code: z
    .string()
    .meta({ description: 'Coupon to apply in order to get the discount' })
    .exactOptional(),
  DiscountAmount: z.number().meta({ description: 'Discount amount' }).exactOptional(),
  DiscountPercentage: z.number().meta({ description: 'Discount percentage' }).exactOptional(),
  Id: z.int32().meta({ description: 'Product coupon id' }).exactOptional(),
  ValidUntil: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Coupon expiration date' })
    .exactOptional(),
})

export type ProductCouponApiModel = z.infer<typeof ProductCouponApiModelSchema>

export const ProductDiscountApiModelSchema = z.object({
  DiscountAmount: z.number().meta({ description: 'Discount amount' }).exactOptional(),
  DiscountPercentage: z.number().meta({ description: 'Discount percentage' }).exactOptional(),
  Id: z.int32().meta({ description: 'Product discount id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name' }).exactOptional(),
  ValidFrom: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Discount start date' })
    .exactOptional(),
  ValidTo: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Discount expiration date' })
    .exactOptional(),
})

export type ProductDiscountApiModel = z.infer<typeof ProductDiscountApiModelSchema>

export const ProductItemApiModelSchema = z.object({
  Cost: z.number().meta({ description: 'Work item cost' }).exactOptional(),
  Description: z.string().meta({ description: 'General description' }).exactOptional(),
  Id: z.int32().meta({ description: 'Product item id' }).exactOptional(),
  MinimumQuantity: z
    .number()
    .meta({ description: 'Minimum required quantity in order to buy a work item' })
    .exactOptional(),
  ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Subtotal amount of product' }).exactOptional(),
  TaxAmount: z.number().meta({ description: 'Tax amount' }).exactOptional(),
  TaxId: z.int32().meta({ description: 'Foreign key Tax id' }).exactOptional(),
  TaxPercentage: z.number().meta({ description: 'Tax percentage' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount of product' }).exactOptional(),
  WorkTypeId: z.int32().meta({ description: 'Foreign key work type id' }).exactOptional(),
})

export type ProductItemApiModel = z.infer<typeof ProductItemApiModelSchema>

export const ProductGatewayApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Payment gateway name' }).exactOptional(),
})

export type ProductGatewayApiModel = z.infer<typeof ProductGatewayApiModelSchema>

export const ProductCreateApiModelSchema = z.object({
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  Attachments: z
    .array(ProductAttachmentApiModelSchema)
    .meta({ description: 'List of product attachments' })
    .exactOptional(),
  ButtonCallToAction: z
    .string()
    .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
    .exactOptional(),
  Coupons: z
    .array(ProductCouponApiModelSchema)
    .meta({ description: 'List of product coupons' })
    .exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  Discounts: z
    .array(ProductDiscountApiModelSchema)
    .meta({ description: 'List of product discounts' })
    .exactOptional(),
  IsFeatured: z
    .boolean()
    .meta({ description: 'Indicate that the product is set as featured' })
    .exactOptional(),
  Items: z
    .array(ProductItemApiModelSchema)
    .meta({ description: 'List of product items' })
    .exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  PaymentGateways: z
    .array(ProductGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this product' })
    .exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum(['Active', 'NotAvailable', 'Inactive'])
    .meta({ description: 'Product availability status' })
    .exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type ProductCreateApiModel = z.infer<typeof ProductCreateApiModelSchema>

export const ProductDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of product to be deleted' }).exactOptional(),
})

export type ProductDeleteApiModel = z.infer<typeof ProductDeleteApiModelSchema>

export const ProductFullDetailsApiModelSchema = z.object({
  AccessToken: z.string().meta({ description: 'Product short link' }).exactOptional(),
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  Attachments: z
    .array(ProductAttachmentApiModelSchema)
    .meta({ description: 'List of product attachments' })
    .exactOptional(),
  ButtonCallToAction: z
    .string()
    .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
    .exactOptional(),
  Coupons: z
    .array(ProductCouponApiModelSchema)
    .meta({ description: 'List of product coupons' })
    .exactOptional(),
  Currency: CurrencyDetailsApiModelSchema.exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  Discounts: z
    .array(ProductDiscountApiModelSchema)
    .meta({ description: 'List of product discounts' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Product id' }).exactOptional(),
  IsFeatured: z
    .boolean()
    .meta({ description: 'Indicate that the product is set as featured' })
    .exactOptional(),
  Items: z
    .array(ProductItemApiModelSchema)
    .meta({ description: 'List of product items' })
    .exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  PaymentGateways: z
    .array(ProductGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this product' })
    .exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum(['Active', 'NotAvailable', 'Inactive'])
    .meta({ description: 'Product availability status' })
    .exactOptional(),
  SubTotalAmount: z.number().meta({ description: 'Subtotal amount of product' }).exactOptional(),
  TotalAmount: z.number().meta({ description: 'Total amount of product' }).exactOptional(),
  TotalWithShipping: z
    .number()
    .meta({ description: 'Total amount of product with shipping' })
    .exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type ProductFullDetailsApiModel = z.infer<typeof ProductFullDetailsApiModelSchema>

export const ProductUpdateApiModelSchema = z.object({
  AfterPaymentDescription: z
    .string()
    .meta({ description: 'After payment description' })
    .exactOptional(),
  Attachments: z
    .array(ProductAttachmentApiModelSchema)
    .meta({ description: 'List of product attachments' })
    .exactOptional(),
  ButtonCallToAction: z
    .string()
    .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
    .exactOptional(),
  Coupons: z
    .array(ProductCouponApiModelSchema)
    .meta({ description: 'List of product coupons' })
    .exactOptional(),
  CurrencyId: z.int32().meta({ description: 'Foreign key Currency' }).exactOptional(),
  Description: z.string().meta({ description: 'Product description' }).exactOptional(),
  Discounts: z
    .array(ProductDiscountApiModelSchema)
    .meta({ description: 'List of product discounts' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Product id' }).exactOptional(),
  IsFeatured: z
    .boolean()
    .meta({ description: 'Indicate that the product is set as featured' })
    .exactOptional(),
  Items: z
    .array(ProductItemApiModelSchema)
    .meta({ description: 'List of product items' })
    .exactOptional(),
  Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
  PaymentGateways: z
    .array(ProductGatewayApiModelSchema)
    .meta({ description: 'List of enabled payment gateways for this product' })
    .exactOptional(),
  ShippingAmount: z.number().meta({ description: 'Cost for shipping the product' }).exactOptional(),
  ShippingDescription: z
    .string()
    .meta({ description: 'Client instructions for shipping' })
    .exactOptional(),
  Status: z
    .enum(['Active', 'NotAvailable', 'Inactive'])
    .meta({ description: 'Product availability status' })
    .exactOptional(),
  WhatHappensNextDescription: z
    .string()
    .meta({ description: 'What happens next description' })
    .exactOptional(),
})

export type ProductUpdateApiModel = z.infer<typeof ProductUpdateApiModelSchema>

export const QueryOptionsSchema = z.object({
  Page: z.int32().exactOptional(),
  PageSize: z.int32().exactOptional(),
})

export type QueryOptions = z.infer<typeof QueryOptionsSchema>

export const QueuedInvoiceSchema = z.object({
  ClonedFromId: z.int32().exactOptional(),
  Id: z.int32().exactOptional(),
  Invoice: InvoiceSchema.exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  RecurringProfileId: z.int32().exactOptional(),
  ScheduledFor: z.iso.datetime({ offset: true }).exactOptional(),
  Status: z.enum(['Pending', 'Cancelled', 'Failed', 'Processed']).exactOptional(),
  UserId: z.int32().exactOptional(),
})

export type QueuedInvoice = z.infer<typeof QueuedInvoiceSchema>

export const RecurringProfileSchema = z.object({
  DayOfMonth: z.int32().exactOptional(),
  DayOfWeek: z
    .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
    .exactOptional(),
  DueDateInDays: z.int32().exactOptional(),
  EndOfRecurrance: z.iso.datetime({ offset: true }).exactOptional(),
  Id: z.int32().exactOptional(),
  InvoiceId: z.int32().exactOptional(),
  Month: z.int32().exactOptional(),
  RecurrancePattern: z.enum(['Daily', 'Weekly', 'Monthly', 'Yearly']).exactOptional(),
  RecurranceValue: z.int32().exactOptional(),
  StartOfRecurrance: z.iso.datetime({ offset: true }).exactOptional(),
  Status: z.enum(['Pending', 'Active', 'Cancelled', 'Finished']).exactOptional(),
  Title: z.string().exactOptional(),
})

export type RecurringProfile = z.infer<typeof RecurringProfileSchema>

export const SearchRequestSchema = z.object({
  Order: z.enum(['None', 'Asc', 'Desc']).exactOptional(),
  OrderBy: z.string().exactOptional(),
  Page: z.int32().exactOptional(),
  PageSize: z.int32().exactOptional(),
  Query: z.string().exactOptional(),
})

export type SearchRequest = z.infer<typeof SearchRequestSchema>

export const SendEstimationToClientApiModelSchema = z.object({
  AttachPdf: z.boolean().meta({ description: 'Should attach pdf file' }).exactOptional(),
  EstimationId: z.int32().meta({ description: 'Id of the estimation' }).exactOptional(),
  Id: z.int32().meta({ description: 'Id of the estimation' }).exactOptional(),
  Message: z.string().meta({ description: 'Message to be embedded in the email' }).exactOptional(),
  SendToSelf: z
    .boolean()
    .meta({ description: 'Should email copy be send to self' })
    .exactOptional(),
  Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
})

export type SendEstimationToClientApiModel = z.infer<typeof SendEstimationToClientApiModelSchema>

export const SendInvoiceToAccountantApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of the invoice' }).exactOptional(),
})

export type SendInvoiceToAccountantApiModel = z.infer<typeof SendInvoiceToAccountantApiModelSchema>

export const SendInvoiceToClientApiModelSchema = z.object({
  AttachPdf: z.boolean().meta({ description: 'Should attach pdf file' }).exactOptional(),
  Id: z.int32().meta({ description: 'Id of the invoice' }).exactOptional(),
  InvoiceId: z.int32().meta({ description: 'Id of the invoice' }).exactOptional(),
  Message: z.string().meta({ description: 'Message to be embedded in the email' }).exactOptional(),
  SendToSelf: z
    .boolean()
    .meta({ description: 'Should email copy be send to self' })
    .exactOptional(),
  Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
})

export type SendInvoiceToClientApiModel = z.infer<typeof SendInvoiceToClientApiModelSchema>

export const TaxCreateApiModelSchema = z.object({
  Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
  Percentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
})

export type TaxCreateApiModel = z.infer<typeof TaxCreateApiModelSchema>

export const TaxDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of tax to be deleted' }).exactOptional(),
})

export type TaxDeleteApiModel = z.infer<typeof TaxDeleteApiModelSchema>

export const TaxDetailsApiModelSchema = z.object({
  CreatedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date of creation' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
  Percentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
})

export type TaxDetailsApiModel = z.infer<typeof TaxDetailsApiModelSchema>

export const TaxUpdateApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
  Percentage: z.number().meta({ description: 'Task percentage. Ex: 18%' }).exactOptional(),
})

export type TaxUpdateApiModel = z.infer<typeof TaxUpdateApiModelSchema>

export const UILanguageDetailsApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Name: z.string().meta({ description: 'Name of the country' }).exactOptional(),
  UiCulture: z.string().meta({ description: 'Ui culture options' }).exactOptional(),
})

export type UILanguageDetailsApiModel = z.infer<typeof UILanguageDetailsApiModelSchema>

export const WorkTypeCreateApiModelSchema = z.object({
  Title: z
    .string()
    .meta({ description: 'Indicates the title of of the work type (Logo design, development...)' })
    .exactOptional(),
})

export type WorkTypeCreateApiModel = z.infer<typeof WorkTypeCreateApiModelSchema>

export const WorkTypeDeleteApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Id of work type to be deleted' }).exactOptional(),
})

export type WorkTypeDeleteApiModel = z.infer<typeof WorkTypeDeleteApiModelSchema>

export const WorkTypeDetailsApiModelSchema = z.object({
  CreatedOn: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date of creation' })
    .exactOptional(),
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Title: z
    .string()
    .meta({ description: 'Indicates the title of of the work type (Logo design, development...)' })
    .exactOptional(),
})

export type WorkTypeDetailsApiModel = z.infer<typeof WorkTypeDetailsApiModelSchema>

export const WorkTypeUpdateApiModelSchema = z.object({
  Id: z.int32().meta({ description: 'Entity id' }).exactOptional(),
  Title: z
    .string()
    .meta({ description: 'Indicates the title of of the work type (Logo design, development...)' })
    .exactOptional(),
})

export type WorkTypeUpdateApiModel = z.infer<typeof WorkTypeUpdateApiModelSchema>

export const XAuthKeySecurityScheme = {
  description:
    'Your account API key. Can be retrieved from your [account settings](/account/settings#api-tab).',
  in: 'header',
  name: 'x-auth-key',
  type: 'apiKey',
}
export const XAuthSecretSecurityScheme = {
  description:
    'Your account API secret. Can be retrieved from your [account settings](/account/settings#api-tab). Keep it hidden.',
  in: 'header',
  name: 'x-auth-secret',
  type: 'apiKey',
}

export const PaymentLinkRequestBody = {
  content: {
    'application/json': { schema: PaymentLinkSchema },
    'application/x-www-form-urlencoded': { schema: PaymentLinkSchema },
    'application/xml': { schema: PaymentLinkSchema },
    'text/html': { schema: PaymentLinkSchema },
    'text/json': { schema: PaymentLinkSchema },
    'text/xml': { schema: PaymentLinkSchema },
  },
  required: true,
}

export const getApiClientAllHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(ClientDetailsApiModelSchema),
})

export const getApiClientCandeleteHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.boolean(),
})

export const postApiClientDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of client to be deleted' })
      .exactOptional(),
  }),
  json: ClientDeleteApiModelSchema,
  response: z.int32(),
})

export const getApiClientDetailsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ClientDetailsApiModelSchema,
})

export const postApiClientNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AdditionalEmails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdditionalClientEmailApiModelSchema),
      )
      .meta({ description: 'Client additional emails contact for CC' })
      .exactOptional(),
    Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
    ClientCountryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Indicates the country where the clients is from' })
      .exactOptional(),
    ClientCurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'Indicates the default system currency used by the user for the client',
      })
      .exactOptional(),
    CompanyRegistrationNumber: z
      .string()
      .meta({ description: "Client's Company Registration Number" })
      .exactOptional(),
    DefaultDueDateInDays: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Client custom payment terms' })
      .exactOptional(),
    Email: z.string().meta({ description: 'Client email' }).exactOptional(),
    Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
    PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
    UiLanguageId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
      .exactOptional(),
    Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
  }),
  json: ClientCreateApiModelSchema,
  response: z.int32(),
})

export const postApiClientUpdateHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AdditionalEmails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AdditionalClientEmailApiModelSchema),
      )
      .meta({ description: 'Client additional emails contact for CC' })
      .exactOptional(),
    Address: z.string().meta({ description: 'Client business address' }).exactOptional(),
    ClientCountryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Indicates the country where the clients is from' })
      .exactOptional(),
    ClientCurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({
        description: 'Indicates the default system currency used by the user for the client',
      })
      .exactOptional(),
    CompanyRegistrationNumber: z
      .string()
      .meta({ description: "Client's Company Registration Number" })
      .exactOptional(),
    DefaultDueDateInDays: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Client custom payment terms' })
      .exactOptional(),
    Email: z.string().meta({ description: 'Client email' }).exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Entity id' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Name of the client' }).exactOptional(),
    PhoneNumber: z.string().meta({ description: 'Client phone numer' }).exactOptional(),
    UiLanguageId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Hold a value of the language in which the invoice will be sent' })
      .exactOptional(),
    Vat: z.string().meta({ description: "Client's VAT number" }).exactOptional(),
  }),
  json: ClientUpdateApiModelSchema,
})

export const getApiEstimationAllHandler = defineHandler({
  query: z.object({
    'queryOptions.page': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'queryOptions.pageSize': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ListResultEstimationDetailsApiModelSchema,
})

export const postApiEstimationChangestatusHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Estimation Id' })
      .exactOptional(),
    Status: z
      .enum(['Draft', 'Accepted', 'Rejected'])
      .meta({ description: 'New status of the estimation' })
      .exactOptional(),
  }),
  json: EstimationChangeStatusApiModelSchema,
  response: z.boolean(),
})

export const postApiEstimationConvertHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
  json: z.int32(),
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiEstimationDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of estimation to be deleted' })
      .exactOptional(),
  }),
  json: EstimationDeleteApiModelSchema,
  response: z.int32(),
})

export const getApiEstimationDetailsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: EstimationFullDetailsApiModelSchema,
})

export const postApiEstimationNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of estimation attachments' })
      .exactOptional(),
    ClientId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The client to whom this estimation is assigned' })
      .exactOptional(),
    ClonedFromId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Indicate from which estimation this estimation has been cloned from' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the currency for the estimation amounts' })
      .exactOptional(),
    ExpiresOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the estimation will be proclamed as due' })
      .exactOptional(),
    IssuedOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the estimation was issued' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Amount per unit' })
              .exactOptional(),
            Description: z
              .string()
              .meta({ description: 'Additional description attached to the estimation item' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage for the overall amount' })
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Quantity in total used for the work type' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Tax applied on the item' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Task percentage. Ex: 18%' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Work type (Name of the service)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of estimation items' })
      .exactOptional(),
    Notes: z
      .string()
      .meta({ description: 'Internal note regarding the estimation' })
      .exactOptional(),
    Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
    PaymentGateways: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EstimationGatewayApiModelSchema),
      )
      .meta({ description: 'List of enabled payment gateways for this estimation' })
      .exactOptional(),
    PoNumber: z
      .string()
      .meta({ description: 'Unique number generated by the buyer' })
      .exactOptional(),
    Status: z
      .enum(['Draft', 'Accepted', 'Rejected'])
      .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
      .exactOptional(),
    Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  }),
  json: EstimationCreateApiModelSchema,
  response: EstimationFullDetailsApiModelSchema,
})

export const postApiEstimationSendtoclientHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AttachPdf: z.stringbool().meta({ description: 'Should attach pdf file' }).exactOptional(),
    EstimationId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the estimation' })
      .exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the estimation' })
      .exactOptional(),
    Message: z
      .string()
      .meta({ description: 'Message to be embedded in the email' })
      .exactOptional(),
    SendToSelf: z
      .stringbool()
      .meta({ description: 'Should email copy be send to self' })
      .exactOptional(),
    Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
  }),
  json: SendEstimationToClientApiModelSchema,
  response: z.int32(),
})

export const getApiEstimationStatusHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.enum(['Draft', 'Accepted', 'Rejected']),
})

export const postApiEstimationUpdateHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Id of estimation attachment' })
              .exactOptional(),
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of estimation attachments' })
      .exactOptional(),
    ClientId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The client to whom this estimation is assigned' })
      .exactOptional(),
    ClonedFromId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Indicate from which estimation this estimation has been cloned from' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the currency for the estimation amounts' })
      .exactOptional(),
    ExpiresOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the estimation will be proclamed as due' })
      .exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'estimation id' })
      .exactOptional(),
    IssuedOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the estimation was issued' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Amount per unit' })
              .exactOptional(),
            Description: z
              .string()
              .meta({ description: 'Additional description attached to the estimation item' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage for the overall amount' })
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Id of estimation item' })
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Quantity in total used for the work type' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Tax applied on the item' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Task percentage. Ex: 18%' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Work type (Name of the service)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of estimation items' })
      .exactOptional(),
    Notes: z
      .string()
      .meta({ description: 'Internal note regarding the estimation' })
      .exactOptional(),
    Number: z.string().meta({ description: 'Unique estimation number' }).exactOptional(),
    PaymentGateways: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EstimationGatewayApiModelSchema),
      )
      .meta({ description: 'List of enabled payment gateways for this estimation' })
      .exactOptional(),
    PoNumber: z
      .string()
      .meta({ description: 'Unique number generated by the buyer' })
      .exactOptional(),
    Status: z
      .enum(['Draft', 'Accepted', 'Rejected'])
      .meta({ description: 'Indicate the status of the estimation (paid/unpaid/overdue)' })
      .exactOptional(),
    Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  }),
  json: EstimationUpdateApiModelSchema,
  response: EstimationFullDetailsApiModelSchema,
})

export const getApiEstimationUriHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: EstimationUriApiModelSchema,
})

export const getApiGeneralCountriesHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(CountryDetailsApiModelSchema),
})

export const getApiGeneralCurrenciesHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(CurrencyDetailsApiModelSchema),
})

export const getApiGeneralDateformatsHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(z.string()),
})

export const getApiGeneralUilanguagesHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(UILanguageDetailsApiModelSchema),
})

export const getApiInvoiceAllHandler = defineHandler({
  query: z.object({
    'queryOptions.page': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'queryOptions.pageSize': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ListResultInvoiceDetailsApiModelSchema,
})

export const getApiInvoiceAllcategoriesHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ListResultInvoiceCategoryApiModelSchema,
})

export const postApiInvoiceChangestatusHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Invoice Id' })
      .exactOptional(),
    Status: z
      .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
      .meta({ description: 'New status of the invoice' })
      .exactOptional(),
  }),
  json: ChangeStatusApiModelSchema,
  response: z.boolean(),
})

export const postApiInvoiceDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of invoice to be deleted' })
      .exactOptional(),
  }),
  json: InvoiceDeleteApiModelSchema,
  response: z.int32(),
})

export const postApiInvoiceDeletecategoryHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  json: InvoiceCategoryDeleteApiModelSchema,
  response: z.int32(),
})

export const getApiInvoiceDetailsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiInvoiceNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of invoice attachments' })
      .exactOptional(),
    ClientId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The client to whom this invoice is assigned' })
      .exactOptional(),
    ClonedFromId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the currency for the invoice amounts' })
      .exactOptional(),
    Duedate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the invoice will be proclamed as due' })
      .exactOptional(),
    InvoiceCategoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Hold the id of the invoice category' })
      .exactOptional(),
    IssuedOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the invoice was issued' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Amount per unit' })
              .exactOptional(),
            Description: z
              .string()
              .meta({ description: 'Additional description attached to the invoice item' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage for the overall amount' })
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Quantity in total used for the work type' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Tax applied on the item' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Task percentage. Ex: 18%' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Work type (Name of the service)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of invoice items' })
      .exactOptional(),
    Notes: z.string().meta({ description: 'Internal note regarding the invoice' }).exactOptional(),
    Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
    PaymentGateways: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceGatewayApiModelSchema),
      )
      .meta({ description: 'List of enabled payment gateways for this invoice' })
      .exactOptional(),
    PoNumber: z
      .string()
      .meta({ description: 'Unique number generated by the buyer' })
      .exactOptional(),
    RecurringProfile: z
      .object({
        DayOfMonth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Day of month when the recurrance should happen' })
          .exactOptional(),
        DayOfWeek: z
          .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
          .meta({ description: 'Day when the recurrance should happen' })
          .exactOptional(),
        DueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Total number of days for the client to pay the invoice after issuing it',
          })
          .exactOptional(),
        EndOfRecurrance: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indcate the date when the recurrance should stop' })
          .exactOptional(),
        Month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Month when the recurrance should happen' })
          .exactOptional(),
        RecurrancePattern: z
          .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
          .meta({ description: 'How often the recurrance occurs' })
          .exactOptional(),
        RecurranceValue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
          })
          .exactOptional(),
        StartOfRecurrance: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indcate the date when the recurrance has started' })
          .exactOptional(),
        Status: z
          .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
          .meta({ description: 'The status of the recurrance' })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
          })
          .exactOptional(),
      })
      .meta({ description: 'Definition of invoice recurring profile' })
      .exactOptional(),
    RecurringProfileId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Hold the id of the recurring profile' })
      .exactOptional(),
    ShouldSendReminders: z
      .stringbool()
      .meta({ description: 'Should send email reminders to client?' })
      .exactOptional(),
    Status: z
      .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
      .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
      .exactOptional(),
    Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  }),
  json: InvoiceCreateApiModelSchema,
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiInvoiceNewcategoryHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: InvoiceCategoryCreateApiModelSchema,
  json: InvoiceCategoryCreateApiModelSchema,
  response: InvoiceCategoryApiModelSchema,
})

export const getApiInvoicePdfHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
    signedVersion: z.stringbool().exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: InvoiceUriApiModelSchema,
})

export const postApiInvoiceSendtoaccountantHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the invoice' })
      .exactOptional(),
  }),
  json: SendInvoiceToAccountantApiModelSchema,
  response: z.int32(),
})

export const postApiInvoiceSendtoclientHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AttachPdf: z.stringbool().meta({ description: 'Should attach pdf file' }).exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the invoice' })
      .exactOptional(),
    InvoiceId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the invoice' })
      .exactOptional(),
    Message: z
      .string()
      .meta({ description: 'Message to be embedded in the email' })
      .exactOptional(),
    SendToSelf: z
      .stringbool()
      .meta({ description: 'Should email copy be send to self' })
      .exactOptional(),
    Subject: z.string().meta({ description: 'Subject for the email' }).exactOptional(),
  }),
  json: SendInvoiceToClientApiModelSchema,
  response: z.int32(),
})

export const getApiInvoiceStatusHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
})

export const postApiInvoiceUpdateHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Id of invoice attachment' })
              .exactOptional(),
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of invoice attachments' })
      .exactOptional(),
    ClientId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'The client to whom this invoice is assigned' })
      .exactOptional(),
    ClonedFromId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Indicate from which invoice this invoice has been cloned from' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of the currency for the invoice amounts' })
      .exactOptional(),
    Duedate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the invoice will be proclamed as due' })
      .exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Invoice id' })
      .exactOptional(),
    InvoiceCategoryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Hold the id of the invoice category' })
      .exactOptional(),
    IssuedOn: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Indicates when the invoice was issued' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Amount per unit' })
              .exactOptional(),
            Description: z
              .string()
              .meta({ description: 'Additional description attached to the invoice item' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage for the overall amount' })
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Id of invoice item' })
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Quantity in total used for the work type' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Tax applied on the item' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Task percentage. Ex: 18%' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Work type (Name of the service)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of invoice items' })
      .exactOptional(),
    Notes: z.string().meta({ description: 'Internal note regarding the invoice' }).exactOptional(),
    Number: z.string().meta({ description: 'Unique invoice number' }).exactOptional(),
    PaymentGateways: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InvoiceGatewayApiModelSchema),
      )
      .meta({ description: 'List of enabled payment gateways for this invoice' })
      .exactOptional(),
    PoNumber: z
      .string()
      .meta({ description: 'Unique number generated by the buyer' })
      .exactOptional(),
    RecurringProfile: z
      .object({
        DayOfMonth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Day of month when the recurrance should happen' })
          .exactOptional(),
        DayOfWeek: z
          .enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
          .meta({ description: 'Day when the recurrance should happen' })
          .exactOptional(),
        DueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Total number of days for the client to pay the invoice after issuing it',
          })
          .exactOptional(),
        EndOfRecurrance: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indcate the date when the recurrance should stop' })
          .exactOptional(),
        Month: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Month when the recurrance should happen' })
          .exactOptional(),
        RecurrancePattern: z
          .enum(['Daily', 'Weekly', 'Monthly', 'Yearly'])
          .meta({ description: 'How often the recurrance occurs' })
          .exactOptional(),
        RecurranceValue: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
          })
          .exactOptional(),
        StartOfRecurrance: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Indcate the date when the recurrance has started' })
          .exactOptional(),
        Status: z
          .enum(['Pending', 'Active', 'Cancelled', 'Finished'])
          .meta({ description: 'The status of the recurrance' })
          .exactOptional(),
        Title: z
          .string()
          .meta({
            description:
              'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
          })
          .exactOptional(),
      })
      .meta({ description: 'Definition of invoice recurring profile' })
      .exactOptional(),
    RecurringProfileId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Hold the id of the recurring profile' })
      .exactOptional(),
    ShouldSendReminders: z
      .stringbool()
      .meta({ description: 'Should send email reminders to client?' })
      .exactOptional(),
    Status: z
      .enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])
      .meta({ description: 'Indicate the status of the invoice (paid/unpaid/overdue)' })
      .exactOptional(),
    Terms: z.string().meta({ description: 'Terms of agreement' }).exactOptional(),
  }),
  json: InvoiceUpdateApiModelSchema,
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiInvoiceUpdatecategoryHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Entity id' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Category name' }).exactOptional(),
  }),
  json: InvoiceCategoryUpdateApiModelSchema,
  response: InvoiceCategoryApiModelSchema,
})

export const getApiInvoiceUriHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: InvoiceUriApiModelSchema,
})

export const getApiOrderAllHandler = defineHandler({
  query: z.object({
    'queryOptions.page': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'queryOptions.pageSize': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ListResultOrderDetailsApiModelSchema,
})

export const postApiOrderChangeshippingdetailsHandler = defineHandler({
  query: z.object({
    orderId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
    CountryId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Client country id' })
      .exactOptional(),
    Email: z.string().meta({ description: 'Client email' }).exactOptional(),
    Name: z.string().meta({ description: 'Client name' }).exactOptional(),
    PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
  }),
  json: OrderShippingDetailsApiModelSchema,
})

export const postApiOrderChangestatusHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Order Id' })
      .exactOptional(),
    Reason: z.string().meta({ description: 'Reason for status change' }).exactOptional(),
    Status: z
      .enum([
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ])
      .meta({ description: 'New status of the order' })
      .exactOptional(),
  }),
  json: ChangeOrderStatusApiModelSchema,
})

export const postApiOrderDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of order to be deleted' })
      .exactOptional(),
  }),
  json: OrderDeleteApiModelSchema,
  response: z.int32(),
})

export const getApiOrderDetailsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: OrderFullDetailsApiModelSchema,
})

export const postApiOrderNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AfterPaymentDescription: z
      .string()
      .meta({ description: 'After payment description' })
      .exactOptional(),
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of Order attachments' })
      .exactOptional(),
    CouponCode: z
      .string()
      .meta({ description: 'Coupon to apply in order to get the discount' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Foreign key Currency' })
      .exactOptional(),
    Description: z.string().meta({ description: 'Product description' }).exactOptional(),
    DiscountAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Discount amount' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Work item cost' })
              .exactOptional(),
            Description: z.string().meta({ description: 'General description' }).exactOptional(),
            ProductItemId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key product item id' })
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Work item quantity' })
              .exactOptional(),
            ReferenceId: z.string().meta({ description: 'Order SKU' }).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Subtotal amount of product' })
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Tax amount' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key Tax id' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Tax percentage' })
              .exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Total amount of product' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key work type id' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of Order items' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
    Note: z.string().meta({ description: 'Customer note to seller' }).exactOptional(),
    OrderBillingDetails: z
      .object({
        Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
        CountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client country id' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Client name' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
      })
      .exactOptional(),
    OrderShippingDetails: z
      .object({
        Address: z.string().meta({ description: 'Client street and number' }).exactOptional(),
        CountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Client country id' })
          .exactOptional(),
        Email: z.string().meta({ description: 'Client email' }).exactOptional(),
        Name: z.string().meta({ description: 'Client name' }).exactOptional(),
        PhoneNumber: z.string().meta({ description: 'Client phone number' }).exactOptional(),
      })
      .exactOptional(),
    ProductId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Product id' })
      .exactOptional(),
    Referral: z
      .string()
      .meta({ description: 'Represent the referral for this order' })
      .exactOptional(),
    ShippingAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Cost for shipping the product' })
      .exactOptional(),
    ShippingDescription: z
      .string()
      .meta({ description: 'Client instructions for shipping' })
      .exactOptional(),
    Status: z
      .enum([
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ])
      .meta({ description: 'Order status' })
      .exactOptional(),
    SubTotalAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Sub total amount' })
      .exactOptional(),
    TaxAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Tax amount' })
      .exactOptional(),
    TotalAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Total amount' })
      .exactOptional(),
    WhatHappensNextDescription: z
      .string()
      .meta({ description: 'What happens next description' })
      .exactOptional(),
  }),
  json: OrderCreateApiModelSchema,
  response: z.int32(),
})

export const getApiPaymentSupportedHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(PaymentGatewayDetailsApiModelSchema),
})

export const getApiPaymentlinkAllHandler = defineHandler({
  query: z.object({
    'queryOptions.page': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'queryOptions.pageSize': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ListResultPaymentLinkSchema,
})

export const postApiPaymentlinkDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AccessToken: z.string().exactOptional(),
    Client: z
      .object({
        Address: z.string().exactOptional(),
        ClientCountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ClientCurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CompanyRegistrationNumber: z.string().exactOptional(),
        DefaultDueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Email: z.string().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Name: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        UiLanguageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Vat: z.string().exactOptional(),
      })
      .exactOptional(),
    ClientId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Currency: z
      .object({
        Code: z.string().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Name: z.string().exactOptional(),
        Symbol: z.string().exactOptional(),
        Value: z.string().exactOptional(),
      })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    DiscountAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Invoice: z
      .object({
        AccessToken: z.string().exactOptional(),
        Activities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                EstimationId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                EstimationNumber: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceNumber: z.string().exactOptional(),
                Link: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                OrderId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                OrderNumber: z.string().exactOptional(),
                Type: z
                  .enum([
                    'Created',
                    'Draft',
                    'Cloned',
                    'SentViaEmail',
                    'SentViaSms',
                    'SentReminderViaEmail',
                    'SentReminderViaSms',
                    'Opened',
                    'Viewed',
                    'Rejected',
                    'Updated',
                    'Paid',
                    'Unpaid',
                    'Overdue',
                    'NewManualPayment',
                    'NewPaymentWithPaypal',
                    'NewPaymentWithStripe',
                    'NewPaymentWithPayoneer',
                    'SentToAccountant',
                    'DownloadedAsPdf',
                    'MarkAsPaidByTheClient',
                    'OpenedAttachment',
                    'NewPaymentWithSquare',
                    'NewPaymentWithKlikAndPay',
                    'NewPaymentWithRazorpay',
                    'NewPaymentWithWepay',
                    'NewPaymentWithHalkbank',
                    'ChangeStatus',
                    'OrderUpdated',
                    'OrderCreated',
                    'NewPaymentWithTwoCheckout',
                    'NewPaymentWithPaymentWall',
                    'NewPaymentWithBamboraEU',
                    'NewPaymentWithBamboraNA',
                    'Void',
                    'NewPaymentWithNlb',
                    'NewPaymentWithAuthorizeNet',
                    'NewPaymentWithBraintree',
                    'EstimationCreated',
                    'EstimationDraft',
                    'EstimationCloned',
                    'EstimationSentViaEmail',
                    'EstimationOpened',
                    'EstimationViewed',
                    'EstimationAccepted',
                    'EstimationRejected',
                    'EstimationUpdated',
                    'EstimationDownloadedAsPdf',
                    'InvoiceDigitallySigned',
                  ])
                  .exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Link: z.string().exactOptional(),
                ObfuscatedFileName: z.string().exactOptional(),
                OriginalFileName: z.string().exactOptional(),
                Size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                Type: z.enum(['External', 'Uploaded']).exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Duedate: z.iso.datetime({ offset: true }).exactOptional(),
        EnablePartialPayments: z.stringbool().exactOptional(),
        EstimationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        InvoiceCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        IsDigitallySigned: z.stringbool().exactOptional(),
        IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Description: z.string().exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Notes: z.string().exactOptional(),
        Number: z.string().exactOptional(),
        OrderId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        PaymentLinkId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Payments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Invoice: InvoiceSchema.exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                IsAutomatic: z.stringbool().exactOptional(),
                Note: z.string().exactOptional(),
                PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
                ReferenceId: z.string().exactOptional(),
                Type: z
                  .enum([
                    'Other',
                    'Paypal',
                    'Stripe',
                    'Payoneer',
                    'Bank',
                    'Cash',
                    'Cheque',
                    'Ach',
                    'Sepa',
                    'Square',
                    'KlikAndPay',
                    'Razorpay',
                    'Wepay',
                    'Halkbank',
                    'TwoCheckout',
                    'PaymentWall',
                    'BamboraEU',
                    'BamboraNA',
                    'Nlb',
                    'AuthorizeNet',
                    'Braintree',
                  ])
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        PoNumber: z.string().exactOptional(),
        RecurringProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ShouldSendReminders: z.stringbool().exactOptional(),
        Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Terms: z.string().exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            PaymentLinkId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Tax: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Percentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            WorkType: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Title: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    Number: z.string().exactOptional(),
    SubTotalAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    TaxAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    TotalAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    User: z
      .object({
        ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
        Email: z.string().exactOptional(),
        ExternalConnections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                AccessToken: z.string().exactOptional(),
                AccessTokenSecret: z.string().exactOptional(),
                Data: z.string().exactOptional(),
                ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
                ExternalUserId: z.string().exactOptional(),
                ExternalUsername: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Provider: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        HasBeenOnboarded: z.stringbool().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        IsLocked: z.stringbool().exactOptional(),
        IsVerified: z.stringbool().exactOptional(),
        KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
        LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
        Name: z.string().exactOptional(),
        Password: z.string().exactOptional(),
        PasswordSalt: z.string().exactOptional(),
        ReferralPath: z.string().exactOptional(),
        ReferredUsers: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ReferrerKey: z.string().exactOptional(),
        Settings: z
          .object({
            AccountantEmail: z.string().exactOptional(),
            Address: z.string().exactOptional(),
            ApiKey: z.string().exactOptional(),
            ApiSecret: z.string().exactOptional(),
            BackgroundImage: z.string().exactOptional(),
            Bank: z.string().exactOptional(),
            BankAccount: z.string().exactOptional(),
            Cname: z.string().exactOptional(),
            CompanyRegistrationNumber: z.string().exactOptional(),
            Country: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Value: z.string().exactOptional(),
              })
              .exactOptional(),
            CountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Currency: z
              .object({
                Code: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Symbol: z.string().exactOptional(),
                Value: z.string().exactOptional(),
              })
              .exactOptional(),
            CurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CurrencySymbol: z.string().exactOptional(),
            DefaultDateFormat: z.string().exactOptional(),
            DefaultDueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            DoNotTrack: z.stringbool().exactOptional(),
            EnableClientPortal: z.stringbool().exactOptional(),
            EnablePredictiveInvoicing: z.stringbool().exactOptional(),
            EnableRecurringInvoicing: z.stringbool().exactOptional(),
            HasInvoiceLogo: z.stringbool().exactOptional(),
            Iban: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
            InvoiceTemplateColorHex: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
            Profession: z
              .enum([
                'Other',
                'DesignAndCreative',
                'SoftwareDevelopment',
                'ContentWritingAndMarketing',
                'Freelancers',
                'Consultants',
                'Smes',
                'Enterprise',
                'ECommerce',
                'Individual',
              ])
              .exactOptional(),
            ReceiveSmsNotifications: z.stringbool().exactOptional(),
            ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
            StoreCheckoutFields: z
              .enum(['ShowMinimumRequiredFields', 'ShowAllFields'])
              .exactOptional(),
            StoreColorHex: z.string().exactOptional(),
            StoreCurrency: z
              .object({
                Code: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Symbol: z.string().exactOptional(),
                Value: z.string().exactOptional(),
              })
              .exactOptional(),
            StoreCurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            StoreCustomJavaScript: z.string().exactOptional(),
            StoreDescription: z.string().exactOptional(),
            StoreEmail: z.string().exactOptional(),
            StoreLanguage: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                UiCulture: z.string().exactOptional(),
              })
              .exactOptional(),
            StoreLanguageId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            StoreName: z.string().exactOptional(),
            StorePurchaseEmailMessage: z.string().exactOptional(),
            StorePurchaseThankYouMessage: z.string().exactOptional(),
            StoreTextColorHex: z.string().exactOptional(),
            StoreUrl: z.string().exactOptional(),
            SubscribeToProductEmails: z.stringbool().exactOptional(),
            Swift: z.string().exactOptional(),
            Terms: z.string().exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserSignature: z.string().exactOptional(),
            VatNumber: z.string().exactOptional(),
            YearsOfExperience: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
        SubscriptionPlan: z
          .object({
            CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
            CouponCode: z.string().exactOptional(),
            CurrencyCode: z.string().exactOptional(),
            ExternalIdentifier: z.string().exactOptional(),
            Features: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
              )
              .exactOptional(),
            HasDuePayment: z.stringbool().exactOptional(),
            HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Identifier: z.string().exactOptional(),
            IsActive: z.stringbool().exactOptional(),
            IsLifetime: z.stringbool().exactOptional(),
            LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
            MaxClients: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            OnHold: z.stringbool().exactOptional(),
            OrderIdentifier: z.string().exactOptional(),
            Price: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
            SaleId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            Status: z
              .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
              .exactOptional(),
            SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
            TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
            TrialNumberOfDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Version: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Type: z
          .enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'])
          .exactOptional(),
        Username: z.string().exactOptional(),
        VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
        YearsOfExperience: z.enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']).exactOptional(),
      })
      .exactOptional(),
    UserId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  json: PaymentLinkSchema,
  response: z.int32(),
})

export const postApiPaymentlinkNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AccessToken: z.string().exactOptional(),
    Client: z
      .object({
        Address: z.string().exactOptional(),
        ClientCountryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ClientCurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CompanyRegistrationNumber: z.string().exactOptional(),
        DefaultDueDateInDays: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Email: z.string().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Name: z.string().exactOptional(),
        PhoneNumber: z.string().exactOptional(),
        UiLanguageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Vat: z.string().exactOptional(),
      })
      .exactOptional(),
    ClientId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Currency: z
      .object({
        Code: z.string().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Name: z.string().exactOptional(),
        Symbol: z.string().exactOptional(),
        Value: z.string().exactOptional(),
      })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    DiscountAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    Invoice: z
      .object({
        AccessToken: z.string().exactOptional(),
        Activities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                EstimationId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                EstimationNumber: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceNumber: z.string().exactOptional(),
                Link: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                OrderId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                OrderNumber: z.string().exactOptional(),
                Type: z
                  .enum([
                    'Created',
                    'Draft',
                    'Cloned',
                    'SentViaEmail',
                    'SentViaSms',
                    'SentReminderViaEmail',
                    'SentReminderViaSms',
                    'Opened',
                    'Viewed',
                    'Rejected',
                    'Updated',
                    'Paid',
                    'Unpaid',
                    'Overdue',
                    'NewManualPayment',
                    'NewPaymentWithPaypal',
                    'NewPaymentWithStripe',
                    'NewPaymentWithPayoneer',
                    'SentToAccountant',
                    'DownloadedAsPdf',
                    'MarkAsPaidByTheClient',
                    'OpenedAttachment',
                    'NewPaymentWithSquare',
                    'NewPaymentWithKlikAndPay',
                    'NewPaymentWithRazorpay',
                    'NewPaymentWithWepay',
                    'NewPaymentWithHalkbank',
                    'ChangeStatus',
                    'OrderUpdated',
                    'OrderCreated',
                    'NewPaymentWithTwoCheckout',
                    'NewPaymentWithPaymentWall',
                    'NewPaymentWithBamboraEU',
                    'NewPaymentWithBamboraNA',
                    'Void',
                    'NewPaymentWithNlb',
                    'NewPaymentWithAuthorizeNet',
                    'NewPaymentWithBraintree',
                    'EstimationCreated',
                    'EstimationDraft',
                    'EstimationCloned',
                    'EstimationSentViaEmail',
                    'EstimationOpened',
                    'EstimationViewed',
                    'EstimationAccepted',
                    'EstimationRejected',
                    'EstimationUpdated',
                    'EstimationDownloadedAsPdf',
                    'InvoiceDigitallySigned',
                  ])
                  .exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Attachments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Link: z.string().exactOptional(),
                ObfuscatedFileName: z.string().exactOptional(),
                OriginalFileName: z.string().exactOptional(),
                Size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
                Type: z.enum(['External', 'Uploaded']).exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        ClientId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ClonedFromId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        CurrencyId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        DiscountAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Duedate: z.iso.datetime({ offset: true }).exactOptional(),
        EnablePartialPayments: z.stringbool().exactOptional(),
        EstimationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        InvoiceCategoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        IsDigitallySigned: z.stringbool().exactOptional(),
        IssuedOn: z.iso.datetime({ offset: true }).exactOptional(),
        Items: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Cost: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Description: z.string().exactOptional(),
                DiscountAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                DiscountPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Quantity: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                SubTotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TaxId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                TaxPercentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                TotalAmount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                WorkTypeId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        Notes: z.string().exactOptional(),
        Number: z.string().exactOptional(),
        OrderId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        PaymentGateways: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        PaymentLinkId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Payments: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                Amount: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Invoice: InvoiceSchema.exactOptional(),
                InvoiceId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                IsAutomatic: z.stringbool().exactOptional(),
                Note: z.string().exactOptional(),
                PaidOn: z.iso.datetime({ offset: true }).exactOptional(),
                ReferenceId: z.string().exactOptional(),
                Type: z
                  .enum([
                    'Other',
                    'Paypal',
                    'Stripe',
                    'Payoneer',
                    'Bank',
                    'Cash',
                    'Cheque',
                    'Ach',
                    'Sepa',
                    'Square',
                    'KlikAndPay',
                    'Razorpay',
                    'Wepay',
                    'Halkbank',
                    'TwoCheckout',
                    'PaymentWall',
                    'BamboraEU',
                    'BamboraNA',
                    'Nlb',
                    'AuthorizeNet',
                    'Braintree',
                  ])
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        PoNumber: z.string().exactOptional(),
        RecurringProfileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ShouldSendReminders: z.stringbool().exactOptional(),
        Status: z.enum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).exactOptional(),
        SubTotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        TaxAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        Terms: z.string().exactOptional(),
        TotalAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            PaymentLinkId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Quantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Tax: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Percentage: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            WorkType: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Title: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          }),
        ),
      )
      .exactOptional(),
    Number: z.string().exactOptional(),
    SubTotalAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    TaxAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    TotalAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    User: z
      .object({
        ActionNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
        Email: z.string().exactOptional(),
        ExternalConnections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                AccessToken: z.string().exactOptional(),
                AccessTokenSecret: z.string().exactOptional(),
                Data: z.string().exactOptional(),
                ExpiresOn: z.iso.datetime({ offset: true }).exactOptional(),
                ExternalUserId: z.string().exactOptional(),
                ExternalUsername: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Provider: z.string().exactOptional(),
                UserId: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        HasBeenOnboarded: z.stringbool().exactOptional(),
        Id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        IsLocked: z.stringbool().exactOptional(),
        IsVerified: z.stringbool().exactOptional(),
        KnowledgeNotificationsLastReadOn: z.iso.datetime({ offset: true }).exactOptional(),
        LastSeenOn: z.iso.datetime({ offset: true }).exactOptional(),
        Name: z.string().exactOptional(),
        Password: z.string().exactOptional(),
        PasswordSalt: z.string().exactOptional(),
        ReferralPath: z.string().exactOptional(),
        ReferredUsers: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ReferrerKey: z.string().exactOptional(),
        Settings: z
          .object({
            AccountantEmail: z.string().exactOptional(),
            Address: z.string().exactOptional(),
            ApiKey: z.string().exactOptional(),
            ApiSecret: z.string().exactOptional(),
            BackgroundImage: z.string().exactOptional(),
            Bank: z.string().exactOptional(),
            BankAccount: z.string().exactOptional(),
            Cname: z.string().exactOptional(),
            CompanyRegistrationNumber: z.string().exactOptional(),
            Country: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Value: z.string().exactOptional(),
              })
              .exactOptional(),
            CountryId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Currency: z
              .object({
                Code: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Symbol: z.string().exactOptional(),
                Value: z.string().exactOptional(),
              })
              .exactOptional(),
            CurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            CurrencySymbol: z.string().exactOptional(),
            DefaultDateFormat: z.string().exactOptional(),
            DefaultDueDateInDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            DoNotTrack: z.stringbool().exactOptional(),
            EnableClientPortal: z.stringbool().exactOptional(),
            EnablePredictiveInvoicing: z.stringbool().exactOptional(),
            EnableRecurringInvoicing: z.stringbool().exactOptional(),
            HasInvoiceLogo: z.stringbool().exactOptional(),
            Iban: z.string().exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            InvoiceTemplate: z.enum(['Default', 'Template1', 'Template2']).exactOptional(),
            InvoiceTemplateColorHex: z.string().exactOptional(),
            PhoneNumber: z.string().exactOptional(),
            Profession: z
              .enum([
                'Other',
                'DesignAndCreative',
                'SoftwareDevelopment',
                'ContentWritingAndMarketing',
                'Freelancers',
                'Consultants',
                'Smes',
                'Enterprise',
                'ECommerce',
                'Individual',
              ])
              .exactOptional(),
            ReceiveSmsNotifications: z.stringbool().exactOptional(),
            ReferralProgram: z.enum(['Enabled', 'Disabled']).exactOptional(),
            StoreCheckoutFields: z
              .enum(['ShowMinimumRequiredFields', 'ShowAllFields'])
              .exactOptional(),
            StoreColorHex: z.string().exactOptional(),
            StoreCurrency: z
              .object({
                Code: z.string().exactOptional(),
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                Symbol: z.string().exactOptional(),
                Value: z.string().exactOptional(),
              })
              .exactOptional(),
            StoreCurrencyId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            StoreCustomJavaScript: z.string().exactOptional(),
            StoreDescription: z.string().exactOptional(),
            StoreEmail: z.string().exactOptional(),
            StoreLanguage: z
              .object({
                Id: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.int32(),
                  )
                  .exactOptional(),
                Name: z.string().exactOptional(),
                UiCulture: z.string().exactOptional(),
              })
              .exactOptional(),
            StoreLanguageId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            StoreName: z.string().exactOptional(),
            StorePurchaseEmailMessage: z.string().exactOptional(),
            StorePurchaseThankYouMessage: z.string().exactOptional(),
            StoreTextColorHex: z.string().exactOptional(),
            StoreUrl: z.string().exactOptional(),
            SubscribeToProductEmails: z.stringbool().exactOptional(),
            Swift: z.string().exactOptional(),
            Terms: z.string().exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            UserSignature: z.string().exactOptional(),
            VatNumber: z.string().exactOptional(),
            YearsOfExperience: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Status: z.enum(['Normal', 'Fraudlent', 'Locked']).exactOptional(),
        SubscriptionPlan: z
          .object({
            CancellatedOn: z.iso.datetime({ offset: true }).exactOptional(),
            CouponCode: z.string().exactOptional(),
            CurrencyCode: z.string().exactOptional(),
            ExternalIdentifier: z.string().exactOptional(),
            Features: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.enum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
              )
              .exactOptional(),
            HasDuePayment: z.stringbool().exactOptional(),
            HasDuePaymentSince: z.iso.datetime({ offset: true }).exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Identifier: z.string().exactOptional(),
            IsActive: z.stringbool().exactOptional(),
            IsLifetime: z.stringbool().exactOptional(),
            LastPaymentOn: z.iso.datetime({ offset: true }).exactOptional(),
            MaxClients: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Name: z.string().exactOptional(),
            OnHold: z.stringbool().exactOptional(),
            OrderIdentifier: z.string().exactOptional(),
            Price: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .exactOptional(),
            Recurrence: z.enum(['Monthly', 'Yearly']).exactOptional(),
            SaleId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
            Status: z
              .enum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'])
              .exactOptional(),
            SystemCancelationReason: z.enum(['FailToCaptureFee', 'Fraud']).exactOptional(),
            TrialEndsOn: z.iso.datetime({ offset: true }).exactOptional(),
            TrialNumberOfDays: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            TrialStartsOn: z.iso.datetime({ offset: true }).exactOptional(),
            UserId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
            Version: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .exactOptional(),
          })
          .exactOptional(),
        Type: z
          .enum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'])
          .exactOptional(),
        Username: z.string().exactOptional(),
        VerifiedOn: z.iso.datetime({ offset: true }).exactOptional(),
        YearsOfExperience: z.enum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']).exactOptional(),
      })
      .exactOptional(),
    UserId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  json: PaymentLinkSchema,
  response: z.int32(),
})

export const getApiPaymentlinkUriHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: PaymentLinkUriApiModelSchema,
})

export const getApiProductAllHandler = defineHandler({
  query: z.object({
    'queryOptions.page': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'queryOptions.pageSize': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ListResultProductDetailsApiModelSchema,
})

export const postApiProductDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of product to be deleted' })
      .exactOptional(),
  }),
  json: ProductDeleteApiModelSchema,
  response: z.int32(),
})

export const getApiProductDetailsHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: ProductFullDetailsApiModelSchema,
})

export const postApiProductNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AfterPaymentDescription: z
      .string()
      .meta({ description: 'After payment description' })
      .exactOptional(),
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product attachment id' })
              .exactOptional(),
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product attachments' })
      .exactOptional(),
    ButtonCallToAction: z
      .string()
      .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
      .exactOptional(),
    Coupons: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Code: z
              .string()
              .meta({ description: 'Coupon to apply in order to get the discount' })
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount amount' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage' })
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product coupon id' })
              .exactOptional(),
            ValidUntil: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Coupon expiration date' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product coupons' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Foreign key Currency' })
      .exactOptional(),
    Description: z.string().meta({ description: 'Product description' }).exactOptional(),
    Discounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount amount' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage' })
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product discount id' })
              .exactOptional(),
            Name: z.string().meta({ description: 'Name' }).exactOptional(),
            ValidFrom: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Discount start date' })
              .exactOptional(),
            ValidTo: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Discount expiration date' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product discounts' })
      .exactOptional(),
    IsFeatured: z
      .stringbool()
      .meta({ description: 'Indicate that the product is set as featured' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Work item cost' })
              .exactOptional(),
            Description: z.string().meta({ description: 'General description' }).exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product item id' })
              .exactOptional(),
            MinimumQuantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Minimum required quantity in order to buy a work item' })
              .exactOptional(),
            ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Subtotal amount of product' })
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Tax amount' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key Tax id' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Tax percentage' })
              .exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Total amount of product' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key work type id' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product items' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
    PaymentGateways: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProductGatewayApiModelSchema),
      )
      .meta({ description: 'List of enabled payment gateways for this product' })
      .exactOptional(),
    ShippingAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Cost for shipping the product' })
      .exactOptional(),
    ShippingDescription: z
      .string()
      .meta({ description: 'Client instructions for shipping' })
      .exactOptional(),
    Status: z
      .enum(['Active', 'NotAvailable', 'Inactive'])
      .meta({ description: 'Product availability status' })
      .exactOptional(),
    WhatHappensNextDescription: z
      .string()
      .meta({ description: 'What happens next description' })
      .exactOptional(),
  }),
  json: ProductCreateApiModelSchema,
  response: z.int32(),
})

export const postApiProductUpdateHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    AfterPaymentDescription: z
      .string()
      .meta({ description: 'After payment description' })
      .exactOptional(),
    Attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product attachment id' })
              .exactOptional(),
            Link: z.string().meta({ description: 'Link to the file' }).exactOptional(),
            ObfuscatedFileName: z
              .string()
              .meta({ description: 'Hashed file name to avoid url wildguessing' })
              .exactOptional(),
            OriginalFileName: z.string().meta({ description: 'Name of the file' }).exactOptional(),
            Size: z.coerce
              .bigint()
              .pipe(z.int64())
              .meta({ description: 'File size number in bytes' })
              .exactOptional(),
            Type: z
              .enum(['External', 'Uploaded'])
              .meta({ description: 'Type of the link (Attached or external)' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product attachments' })
      .exactOptional(),
    ButtonCallToAction: z
      .string()
      .meta({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' })
      .exactOptional(),
    Coupons: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Code: z
              .string()
              .meta({ description: 'Coupon to apply in order to get the discount' })
              .exactOptional(),
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount amount' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage' })
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product coupon id' })
              .exactOptional(),
            ValidUntil: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Coupon expiration date' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product coupons' })
      .exactOptional(),
    CurrencyId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Foreign key Currency' })
      .exactOptional(),
    Description: z.string().meta({ description: 'Product description' }).exactOptional(),
    Discounts: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            DiscountAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount amount' })
              .exactOptional(),
            DiscountPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Discount percentage' })
              .exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product discount id' })
              .exactOptional(),
            Name: z.string().meta({ description: 'Name' }).exactOptional(),
            ValidFrom: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Discount start date' })
              .exactOptional(),
            ValidTo: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Discount expiration date' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product discounts' })
      .exactOptional(),
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Product id' })
      .exactOptional(),
    IsFeatured: z
      .stringbool()
      .meta({ description: 'Indicate that the product is set as featured' })
      .exactOptional(),
    Items: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.object({
            Cost: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Work item cost' })
              .exactOptional(),
            Description: z.string().meta({ description: 'General description' }).exactOptional(),
            Id: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Product item id' })
              .exactOptional(),
            MinimumQuantity: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Minimum required quantity in order to buy a work item' })
              .exactOptional(),
            ReferenceId: z.string().meta({ description: 'Product SKU' }).exactOptional(),
            SubTotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Subtotal amount of product' })
              .exactOptional(),
            TaxAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Tax amount' })
              .exactOptional(),
            TaxId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key Tax id' })
              .exactOptional(),
            TaxPercentage: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Tax percentage' })
              .exactOptional(),
            TotalAmount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({ description: 'Total amount of product' })
              .exactOptional(),
            WorkTypeId: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .meta({ description: 'Foreign key work type id' })
              .exactOptional(),
          }),
        ),
      )
      .meta({ description: 'List of product items' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Product alias' }).exactOptional(),
    PaymentGateways: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProductGatewayApiModelSchema),
      )
      .meta({ description: 'List of enabled payment gateways for this product' })
      .exactOptional(),
    ShippingAmount: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Cost for shipping the product' })
      .exactOptional(),
    ShippingDescription: z
      .string()
      .meta({ description: 'Client instructions for shipping' })
      .exactOptional(),
    Status: z
      .enum(['Active', 'NotAvailable', 'Inactive'])
      .meta({ description: 'Product availability status' })
      .exactOptional(),
    WhatHappensNextDescription: z
      .string()
      .meta({ description: 'What happens next description' })
      .exactOptional(),
  }),
  json: ProductUpdateApiModelSchema,
})

export const getApiTaxAllHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(TaxDetailsApiModelSchema),
})

export const postApiTaxDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of tax to be deleted' })
      .exactOptional(),
  }),
  json: TaxDeleteApiModelSchema,
  response: z.int32(),
})

export const postApiTaxNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
    Percentage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Task percentage. Ex: 18%' })
      .exactOptional(),
  }),
  json: TaxCreateApiModelSchema,
  response: z.int32(),
})

export const postApiTaxUpdateHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Entity id' })
      .exactOptional(),
    Name: z.string().meta({ description: 'Name of the task' }).exactOptional(),
    Percentage: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Task percentage. Ex: 18%' })
      .exactOptional(),
  }),
  json: TaxUpdateApiModelSchema,
})

export const getApiWorktypeAllHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(WorkTypeDetailsApiModelSchema),
})

export const postApiWorktypeDeleteHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Id of work type to be deleted' })
      .exactOptional(),
  }),
  json: WorkTypeDeleteApiModelSchema,
  response: z.int32(),
})

export const getApiWorktypeDetailsHandler = defineHandler({
  query: z.object({
    workTypeId: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: WorkTypeDetailsApiModelSchema,
})

export const postApiWorktypeNewHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: WorkTypeCreateApiModelSchema,
  json: WorkTypeCreateApiModelSchema,
  response: z.int32(),
})

export const getApiWorktypeSearchHandler = defineHandler({
  query: z.object({
    'queryOptions.query': z.string().exactOptional(),
    'queryOptions.orderBy': z.string().exactOptional(),
    'queryOptions.order': z.enum(['None', 'Asc', 'Desc']).exactOptional(),
    'queryOptions.page': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'queryOptions.pageSize': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  response: z.array(WorkTypeDetailsApiModelSchema),
})

export const postApiWorktypeUpdateHandler = defineHandler({
  header: z.object({
    'x-auth-key': z.string().default('[authentication key]'),
    'x-auth-secret': z.string().default('[authentication secret]'),
  }),
  form: z.object({
    Id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Entity id' })
      .exactOptional(),
    Title: z
      .string()
      .meta({
        description: 'Indicates the title of of the work type (Logo design, development...)',
      })
      .exactOptional(),
  }),
  json: WorkTypeUpdateApiModelSchema,
})
