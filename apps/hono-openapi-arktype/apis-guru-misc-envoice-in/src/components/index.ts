import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActivitySchema = type({
  'EstimationId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'EstimationNumber?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceNumber?': 'string',
  'Link?': 'string',
  'Message?': 'string',
  'OrderId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'OrderNumber?': 'string',
  'Type?': type.enumerated(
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
  ),
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Activity' })

export type Activity = typeof ActivitySchema.infer

export const ClientSchema = type({
  'Address?': 'string',
  'ClientCountryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ClientCurrencyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CompanyRegistrationNumber?': 'string',
  'DefaultDueDateInDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Email?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'PhoneNumber?': 'string',
  'UiLanguageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Vat?': 'string',
}).configure({ ref: 'Client' })

export type Client = typeof ClientSchema.infer

export const AdditionalClientEmailSchema = type({
  'Client?': ClientSchema,
  'ClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Email?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'AdditionalClientEmail' })

export type AdditionalClientEmail = typeof AdditionalClientEmailSchema.infer

export const AdditionalClientEmailApiModelSchema = type({
  'Email?': type('string').describe('CC'),
}).configure({ ref: 'AdditionalClientEmailApiModel' })

export type AdditionalClientEmailApiModel = typeof AdditionalClientEmailApiModelSchema.infer

export const ChangeOrderStatusApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Order Id'),
  'Reason?': type('string').describe('Reason for status change'),
  'Status?': type(
    "'PendingPayment' | 'Processing' | 'Shipped' | 'Completed' | 'OnHold' | 'Cancelled' | 'Refunded' | 'Failed'",
  ).describe('New status of the order'),
}).configure({ ref: 'ChangeOrderStatusApiModel' })

export type ChangeOrderStatusApiModel = typeof ChangeOrderStatusApiModelSchema.infer

export const ChangeStatusApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Invoice Id',
  ),
  'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
    'New status of the invoice',
  ),
}).configure({ ref: 'ChangeStatusApiModel' })

export type ChangeStatusApiModel = typeof ChangeStatusApiModelSchema.infer

export const ClientCreateApiModelSchema = type({
  'AdditionalEmails?': type(AdditionalClientEmailApiModelSchema)
    .array()
    .describe('Client additional emails contact for CC'),
  'Address?': type('string').describe('Client business address'),
  'ClientCountryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates the country where the clients is from',
  ),
  'ClientCurrencyId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the default system currency used by the user for the client'),
  'CompanyRegistrationNumber?': type('string').describe("Client's Company Registration Number"),
  'DefaultDueDateInDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Client custom payment terms'),
  'Email?': type('string').describe('Client email'),
  'Name?': type('string').describe('Name of the client'),
  'PhoneNumber?': type('string').describe('Client phone numer'),
  'UiLanguageId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hold a value of the language in which the invoice will be sent',
  ),
  'Vat?': type('string').describe("Client's VAT number"),
}).configure({ ref: 'ClientCreateApiModel' })

export type ClientCreateApiModel = typeof ClientCreateApiModelSchema.infer

export const ClientDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of client to be deleted',
  ),
}).configure({ ref: 'ClientDeleteApiModel' })

export type ClientDeleteApiModel = typeof ClientDeleteApiModelSchema.infer

export const ClientDetailsApiModelSchema = type({
  'AdditionalEmails?': type(AdditionalClientEmailApiModelSchema)
    .array()
    .describe('Client additional emails contact for CC'),
  'Address?': type('string').describe('Client business address'),
  'ClientCountryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates the country where the clients is from',
  ),
  'ClientCurrencyId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the default system currency used by the user for the client'),
  'CompanyRegistrationNumber?': type('string').describe("Client's Company Registration Number"),
  'CreatedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of creation'),
  'DefaultDueDateInDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Client custom payment terms'),
  'Email?': type('string').describe('Client email'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the client'),
  'PhoneNumber?': type('string').describe('Client phone numer'),
  'UiLanguageId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hold a value of the language in which the invoice will be sent',
  ),
  'Vat?': type('string').describe("Client's VAT number"),
}).configure({ ref: 'ClientDetailsApiModel' })

export type ClientDetailsApiModel = typeof ClientDetailsApiModelSchema.infer

export const ClientUpdateApiModelSchema = type({
  'AdditionalEmails?': type(AdditionalClientEmailApiModelSchema)
    .array()
    .describe('Client additional emails contact for CC'),
  'Address?': type('string').describe('Client business address'),
  'ClientCountryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicates the country where the clients is from',
  ),
  'ClientCurrencyId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Indicates the default system currency used by the user for the client'),
  'CompanyRegistrationNumber?': type('string').describe("Client's Company Registration Number"),
  'DefaultDueDateInDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Client custom payment terms'),
  'Email?': type('string').describe('Client email'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the client'),
  'PhoneNumber?': type('string').describe('Client phone numer'),
  'UiLanguageId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Hold a value of the language in which the invoice will be sent',
  ),
  'Vat?': type('string').describe("Client's VAT number"),
}).configure({ ref: 'ClientUpdateApiModel' })

export type ClientUpdateApiModel = typeof ClientUpdateApiModelSchema.infer

export const CountrySchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'Value?': 'string',
}).configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const CountryDetailsApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the country'),
  'Value?': type('string').describe('Country short code'),
}).configure({ ref: 'CountryDetailsApiModel' })

export type CountryDetailsApiModel = typeof CountryDetailsApiModelSchema.infer

export const CurrencySchema = type({
  'Code?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'Symbol?': 'string',
  'Value?': 'string',
}).configure({ ref: 'Currency' })

export type Currency = typeof CurrencySchema.infer

export const CurrencyApiModelSchema = type({
  'Name?': type('string').describe('Name of the currency'),
  'Value?': type('string').describe('Currency short code'),
}).configure({ ref: 'CurrencyApiModel' })

export type CurrencyApiModel = typeof CurrencyApiModelSchema.infer

export const CurrencyDetailsApiModelSchema = type({
  'Code?': type('string').describe('Currency short numeric code'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the country'),
  'Symbol?': type('string').describe('Currency symbol'),
  'Value?': type('string').describe('Currency short alpha code'),
}).configure({ ref: 'CurrencyDetailsApiModel' })

export type CurrencyDetailsApiModel = typeof CurrencyDetailsApiModelSchema.infer

export const EstimationActivityApiModelSchema = type({
  'EstimationNumber?': type('string').describe(
    'Indicates to which estimation this activity refers to',
  ),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of estimation activity',
  ),
  'Link?': type('string').describe(
    'Url which point out to a certain activity action. Ex: Click to view the payment',
  ),
  'Message?': type('string').describe('Message associated with the activity'),
  'Type?': type
    .enumerated(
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
    )
    .describe('Type of the activity'),
}).configure({ ref: 'EstimationActivityApiModel' })

export type EstimationActivityApiModel = typeof EstimationActivityApiModelSchema.infer

export const EstimationAttachmentApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of estimation attachment',
  ),
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'EstimationAttachmentApiModel' })

export type EstimationAttachmentApiModel = typeof EstimationAttachmentApiModelSchema.infer

export const EstimationChangeStatusApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Estimation Id',
  ),
  'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe('New status of the estimation'),
}).configure({ ref: 'EstimationChangeStatusApiModel' })

export type EstimationChangeStatusApiModel = typeof EstimationChangeStatusApiModelSchema.infer

export const EstimationCreateAttachmentApiModelSchema = type({
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'EstimationCreateAttachmentApiModel' })

export type EstimationCreateAttachmentApiModel =
  typeof EstimationCreateAttachmentApiModelSchema.infer

export const EstimationCreateItemApiModelSchema = type({
  'Cost?': type('number').describe('Amount per unit'),
  'Description?': type('string').describe('Additional description attached to the estimation item'),
  'DiscountPercentage?': type('number').describe('Discount percentage for the overall amount'),
  'Quantity?': type('number').describe('Quantity in total used for the work type'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tax applied on the item',
  ),
  'TaxPercentage?': type('number').describe('Task percentage. Ex: 18%'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Work type (Name of the service)',
  ),
}).configure({ ref: 'EstimationCreateItemApiModel' })

