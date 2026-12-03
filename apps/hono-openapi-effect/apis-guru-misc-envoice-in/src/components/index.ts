import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ActivitySchema = Schema.Struct({
  EstimationId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  EstimationNumber: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceNumber: Schema.optionalKey(Schema.String),
  Link: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
  OrderId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  OrderNumber: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Activity' })

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const ClientSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String),
  ClientCountryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ClientCurrencyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  CompanyRegistrationNumber: Schema.optionalKey(Schema.String),
  DefaultDueDateInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Email: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  PhoneNumber: Schema.optionalKey(Schema.String),
  UiLanguageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Vat: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Client' })

export type Client = Schema.Schema.Type<typeof ClientSchema>

export const AdditionalClientEmailSchema = Schema.Struct({
  Client: Schema.optionalKey(ClientSchema),
  ClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Email: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'AdditionalClientEmail' })

export type AdditionalClientEmail = Schema.Schema.Type<typeof AdditionalClientEmailSchema>

export const AdditionalClientEmailApiModelSchema = Schema.Struct({
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'CC' })),
}).annotate({ identifier: 'AdditionalClientEmailApiModel' })

export type AdditionalClientEmailApiModel = Schema.Schema.Type<
  typeof AdditionalClientEmailApiModelSchema
>

export const ChangeOrderStatusApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Order Id' }),
  ),
  Reason: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for status change' })),
  Status: Schema.optionalKey(
    Schema.Literals([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ]).annotate({ description: 'New status of the order' }),
  ),
}).annotate({ identifier: 'ChangeOrderStatusApiModel' })

export type ChangeOrderStatusApiModel = Schema.Schema.Type<typeof ChangeOrderStatusApiModelSchema>

export const ChangeStatusApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Invoice Id' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
      description: 'New status of the invoice',
    }),
  ),
}).annotate({ identifier: 'ChangeStatusApiModel' })

export type ChangeStatusApiModel = Schema.Schema.Type<typeof ChangeStatusApiModelSchema>

export const ClientCreateApiModelSchema = Schema.Struct({
  AdditionalEmails: Schema.optionalKey(
    Schema.Array(AdditionalClientEmailApiModelSchema).annotate({
      description: 'Client additional emails contact for CC',
    }),
  ),
  Address: Schema.optionalKey(Schema.String.annotate({ description: 'Client business address' })),
  ClientCountryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the country where the clients is from',
    }),
  ),
  ClientCurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the default system currency used by the user for the client',
    }),
  ),
  CompanyRegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "Client's Company Registration Number" }),
  ),
  DefaultDueDateInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Client custom payment terms' }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the client' })),
  PhoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Client phone numer' })),
  UiLanguageId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold a value of the language in which the invoice will be sent',
    }),
  ),
  Vat: Schema.optionalKey(Schema.String.annotate({ description: "Client's VAT number" })),
}).annotate({ identifier: 'ClientCreateApiModel' })

export type ClientCreateApiModel = Schema.Schema.Type<typeof ClientCreateApiModelSchema>

export const ClientDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of client to be deleted' }),
  ),
}).annotate({ identifier: 'ClientDeleteApiModel' })

export type ClientDeleteApiModel = Schema.Schema.Type<typeof ClientDeleteApiModelSchema>

export const ClientDetailsApiModelSchema = Schema.Struct({
  AdditionalEmails: Schema.optionalKey(
    Schema.Array(AdditionalClientEmailApiModelSchema).annotate({
      description: 'Client additional emails contact for CC',
    }),
  ),
  Address: Schema.optionalKey(Schema.String.annotate({ description: 'Client business address' })),
  ClientCountryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the country where the clients is from',
    }),
  ),
  ClientCurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the default system currency used by the user for the client',
    }),
  ),
  CompanyRegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "Client's Company Registration Number" }),
  ),
  CreatedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of creation' }),
  ),
  DefaultDueDateInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Client custom payment terms' }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the client' })),
  PhoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Client phone numer' })),
  UiLanguageId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold a value of the language in which the invoice will be sent',
    }),
  ),
  Vat: Schema.optionalKey(Schema.String.annotate({ description: "Client's VAT number" })),
}).annotate({ identifier: 'ClientDetailsApiModel' })

export type ClientDetailsApiModel = Schema.Schema.Type<typeof ClientDetailsApiModelSchema>

export const ClientUpdateApiModelSchema = Schema.Struct({
  AdditionalEmails: Schema.optionalKey(
    Schema.Array(AdditionalClientEmailApiModelSchema).annotate({
      description: 'Client additional emails contact for CC',
    }),
  ),
  Address: Schema.optionalKey(Schema.String.annotate({ description: 'Client business address' })),
  ClientCountryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the country where the clients is from',
    }),
  ),
  ClientCurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicates the default system currency used by the user for the client',
    }),
  ),
  CompanyRegistrationNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "Client's Company Registration Number" }),
  ),
  DefaultDueDateInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Client custom payment terms' }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the client' })),
  PhoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Client phone numer' })),
  UiLanguageId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold a value of the language in which the invoice will be sent',
    }),
  ),
  Vat: Schema.optionalKey(Schema.String.annotate({ description: "Client's VAT number" })),
}).annotate({ identifier: 'ClientUpdateApiModel' })

export type ClientUpdateApiModel = Schema.Schema.Type<typeof ClientUpdateApiModelSchema>

export const CountrySchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CountryDetailsApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the country' })),
  Value: Schema.optionalKey(Schema.String.annotate({ description: 'Country short code' })),
}).annotate({ identifier: 'CountryDetailsApiModel' })

export type CountryDetailsApiModel = Schema.Schema.Type<typeof CountryDetailsApiModelSchema>

export const CurrencySchema = Schema.Struct({
  Code: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  Symbol: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Currency' })

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const CurrencyApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the currency' })),
  Value: Schema.optionalKey(Schema.String.annotate({ description: 'Currency short code' })),
}).annotate({ identifier: 'CurrencyApiModel' })

export type CurrencyApiModel = Schema.Schema.Type<typeof CurrencyApiModelSchema>

export const CurrencyDetailsApiModelSchema = Schema.Struct({
  Code: Schema.optionalKey(Schema.String.annotate({ description: 'Currency short numeric code' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the country' })),
  Symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Currency symbol' })),
  Value: Schema.optionalKey(Schema.String.annotate({ description: 'Currency short alpha code' })),
}).annotate({ identifier: 'CurrencyDetailsApiModel' })

export type CurrencyDetailsApiModel = Schema.Schema.Type<typeof CurrencyDetailsApiModelSchema>

export const EstimationActivityApiModelSchema = Schema.Struct({
  EstimationNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates to which estimation this activity refers to',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of estimation activity' }),
  ),
  Link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Url which point out to a certain activity action. Ex: Click to view the payment',
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message associated with the activity' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of the activity' }),
  ),
}).annotate({ identifier: 'EstimationActivityApiModel' })

export type EstimationActivityApiModel = Schema.Schema.Type<typeof EstimationActivityApiModelSchema>

export const EstimationAttachmentApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of estimation attachment' }),
  ),
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'EstimationAttachmentApiModel' })

export type EstimationAttachmentApiModel = Schema.Schema.Type<
  typeof EstimationAttachmentApiModelSchema
>

export const EstimationChangeStatusApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Estimation Id' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
      description: 'New status of the estimation',
    }),
  ),
}).annotate({ identifier: 'EstimationChangeStatusApiModel' })

export type EstimationChangeStatusApiModel = Schema.Schema.Type<
  typeof EstimationChangeStatusApiModelSchema
>

export const EstimationCreateAttachmentApiModelSchema = Schema.Struct({
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'EstimationCreateAttachmentApiModel' })