export type EstimationCreateItemApiModel = typeof EstimationCreateItemApiModelSchema.infer

export const EstimationGatewayApiModelSchema = type({
  'Name?': type('string').describe('Name of the payment gateway'),
}).configure({ ref: 'EstimationGatewayApiModel' })

export type EstimationGatewayApiModel = typeof EstimationGatewayApiModelSchema.infer

export const EstimationCreateApiModelSchema = type({
  'Attachments?': type(EstimationCreateAttachmentApiModelSchema)
    .array()
    .describe('List of estimation attachments'),
  'ClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The client to whom this estimation is assigned',
  ),
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which estimation this estimation has been cloned from',
  ),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the currency for the estimation amounts',
  ),
  'ExpiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation will be proclamed as due'),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation was issued'),
  'Items?': type(EstimationCreateItemApiModelSchema).array().describe('List of estimation items'),
  'Notes?': type('string').describe('Internal note regarding the estimation'),
  'Number?': type('string').describe('Unique estimation number'),
  'PaymentGateways?': type(EstimationGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this estimation'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
    'Indicate the status of the estimation (paid/unpaid/overdue)',
  ),
  'Terms?': type('string').describe('Terms of agreement'),
}).configure({ ref: 'EstimationCreateApiModel' })

export type EstimationCreateApiModel = typeof EstimationCreateApiModelSchema.infer

export const EstimationDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of estimation to be deleted',
  ),
}).configure({ ref: 'EstimationDeleteApiModel' })

export type EstimationDeleteApiModel = typeof EstimationDeleteApiModelSchema.infer

export const EstimationDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe(
    'Security access token used for accessing the estimation anonymously',
  ),
  'Client?': ClientDetailsApiModelSchema,
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which estimation this estimation has been cloned from',
  ),
  'Currency?': CurrencyDetailsApiModelSchema,
  'DiscountAmount?': type('number').describe('Amount that goes as a discount'),
  'ExpiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation will be proclamed as due'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Estimation id',
  ),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation was issued'),
  'Notes?': type('string').describe('Internal note regarding the estimation'),
  'Number?': type('string').describe('Unique estimation number'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
    'Indicate the status of the estimation (paid/unpaid/overdue)',
  ),
  'SubTotalAmount?': type('number').describe('Total amount of the estimation without tax'),
  'TaxAmount?': type('number').describe('Amount that goes to the tax'),
  'Terms?': type('string').describe('Terms of agreement'),
  'TotalAmount?': type('number').describe('Total amount of the estimation with tax'),
}).configure({ ref: 'EstimationDetailsApiModel' })

export type EstimationDetailsApiModel = typeof EstimationDetailsApiModelSchema.infer

export const EstimationItemApiModelSchema = type({
  'Cost?': type('number').describe('Amount per unit'),
  'Description?': type('string').describe('Additional description attached to the estimation item'),
  'DiscountAmount?': type('number').describe('Amount that goes as a discount'),
  'DiscountPercentage?': type('number').describe('Discount percentage for the overall amount'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of estimation item',
  ),
  'Quantity?': type('number').describe('Quantity in total used for the work type'),
  'SubTotalAmount?': type('number').describe(
    'Sub-Total amount of the estimation item (Amount without tax)',
  ),
  'TaxAmount?': type('number').describe('Amount that goes to the tax'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tax applied on the item',
  ),
  'TaxPercentage?': type('number').describe('Task percentage. Ex: 18%'),
  'TotalAmount?': type('number').describe('Total amount of the estimation item'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Work type (Name of the service)',
  ),
}).configure({ ref: 'EstimationItemApiModel' })

export type EstimationItemApiModel = typeof EstimationItemApiModelSchema.infer

export const EstimationFullDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe(
    'Security access token used for accessing the estimation anonymously',
  ),
  'Activities?': type(EstimationActivityApiModelSchema)
    .array()
    .describe('List of estimation activities. estimation audit log'),
  'Attachments?': type(EstimationAttachmentApiModelSchema)
    .array()
    .describe('List of estimation attachments'),
  'Client?': ClientDetailsApiModelSchema,
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which estimation this estimation has been cloned from',
  ),
  'Currency?': CurrencyDetailsApiModelSchema,
  'DiscountAmount?': type('number').describe('Amount that goes as a discount'),
  'ExpiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation will be proclamed as due'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Estimation id',
  ),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation was issued'),
  'Items?': type(EstimationItemApiModelSchema).array().describe('List of estimation items'),
  'Notes?': type('string').describe('Internal note regarding the estimation'),
  'Number?': type('string').describe('Unique estimation number'),
  'PaymentGateways?': type(EstimationGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this estimation'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
    'Indicate the status of the estimation (paid/unpaid/overdue)',
  ),
  'SubTotalAmount?': type('number').describe('Total amount of the estimation without tax'),
  'TaxAmount?': type('number').describe('Amount that goes to the tax'),
  'Terms?': type('string').describe('Terms of agreement'),
  'TotalAmount?': type('number').describe('Total amount of the estimation with tax'),
}).configure({ ref: 'EstimationFullDetailsApiModel' })

export type EstimationFullDetailsApiModel = typeof EstimationFullDetailsApiModelSchema.infer

export const EstimationUpdateAttachmentApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of estimation attachment',
  ),
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'EstimationUpdateAttachmentApiModel' })

export type EstimationUpdateAttachmentApiModel =
  typeof EstimationUpdateAttachmentApiModelSchema.infer

export const EstimationUpdateItemApiModelSchema = type({
  'Cost?': type('number').describe('Amount per unit'),
  'Description?': type('string').describe('Additional description attached to the estimation item'),
  'DiscountPercentage?': type('number').describe('Discount percentage for the overall amount'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of estimation item',
  ),
  'Quantity?': type('number').describe('Quantity in total used for the work type'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tax applied on the item',
  ),
  'TaxPercentage?': type('number').describe('Task percentage. Ex: 18%'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Work type (Name of the service)',
  ),
}).configure({ ref: 'EstimationUpdateItemApiModel' })

export type EstimationUpdateItemApiModel = typeof EstimationUpdateItemApiModelSchema.infer

export const EstimationUpdateApiModelSchema = type({
  'Attachments?': type(EstimationUpdateAttachmentApiModelSchema)
    .array()
    .describe('List of estimation attachments'),
  'ClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The client to whom this estimation is assigned',
  ),
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which estimation this estimation has been cloned from',
  ),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the currency for the estimation amounts',
  ),
  'ExpiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation will be proclamed as due'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'estimation id',
  ),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the estimation was issued'),
  'Items?': type(EstimationUpdateItemApiModelSchema).array().describe('List of estimation items'),
  'Notes?': type('string').describe('Internal note regarding the estimation'),
  'Number?': type('string').describe('Unique estimation number'),
  'PaymentGateways?': type(EstimationGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this estimation'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'Status?': type("'Draft' | 'Accepted' | 'Rejected'").describe(
    'Indicate the status of the estimation (paid/unpaid/overdue)',
  ),
  'Terms?': type('string').describe('Terms of agreement'),
}).configure({ ref: 'EstimationUpdateApiModel' })

export type EstimationUpdateApiModel = typeof EstimationUpdateApiModelSchema.infer

export const EstimationUriApiModelSchema = type({
  'Link?': type('string').describe('Unique link to the estimation'),
}).configure({ ref: 'EstimationUriApiModel' })

export type EstimationUriApiModel = typeof EstimationUriApiModelSchema.infer

export const ExternalConnectionSchema = type({
  'AccessToken?': 'string',
  'AccessTokenSecret?': 'string',
  'Data?': 'string',
  'ExpiresOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'ExternalUserId?': 'string',
  'ExternalUsername?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Provider?': 'string',
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ExternalConnection' })

export type ExternalConnection = typeof ExternalConnectionSchema.infer

export const IErrorInfoSchema = type({
  'Code?': 'string',
  'FaultMessage?': 'string',
  'Group?': 'string',
  'UserVisibleMessage?': 'string',
}).configure({ ref: 'IErrorInfo' })

export type IErrorInfo = typeof IErrorInfoSchema.infer

export const InvoiceAttachmentSchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Link?': 'string',
  'ObfuscatedFileName?': 'string',
  'OriginalFileName?': 'string',
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Type?': "'External' | 'Uploaded'",
}).configure({ ref: 'InvoiceAttachment' })