export type EstimationCreateAttachmentApiModel = Schema.Schema.Type<
  typeof EstimationCreateAttachmentApiModelSchema
>

export const EstimationCreateItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount per unit' })),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional description attached to the estimation item',
    }),
  ),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage for the overall amount' }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity in total used for the work type' }),
  ),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Tax applied on the item' }),
  ),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Work type (Name of the service)',
    }),
  ),
}).annotate({ identifier: 'EstimationCreateItemApiModel' })

export type EstimationCreateItemApiModel = Schema.Schema.Type<
  typeof EstimationCreateItemApiModelSchema
>

export const EstimationGatewayApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the payment gateway' })),
}).annotate({ identifier: 'EstimationGatewayApiModel' })

export type EstimationGatewayApiModel = Schema.Schema.Type<typeof EstimationGatewayApiModelSchema>

export const EstimationCreateApiModelSchema = Schema.Struct({
  Attachments: Schema.optionalKey(
    Schema.Array(EstimationCreateAttachmentApiModelSchema).annotate({
      description: 'List of estimation attachments',
    }),
  ),
  ClientId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The client to whom this estimation is assigned',
    }),
  ),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the currency for the estimation amounts',
    }),
  ),
  ExpiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation was issued' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(EstimationCreateItemApiModelSchema).annotate({
      description: 'List of estimation items',
    }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the estimation' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique estimation number' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(EstimationGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this estimation',
    }),
  ),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
    }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
}).annotate({ identifier: 'EstimationCreateApiModel' })

export type EstimationCreateApiModel = Schema.Schema.Type<typeof EstimationCreateApiModelSchema>

export const EstimationDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of estimation to be deleted',
    }),
  ),
}).annotate({ identifier: 'EstimationDeleteApiModel' })

export type EstimationDeleteApiModel = Schema.Schema.Type<typeof EstimationDeleteApiModelSchema>

export const EstimationDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Security access token used for accessing the estimation anonymously',
    }),
  ),
  Client: Schema.optionalKey(ClientDetailsApiModelSchema),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes as a discount' }),
  ),
  ExpiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Estimation id' }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation was issued' }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the estimation' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique estimation number' })),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
    }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the estimation without tax' }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes to the tax' }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the estimation with tax' }),
  ),
}).annotate({ identifier: 'EstimationDetailsApiModel' })

export type EstimationDetailsApiModel = Schema.Schema.Type<typeof EstimationDetailsApiModelSchema>

export const EstimationItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount per unit' })),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional description attached to the estimation item',
    }),
  ),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes as a discount' }),
  ),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage for the overall amount' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of estimation item' }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity in total used for the work type' }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sub-Total amount of the estimation item (Amount without tax)',
    }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes to the tax' }),
  ),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Tax applied on the item' }),
  ),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the estimation item' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Work type (Name of the service)',
    }),
  ),
}).annotate({ identifier: 'EstimationItemApiModel' })

export type EstimationItemApiModel = Schema.Schema.Type<typeof EstimationItemApiModelSchema>

export const EstimationFullDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Security access token used for accessing the estimation anonymously',
    }),
  ),
  Activities: Schema.optionalKey(
    Schema.Array(EstimationActivityApiModelSchema).annotate({
      description: 'List of estimation activities. estimation audit log',
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(EstimationAttachmentApiModelSchema).annotate({
      description: 'List of estimation attachments',
    }),
  ),
  Client: Schema.optionalKey(ClientDetailsApiModelSchema),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes as a discount' }),
  ),
  ExpiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Estimation id' }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation was issued' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(EstimationItemApiModelSchema).annotate({
      description: 'List of estimation items',
    }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the estimation' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique estimation number' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(EstimationGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this estimation',
    }),
  ),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
    }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the estimation without tax' }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes to the tax' }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the estimation with tax' }),
  ),
}).annotate({ identifier: 'EstimationFullDetailsApiModel' })

export type EstimationFullDetailsApiModel = Schema.Schema.Type<
  typeof EstimationFullDetailsApiModelSchema
>

export const EstimationUpdateAttachmentApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of estimation attachment' }),
  ),
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'EstimationUpdateAttachmentApiModel' })

export type EstimationUpdateAttachmentApiModel = Schema.Schema.Type<
  typeof EstimationUpdateAttachmentApiModelSchema
>

export const EstimationUpdateItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount per unit' })),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Additional description attached to the estimation item',
    }),
  ),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage for the overall amount' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of estimation item' }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity in total used for the work type' }),
  ),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Tax applied on the item' }),
  ),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Work type (Name of the service)',
    }),
  ),
}).annotate({ identifier: 'EstimationUpdateItemApiModel' })

export type EstimationUpdateItemApiModel = Schema.Schema.Type<
  typeof EstimationUpdateItemApiModelSchema
>

export const EstimationUpdateApiModelSchema = Schema.Struct({
  Attachments: Schema.optionalKey(
    Schema.Array(EstimationUpdateAttachmentApiModelSchema).annotate({
      description: 'List of estimation attachments',
    }),
  ),
  ClientId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The client to whom this estimation is assigned',
    }),
  ),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the currency for the estimation amounts',
    }),
  ),
  ExpiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'estimation id' }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the estimation was issued' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(EstimationUpdateItemApiModelSchema).annotate({
      description: 'List of estimation items',
    }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the estimation' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique estimation number' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(EstimationGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this estimation',
    }),
  ),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Accepted', 'Rejected']).annotate({
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
    }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
}).annotate({ identifier: 'EstimationUpdateApiModel' })

export type EstimationUpdateApiModel = Schema.Schema.Type<typeof EstimationUpdateApiModelSchema>

export const EstimationUriApiModelSchema = Schema.Struct({
  Link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique link to the estimation' }),
  ),
}).annotate({ identifier: 'EstimationUriApiModel' })

export type EstimationUriApiModel = Schema.Schema.Type<typeof EstimationUriApiModelSchema>

export const ExternalConnectionSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String),
  AccessTokenSecret: Schema.optionalKey(Schema.String),
  Data: Schema.optionalKey(Schema.String),
  ExpiresOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ExternalUserId: Schema.optionalKey(Schema.String),
  ExternalUsername: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Provider: Schema.optionalKey(Schema.String),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ExternalConnection' })

export type ExternalConnection = Schema.Schema.Type<typeof ExternalConnectionSchema>

export const IErrorInfoSchema = Schema.Struct({
  Code: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  FaultMessage: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  Group: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  UserVisibleMessage: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
}).annotate({ identifier: 'IErrorInfo' })

export type IErrorInfo = Schema.Schema.Type<typeof IErrorInfoSchema>

export const InvoiceAttachmentSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Link: Schema.optionalKey(Schema.String),
  ObfuscatedFileName: Schema.optionalKey(Schema.String),
  OriginalFileName: Schema.optionalKey(Schema.String),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Type: Schema.optionalKey(Schema.Literals(['External', 'Uploaded'])),
}).annotate({ identifier: 'InvoiceAttachment' })

export type InvoiceAttachment = Schema.Schema.Type<typeof InvoiceAttachmentSchema>

export const InvoiceItemSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number),
  Description: Schema.optionalKey(Schema.String),
  DiscountAmount: Schema.optionalKey(Schema.Number),
  DiscountPercentage: Schema.optionalKey(Schema.Number),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Quantity: Schema.optionalKey(Schema.Number),
  SubTotalAmount: Schema.optionalKey(Schema.Number),
  TaxAmount: Schema.optionalKey(Schema.Number),
  TaxId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TaxPercentage: Schema.optionalKey(Schema.Number),
  TotalAmount: Schema.optionalKey(Schema.Number),
  WorkTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'InvoiceItem' })

export type InvoiceItem = Schema.Schema.Type<typeof InvoiceItemSchema>

export const PaymentGatewayForInvoiceSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'PaymentGatewayForInvoice' })

export type PaymentGatewayForInvoice = Schema.Schema.Type<typeof PaymentGatewayForInvoiceSchema>

type InvoiceType = {
  AccessToken?: string
  Activities?: readonly Schema.Schema.Type<typeof ActivitySchema>[]
  Attachments?: readonly Schema.Schema.Type<typeof InvoiceAttachmentSchema>[]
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
  Items?: readonly Schema.Schema.Type<typeof InvoiceItemSchema>[]
  Notes?: string
  Number?: string
  OrderId?: number
  PaymentGateways?: readonly Schema.Schema.Type<typeof PaymentGatewayForInvoiceSchema>[]
  PaymentLinkId?: number
  Payments?: readonly Schema.Schema.Type<typeof PaymentSchema>[]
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

export const InvoiceSchema: Schema.Codec<InvoiceType, unknown> = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String),
  Activities: Schema.optionalKey(Schema.Array(ActivitySchema)),
  Attachments: Schema.optionalKey(Schema.Array(InvoiceAttachmentSchema)),
  ClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ClonedFromId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  CurrencyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DiscountAmount: Schema.optionalKey(Schema.Number),
  Duedate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  EnablePartialPayments: Schema.optionalKey(Schema.Boolean),
  EstimationId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceCategoryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  IsDigitallySigned: Schema.optionalKey(Schema.Boolean),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Items: Schema.optionalKey(Schema.Array(InvoiceItemSchema)),
  Notes: Schema.optionalKey(Schema.String),
  Number: Schema.optionalKey(Schema.String),
  OrderId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PaymentGateways: Schema.optionalKey(Schema.Array(PaymentGatewayForInvoiceSchema)),
  PaymentLinkId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Payments: Schema.optionalKey(Schema.Array(Schema.suspend(() => PaymentSchema))),
  PoNumber: Schema.optionalKey(Schema.String),
  RecurringProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ShouldSendReminders: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'])),
  SubTotalAmount: Schema.optionalKey(Schema.Number),
  TaxAmount: Schema.optionalKey(Schema.Number),
  Terms: Schema.optionalKey(Schema.String),
  TotalAmount: Schema.optionalKey(Schema.Number),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Invoice' })

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

type PaymentType = {
  Amount?: number
  Id?: number
  Invoice?: Schema.Schema.Type<typeof InvoiceSchema>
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

export const PaymentSchema: Schema.Codec<PaymentType, unknown> = Schema.Struct({
  Amount: Schema.optionalKey(Schema.Number),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Invoice: Schema.optionalKey(Schema.suspend(() => InvoiceSchema)),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  IsAutomatic: Schema.optionalKey(Schema.Boolean),
  Note: Schema.optionalKey(Schema.String),
  PaidOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  ReferenceId: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
}).annotate({ identifier: 'Payment' })

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const InvoiceActivityApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice activity' }),
  ),
  InvoiceNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Indicates to which invoice this activity refers to' }),
  ),
  Link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Url which point out to a certain activity action. Ex: Click to view the payment',
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message associated with the activity' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of the activity' }),
  ),
}).annotate({ identifier: 'InvoiceActivityApiModel' })

export type InvoiceActivityApiModel = Schema.Schema.Type<typeof InvoiceActivityApiModelSchema>

export const InvoiceAttachmentApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice attachment' }),
  ),
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'InvoiceAttachmentApiModel' })

export type InvoiceAttachmentApiModel = Schema.Schema.Type<typeof InvoiceAttachmentApiModelSchema>

export const InvoiceCategoryApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name' })),
}).annotate({ identifier: 'InvoiceCategoryApiModel' })

export type InvoiceCategoryApiModel = Schema.Schema.Type<typeof InvoiceCategoryApiModelSchema>

export const InvoiceCategoryCreateApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name' })),
}).annotate({ identifier: 'InvoiceCategoryCreateApiModel' })

export type InvoiceCategoryCreateApiModel = Schema.Schema.Type<
  typeof InvoiceCategoryCreateApiModelSchema
>

export const InvoiceCategoryDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'InvoiceCategoryDeleteApiModel' })

export type InvoiceCategoryDeleteApiModel = Schema.Schema.Type<
  typeof InvoiceCategoryDeleteApiModelSchema
>

export const InvoiceCategoryUpdateApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Category name' })),
}).annotate({ identifier: 'InvoiceCategoryUpdateApiModel' })

export type InvoiceCategoryUpdateApiModel = Schema.Schema.Type<
  typeof InvoiceCategoryUpdateApiModelSchema
>

export const InvoiceCreateAttachmentApiModelSchema = Schema.Struct({
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'InvoiceCreateAttachmentApiModel' })

export type InvoiceCreateAttachmentApiModel = Schema.Schema.Type<
  typeof InvoiceCreateAttachmentApiModelSchema
>

export const InvoiceCreateItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount per unit' })),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional description attached to the invoice item' }),
  ),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage for the overall amount' }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity in total used for the work type' }),
  ),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Tax applied on the item' }),
  ),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Work type (Name of the service)',
    }),
  ),
}).annotate({ identifier: 'InvoiceCreateItemApiModel' })

export type InvoiceCreateItemApiModel = Schema.Schema.Type<typeof InvoiceCreateItemApiModelSchema>

export const InvoiceGatewayApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the payment gateway' })),
}).annotate({ identifier: 'InvoiceGatewayApiModel' })

export type InvoiceGatewayApiModel = Schema.Schema.Type<typeof InvoiceGatewayApiModelSchema>

export const InvoiceRecurringApiModelSchema = Schema.Struct({
  DayOfMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Day of month when the recurrance should happen',
    }),
  ),
  DayOfWeek: Schema.optionalKey(
    Schema.Literals([
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]).annotate({ description: 'Day when the recurrance should happen' }),
  ),
  DueDateInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of days for the client to pay the invoice after issuing it',
    }),
  ),
  EndOfRecurrance: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indcate the date when the recurrance should stop' }),
  ),
  Month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Month when the recurrance should happen',
    }),
  ),
  RecurrancePattern: Schema.optionalKey(
    Schema.Literals(['Daily', 'Weekly', 'Monthly', 'Yearly']).annotate({
      description: 'How often the recurrance occurs',
    }),
  ),
  RecurranceValue: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
    }),
  ),
  StartOfRecurrance: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indcate the date when the recurrance has started' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Pending', 'Active', 'Cancelled', 'Finished']).annotate({
      description: 'The status of the recurrance',
    }),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
    }),
  ),
})
  .annotate({ description: 'Definition of invoice recurring profile' })
  .annotate({ identifier: 'InvoiceRecurringApiModel' })

export type InvoiceRecurringApiModel = Schema.Schema.Type<typeof InvoiceRecurringApiModelSchema>

export const InvoiceCreateApiModelSchema = Schema.Struct({
  Attachments: Schema.optionalKey(
    Schema.Array(InvoiceCreateAttachmentApiModelSchema).annotate({
      description: 'List of invoice attachments',
    }),
  ),
  ClientId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The client to whom this invoice is assigned',
    }),
  ),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the currency for the invoice amounts',
    }),
  ),
  Duedate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  InvoiceCategoryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice was issued' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(InvoiceCreateItemApiModelSchema).annotate({
      description: 'List of invoice items',
    }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the invoice' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique invoice number' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(InvoiceGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this invoice',
    }),
  ),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  RecurringProfile: Schema.optionalKey(InvoiceRecurringApiModelSchema),
  RecurringProfileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should send email reminders to client?' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
    }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
}).annotate({ identifier: 'InvoiceCreateApiModel' })

export type InvoiceCreateApiModel = Schema.Schema.Type<typeof InvoiceCreateApiModelSchema>