export type InvoiceAttachment = typeof InvoiceAttachmentSchema.infer

export const InvoiceItemSchema = type({
  'Cost?': 'number',
  'Description?': 'string',
  'DiscountAmount?': 'number',
  'DiscountPercentage?': 'number',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Quantity?': 'number',
  'SubTotalAmount?': 'number',
  'TaxAmount?': 'number',
  'TaxId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TaxPercentage?': 'number',
  'TotalAmount?': 'number',
  'WorkTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'InvoiceItem' })

export type InvoiceItem = typeof InvoiceItemSchema.infer

export const PaymentGatewayForInvoiceSchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
}).configure({ ref: 'PaymentGatewayForInvoice' })

export type PaymentGatewayForInvoice = typeof PaymentGatewayForInvoiceSchema.infer

export const InvoiceSchema = scope({
  ActivitySchema: ActivitySchema,
  InvoiceAttachmentSchema: InvoiceAttachmentSchema,
  InvoiceItemSchema: InvoiceItemSchema,
  PaymentGatewayForInvoiceSchema: PaymentGatewayForInvoiceSchema,
  PaymentSchema: {
    'Amount?': 'number',
    'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Invoice?': 'InvoiceSchema',
    'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'IsAutomatic?': 'boolean',
    'Note?': 'string',
    'PaidOn?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'ReferenceId?': 'string',
    'Type?': type.enumerated(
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
    ),
  },
  InvoiceSchema: {
    'AccessToken?': 'string',
    'Activities?': 'ActivitySchema[]',
    'Attachments?': 'InvoiceAttachmentSchema[]',
    'ClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ClonedFromId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'CurrencyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'DiscountAmount?': 'number',
    'Duedate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'EnablePartialPayments?': 'boolean',
    'EstimationId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'InvoiceCategoryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'IsDigitallySigned?': 'boolean',
    'IssuedOn?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'Items?': 'InvoiceItemSchema[]',
    'Notes?': 'string',
    'Number?': 'string',
    'OrderId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'PaymentGateways?': 'PaymentGatewayForInvoiceSchema[]',
    'PaymentLinkId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Payments?': 'PaymentSchema[]',
    'PoNumber?': 'string',
    'RecurringProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ShouldSendReminders?': 'boolean',
    'Status?': "'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'",
    'SubTotalAmount?': 'number',
    'TaxAmount?': 'number',
    'Terms?': 'string',
    'TotalAmount?': 'number',
    'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  },
})
  .export()
  .InvoiceSchema.configure({ ref: 'Invoice' })

export type Invoice = typeof InvoiceSchema.infer

export const PaymentSchema = scope({
  ActivitySchema: ActivitySchema,
  InvoiceAttachmentSchema: InvoiceAttachmentSchema,
  InvoiceItemSchema: InvoiceItemSchema,
  PaymentGatewayForInvoiceSchema: PaymentGatewayForInvoiceSchema,
  PaymentSchema: {
    'Amount?': 'number',
    'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Invoice?': 'InvoiceSchema',
    'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'IsAutomatic?': 'boolean',
    'Note?': 'string',
    'PaidOn?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'ReferenceId?': 'string',
    'Type?': type.enumerated(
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
    ),
  },
  InvoiceSchema: {
    'AccessToken?': 'string',
    'Activities?': 'ActivitySchema[]',
    'Attachments?': 'InvoiceAttachmentSchema[]',
    'ClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ClonedFromId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'CurrencyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'DiscountAmount?': 'number',
    'Duedate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'EnablePartialPayments?': 'boolean',
    'EstimationId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'InvoiceCategoryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'IsDigitallySigned?': 'boolean',
    'IssuedOn?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'Items?': 'InvoiceItemSchema[]',
    'Notes?': 'string',
    'Number?': 'string',
    'OrderId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'PaymentGateways?': 'PaymentGatewayForInvoiceSchema[]',
    'PaymentLinkId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Payments?': 'PaymentSchema[]',
    'PoNumber?': 'string',
    'RecurringProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ShouldSendReminders?': 'boolean',
    'Status?': "'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'",
    'SubTotalAmount?': 'number',
    'TaxAmount?': 'number',
    'Terms?': 'string',
    'TotalAmount?': 'number',
    'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  },
})
  .export()
  .PaymentSchema.configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const InvoiceActivityApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice activity',
  ),
  'InvoiceNumber?': type('string').describe('Indicates to which invoice this activity refers to'),
  'Link?': type('string').describe(
    'Url which point out to a certain activity action. Ex: Click to view the payment',
  ),
  'Message?': type('string').describe('Message associated with the activity'),
  'Type?': type
    .enumerated(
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
    )
    .describe('Type of the activity'),
}).configure({ ref: 'InvoiceActivityApiModel' })

export type InvoiceActivityApiModel = typeof InvoiceActivityApiModelSchema.infer

export const InvoiceAttachmentApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice attachment',
  ),
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'InvoiceAttachmentApiModel' })

export type InvoiceAttachmentApiModel = typeof InvoiceAttachmentApiModelSchema.infer

export const InvoiceCategoryApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Category name'),
}).configure({ ref: 'InvoiceCategoryApiModel' })

export type InvoiceCategoryApiModel = typeof InvoiceCategoryApiModelSchema.infer

export const InvoiceCategoryCreateApiModelSchema = type({
  'Name?': type('string').describe('Category name'),
}).configure({ ref: 'InvoiceCategoryCreateApiModel' })

export type InvoiceCategoryCreateApiModel = typeof InvoiceCategoryCreateApiModelSchema.infer

export const InvoiceCategoryDeleteApiModelSchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'InvoiceCategoryDeleteApiModel' })

export type InvoiceCategoryDeleteApiModel = typeof InvoiceCategoryDeleteApiModelSchema.infer

export const InvoiceCategoryUpdateApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Category name'),
}).configure({ ref: 'InvoiceCategoryUpdateApiModel' })

export type InvoiceCategoryUpdateApiModel = typeof InvoiceCategoryUpdateApiModelSchema.infer

export const InvoiceCreateAttachmentApiModelSchema = type({
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'InvoiceCreateAttachmentApiModel' })

export type InvoiceCreateAttachmentApiModel = typeof InvoiceCreateAttachmentApiModelSchema.infer

export const InvoiceCreateItemApiModelSchema = type({
  'Cost?': type('number').describe('Amount per unit'),
  'Description?': type('string').describe('Additional description attached to the invoice item'),
  'DiscountPercentage?': type('number').describe('Discount percentage for the overall amount'),
  'Quantity?': type('number').describe('Quantity in total used for the work type'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tax applied on the item',
  ),
  'TaxPercentage?': type('number').describe('Task percentage. Ex: 18%'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Work type (Name of the service)',
  ),
}).configure({ ref: 'InvoiceCreateItemApiModel' })

export type InvoiceCreateItemApiModel = typeof InvoiceCreateItemApiModelSchema.infer

export const InvoiceGatewayApiModelSchema = type({
  'Name?': type('string').describe('Name of the payment gateway'),
}).configure({ ref: 'InvoiceGatewayApiModel' })

export type InvoiceGatewayApiModel = typeof InvoiceGatewayApiModelSchema.infer

export const InvoiceRecurringApiModelSchema = type({
  'DayOfMonth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Day of month when the recurrance should happen',
  ),
  'DayOfWeek?': type(
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  ).describe('Day when the recurrance should happen'),
  'DueDateInDays?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of days for the client to pay the invoice after issuing it',
  ),
  'EndOfRecurrance?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indcate the date when the recurrance should stop'),
  'Month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month when the recurrance should happen',
  ),
  'RecurrancePattern?': type("'Daily' | 'Weekly' | 'Monthly' | 'Yearly'").describe(
    'How often the recurrance occurs',
  ),
  'RecurranceValue?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
  ),
  'StartOfRecurrance?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indcate the date when the recurrance has started'),
  'Status?': type("'Pending' | 'Active' | 'Cancelled' | 'Finished'").describe(
    'The status of the recurrance',
  ),
  'Title?': type('string').describe(
    'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
  ),
})
  .describe('Definition of invoice recurring profile')
  .configure({ ref: 'InvoiceRecurringApiModel' })

export type InvoiceRecurringApiModel = typeof InvoiceRecurringApiModelSchema.infer

export const InvoiceCreateApiModelSchema = type({
  'Attachments?': type(InvoiceCreateAttachmentApiModelSchema)
    .array()
    .describe('List of invoice attachments'),
  'ClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The client to whom this invoice is assigned',
  ),
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which invoice this invoice has been cloned from',
  ),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the currency for the invoice amounts',
  ),
  'Duedate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice will be proclamed as due'),
  'InvoiceCategoryId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the invoice category'),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice was issued'),
  'Items?': type(InvoiceCreateItemApiModelSchema).array().describe('List of invoice items'),
  'Notes?': type('string').describe('Internal note regarding the invoice'),
  'Number?': type('string').describe('Unique invoice number'),
  'PaymentGateways?': type(InvoiceGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this invoice'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'RecurringProfile?': InvoiceRecurringApiModelSchema,
  'RecurringProfileId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the recurring profile'),
  'ShouldSendReminders?': type('boolean').describe('Should send email reminders to client?'),
  'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
    'Indicate the status of the invoice (paid/unpaid/overdue)',
  ),
  'Terms?': type('string').describe('Terms of agreement'),
}).configure({ ref: 'InvoiceCreateApiModel' })

export type InvoiceCreateApiModel = typeof InvoiceCreateApiModelSchema.infer

export const InvoiceDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice to be deleted',
  ),
}).configure({ ref: 'InvoiceDeleteApiModel' })

export type InvoiceDeleteApiModel = typeof InvoiceDeleteApiModelSchema.infer

export const InvoiceDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe(
    'Security access token used for accessing the invoice anonymously',
  ),
  'Client?': ClientDetailsApiModelSchema,
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which invoice this invoice has been cloned from',
  ),
  'Currency?': CurrencyDetailsApiModelSchema,
  'DiscountAmount?': type('number').describe('Amount that goes as a discount'),
  'Duedate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice will be proclamed as due'),
  'EnablePartialPayments?': type('boolean').describe(
    'Indicate that the invoice allows the user to pay the invoice partially',
  ),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Invoice id',
  ),
  'InvoiceCategoryId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the invoice category'),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice was issued'),
  'Notes?': type('string').describe('Internal note regarding the invoice'),
  'Number?': type('string').describe('Unique invoice number'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'RecurringProfile?': InvoiceRecurringApiModelSchema,
  'RecurringProfileId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the recurring profile'),
  'ShouldSendReminders?': type('boolean').describe('Should send email reminders to client?'),
  'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
    'Indicate the status of the invoice (paid/unpaid/overdue)',
  ),
  'SubTotalAmount?': type('number').describe('Total amount of the invoice without tax'),
  'TaxAmount?': type('number').describe('Amount that goes to the tax'),
  'Terms?': type('string').describe('Terms of agreement'),
  'TotalAmount?': type('number').describe('Total amount of the invoice with tax'),
}).configure({ ref: 'InvoiceDetailsApiModel' })

export type InvoiceDetailsApiModel = typeof InvoiceDetailsApiModelSchema.infer

export const InvoiceItemApiModelSchema = type({
  'Cost?': type('number').describe('Amount per unit'),
  'Description?': type('string').describe('Additional description attached to the invoice item'),
  'DiscountAmount?': type('number').describe('Amount that goes as a discount'),
  'DiscountPercentage?': type('number').describe('Discount percentage for the overall amount'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice item',
  ),
  'Quantity?': type('number').describe('Quantity in total used for the work type'),
  'SubTotalAmount?': type('number').describe(
    'Sub-Total amount of the invoice item (Amount without tax)',
  ),
  'TaxAmount?': type('number').describe('Amount that goes to the tax'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tax applied on the item',
  ),
  'TaxPercentage?': type('number').describe('Task percentage. Ex: 18%'),
  'TotalAmount?': type('number').describe('Total amount of the invoice item'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Work type (Name of the service)',
  ),
}).configure({ ref: 'InvoiceItemApiModel' })

export type InvoiceItemApiModel = typeof InvoiceItemApiModelSchema.infer

export const InvoicePaymentApiModelSchema = type({
  'Amount?': type('number').describe('Total amount of the payment'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice payment',
  ),
  'IsAutomatic?': type('boolean').describe('Indicate if the payment is automatic or manual'),
  'Note?': type('string').describe('Internal payment note'),
  'PaidOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the payment was done by the client'),
  'ReferenceId?': type('string').describe('Id of the payment'),
  'Type?': type
    .enumerated(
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
    )
    .describe('Type of payment'),
}).configure({ ref: 'InvoicePaymentApiModel' })

export type InvoicePaymentApiModel = typeof InvoicePaymentApiModelSchema.infer

export const InvoiceFullDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe(
    'Security access token used for accessing the invoice anonymously',
  ),
  'Activities?': type(InvoiceActivityApiModelSchema)
    .array()
    .describe('List of invoice activities. Invoice audit log'),
  'Attachments?': type(InvoiceAttachmentApiModelSchema)
    .array()
    .describe('List of invoice attachments'),
  'Client?': ClientDetailsApiModelSchema,
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which invoice this invoice has been cloned from',
  ),
  'Currency?': CurrencyDetailsApiModelSchema,
  'DiscountAmount?': type('number').describe('Amount that goes as a discount'),
  'Duedate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice will be proclamed as due'),
  'EnablePartialPayments?': type('boolean').describe(
    'Indicate that the invoice allows the user to pay the invoice partially',
  ),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Invoice id',
  ),
  'InvoiceCategoryId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the invoice category'),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice was issued'),
  'Items?': type(InvoiceItemApiModelSchema).array().describe('List of invoice items'),
  'Notes?': type('string').describe('Internal note regarding the invoice'),
  'Number?': type('string').describe('Unique invoice number'),
  'PaymentGateways?': type(InvoiceGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this invoice'),
  'Payments?': type(InvoicePaymentApiModelSchema).array().describe('List of invoice payments'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'RecurringProfile?': InvoiceRecurringApiModelSchema,
  'RecurringProfileId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the recurring profile'),
  'ShouldSendReminders?': type('boolean').describe('Should send email reminders to client?'),
  'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
    'Indicate the status of the invoice (paid/unpaid/overdue)',
  ),
  'SubTotalAmount?': type('number').describe('Total amount of the invoice without tax'),
  'TaxAmount?': type('number').describe('Amount that goes to the tax'),
  'Terms?': type('string').describe('Terms of agreement'),
  'TotalAmount?': type('number').describe('Total amount of the invoice with tax'),
}).configure({ ref: 'InvoiceFullDetailsApiModel' })

export type InvoiceFullDetailsApiModel = typeof InvoiceFullDetailsApiModelSchema.infer

export const InvoiceMessageSchema = type({
  'AttachPdf?': 'boolean',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Message?': 'string',
  'SendToSelf?': 'boolean',
  'Subject?': 'string',
  'Type?': "'SendInvoice' | 'SendInvoiceReminder'",
}).configure({ ref: 'InvoiceMessage' })

export type InvoiceMessage = typeof InvoiceMessageSchema.infer

export const InvoiceUpdateAttachmentApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice attachment',
  ),
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'InvoiceUpdateAttachmentApiModel' })

export type InvoiceUpdateAttachmentApiModel = typeof InvoiceUpdateAttachmentApiModelSchema.infer