export const InvoiceDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice to be deleted' }),
  ),
}).annotate({ identifier: 'InvoiceDeleteApiModel' })

export type InvoiceDeleteApiModel = Schema.Schema.Type<typeof InvoiceDeleteApiModelSchema>

export const InvoiceDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Security access token used for accessing the invoice anonymously',
    }),
  ),
  Client: Schema.optionalKey(ClientDetailsApiModelSchema),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes as a discount' }),
  ),
  Duedate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  EnablePartialPayments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicate that the invoice allows the user to pay the invoice partially',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Invoice id' }),
  ),
  InvoiceCategoryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice was issued' }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the invoice' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique invoice number' })),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  RecurringProfile: Schema.optionalKey(InvoiceRecurringApiModelSchema),
  RecurringProfileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should send email reminders to client?' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
    }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the invoice without tax' }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes to the tax' }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the invoice with tax' }),
  ),
}).annotate({ identifier: 'InvoiceDetailsApiModel' })

export type InvoiceDetailsApiModel = Schema.Schema.Type<typeof InvoiceDetailsApiModelSchema>

export const InvoiceItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount per unit' })),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional description attached to the invoice item' }),
  ),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes as a discount' }),
  ),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage for the overall amount' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice item' }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity in total used for the work type' }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Sub-Total amount of the invoice item (Amount without tax)',
    }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes to the tax' }),
  ),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Tax applied on the item' }),
  ),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the invoice item' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Work type (Name of the service)',
    }),
  ),
}).annotate({ identifier: 'InvoiceItemApiModel' })

export type InvoiceItemApiModel = Schema.Schema.Type<typeof InvoiceItemApiModelSchema>

export const InvoicePaymentApiModelSchema = Schema.Struct({
  Amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the payment' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice payment' }),
  ),
  IsAutomatic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate if the payment is automatic or manual' }),
  ),
  Note: Schema.optionalKey(Schema.String.annotate({ description: 'Internal payment note' })),
  PaidOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the payment was done by the client' }),
  ),
  ReferenceId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the payment' })),
  Type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of payment' }),
  ),
}).annotate({ identifier: 'InvoicePaymentApiModel' })

export type InvoicePaymentApiModel = Schema.Schema.Type<typeof InvoicePaymentApiModelSchema>

export const InvoiceFullDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Security access token used for accessing the invoice anonymously',
    }),
  ),
  Activities: Schema.optionalKey(
    Schema.Array(InvoiceActivityApiModelSchema).annotate({
      description: 'List of invoice activities. Invoice audit log',
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(InvoiceAttachmentApiModelSchema).annotate({
      description: 'List of invoice attachments',
    }),
  ),
  Client: Schema.optionalKey(ClientDetailsApiModelSchema),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  DiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes as a discount' }),
  ),
  Duedate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  EnablePartialPayments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicate that the invoice allows the user to pay the invoice partially',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Invoice id' }),
  ),
  InvoiceCategoryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice was issued' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(InvoiceItemApiModelSchema).annotate({ description: 'List of invoice items' }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the invoice' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique invoice number' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(InvoiceGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this invoice',
    }),
  ),
  Payments: Schema.optionalKey(
    Schema.Array(InvoicePaymentApiModelSchema).annotate({
      description: 'List of invoice payments',
    }),
  ),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  RecurringProfile: Schema.optionalKey(InvoiceRecurringApiModelSchema),
  RecurringProfileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should send email reminders to client?' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
    }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the invoice without tax' }),
  ),
  TaxAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Amount that goes to the tax' }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of the invoice with tax' }),
  ),
}).annotate({ identifier: 'InvoiceFullDetailsApiModel' })

export type InvoiceFullDetailsApiModel = Schema.Schema.Type<typeof InvoiceFullDetailsApiModelSchema>

export const InvoiceMessageSchema = Schema.Struct({
  AttachPdf: Schema.optionalKey(Schema.Boolean),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Message: Schema.optionalKey(Schema.String),
  SendToSelf: Schema.optionalKey(Schema.Boolean),
  Subject: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.Literals(['SendInvoice', 'SendInvoiceReminder'])),
}).annotate({ identifier: 'InvoiceMessage' })

export type InvoiceMessage = Schema.Schema.Type<typeof InvoiceMessageSchema>

export const InvoiceUpdateAttachmentApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice attachment' }),
  ),
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'InvoiceUpdateAttachmentApiModel' })

export type InvoiceUpdateAttachmentApiModel = Schema.Schema.Type<
  typeof InvoiceUpdateAttachmentApiModelSchema
>

export const InvoiceUpdateItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Amount per unit' })),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional description attached to the invoice item' }),
  ),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage for the overall amount' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of invoice item' }),
  ),
  Quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Quantity in total used for the work type' }),
  ),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Tax applied on the item' }),
  ),
  TaxPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Work type (Name of the service)',
    }),
  ),
}).annotate({ identifier: 'InvoiceUpdateItemApiModel' })

export type InvoiceUpdateItemApiModel = Schema.Schema.Type<typeof InvoiceUpdateItemApiModelSchema>

export const InvoiceUpdateApiModelSchema = Schema.Struct({
  Attachments: Schema.optionalKey(
    Schema.Array(InvoiceUpdateAttachmentApiModelSchema).annotate({
      description: 'List of invoice attachments',
    }),
  ),
  ClientId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The client to whom this invoice is assigned',
    }),
  ),
  ClonedFromId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of the currency for the invoice amounts',
    }),
  ),
  Duedate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Invoice id' }),
  ),
  InvoiceCategoryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Indicates when the invoice was issued' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(InvoiceUpdateItemApiModelSchema).annotate({
      description: 'List of invoice items',
    }),
  ),
  Notes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal note regarding the invoice' }),
  ),
  Number: Schema.optionalKey(Schema.String.annotate({ description: 'Unique invoice number' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(InvoiceGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this invoice',
    }),
  ),
  PoNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique number generated by the buyer' }),
  ),
  RecurringProfile: Schema.optionalKey(InvoiceRecurringApiModelSchema),
  RecurringProfileId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should send email reminders to client?' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']).annotate({
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
    }),
  ),
  Terms: Schema.optionalKey(Schema.String.annotate({ description: 'Terms of agreement' })),
}).annotate({ identifier: 'InvoiceUpdateApiModel' })

export type InvoiceUpdateApiModel = Schema.Schema.Type<typeof InvoiceUpdateApiModelSchema>

export const InvoiceUriApiModelSchema = Schema.Struct({
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Unique link to the invoice' })),
}).annotate({ identifier: 'InvoiceUriApiModel' })

export type InvoiceUriApiModel = Schema.Schema.Type<typeof InvoiceUriApiModelSchema>

export const ListResultEstimationDetailsApiModelSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  ErrorMessages: Schema.optionalKey(Schema.Array(IErrorInfoSchema)),
  IsFaulted: Schema.optionalKey(Schema.Boolean),
  Result: Schema.optionalKey(Schema.Array(EstimationDetailsApiModelSchema)),
  TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ListResult_EstimationDetailsApiModel_' })

export type ListResultEstimationDetailsApiModel = Schema.Schema.Type<
  typeof ListResultEstimationDetailsApiModelSchema
>

export const ListResultInvoiceCategoryApiModelSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  ErrorMessages: Schema.optionalKey(Schema.Array(IErrorInfoSchema)),
  IsFaulted: Schema.optionalKey(Schema.Boolean),
  Result: Schema.optionalKey(Schema.Array(InvoiceCategoryApiModelSchema)),
  TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ListResult_InvoiceCategoryApiModel_' })

export type ListResultInvoiceCategoryApiModel = Schema.Schema.Type<
  typeof ListResultInvoiceCategoryApiModelSchema