export const InvoiceUpdateItemApiModelSchema = type({
  'Cost?': type('number').describe('Amount per unit'),
  'Description?': type('string').describe('Additional description attached to the invoice item'),
  'DiscountPercentage?': type('number').describe('Discount percentage for the overall amount'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of invoice item',
  ),
  'Quantity?': type('number').describe('Quantity in total used for the work type'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Tax applied on the item',
  ),
  'TaxPercentage?': type('number').describe('Task percentage. Ex: 18%'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Work type (Name of the service)',
  ),
}).configure({ ref: 'InvoiceUpdateItemApiModel' })

export type InvoiceUpdateItemApiModel = typeof InvoiceUpdateItemApiModelSchema.infer

export const InvoiceUpdateApiModelSchema = type({
  'Attachments?': type(InvoiceUpdateAttachmentApiModelSchema)
    .array()
    .describe('List of invoice attachments'),
  'ClientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The client to whom this invoice is assigned',
  ),
  'ClonedFromId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Indicate from which invoice this invoice has been cloned from',
  ),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the currency for the invoice amounts',
  ),
  'Duedate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice will be proclamed as due'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Invoice id',
  ),
  'InvoiceCategoryId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the invoice category'),
  'IssuedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Indicates when the invoice was issued'),
  'Items?': type(InvoiceUpdateItemApiModelSchema).array().describe('List of invoice items'),
  'Notes?': type('string').describe('Internal note regarding the invoice'),
  'Number?': type('string').describe('Unique invoice number'),
  'PaymentGateways?': type(InvoiceGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this invoice'),
  'PoNumber?': type('string').describe('Unique number generated by the buyer'),
  'RecurringProfile?': InvoiceRecurringApiModelSchema,
  'RecurringProfileId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Hold the id of the recurring profile'),
  'ShouldSendReminders?': type('boolean').describe('Should send email reminders to client?'),
  'Status?': type("'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void'").describe(
    'Indicate the status of the invoice (paid/unpaid/overdue)',
  ),
  'Terms?': type('string').describe('Terms of agreement'),
}).configure({ ref: 'InvoiceUpdateApiModel' })

export type InvoiceUpdateApiModel = typeof InvoiceUpdateApiModelSchema.infer

export const InvoiceUriApiModelSchema = type({
  'Link?': type('string').describe('Unique link to the invoice'),
}).configure({ ref: 'InvoiceUriApiModel' })

export type InvoiceUriApiModel = typeof InvoiceUriApiModelSchema.infer

export const ListResultEstimationDetailsApiModelSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorMessages?': type(IErrorInfoSchema).array(),
  'IsFaulted?': 'boolean',
  'Result?': type(EstimationDetailsApiModelSchema).array(),
  'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ListResult_EstimationDetailsApiModel_' })

export type ListResultEstimationDetailsApiModel =
  typeof ListResultEstimationDetailsApiModelSchema.infer

export const ListResultInvoiceCategoryApiModelSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorMessages?': type(IErrorInfoSchema).array(),
  'IsFaulted?': 'boolean',
  'Result?': type(InvoiceCategoryApiModelSchema).array(),
  'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ListResult_InvoiceCategoryApiModel_' })

export type ListResultInvoiceCategoryApiModel = typeof ListResultInvoiceCategoryApiModelSchema.infer

export const ListResultInvoiceDetailsApiModelSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorMessages?': type(IErrorInfoSchema).array(),
  'IsFaulted?': 'boolean',
  'Result?': type(InvoiceDetailsApiModelSchema).array(),
  'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ListResult_InvoiceDetailsApiModel_' })

export type ListResultInvoiceDetailsApiModel = typeof ListResultInvoiceDetailsApiModelSchema.infer

export const OrderBillingDetailsApiModelSchema = type({
  'Address?': type('string').describe('Client street and number'),
  'CountryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Client country id',
  ),
  'Email?': type('string').describe('Client email'),
  'Name?': type('string').describe('Client name'),
  'PhoneNumber?': type('string').describe('Client phone number'),
}).configure({ ref: 'OrderBillingDetailsApiModel' })

export type OrderBillingDetailsApiModel = typeof OrderBillingDetailsApiModelSchema.infer

export const OrderShippingDetailsApiModelSchema = type({
  'Address?': type('string').describe('Client street and number'),
  'CountryId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Client country id',
  ),
  'Email?': type('string').describe('Client email'),
  'Name?': type('string').describe('Client name'),
  'PhoneNumber?': type('string').describe('Client phone number'),
}).configure({ ref: 'OrderShippingDetailsApiModel' })

export type OrderShippingDetailsApiModel = typeof OrderShippingDetailsApiModelSchema.infer

export const OrderDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe('Product short link'),
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'CouponCode?': type('string').describe('Coupon to apply in order to get the discount'),
  'Currency?': CurrencyDetailsApiModelSchema,
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'DiscountAmount?': type('number').describe('Discount amount'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Order id'),
  'Name?': type('string').describe('Product alias'),
  'Note?': type('string').describe('Customer note to seller'),
  'OrderBillingDetails?': OrderBillingDetailsApiModelSchema,
  'OrderShippingDetails?': OrderShippingDetailsApiModelSchema,
  'ProductId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product id',
  ),
  'Referral?': type('string').describe('Represent the referral for this order'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type(
    "'PendingPayment' | 'Processing' | 'Shipped' | 'Completed' | 'OnHold' | 'Cancelled' | 'Refunded' | 'Failed'",
  ).describe('Order status'),
  'SubTotalAmount?': type('number').describe('Sub total amount'),
  'TaxAmount?': type('number').describe('Tax amount'),
  'TotalAmount?': type('number').describe('Total amount'),
  'TotalWithShipping?': type('number').describe('Total amount with shipping'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'OrderDetailsApiModel' })

export type OrderDetailsApiModel = typeof OrderDetailsApiModelSchema.infer

export const ListResultOrderDetailsApiModelSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorMessages?': type(IErrorInfoSchema).array(),
  'IsFaulted?': 'boolean',
  'Result?': type(OrderDetailsApiModelSchema).array(),
  'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ListResult_OrderDetailsApiModel_' })

export type ListResultOrderDetailsApiModel = typeof ListResultOrderDetailsApiModelSchema.infer

export const TaxSchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'Percentage?': 'number',
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Tax' })

export type Tax = typeof TaxSchema.infer

export const WorkTypeSchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Title?': 'string',
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'WorkType' })

export type WorkType = typeof WorkTypeSchema.infer

export const PaymentLinkItemSchema = type({
  'Cost?': 'number',
  'DiscountAmount?': 'number',
  'DiscountPercentage?': 'number',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PaymentLinkId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Quantity?': 'number',
  'SubTotalAmount?': 'number',
  'Tax?': TaxSchema,
  'TaxAmount?': 'number',
  'TaxId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TaxPercentage?': 'number',
  'TotalAmount?': 'number',
  'WorkType?': WorkTypeSchema,
  'WorkTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PaymentLinkItem' })

export type PaymentLinkItem = typeof PaymentLinkItemSchema.infer

export const UiLanguageSchema = type({
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'UiCulture?': 'string',
}).configure({ ref: 'UiLanguage' })

export type UiLanguage = typeof UiLanguageSchema.infer