>

export const ListResultInvoiceDetailsApiModelSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  ErrorMessages: Schema.optionalKey(Schema.Array(IErrorInfoSchema)),
  IsFaulted: Schema.optionalKey(Schema.Boolean),
  Result: Schema.optionalKey(Schema.Array(InvoiceDetailsApiModelSchema)),
  TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ListResult_InvoiceDetailsApiModel_' })

export type ListResultInvoiceDetailsApiModel = Schema.Schema.Type<
  typeof ListResultInvoiceDetailsApiModelSchema
>

export const OrderBillingDetailsApiModelSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String.annotate({ description: 'Client street and number' })),
  CountryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Client country id' }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Client name' })),
  PhoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Client phone number' })),
}).annotate({ identifier: 'OrderBillingDetailsApiModel' })

export type OrderBillingDetailsApiModel = Schema.Schema.Type<
  typeof OrderBillingDetailsApiModelSchema
>

export const OrderShippingDetailsApiModelSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.String.annotate({ description: 'Client street and number' })),
  CountryId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Client country id' }),
  ),
  Email: Schema.optionalKey(Schema.String.annotate({ description: 'Client email' })),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Client name' })),
  PhoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Client phone number' })),
}).annotate({ identifier: 'OrderShippingDetailsApiModel' })

export type OrderShippingDetailsApiModel = Schema.Schema.Type<
  typeof OrderShippingDetailsApiModelSchema
>

export const OrderDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String.annotate({ description: 'Product short link' })),
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  CouponCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Coupon to apply in order to get the discount' }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  DiscountAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Order id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  Note: Schema.optionalKey(Schema.String.annotate({ description: 'Customer note to seller' })),
  OrderBillingDetails: Schema.optionalKey(OrderBillingDetailsApiModelSchema),
  OrderShippingDetails: Schema.optionalKey(OrderShippingDetailsApiModelSchema),
  ProductId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product id' }),
  ),
  Referral: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represent the referral for this order' }),
  ),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ]).annotate({ description: 'Order status' }),
  ),
  SubTotalAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Sub total amount' })),
  TaxAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount' })),
  TotalAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Total amount' })),
  TotalWithShipping: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount with shipping' }),
  ),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'OrderDetailsApiModel' })

export type OrderDetailsApiModel = Schema.Schema.Type<typeof OrderDetailsApiModelSchema>

export const ListResultOrderDetailsApiModelSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  ErrorMessages: Schema.optionalKey(Schema.Array(IErrorInfoSchema)),
  IsFaulted: Schema.optionalKey(Schema.Boolean),
  Result: Schema.optionalKey(Schema.Array(OrderDetailsApiModelSchema)),
  TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ListResult_OrderDetailsApiModel_' })

export type ListResultOrderDetailsApiModel = Schema.Schema.Type<
  typeof ListResultOrderDetailsApiModelSchema
>

export const TaxSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  Percentage: Schema.optionalKey(Schema.Number),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'Tax' })

export type Tax = Schema.Schema.Type<typeof TaxSchema>

export const WorkTypeSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Title: Schema.optionalKey(Schema.String),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'WorkType' })

export type WorkType = Schema.Schema.Type<typeof WorkTypeSchema>

export const PaymentLinkItemSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number),
  DiscountAmount: Schema.optionalKey(Schema.Number),
  DiscountPercentage: Schema.optionalKey(Schema.Number),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PaymentLinkId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Quantity: Schema.optionalKey(Schema.Number),
  SubTotalAmount: Schema.optionalKey(Schema.Number),
  Tax: Schema.optionalKey(TaxSchema),
  TaxAmount: Schema.optionalKey(Schema.Number),
  TaxId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TaxPercentage: Schema.optionalKey(Schema.Number),
  TotalAmount: Schema.optionalKey(Schema.Number),
  WorkType: Schema.optionalKey(WorkTypeSchema),
  WorkTypeId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'PaymentLinkItem' })

export type PaymentLinkItem = Schema.Schema.Type<typeof PaymentLinkItemSchema>

export const UiLanguageSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  UiCulture: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UiLanguage' })

export type UiLanguage = Schema.Schema.Type<typeof UiLanguageSchema>

export const UserSettingsSchema = Schema.Struct({
  AccountantEmail: Schema.optionalKey(Schema.String),
  Address: Schema.optionalKey(Schema.String),
  ApiKey: Schema.optionalKey(Schema.String),
  ApiSecret: Schema.optionalKey(Schema.String),
  BackgroundImage: Schema.optionalKey(Schema.String),
  Bank: Schema.optionalKey(Schema.String),
  BankAccount: Schema.optionalKey(Schema.String),
  Cname: Schema.optionalKey(Schema.String),
  CompanyRegistrationNumber: Schema.optionalKey(Schema.String),
  Country: Schema.optionalKey(CountrySchema),
  CountryId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Currency: Schema.optionalKey(CurrencySchema),
  CurrencyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  CurrencySymbol: Schema.optionalKey(Schema.String),
  DefaultDateFormat: Schema.optionalKey(Schema.String),
  DefaultDueDateInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DoNotTrack: Schema.optionalKey(Schema.Boolean),
  EnableClientPortal: Schema.optionalKey(Schema.Boolean),
  EnablePredictiveInvoicing: Schema.optionalKey(Schema.Boolean),
  EnableRecurringInvoicing: Schema.optionalKey(Schema.Boolean),
  HasInvoiceLogo: Schema.optionalKey(Schema.Boolean),
  Iban: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceTemplate: Schema.optionalKey(Schema.Literals(['Default', 'Template1', 'Template2'])),
  InvoiceTemplateColorHex: Schema.optionalKey(Schema.String),
  PhoneNumber: Schema.optionalKey(Schema.String),
  Profession: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  ReceiveSmsNotifications: Schema.optionalKey(Schema.Boolean),
  ReferralProgram: Schema.optionalKey(Schema.Literals(['Enabled', 'Disabled'])),
  StoreCheckoutFields: Schema.optionalKey(
    Schema.Literals(['ShowMinimumRequiredFields', 'ShowAllFields']),
  ),
  StoreColorHex: Schema.optionalKey(Schema.String),
  StoreCurrency: Schema.optionalKey(CurrencySchema),
  StoreCurrencyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StoreCustomJavaScript: Schema.optionalKey(Schema.String),
  StoreDescription: Schema.optionalKey(Schema.String),
  StoreEmail: Schema.optionalKey(Schema.String),
  StoreLanguage: Schema.optionalKey(UiLanguageSchema),
  StoreLanguageId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StoreName: Schema.optionalKey(Schema.String),
  StorePurchaseEmailMessage: Schema.optionalKey(Schema.String),
  StorePurchaseThankYouMessage: Schema.optionalKey(Schema.String),
  StoreTextColorHex: Schema.optionalKey(Schema.String),
  StoreUrl: Schema.optionalKey(Schema.String),
  SubscribeToProductEmails: Schema.optionalKey(Schema.Boolean),
  Swift: Schema.optionalKey(Schema.String),
  Terms: Schema.optionalKey(Schema.String),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  UserSignature: Schema.optionalKey(Schema.String),
  VatNumber: Schema.optionalKey(Schema.String),
  YearsOfExperience: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'UserSettings' })

export type UserSettings = Schema.Schema.Type<typeof UserSettingsSchema>

export const SubscriptionPlanSchema = Schema.Struct({
  CancellatedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  CouponCode: Schema.optionalKey(Schema.String),
  CurrencyCode: Schema.optionalKey(Schema.String),
  ExternalIdentifier: Schema.optionalKey(Schema.String),
  Features: Schema.optionalKey(
    Schema.Array(Schema.Literals(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
  ),
  HasDuePayment: Schema.optionalKey(Schema.Boolean),
  HasDuePaymentSince: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Identifier: Schema.optionalKey(Schema.String),
  IsActive: Schema.optionalKey(Schema.Boolean),
  IsLifetime: Schema.optionalKey(Schema.Boolean),
  LastPaymentOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  MaxClients: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Name: Schema.optionalKey(Schema.String),
  OnHold: Schema.optionalKey(Schema.Boolean),
  OrderIdentifier: Schema.optionalKey(Schema.String),
  Price: Schema.optionalKey(Schema.Number),
  Recurrence: Schema.optionalKey(Schema.Literals(['Monthly', 'Yearly'])),
  SaleId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent']),
  ),
  SystemCancelationReason: Schema.optionalKey(Schema.Literals(['FailToCaptureFee', 'Fraud'])),
  TrialEndsOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  TrialNumberOfDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  TrialStartsOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'SubscriptionPlan' })

export type SubscriptionPlan = Schema.Schema.Type<typeof SubscriptionPlanSchema>

export const UserSchema = Schema.Struct({
  ActionNotificationsLastReadOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Email: Schema.optionalKey(Schema.String),
  ExternalConnections: Schema.optionalKey(Schema.Array(ExternalConnectionSchema)),
  HasBeenOnboarded: Schema.optionalKey(Schema.Boolean),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  IsLocked: Schema.optionalKey(Schema.Boolean),
  IsVerified: Schema.optionalKey(Schema.Boolean),
  KnowledgeNotificationsLastReadOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  LastSeenOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  Password: Schema.optionalKey(Schema.String),
  PasswordSalt: Schema.optionalKey(Schema.String),
  ReferralPath: Schema.optionalKey(Schema.String),
  ReferredUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ReferrerKey: Schema.optionalKey(Schema.String),
  Settings: Schema.optionalKey(UserSettingsSchema),
  Status: Schema.optionalKey(Schema.Literals(['Normal', 'Fraudlent', 'Locked'])),
  SubscriptionPlan: Schema.optionalKey(SubscriptionPlanSchema),
  Type: Schema.optionalKey(
    Schema.Literals(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
  ),
  Username: Schema.optionalKey(Schema.String),
  VerifiedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  YearsOfExperience: Schema.optionalKey(
    Schema.Literals(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
  ),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const PaymentLinkSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String),
  Client: Schema.optionalKey(ClientSchema),
  ClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Currency: Schema.optionalKey(CurrencySchema),
  CurrencyId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DiscountAmount: Schema.optionalKey(Schema.Number),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Invoice: Schema.optionalKey(InvoiceSchema),
  Items: Schema.optionalKey(Schema.Array(PaymentLinkItemSchema)),
  Number: Schema.optionalKey(Schema.String),
  SubTotalAmount: Schema.optionalKey(Schema.Number),
  TaxAmount: Schema.optionalKey(Schema.Number),
  TotalAmount: Schema.optionalKey(Schema.Number),
  User: Schema.optionalKey(UserSchema),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'PaymentLink' })

export type PaymentLink = Schema.Schema.Type<typeof PaymentLinkSchema>

export const ListResultPaymentLinkSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  ErrorMessages: Schema.optionalKey(Schema.Array(IErrorInfoSchema)),
  IsFaulted: Schema.optionalKey(Schema.Boolean),
  Result: Schema.optionalKey(Schema.Array(PaymentLinkSchema)),
  TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ListResult_PaymentLink_' })

export type ListResultPaymentLink = Schema.Schema.Type<typeof ListResultPaymentLinkSchema>

export const ProductDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String.annotate({ description: 'Product short link' })),
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  ButtonCallToAction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
    }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product id' }),
  ),
  IsFeatured: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate that the product is set as featured' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Active', 'NotAvailable', 'Inactive']).annotate({
      description: 'Product availability status',
    }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal amount of product' }),
  ),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of product' }),
  ),
  TotalWithShipping: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of product with shipping' }),
  ),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'ProductDetailsApiModel' })

export type ProductDetailsApiModel = Schema.Schema.Type<typeof ProductDetailsApiModelSchema>

export const ListResultProductDetailsApiModelSchema = Schema.Struct({
  Count: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
  ErrorMessages: Schema.optionalKey(Schema.Array(IErrorInfoSchema)),
  IsFaulted: Schema.optionalKey(Schema.Boolean),
  Result: Schema.optionalKey(Schema.Array(ProductDetailsApiModelSchema)),
  TotalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'ListResult_ProductDetailsApiModel_' })

export type ListResultProductDetailsApiModel = Schema.Schema.Type<
  typeof ListResultProductDetailsApiModelSchema
>

export const OrderAttachmentApiModelSchema = Schema.Struct({
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'OrderAttachmentApiModel' })

export type OrderAttachmentApiModel = Schema.Schema.Type<typeof OrderAttachmentApiModelSchema>

export const OrderItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Work item cost' })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'General description' })),
  ProductItemId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key product item id' }),
  ),
  Quantity: Schema.optionalKey(Schema.Number.annotate({ description: 'Work item quantity' })),
  ReferenceId: Schema.optionalKey(Schema.String.annotate({ description: 'Order SKU' })),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal amount of product' }),
  ),
  TaxAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount' })),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Tax id' }),
  ),
  TaxPercentage: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax percentage' })),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of product' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key work type id' }),
  ),
}).annotate({ identifier: 'OrderItemApiModel' })

export type OrderItemApiModel = Schema.Schema.Type<typeof OrderItemApiModelSchema>

export const OrderCreateApiModelSchema = Schema.Struct({
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(OrderAttachmentApiModelSchema).annotate({
      description: 'List of Order attachments',
    }),
  ),
  CouponCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Coupon to apply in order to get the discount' }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  DiscountAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount' })),
  Items: Schema.optionalKey(
    Schema.Array(OrderItemApiModelSchema).annotate({ description: 'List of Order items' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  Note: Schema.optionalKey(Schema.String.annotate({ description: 'Customer note to seller' })),
  OrderBillingDetails: Schema.optionalKey(OrderBillingDetailsApiModelSchema),
  OrderShippingDetails: Schema.optionalKey(OrderShippingDetailsApiModelSchema),
  ProductId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product id' }),
  ),
  Referral: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represent the referral for this order' }),
  ),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ]).annotate({ description: 'Order status' }),
  ),
  SubTotalAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Sub total amount' })),
  TaxAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount' })),
  TotalAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Total amount' })),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'OrderCreateApiModel' })

export type OrderCreateApiModel = Schema.Schema.Type<typeof OrderCreateApiModelSchema>

export const OrderDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of order to be deleted' }),
  ),
}).annotate({ identifier: 'OrderDeleteApiModel' })

export type OrderDeleteApiModel = Schema.Schema.Type<typeof OrderDeleteApiModelSchema>

export const OrderFullDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String.annotate({ description: 'Product short link' })),
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(OrderAttachmentApiModelSchema).annotate({
      description: 'List of Order attachments',
    }),
  ),
  CouponCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Coupon to apply in order to get the discount' }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  DiscountAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Order id' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(OrderItemApiModelSchema).annotate({ description: 'List of Order items' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  Note: Schema.optionalKey(Schema.String.annotate({ description: 'Customer note to seller' })),
  OrderBillingDetails: Schema.optionalKey(OrderBillingDetailsApiModelSchema),
  OrderShippingDetails: Schema.optionalKey(OrderShippingDetailsApiModelSchema),
  ProductId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product id' }),
  ),
  Referral: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represent the referral for this order' }),
  ),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      'PendingPayment',
      'Processing',
      'Shipped',
      'Completed',
      'OnHold',
      'Cancelled',
      'Refunded',
      'Failed',
    ]).annotate({ description: 'Order status' }),
  ),
  SubTotalAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Sub total amount' })),
  TaxAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount' })),
  TotalAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Total amount' })),
  TotalWithShipping: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount with shipping' }),
  ),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'OrderFullDetailsApiModel' })