export const UserSettingsSchema = type({
  'AccountantEmail?': 'string',
  'Address?': 'string',
  'ApiKey?': 'string',
  'ApiSecret?': 'string',
  'BackgroundImage?': 'string',
  'Bank?': 'string',
  'BankAccount?': 'string',
  'Cname?': 'string',
  'CompanyRegistrationNumber?': 'string',
  'Country?': CountrySchema,
  'CountryId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Currency?': CurrencySchema,
  'CurrencyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'CurrencySymbol?': 'string',
  'DefaultDateFormat?': 'string',
  'DefaultDueDateInDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DoNotTrack?': 'boolean',
  'EnableClientPortal?': 'boolean',
  'EnablePredictiveInvoicing?': 'boolean',
  'EnableRecurringInvoicing?': 'boolean',
  'HasInvoiceLogo?': 'boolean',
  'Iban?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceTemplate?': "'Default' | 'Template1' | 'Template2'",
  'InvoiceTemplateColorHex?': 'string',
  'PhoneNumber?': 'string',
  'Profession?':
    "'Other' | 'DesignAndCreative' | 'SoftwareDevelopment' | 'ContentWritingAndMarketing' | 'Freelancers' | 'Consultants' | 'Smes' | 'Enterprise' | 'ECommerce' | 'Individual'",
  'ReceiveSmsNotifications?': 'boolean',
  'ReferralProgram?': "'Enabled' | 'Disabled'",
  'StoreCheckoutFields?': "'ShowMinimumRequiredFields' | 'ShowAllFields'",
  'StoreColorHex?': 'string',
  'StoreCurrency?': CurrencySchema,
  'StoreCurrencyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StoreCustomJavaScript?': 'string',
  'StoreDescription?': 'string',
  'StoreEmail?': 'string',
  'StoreLanguage?': UiLanguageSchema,
  'StoreLanguageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StoreName?': 'string',
  'StorePurchaseEmailMessage?': 'string',
  'StorePurchaseThankYouMessage?': 'string',
  'StoreTextColorHex?': 'string',
  'StoreUrl?': 'string',
  'SubscribeToProductEmails?': 'boolean',
  'Swift?': 'string',
  'Terms?': 'string',
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UserSignature?': 'string',
  'VatNumber?': 'string',
  'YearsOfExperience?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'UserSettings' })

export type UserSettings = typeof UserSettingsSchema.infer

export const SubscriptionPlanSchema = type({
  'CancellatedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'CouponCode?': 'string',
  'CurrencyCode?': 'string',
  'ExternalIdentifier?': 'string',
  'Features?': type("'Api' | 'Teams' | 'Clients' | 'Shop' | 'PaymentLinks' | 'Cname'").array(),
  'HasDuePayment?': 'boolean',
  'HasDuePaymentSince?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Identifier?': 'string',
  'IsActive?': 'boolean',
  'IsLifetime?': 'boolean',
  'LastPaymentOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'MaxClients?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'OnHold?': 'boolean',
  'OrderIdentifier?': 'string',
  'Price?': 'number',
  'Recurrence?': "'Monthly' | 'Yearly'",
  'SaleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'Status?': "'ActiveTrial' | 'ExpiredTrial' | 'Active' | 'Canceled' | 'Fraudlent'",
  'SystemCancelationReason?': "'FailToCaptureFee' | 'Fraud'",
  'TrialEndsOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'TrialNumberOfDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'TrialStartsOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'SubscriptionPlan' })

export type SubscriptionPlan = typeof SubscriptionPlanSchema.infer

export const UserSchema = type({
  'ActionNotificationsLastReadOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Email?': 'string',
  'ExternalConnections?': type(ExternalConnectionSchema).array(),
  'HasBeenOnboarded?': 'boolean',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'IsLocked?': 'boolean',
  'IsVerified?': 'boolean',
  'KnowledgeNotificationsLastReadOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'LastSeenOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Name?': 'string',
  'Password?': 'string',
  'PasswordSalt?': 'string',
  'ReferralPath?': 'string',
  'ReferredUsers?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ReferrerKey?': 'string',
  'Settings?': UserSettingsSchema,
  'Status?': "'Normal' | 'Fraudlent' | 'Locked'",
  'SubscriptionPlan?': SubscriptionPlanSchema,
  'Type?': "'Anonymous' | 'Customer' | 'SystemAdministrator' | 'Collaborator'",
  'Username?': 'string',
  'VerifiedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'YearsOfExperience?': "'One' | 'OneToThree' | 'ThreeToFive' | 'SixPlus'",
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const PaymentLinkSchema = type({
  'AccessToken?': 'string',
  'Client?': ClientSchema,
  'ClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Currency?': CurrencySchema,
  'CurrencyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DiscountAmount?': 'number',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Invoice?': InvoiceSchema,
  'Items?': type(PaymentLinkItemSchema).array(),
  'Number?': 'string',
  'SubTotalAmount?': 'number',
  'TaxAmount?': 'number',
  'TotalAmount?': 'number',
  'User?': UserSchema,
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PaymentLink' })

export type PaymentLink = typeof PaymentLinkSchema.infer

export const ListResultPaymentLinkSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorMessages?': type(IErrorInfoSchema).array(),
  'IsFaulted?': 'boolean',
  'Result?': type(PaymentLinkSchema).array(),
  'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ListResult_PaymentLink_' })

export type ListResultPaymentLink = typeof ListResultPaymentLinkSchema.infer

export const ProductDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe('Product short link'),
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'ButtonCallToAction?': type('string').describe(
    'Default button call to action\r\nEx: Buy now, subscribe, ...',
  ),
  'Currency?': CurrencyDetailsApiModelSchema,
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product id',
  ),
  'IsFeatured?': type('boolean').describe('Indicate that the product is set as featured'),
  'Name?': type('string').describe('Product alias'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type("'Active' | 'NotAvailable' | 'Inactive'").describe('Product availability status'),
  'SubTotalAmount?': type('number').describe('Subtotal amount of product'),
  'TotalAmount?': type('number').describe('Total amount of product'),
  'TotalWithShipping?': type('number').describe('Total amount of product with shipping'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'ProductDetailsApiModel' })

export type ProductDetailsApiModel = typeof ProductDetailsApiModelSchema.infer

export const ListResultProductDetailsApiModelSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ErrorMessages?': type(IErrorInfoSchema).array(),
  'IsFaulted?': 'boolean',
  'Result?': type(ProductDetailsApiModelSchema).array(),
  'TotalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'ListResult_ProductDetailsApiModel_' })

export type ListResultProductDetailsApiModel = typeof ListResultProductDetailsApiModelSchema.infer

export const OrderAttachmentApiModelSchema = type({
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'OrderAttachmentApiModel' })

export type OrderAttachmentApiModel = typeof OrderAttachmentApiModelSchema.infer

export const OrderItemApiModelSchema = type({
  'Cost?': type('number').describe('Work item cost'),
  'Description?': type('string').describe('General description'),
  'ProductItemId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key product item id',
  ),
  'Quantity?': type('number').describe('Work item quantity'),
  'ReferenceId?': type('string').describe('Order SKU'),
  'SubTotalAmount?': type('number').describe('Subtotal amount of product'),
  'TaxAmount?': type('number').describe('Tax amount'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Tax id',
  ),
  'TaxPercentage?': type('number').describe('Tax percentage'),
  'TotalAmount?': type('number').describe('Total amount of product'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key work type id',
  ),
}).configure({ ref: 'OrderItemApiModel' })

export type OrderItemApiModel = typeof OrderItemApiModelSchema.infer

export const OrderCreateApiModelSchema = type({
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'Attachments?': type(OrderAttachmentApiModelSchema).array().describe('List of Order attachments'),
  'CouponCode?': type('string').describe('Coupon to apply in order to get the discount'),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'DiscountAmount?': type('number').describe('Discount amount'),
  'Items?': type(OrderItemApiModelSchema).array().describe('List of Order items'),
  'Name?': type('string').describe('Product alias'),
  'Note?': type('string').describe('Customer note to seller'),
  'OrderBillingDetails?': OrderBillingDetailsApiModelSchema,
  'OrderShippingDetails?': OrderShippingDetailsApiModelSchema,
  'ProductId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product id',
  ),
  'Referral?': type('string').describe('Represent the referral for this order'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type(
    "'PendingPayment' | 'Processing' | 'Shipped' | 'Completed' | 'OnHold' | 'Cancelled' | 'Refunded' | 'Failed'",
  ).describe('Order status'),
  'SubTotalAmount?': type('number').describe('Sub total amount'),
  'TaxAmount?': type('number').describe('Tax amount'),
  'TotalAmount?': type('number').describe('Total amount'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'OrderCreateApiModel' })

export type OrderCreateApiModel = typeof OrderCreateApiModelSchema.infer

export const OrderDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of order to be deleted',
  ),
}).configure({ ref: 'OrderDeleteApiModel' })

export type OrderDeleteApiModel = typeof OrderDeleteApiModelSchema.infer

export const OrderFullDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe('Product short link'),
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'Attachments?': type(OrderAttachmentApiModelSchema).array().describe('List of Order attachments'),
  'CouponCode?': type('string').describe('Coupon to apply in order to get the discount'),
  'Currency?': CurrencyDetailsApiModelSchema,
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'DiscountAmount?': type('number').describe('Discount amount'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Order id'),
  'Items?': type(OrderItemApiModelSchema).array().describe('List of Order items'),
  'Name?': type('string').describe('Product alias'),
  'Note?': type('string').describe('Customer note to seller'),
  'OrderBillingDetails?': OrderBillingDetailsApiModelSchema,
  'OrderShippingDetails?': OrderShippingDetailsApiModelSchema,
  'ProductId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product id',
  ),
  'Referral?': type('string').describe('Represent the referral for this order'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type(
    "'PendingPayment' | 'Processing' | 'Shipped' | 'Completed' | 'OnHold' | 'Cancelled' | 'Refunded' | 'Failed'",
  ).describe('Order status'),
  'SubTotalAmount?': type('number').describe('Sub total amount'),
  'TaxAmount?': type('number').describe('Tax amount'),
  'TotalAmount?': type('number').describe('Total amount'),
  'TotalWithShipping?': type('number').describe('Total amount with shipping'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'OrderFullDetailsApiModel' })

export type OrderFullDetailsApiModel = typeof OrderFullDetailsApiModelSchema.infer

export const PaymentGatewayInputFieldSchema = type({
  'IsConfigurable?': 'boolean',
  'Name?': 'string',
  'Type?': "'Input' | 'Dropdown'",
  'Value?': 'string',
  'Values?': 'string[]',
}).configure({ ref: 'PaymentGatewayInputField' })

export type PaymentGatewayInputField = typeof PaymentGatewayInputFieldSchema.infer

export const PaymentGatewaySchema = type({
  'CanDisconnect?': 'boolean',
  'ClientImportUri?': 'string',
  'ConnectionType?': "'OAuth' | 'InputFields' | 'Dropdown'",
  'ExternalConnectionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Fields?': type(PaymentGatewayInputFieldSchema).array(),
  'IsConnected?': 'boolean',
  'IsEnabled?': 'boolean',
  'MaximumAmount?': 'number',
  'MinimumAmount?': 'number',
  'Name?': 'string',
  'OAuthUri?': 'string',
  'RefundUri?': 'string',
  'SupportedCurrencies?': type(CurrencySchema).array(),
  'SupportsClientsImport?': 'boolean',
  'SupportsInstantCheckout?': 'boolean',
  'SupportsRefund?': 'boolean',
}).configure({ ref: 'PaymentGateway' })

export type PaymentGateway = typeof PaymentGatewaySchema.infer

export const PaymentGatewayDetailsApiModelSchema = type({
  'Name?': type('string').describe('Name of the payment gateway'),
  'SupportedCurrencies?': type(CurrencyApiModelSchema)
    .array()
    .describe('List of supported currencies.'),
}).configure({ ref: 'PaymentGatewayDetailsApiModel' })

export type PaymentGatewayDetailsApiModel = typeof PaymentGatewayDetailsApiModelSchema.infer

export const PaymentLinkUriApiModelSchema = type({
  'Link?': type('string').describe('Unique link to the invoice'),
}).configure({ ref: 'PaymentLinkUriApiModel' })

export type PaymentLinkUriApiModel = typeof PaymentLinkUriApiModelSchema.infer

export const ProductAttachmentApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product attachment id',
  ),
  'Link?': type('string').describe('Link to the file'),
  'ObfuscatedFileName?': type('string').describe('Hashed file name to avoid url wildguessing'),
  'OriginalFileName?': type('string').describe('Name of the file'),
  'Size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('File size number in bytes'),
  'Type?': type("'External' | 'Uploaded'").describe('Type of the link (Attached or external)'),
}).configure({ ref: 'ProductAttachmentApiModel' })