export type OrderFullDetailsApiModel = Schema.Schema.Type<typeof OrderFullDetailsApiModelSchema>

export const PaymentGatewayInputFieldSchema = Schema.Struct({
  IsConfigurable: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(Schema.Literals(['Input', 'Dropdown'])),
  Value: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'PaymentGatewayInputField' })

export type PaymentGatewayInputField = Schema.Schema.Type<typeof PaymentGatewayInputFieldSchema>

export const PaymentGatewaySchema = Schema.Struct({
  CanDisconnect: Schema.optionalKey(Schema.Boolean),
  ClientImportUri: Schema.optionalKey(Schema.String),
  ConnectionType: Schema.optionalKey(Schema.Literals(['OAuth', 'InputFields', 'Dropdown'])),
  ExternalConnectionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Fields: Schema.optionalKey(Schema.Array(PaymentGatewayInputFieldSchema)),
  IsConnected: Schema.optionalKey(Schema.Boolean),
  IsEnabled: Schema.optionalKey(Schema.Boolean),
  MaximumAmount: Schema.optionalKey(Schema.Number),
  MinimumAmount: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.String),
  OAuthUri: Schema.optionalKey(Schema.String),
  RefundUri: Schema.optionalKey(Schema.String),
  SupportedCurrencies: Schema.optionalKey(Schema.Array(CurrencySchema)),
  SupportsClientsImport: Schema.optionalKey(Schema.Boolean),
  SupportsInstantCheckout: Schema.optionalKey(Schema.Boolean),
  SupportsRefund: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'PaymentGateway' })

export type PaymentGateway = Schema.Schema.Type<typeof PaymentGatewaySchema>

export const PaymentGatewayDetailsApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the payment gateway' })),
  SupportedCurrencies: Schema.optionalKey(
    Schema.Array(CurrencyApiModelSchema).annotate({ description: 'List of supported currencies.' }),
  ),
}).annotate({ identifier: 'PaymentGatewayDetailsApiModel' })

export type PaymentGatewayDetailsApiModel = Schema.Schema.Type<
  typeof PaymentGatewayDetailsApiModelSchema
>

export const PaymentLinkUriApiModelSchema = Schema.Struct({
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Unique link to the invoice' })),
}).annotate({ identifier: 'PaymentLinkUriApiModel' })

export type PaymentLinkUriApiModel = Schema.Schema.Type<typeof PaymentLinkUriApiModelSchema>

export const ProductAttachmentApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product attachment id' }),
  ),
  Link: Schema.optionalKey(Schema.String.annotate({ description: 'Link to the file' })),
  ObfuscatedFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
  Size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'File size number in bytes' }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(['External', 'Uploaded']).annotate({
      description: 'Type of the link (Attached or external)',
    }),
  ),
}).annotate({ identifier: 'ProductAttachmentApiModel' })

export type ProductAttachmentApiModel = Schema.Schema.Type<typeof ProductAttachmentApiModelSchema>

export const ProductCouponApiModelSchema = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Coupon to apply in order to get the discount' }),
  ),
  DiscountAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount' })),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product coupon id' }),
  ),
  ValidUntil: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Coupon expiration date' }),
  ),
}).annotate({ identifier: 'ProductCouponApiModel' })

export type ProductCouponApiModel = Schema.Schema.Type<typeof ProductCouponApiModelSchema>

export const ProductDiscountApiModelSchema = Schema.Struct({
  DiscountAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Discount amount' })),
  DiscountPercentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discount percentage' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product discount id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name' })),
  ValidFrom: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Discount start date' }),
  ),
  ValidTo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Discount expiration date' }),
  ),
}).annotate({ identifier: 'ProductDiscountApiModel' })

export type ProductDiscountApiModel = Schema.Schema.Type<typeof ProductDiscountApiModelSchema>

export const ProductItemApiModelSchema = Schema.Struct({
  Cost: Schema.optionalKey(Schema.Number.annotate({ description: 'Work item cost' })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'General description' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product item id' }),
  ),
  MinimumQuantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Minimum required quantity in order to buy a work item',
    }),
  ),
  ReferenceId: Schema.optionalKey(Schema.String.annotate({ description: 'Product SKU' })),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal amount of product' }),
  ),
  TaxAmount: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax amount' })),
  TaxId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Tax id' }),
  ),
  TaxPercentage: Schema.optionalKey(Schema.Number.annotate({ description: 'Tax percentage' })),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of product' }),
  ),
  WorkTypeId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key work type id' }),
  ),
}).annotate({ identifier: 'ProductItemApiModel' })

export type ProductItemApiModel = Schema.Schema.Type<typeof ProductItemApiModelSchema>

export const ProductGatewayApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Payment gateway name' })),
}).annotate({ identifier: 'ProductGatewayApiModel' })

export type ProductGatewayApiModel = Schema.Schema.Type<typeof ProductGatewayApiModelSchema>

export const ProductCreateApiModelSchema = Schema.Struct({
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(ProductAttachmentApiModelSchema).annotate({
      description: 'List of product attachments',
    }),
  ),
  ButtonCallToAction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
    }),
  ),
  Coupons: Schema.optionalKey(
    Schema.Array(ProductCouponApiModelSchema).annotate({ description: 'List of product coupons' }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  Discounts: Schema.optionalKey(
    Schema.Array(ProductDiscountApiModelSchema).annotate({
      description: 'List of product discounts',
    }),
  ),
  IsFeatured: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate that the product is set as featured' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(ProductItemApiModelSchema).annotate({ description: 'List of product items' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(ProductGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this product',
    }),
  ),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Active', 'NotAvailable', 'Inactive']).annotate({
      description: 'Product availability status',
    }),
  ),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'ProductCreateApiModel' })

export type ProductCreateApiModel = Schema.Schema.Type<typeof ProductCreateApiModelSchema>

export const ProductDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of product to be deleted' }),
  ),
}).annotate({ identifier: 'ProductDeleteApiModel' })

export type ProductDeleteApiModel = Schema.Schema.Type<typeof ProductDeleteApiModelSchema>

export const ProductFullDetailsApiModelSchema = Schema.Struct({
  AccessToken: Schema.optionalKey(Schema.String.annotate({ description: 'Product short link' })),
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(ProductAttachmentApiModelSchema).annotate({
      description: 'List of product attachments',
    }),
  ),
  ButtonCallToAction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
    }),
  ),
  Coupons: Schema.optionalKey(
    Schema.Array(ProductCouponApiModelSchema).annotate({ description: 'List of product coupons' }),
  ),
  Currency: Schema.optionalKey(CurrencyDetailsApiModelSchema),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  Discounts: Schema.optionalKey(
    Schema.Array(ProductDiscountApiModelSchema).annotate({
      description: 'List of product discounts',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product id' }),
  ),
  IsFeatured: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate that the product is set as featured' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(ProductItemApiModelSchema).annotate({ description: 'List of product items' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(ProductGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this product',
    }),
  ),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Active', 'NotAvailable', 'Inactive']).annotate({
      description: 'Product availability status',
    }),
  ),
  SubTotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Subtotal amount of product' }),
  ),
  TotalAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of product' }),
  ),
  TotalWithShipping: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total amount of product with shipping' }),
  ),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'ProductFullDetailsApiModel' })

export type ProductFullDetailsApiModel = Schema.Schema.Type<typeof ProductFullDetailsApiModelSchema>

export const ProductUpdateApiModelSchema = Schema.Struct({
  AfterPaymentDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'After payment description' }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(ProductAttachmentApiModelSchema).annotate({
      description: 'List of product attachments',
    }),
  ),
  ButtonCallToAction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Default button call to action\r\nEx: Buy now, subscribe, ...',
    }),
  ),
  Coupons: Schema.optionalKey(
    Schema.Array(ProductCouponApiModelSchema).annotate({ description: 'List of product coupons' }),
  ),
  CurrencyId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Foreign key Currency' }),
  ),
  Description: Schema.optionalKey(Schema.String.annotate({ description: 'Product description' })),
  Discounts: Schema.optionalKey(
    Schema.Array(ProductDiscountApiModelSchema).annotate({
      description: 'List of product discounts',
    }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Product id' }),
  ),
  IsFeatured: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicate that the product is set as featured' }),
  ),
  Items: Schema.optionalKey(
    Schema.Array(ProductItemApiModelSchema).annotate({ description: 'List of product items' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Product alias' })),
  PaymentGateways: Schema.optionalKey(
    Schema.Array(ProductGatewayApiModelSchema).annotate({
      description: 'List of enabled payment gateways for this product',
    }),
  ),
  ShippingAmount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client instructions for shipping' }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(['Active', 'NotAvailable', 'Inactive']).annotate({
      description: 'Product availability status',
    }),
  ),
  WhatHappensNextDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'What happens next description' }),
  ),
}).annotate({ identifier: 'ProductUpdateApiModel' })

export type ProductUpdateApiModel = Schema.Schema.Type<typeof ProductUpdateApiModelSchema>

export const QueryOptionsSchema = Schema.Struct({
  Page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'QueryOptions' })

export type QueryOptions = Schema.Schema.Type<typeof QueryOptionsSchema>

export const QueuedInvoiceSchema = Schema.Struct({
  ClonedFromId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Invoice: Schema.optionalKey(InvoiceSchema),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  RecurringProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  ScheduledFor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Status: Schema.optionalKey(Schema.Literals(['Pending', 'Cancelled', 'Failed', 'Processed'])),
  UserId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
}).annotate({ identifier: 'QueuedInvoice' })

export type QueuedInvoice = Schema.Schema.Type<typeof QueuedInvoiceSchema>

export const RecurringProfileSchema = Schema.Struct({
  DayOfMonth: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  DayOfWeek: Schema.optionalKey(
    Schema.Literals(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
  ),
  DueDateInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  EndOfRecurrance: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  InvoiceId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Month: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  RecurrancePattern: Schema.optionalKey(Schema.Literals(['Daily', 'Weekly', 'Monthly', 'Yearly'])),
  RecurranceValue: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  StartOfRecurrance: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  Status: Schema.optionalKey(Schema.Literals(['Pending', 'Active', 'Cancelled', 'Finished'])),
  Title: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'RecurringProfile' })

export type RecurringProfile = Schema.Schema.Type<typeof RecurringProfileSchema>

export const SearchRequestSchema = Schema.Struct({
  Order: Schema.optionalKey(Schema.Literals(['None', 'Asc', 'Desc'])),
  OrderBy: Schema.optionalKey(Schema.String),
  Page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  PageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  Query: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SearchRequest' })

export type SearchRequest = Schema.Schema.Type<typeof SearchRequestSchema>

export const SendEstimationToClientApiModelSchema = Schema.Struct({
  AttachPdf: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Should attach pdf file' })),
  EstimationId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the estimation' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the estimation' }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message to be embedded in the email' }),
  ),
  SendToSelf: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should email copy be send to self' }),
  ),
  Subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject for the email' })),
}).annotate({ identifier: 'SendEstimationToClientApiModel' })

export type SendEstimationToClientApiModel = Schema.Schema.Type<
  typeof SendEstimationToClientApiModelSchema
>

export const SendInvoiceToAccountantApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the invoice' }),
  ),
}).annotate({ identifier: 'SendInvoiceToAccountantApiModel' })

export type SendInvoiceToAccountantApiModel = Schema.Schema.Type<
  typeof SendInvoiceToAccountantApiModelSchema
>

export const SendInvoiceToClientApiModelSchema = Schema.Struct({
  AttachPdf: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Should attach pdf file' })),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the invoice' }),
  ),
  InvoiceId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of the invoice' }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message to be embedded in the email' }),
  ),
  SendToSelf: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Should email copy be send to self' }),
  ),
  Subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject for the email' })),
}).annotate({ identifier: 'SendInvoiceToClientApiModel' })

export type SendInvoiceToClientApiModel = Schema.Schema.Type<
  typeof SendInvoiceToClientApiModelSchema
>

export const TaxCreateApiModelSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the task' })),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
}).annotate({ identifier: 'TaxCreateApiModel' })

export type TaxCreateApiModel = Schema.Schema.Type<typeof TaxCreateApiModelSchema>

export const TaxDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Id of tax to be deleted' }),
  ),
}).annotate({ identifier: 'TaxDeleteApiModel' })

export type TaxDeleteApiModel = Schema.Schema.Type<typeof TaxDeleteApiModelSchema>

export const TaxDetailsApiModelSchema = Schema.Struct({
  CreatedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of creation' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the task' })),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
}).annotate({ identifier: 'TaxDetailsApiModel' })

export type TaxDetailsApiModel = Schema.Schema.Type<typeof TaxDetailsApiModelSchema>

export const TaxUpdateApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the task' })),
  Percentage: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Task percentage. Ex: 18%' }),
  ),
}).annotate({ identifier: 'TaxUpdateApiModel' })

export type TaxUpdateApiModel = Schema.Schema.Type<typeof TaxUpdateApiModelSchema>

export const UILanguageDetailsApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the country' })),
  UiCulture: Schema.optionalKey(Schema.String.annotate({ description: 'Ui culture options' })),
}).annotate({ identifier: 'UILanguageDetailsApiModel' })

export type UILanguageDetailsApiModel = Schema.Schema.Type<typeof UILanguageDetailsApiModelSchema>

export const WorkTypeCreateApiModelSchema = Schema.Struct({
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the title of of the work type (Logo design, development...)',
    }),
  ),
}).annotate({ identifier: 'WorkTypeCreateApiModel' })

export type WorkTypeCreateApiModel = Schema.Schema.Type<typeof WorkTypeCreateApiModelSchema>

export const WorkTypeDeleteApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Id of work type to be deleted',
    }),
  ),
}).annotate({ identifier: 'WorkTypeDeleteApiModel' })

export type WorkTypeDeleteApiModel = Schema.Schema.Type<typeof WorkTypeDeleteApiModelSchema>

export const WorkTypeDetailsApiModelSchema = Schema.Struct({
  CreatedOn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date of creation' }),
  ),
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the title of of the work type (Logo design, development...)',
    }),
  ),
}).annotate({ identifier: 'WorkTypeDetailsApiModel' })

export type WorkTypeDetailsApiModel = Schema.Schema.Type<typeof WorkTypeDetailsApiModelSchema>

export const WorkTypeUpdateApiModelSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Entity id' }),
  ),
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates the title of of the work type (Logo design, development...)',
    }),
  ),
}).annotate({ identifier: 'WorkTypeUpdateApiModel' })

export type WorkTypeUpdateApiModel = Schema.Schema.Type<typeof WorkTypeUpdateApiModelSchema>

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
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentLinkSchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(PaymentLinkSchema)),
    },
    'application/xml': { schema: resolver(Schema.toStandardSchemaV1(PaymentLinkSchema)) },
    'text/html': { schema: resolver(Schema.toStandardSchemaV1(PaymentLinkSchema)) },
    'text/json': { schema: resolver(Schema.toStandardSchemaV1(PaymentLinkSchema)) },
    'text/xml': { schema: resolver(Schema.toStandardSchemaV1(PaymentLinkSchema)) },
  },
  required: true,
}