export type ProductAttachmentApiModel = typeof ProductAttachmentApiModelSchema.infer

export const ProductCouponApiModelSchema = type({
  'Code?': type('string').describe('Coupon to apply in order to get the discount'),
  'DiscountAmount?': type('number').describe('Discount amount'),
  'DiscountPercentage?': type('number').describe('Discount percentage'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product coupon id',
  ),
  'ValidUntil?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Coupon expiration date'),
}).configure({ ref: 'ProductCouponApiModel' })

export type ProductCouponApiModel = typeof ProductCouponApiModelSchema.infer

export const ProductDiscountApiModelSchema = type({
  'DiscountAmount?': type('number').describe('Discount amount'),
  'DiscountPercentage?': type('number').describe('Discount percentage'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product discount id',
  ),
  'Name?': type('string').describe('Name'),
  'ValidFrom?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Discount start date'),
  'ValidTo?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Discount expiration date'),
}).configure({ ref: 'ProductDiscountApiModel' })

export type ProductDiscountApiModel = typeof ProductDiscountApiModelSchema.infer

export const ProductItemApiModelSchema = type({
  'Cost?': type('number').describe('Work item cost'),
  'Description?': type('string').describe('General description'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product item id',
  ),
  'MinimumQuantity?': type('number').describe(
    'Minimum required quantity in order to buy a work item',
  ),
  'ReferenceId?': type('string').describe('Product SKU'),
  'SubTotalAmount?': type('number').describe('Subtotal amount of product'),
  'TaxAmount?': type('number').describe('Tax amount'),
  'TaxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Tax id',
  ),
  'TaxPercentage?': type('number').describe('Tax percentage'),
  'TotalAmount?': type('number').describe('Total amount of product'),
  'WorkTypeId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key work type id',
  ),
}).configure({ ref: 'ProductItemApiModel' })

export type ProductItemApiModel = typeof ProductItemApiModelSchema.infer

export const ProductGatewayApiModelSchema = type({
  'Name?': type('string').describe('Payment gateway name'),
}).configure({ ref: 'ProductGatewayApiModel' })

export type ProductGatewayApiModel = typeof ProductGatewayApiModelSchema.infer

export const ProductCreateApiModelSchema = type({
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'Attachments?': type(ProductAttachmentApiModelSchema)
    .array()
    .describe('List of product attachments'),
  'ButtonCallToAction?': type('string').describe(
    'Default button call to action\r\nEx: Buy now, subscribe, ...',
  ),
  'Coupons?': type(ProductCouponApiModelSchema).array().describe('List of product coupons'),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'Discounts?': type(ProductDiscountApiModelSchema).array().describe('List of product discounts'),
  'IsFeatured?': type('boolean').describe('Indicate that the product is set as featured'),
  'Items?': type(ProductItemApiModelSchema).array().describe('List of product items'),
  'Name?': type('string').describe('Product alias'),
  'PaymentGateways?': type(ProductGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this product'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type("'Active' | 'NotAvailable' | 'Inactive'").describe('Product availability status'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'ProductCreateApiModel' })

export type ProductCreateApiModel = typeof ProductCreateApiModelSchema.infer

export const ProductDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of product to be deleted',
  ),
}).configure({ ref: 'ProductDeleteApiModel' })

export type ProductDeleteApiModel = typeof ProductDeleteApiModelSchema.infer

export const ProductFullDetailsApiModelSchema = type({
  'AccessToken?': type('string').describe('Product short link'),
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'Attachments?': type(ProductAttachmentApiModelSchema)
    .array()
    .describe('List of product attachments'),
  'ButtonCallToAction?': type('string').describe(
    'Default button call to action\r\nEx: Buy now, subscribe, ...',
  ),
  'Coupons?': type(ProductCouponApiModelSchema).array().describe('List of product coupons'),
  'Currency?': CurrencyDetailsApiModelSchema,
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'Discounts?': type(ProductDiscountApiModelSchema).array().describe('List of product discounts'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product id',
  ),
  'IsFeatured?': type('boolean').describe('Indicate that the product is set as featured'),
  'Items?': type(ProductItemApiModelSchema).array().describe('List of product items'),
  'Name?': type('string').describe('Product alias'),
  'PaymentGateways?': type(ProductGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this product'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type("'Active' | 'NotAvailable' | 'Inactive'").describe('Product availability status'),
  'SubTotalAmount?': type('number').describe('Subtotal amount of product'),
  'TotalAmount?': type('number').describe('Total amount of product'),
  'TotalWithShipping?': type('number').describe('Total amount of product with shipping'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'ProductFullDetailsApiModel' })

export type ProductFullDetailsApiModel = typeof ProductFullDetailsApiModelSchema.infer

export const ProductUpdateApiModelSchema = type({
  'AfterPaymentDescription?': type('string').describe('After payment description'),
  'Attachments?': type(ProductAttachmentApiModelSchema)
    .array()
    .describe('List of product attachments'),
  'ButtonCallToAction?': type('string').describe(
    'Default button call to action\r\nEx: Buy now, subscribe, ...',
  ),
  'Coupons?': type(ProductCouponApiModelSchema).array().describe('List of product coupons'),
  'CurrencyId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign key Currency',
  ),
  'Description?': type('string').describe('Product description'),
  'Discounts?': type(ProductDiscountApiModelSchema).array().describe('List of product discounts'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Product id',
  ),
  'IsFeatured?': type('boolean').describe('Indicate that the product is set as featured'),
  'Items?': type(ProductItemApiModelSchema).array().describe('List of product items'),
  'Name?': type('string').describe('Product alias'),
  'PaymentGateways?': type(ProductGatewayApiModelSchema)
    .array()
    .describe('List of enabled payment gateways for this product'),
  'ShippingAmount?': type('number').describe('Cost for shipping the product'),
  'ShippingDescription?': type('string').describe('Client instructions for shipping'),
  'Status?': type("'Active' | 'NotAvailable' | 'Inactive'").describe('Product availability status'),
  'WhatHappensNextDescription?': type('string').describe('What happens next description'),
}).configure({ ref: 'ProductUpdateApiModel' })

export type ProductUpdateApiModel = typeof ProductUpdateApiModelSchema.infer

export const QueryOptionsSchema = type({
  'Page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'QueryOptions' })

export type QueryOptions = typeof QueryOptionsSchema.infer

export const QueuedInvoiceSchema = type({
  'ClonedFromId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Invoice?': InvoiceSchema,
  'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'RecurringProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ScheduledFor?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Status?': "'Pending' | 'Cancelled' | 'Failed' | 'Processed'",
  'UserId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'QueuedInvoice' })

export type QueuedInvoice = typeof QueuedInvoiceSchema.infer

export const RecurringProfileSchema = type({
  'DayOfMonth?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DayOfWeek?':
    "'Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday'",
  'DueDateInDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'EndOfRecurrance?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'InvoiceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Month?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'RecurrancePattern?': "'Daily' | 'Weekly' | 'Monthly' | 'Yearly'",
  'RecurranceValue?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StartOfRecurrance?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Status?': "'Pending' | 'Active' | 'Cancelled' | 'Finished'",
  'Title?': 'string',
}).configure({ ref: 'RecurringProfile' })

export type RecurringProfile = typeof RecurringProfileSchema.infer

export const SearchRequestSchema = type({
  'Order?': "'None' | 'Asc' | 'Desc'",
  'OrderBy?': 'string',
  'Page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Query?': 'string',
}).configure({ ref: 'SearchRequest' })

export type SearchRequest = typeof SearchRequestSchema.infer

export const SendEstimationToClientApiModelSchema = type({
  'AttachPdf?': type('boolean').describe('Should attach pdf file'),
  'EstimationId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the estimation',
  ),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the estimation',
  ),
  'Message?': type('string').describe('Message to be embedded in the email'),
  'SendToSelf?': type('boolean').describe('Should email copy be send to self'),
  'Subject?': type('string').describe('Subject for the email'),
}).configure({ ref: 'SendEstimationToClientApiModel' })

export type SendEstimationToClientApiModel = typeof SendEstimationToClientApiModelSchema.infer

export const SendInvoiceToAccountantApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the invoice',
  ),
}).configure({ ref: 'SendInvoiceToAccountantApiModel' })

export type SendInvoiceToAccountantApiModel = typeof SendInvoiceToAccountantApiModelSchema.infer

export const SendInvoiceToClientApiModelSchema = type({
  'AttachPdf?': type('boolean').describe('Should attach pdf file'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the invoice',
  ),
  'InvoiceId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of the invoice',
  ),
  'Message?': type('string').describe('Message to be embedded in the email'),
  'SendToSelf?': type('boolean').describe('Should email copy be send to self'),
  'Subject?': type('string').describe('Subject for the email'),
}).configure({ ref: 'SendInvoiceToClientApiModel' })

export type SendInvoiceToClientApiModel = typeof SendInvoiceToClientApiModelSchema.infer

export const TaxCreateApiModelSchema = type({
  'Name?': type('string').describe('Name of the task'),
  'Percentage?': type('number').describe('Task percentage. Ex: 18%'),
}).configure({ ref: 'TaxCreateApiModel' })

export type TaxCreateApiModel = typeof TaxCreateApiModelSchema.infer

export const TaxDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of tax to be deleted',
  ),
}).configure({ ref: 'TaxDeleteApiModel' })

export type TaxDeleteApiModel = typeof TaxDeleteApiModelSchema.infer

export const TaxDetailsApiModelSchema = type({
  'CreatedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of creation'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the task'),
  'Percentage?': type('number').describe('Task percentage. Ex: 18%'),
}).configure({ ref: 'TaxDetailsApiModel' })

export type TaxDetailsApiModel = typeof TaxDetailsApiModelSchema.infer

export const TaxUpdateApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the task'),
  'Percentage?': type('number').describe('Task percentage. Ex: 18%'),
}).configure({ ref: 'TaxUpdateApiModel' })

export type TaxUpdateApiModel = typeof TaxUpdateApiModelSchema.infer

export const UILanguageDetailsApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Name?': type('string').describe('Name of the country'),
  'UiCulture?': type('string').describe('Ui culture options'),
}).configure({ ref: 'UILanguageDetailsApiModel' })

export type UILanguageDetailsApiModel = typeof UILanguageDetailsApiModelSchema.infer

export const WorkTypeCreateApiModelSchema = type({
  'Title?': type('string').describe(
    'Indicates the title of of the work type (Logo design, development...)',
  ),
}).configure({ ref: 'WorkTypeCreateApiModel' })

export type WorkTypeCreateApiModel = typeof WorkTypeCreateApiModelSchema.infer

export const WorkTypeDeleteApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Id of work type to be deleted',
  ),
}).configure({ ref: 'WorkTypeDeleteApiModel' })

export type WorkTypeDeleteApiModel = typeof WorkTypeDeleteApiModelSchema.infer

export const WorkTypeDetailsApiModelSchema = type({
  'CreatedOn?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date of creation'),
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Title?': type('string').describe(
    'Indicates the title of of the work type (Logo design, development...)',
  ),
}).configure({ ref: 'WorkTypeDetailsApiModel' })

export type WorkTypeDetailsApiModel = typeof WorkTypeDetailsApiModelSchema.infer

export const WorkTypeUpdateApiModelSchema = type({
  'Id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Entity id'),
  'Title?': type('string').describe(
    'Indicates the title of of the work type (Logo design, development...)',
  ),
}).configure({ ref: 'WorkTypeUpdateApiModel' })

export type WorkTypeUpdateApiModel = typeof WorkTypeUpdateApiModelSchema.infer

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
    'application/json': { schema: resolver(PaymentLinkSchema) },
    'application/x-www-form-urlencoded': { schema: resolver(PaymentLinkSchema) },
    'application/xml': { schema: resolver(PaymentLinkSchema) },
    'text/html': { schema: resolver(PaymentLinkSchema) },
    'text/json': { schema: resolver(PaymentLinkSchema) },
    'text/xml': { schema: resolver(PaymentLinkSchema) },
  },
  required: true,
}
