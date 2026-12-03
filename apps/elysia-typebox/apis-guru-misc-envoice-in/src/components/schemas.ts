import { t } from 'elysia'

export const ActivitySchema = t.Object({
  EstimationId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  EstimationNumber: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceNumber: t.Optional(t.String()),
  Link: t.Optional(t.String()),
  Message: t.Optional(t.String()),
  OrderId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  OrderNumber: t.Optional(t.String()),
  Type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ClientSchema = t.Object({
  Address: t.Optional(t.String()),
  ClientCountryId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ClientCurrencyId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  CompanyRegistrationNumber: t.Optional(t.String()),
  DefaultDueDateInDays: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Email: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  PhoneNumber: t.Optional(t.String()),
  UiLanguageId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Vat: t.Optional(t.String()),
})

export const AdditionalClientEmailSchema = t.Object({
  Client: t.Optional(ClientSchema),
  ClientId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Email: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const AdditionalClientEmailApiModelSchema = t.Object({
  Email: t.Optional(t.String({ description: 'CC' })),
})

export const ChangeOrderStatusApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order Id',
    }),
  ),
  Reason: t.Optional(t.String({ description: 'Reason for status change' })),
  Status: t.Optional(
    t.UnionEnum(
      [
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ],
      { description: 'New status of the order', default: undefined },
    ),
  ),
})

export const ChangeStatusApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Invoice Id',
    }),
  ),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], {
      description: 'New status of the invoice',
      default: undefined,
    }),
  ),
})

export const ClientCreateApiModelSchema = t.Object({
  AdditionalEmails: t.Optional(
    t.Array(AdditionalClientEmailApiModelSchema, {
      description: 'Client additional emails contact for CC',
    }),
  ),
  Address: t.Optional(t.String({ description: 'Client business address' })),
  ClientCountryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicates the country where the clients is from',
    }),
  ),
  ClientCurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicates the default system currency used by the user for the client',
    }),
  ),
  CompanyRegistrationNumber: t.Optional(
    t.String({ description: "Client's Company Registration Number" }),
  ),
  DefaultDueDateInDays: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client custom payment terms',
    }),
  ),
  Email: t.Optional(t.String({ description: 'Client email' })),
  Name: t.Optional(t.String({ description: 'Name of the client' })),
  PhoneNumber: t.Optional(t.String({ description: 'Client phone numer' })),
  UiLanguageId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold a value of the language in which the invoice will be sent',
    }),
  ),
  Vat: t.Optional(t.String({ description: "Client's VAT number" })),
})

export const ClientDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of client to be deleted',
    }),
  ),
})

export const ClientDetailsApiModelSchema = t.Object({
  AdditionalEmails: t.Optional(
    t.Array(AdditionalClientEmailApiModelSchema, {
      description: 'Client additional emails contact for CC',
    }),
  ),
  Address: t.Optional(t.String({ description: 'Client business address' })),
  ClientCountryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicates the country where the clients is from',
    }),
  ),
  ClientCurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicates the default system currency used by the user for the client',
    }),
  ),
  CompanyRegistrationNumber: t.Optional(
    t.String({ description: "Client's Company Registration Number" }),
  ),
  CreatedOn: t.Optional(t.Date({ description: 'Date of creation' })),
  DefaultDueDateInDays: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client custom payment terms',
    }),
  ),
  Email: t.Optional(t.String({ description: 'Client email' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the client' })),
  PhoneNumber: t.Optional(t.String({ description: 'Client phone numer' })),
  UiLanguageId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold a value of the language in which the invoice will be sent',
    }),
  ),
  Vat: t.Optional(t.String({ description: "Client's VAT number" })),
})

export const ClientUpdateApiModelSchema = t.Object({
  AdditionalEmails: t.Optional(
    t.Array(AdditionalClientEmailApiModelSchema, {
      description: 'Client additional emails contact for CC',
    }),
  ),
  Address: t.Optional(t.String({ description: 'Client business address' })),
  ClientCountryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicates the country where the clients is from',
    }),
  ),
  ClientCurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicates the default system currency used by the user for the client',
    }),
  ),
  CompanyRegistrationNumber: t.Optional(
    t.String({ description: "Client's Company Registration Number" }),
  ),
  DefaultDueDateInDays: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client custom payment terms',
    }),
  ),
  Email: t.Optional(t.String({ description: 'Client email' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the client' })),
  PhoneNumber: t.Optional(t.String({ description: 'Client phone numer' })),
  UiLanguageId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold a value of the language in which the invoice will be sent',
    }),
  ),
  Vat: t.Optional(t.String({ description: "Client's VAT number" })),
})

export const CountrySchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  Value: t.Optional(t.String()),
})

export const CountryDetailsApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the country' })),
  Value: t.Optional(t.String({ description: 'Country short code' })),
})

export const CurrencySchema = t.Object({
  Code: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  Symbol: t.Optional(t.String()),
  Value: t.Optional(t.String()),
})

export const CurrencyApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Name of the currency' })),
  Value: t.Optional(t.String({ description: 'Currency short code' })),
})

export const CurrencyDetailsApiModelSchema = t.Object({
  Code: t.Optional(t.String({ description: 'Currency short numeric code' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the country' })),
  Symbol: t.Optional(t.String({ description: 'Currency symbol' })),
  Value: t.Optional(t.String({ description: 'Currency short alpha code' })),
})

export const EstimationActivityApiModelSchema = t.Object({
  EstimationNumber: t.Optional(
    t.String({ description: 'Indicates to which estimation this activity refers to' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of estimation activity',
    }),
  ),
  Link: t.Optional(
    t.String({
      description:
        'Url which point out to a certain activity action. Ex: Click to view the payment',
    }),
  ),
  Message: t.Optional(t.String({ description: 'Message associated with the activity' })),
  Type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Type of the activity', default: undefined },
    ),
  ),
})

export const EstimationAttachmentApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of estimation attachment',
    }),
  ),
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const EstimationChangeStatusApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Estimation Id',
    }),
  ),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Accepted', 'Rejected'], {
      description: 'New status of the estimation',
      default: undefined,
    }),
  ),
})

export const EstimationCreateAttachmentApiModelSchema = t.Object({
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const EstimationCreateItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Amount per unit' })),
  Description: t.Optional(
    t.String({ description: 'Additional description attached to the estimation item' }),
  ),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage for the overall amount' }),
  ),
  Quantity: t.Optional(
    t.Number({ format: 'double', description: 'Quantity in total used for the work type' }),
  ),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Tax applied on the item',
    }),
  ),
  TaxPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Work type (Name of the service)',
    }),
  ),
})

export const EstimationGatewayApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Name of the payment gateway' })),
})

export const EstimationCreateApiModelSchema = t.Object({
  Attachments: t.Optional(
    t.Array(EstimationCreateAttachmentApiModelSchema, {
      description: 'List of estimation attachments',
    }),
  ),
  ClientId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The client to whom this estimation is assigned',
    }),
  ),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the currency for the estimation amounts',
    }),
  ),
  ExpiresOn: t.Optional(
    t.Date({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the estimation was issued' })),
  Items: t.Optional(
    t.Array(EstimationCreateItemApiModelSchema, { description: 'List of estimation items' }),
  ),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the estimation' })),
  Number: t.Optional(t.String({ description: 'Unique estimation number' })),
  PaymentGateways: t.Optional(
    t.Array(EstimationGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this estimation',
    }),
  ),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Accepted', 'Rejected'], {
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
})

export const EstimationDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of estimation to be deleted',
    }),
  ),
})

export const EstimationDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(
    t.String({
      description: 'Security access token used for accessing the estimation anonymously',
    }),
  ),
  Client: t.Optional(ClientDetailsApiModelSchema),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  DiscountAmount: t.Optional(
    t.Number({ format: 'double', description: 'Amount that goes as a discount' }),
  ),
  ExpiresOn: t.Optional(
    t.Date({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Estimation id',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the estimation was issued' })),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the estimation' })),
  Number: t.Optional(t.String({ description: 'Unique estimation number' })),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Accepted', 'Rejected'], {
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the estimation without tax' }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Amount that goes to the tax' })),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
  TotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the estimation with tax' }),
  ),
})

export const EstimationItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Amount per unit' })),
  Description: t.Optional(
    t.String({ description: 'Additional description attached to the estimation item' }),
  ),
  DiscountAmount: t.Optional(
    t.Number({ format: 'double', description: 'Amount that goes as a discount' }),
  ),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage for the overall amount' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of estimation item',
    }),
  ),
  Quantity: t.Optional(
    t.Number({ format: 'double', description: 'Quantity in total used for the work type' }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({
      format: 'double',
      description: 'Sub-Total amount of the estimation item (Amount without tax)',
    }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Amount that goes to the tax' })),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Tax applied on the item',
    }),
  ),
  TaxPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' }),
  ),
  TotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the estimation item' }),
  ),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Work type (Name of the service)',
    }),
  ),
})

export const EstimationFullDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(
    t.String({
      description: 'Security access token used for accessing the estimation anonymously',
    }),
  ),
  Activities: t.Optional(
    t.Array(EstimationActivityApiModelSchema, {
      description: 'List of estimation activities. estimation audit log',
    }),
  ),
  Attachments: t.Optional(
    t.Array(EstimationAttachmentApiModelSchema, { description: 'List of estimation attachments' }),
  ),
  Client: t.Optional(ClientDetailsApiModelSchema),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  DiscountAmount: t.Optional(
    t.Number({ format: 'double', description: 'Amount that goes as a discount' }),
  ),
  ExpiresOn: t.Optional(
    t.Date({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Estimation id',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the estimation was issued' })),
  Items: t.Optional(
    t.Array(EstimationItemApiModelSchema, { description: 'List of estimation items' }),
  ),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the estimation' })),
  Number: t.Optional(t.String({ description: 'Unique estimation number' })),
  PaymentGateways: t.Optional(
    t.Array(EstimationGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this estimation',
    }),
  ),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Accepted', 'Rejected'], {
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the estimation without tax' }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Amount that goes to the tax' })),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
  TotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the estimation with tax' }),
  ),
})

export const EstimationUpdateAttachmentApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of estimation attachment',
    }),
  ),
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const EstimationUpdateItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Amount per unit' })),
  Description: t.Optional(
    t.String({ description: 'Additional description attached to the estimation item' }),
  ),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage for the overall amount' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of estimation item',
    }),
  ),
  Quantity: t.Optional(
    t.Number({ format: 'double', description: 'Quantity in total used for the work type' }),
  ),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Tax applied on the item',
    }),
  ),
  TaxPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Work type (Name of the service)',
    }),
  ),
})

export const EstimationUpdateApiModelSchema = t.Object({
  Attachments: t.Optional(
    t.Array(EstimationUpdateAttachmentApiModelSchema, {
      description: 'List of estimation attachments',
    }),
  ),
  ClientId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The client to whom this estimation is assigned',
    }),
  ),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which estimation this estimation has been cloned from',
    }),
  ),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the currency for the estimation amounts',
    }),
  ),
  ExpiresOn: t.Optional(
    t.Date({ description: 'Indicates when the estimation will be proclamed as due' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'estimation id',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the estimation was issued' })),
  Items: t.Optional(
    t.Array(EstimationUpdateItemApiModelSchema, { description: 'List of estimation items' }),
  ),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the estimation' })),
  Number: t.Optional(t.String({ description: 'Unique estimation number' })),
  PaymentGateways: t.Optional(
    t.Array(EstimationGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this estimation',
    }),
  ),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Accepted', 'Rejected'], {
      description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
})

export const EstimationUriApiModelSchema = t.Object({
  Link: t.Optional(t.String({ description: 'Unique link to the estimation' })),
})

export const ExternalConnectionSchema = t.Object({
  AccessToken: t.Optional(t.String()),
  AccessTokenSecret: t.Optional(t.String()),
  Data: t.Optional(t.String()),
  ExpiresOn: t.Optional(t.Date()),
  ExternalUserId: t.Optional(t.String()),
  ExternalUsername: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Provider: t.Optional(t.String()),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const IErrorInfoSchema = t.Object({
  Code: t.ReadonlyOptional(t.String({ readOnly: true })),
  FaultMessage: t.ReadonlyOptional(t.String({ readOnly: true })),
  Group: t.ReadonlyOptional(t.String({ readOnly: true })),
  UserVisibleMessage: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const InvoiceAttachmentSchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Link: t.Optional(t.String()),
  ObfuscatedFileName: t.Optional(t.String()),
  OriginalFileName: t.Optional(t.String()),
  Size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Type: t.Optional(t.UnionEnum(['External', 'Uploaded'], { default: undefined })),
})

export const InvoiceItemSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double' })),
  Description: t.Optional(t.String()),
  DiscountAmount: t.Optional(t.Number({ format: 'double' })),
  DiscountPercentage: t.Optional(t.Number({ format: 'double' })),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Quantity: t.Optional(t.Number({ format: 'double' })),
  SubTotalAmount: t.Optional(t.Number({ format: 'double' })),
  TaxAmount: t.Optional(t.Number({ format: 'double' })),
  TaxId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  TaxPercentage: t.Optional(t.Number({ format: 'double' })),
  TotalAmount: t.Optional(t.Number({ format: 'double' })),
  WorkTypeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PaymentGatewayForInvoiceSchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
})

export const InvoiceSchema = t.Recursive((Self) =>
  t.Object({
    AccessToken: t.Optional(t.String()),
    Activities: t.Optional(t.Array(ActivitySchema)),
    Attachments: t.Optional(t.Array(InvoiceAttachmentSchema)),
    ClientId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ClonedFromId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    CurrencyId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    DiscountAmount: t.Optional(t.Number({ format: 'double' })),
    Duedate: t.Optional(t.Date()),
    EnablePartialPayments: t.Optional(t.Boolean()),
    EstimationId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    InvoiceCategoryId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    IsDigitallySigned: t.Optional(t.Boolean()),
    IssuedOn: t.Optional(t.Date()),
    Items: t.Optional(t.Array(InvoiceItemSchema)),
    Notes: t.Optional(t.String()),
    Number: t.Optional(t.String()),
    OrderId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    PaymentGateways: t.Optional(t.Array(PaymentGatewayForInvoiceSchema)),
    PaymentLinkId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Payments: t.Optional(
      t.Array(
        t.Object({
          Amount: t.Optional(t.Number({ format: 'double' })),
          Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
          Invoice: t.Optional(Self),
          InvoiceId: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          IsAutomatic: t.Optional(t.Boolean()),
          Note: t.Optional(t.String()),
          PaidOn: t.Optional(t.Date()),
          ReferenceId: t.Optional(t.String()),
          Type: t.Optional(
            t.UnionEnum(
              [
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
              ],
              { default: undefined },
            ),
          ),
        }),
      ),
    ),
    PoNumber: t.Optional(t.String()),
    RecurringProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ShouldSendReminders: t.Optional(t.Boolean()),
    Status: t.Optional(
      t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], { default: undefined }),
    ),
    SubTotalAmount: t.Optional(t.Number({ format: 'double' })),
    TaxAmount: t.Optional(t.Number({ format: 'double' })),
    Terms: t.Optional(t.String()),
    TotalAmount: t.Optional(t.Number({ format: 'double' })),
    UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
)

export const PaymentSchema = t.Object({
  Amount: t.Optional(t.Number({ format: 'double' })),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Invoice: t.Optional(InvoiceSchema),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  IsAutomatic: t.Optional(t.Boolean()),
  Note: t.Optional(t.String()),
  PaidOn: t.Optional(t.Date()),
  ReferenceId: t.Optional(t.String()),
  Type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
})

export const InvoiceActivityApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice activity',
    }),
  ),
  InvoiceNumber: t.Optional(
    t.String({ description: 'Indicates to which invoice this activity refers to' }),
  ),
  Link: t.Optional(
    t.String({
      description:
        'Url which point out to a certain activity action. Ex: Click to view the payment',
    }),
  ),
  Message: t.Optional(t.String({ description: 'Message associated with the activity' })),
  Type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Type of the activity', default: undefined },
    ),
  ),
})

export const InvoiceAttachmentApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice attachment',
    }),
  ),
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const InvoiceCategoryApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Category name' })),
})

export const InvoiceCategoryCreateApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Category name' })),
})

export const InvoiceCategoryDeleteApiModelSchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const InvoiceCategoryUpdateApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Category name' })),
})

export const InvoiceCreateAttachmentApiModelSchema = t.Object({
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const InvoiceCreateItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Amount per unit' })),
  Description: t.Optional(
    t.String({ description: 'Additional description attached to the invoice item' }),
  ),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage for the overall amount' }),
  ),
  Quantity: t.Optional(
    t.Number({ format: 'double', description: 'Quantity in total used for the work type' }),
  ),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Tax applied on the item',
    }),
  ),
  TaxPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Work type (Name of the service)',
    }),
  ),
})

export const InvoiceGatewayApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Name of the payment gateway' })),
})

export const InvoiceRecurringApiModelSchema = t.Object(
  {
    DayOfMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Day of month when the recurrance should happen',
      }),
    ),
    DayOfWeek: t.Optional(
      t.UnionEnum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], {
        description: 'Day when the recurrance should happen',
        default: undefined,
      }),
    ),
    DueDateInDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total number of days for the client to pay the invoice after issuing it',
      }),
    ),
    EndOfRecurrance: t.Optional(
      t.Date({ description: 'Indcate the date when the recurrance should stop' }),
    ),
    Month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Month when the recurrance should happen',
      }),
    ),
    RecurrancePattern: t.Optional(
      t.UnionEnum(['Daily', 'Weekly', 'Monthly', 'Yearly'], {
        description: 'How often the recurrance occurs',
        default: undefined,
      }),
    ),
    RecurranceValue: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
      }),
    ),
    StartOfRecurrance: t.Optional(
      t.Date({ description: 'Indcate the date when the recurrance has started' }),
    ),
    Status: t.Optional(
      t.UnionEnum(['Pending', 'Active', 'Cancelled', 'Finished'], {
        description: 'The status of the recurrance',
        default: undefined,
      }),
    ),
    Title: t.Optional(
      t.String({
        description:
          'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
      }),
    ),
  },
  { description: 'Definition of invoice recurring profile' },
)

export const InvoiceCreateApiModelSchema = t.Object({
  Attachments: t.Optional(
    t.Array(InvoiceCreateAttachmentApiModelSchema, { description: 'List of invoice attachments' }),
  ),
  ClientId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The client to whom this invoice is assigned',
    }),
  ),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the currency for the invoice amounts',
    }),
  ),
  Duedate: t.Optional(
    t.Date({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  InvoiceCategoryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the invoice was issued' })),
  Items: t.Optional(
    t.Array(InvoiceCreateItemApiModelSchema, { description: 'List of invoice items' }),
  ),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the invoice' })),
  Number: t.Optional(t.String({ description: 'Unique invoice number' })),
  PaymentGateways: t.Optional(
    t.Array(InvoiceGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this invoice',
    }),
  ),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  RecurringProfile: t.Optional(InvoiceRecurringApiModelSchema),
  RecurringProfileId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: t.Optional(
    t.Boolean({ description: 'Should send email reminders to client?' }),
  ),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], {
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
})

export const InvoiceDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice to be deleted',
    }),
  ),
})

export const InvoiceDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(
    t.String({ description: 'Security access token used for accessing the invoice anonymously' }),
  ),
  Client: t.Optional(ClientDetailsApiModelSchema),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  DiscountAmount: t.Optional(
    t.Number({ format: 'double', description: 'Amount that goes as a discount' }),
  ),
  Duedate: t.Optional(
    t.Date({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  EnablePartialPayments: t.Optional(
    t.Boolean({
      description: 'Indicate that the invoice allows the user to pay the invoice partially',
    }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Invoice id',
    }),
  ),
  InvoiceCategoryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the invoice was issued' })),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the invoice' })),
  Number: t.Optional(t.String({ description: 'Unique invoice number' })),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  RecurringProfile: t.Optional(InvoiceRecurringApiModelSchema),
  RecurringProfileId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: t.Optional(
    t.Boolean({ description: 'Should send email reminders to client?' }),
  ),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], {
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the invoice without tax' }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Amount that goes to the tax' })),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
  TotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the invoice with tax' }),
  ),
})

export const InvoiceItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Amount per unit' })),
  Description: t.Optional(
    t.String({ description: 'Additional description attached to the invoice item' }),
  ),
  DiscountAmount: t.Optional(
    t.Number({ format: 'double', description: 'Amount that goes as a discount' }),
  ),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage for the overall amount' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice item',
    }),
  ),
  Quantity: t.Optional(
    t.Number({ format: 'double', description: 'Quantity in total used for the work type' }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({
      format: 'double',
      description: 'Sub-Total amount of the invoice item (Amount without tax)',
    }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Amount that goes to the tax' })),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Tax applied on the item',
    }),
  ),
  TaxPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' }),
  ),
  TotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the invoice item' }),
  ),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Work type (Name of the service)',
    }),
  ),
})

export const InvoicePaymentApiModelSchema = t.Object({
  Amount: t.Optional(t.Number({ format: 'double', description: 'Total amount of the payment' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice payment',
    }),
  ),
  IsAutomatic: t.Optional(
    t.Boolean({ description: 'Indicate if the payment is automatic or manual' }),
  ),
  Note: t.Optional(t.String({ description: 'Internal payment note' })),
  PaidOn: t.Optional(t.Date({ description: 'When the payment was done by the client' })),
  ReferenceId: t.Optional(t.String({ description: 'Id of the payment' })),
  Type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Type of payment', default: undefined },
    ),
  ),
})

export const InvoiceFullDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(
    t.String({ description: 'Security access token used for accessing the invoice anonymously' }),
  ),
  Activities: t.Optional(
    t.Array(InvoiceActivityApiModelSchema, {
      description: 'List of invoice activities. Invoice audit log',
    }),
  ),
  Attachments: t.Optional(
    t.Array(InvoiceAttachmentApiModelSchema, { description: 'List of invoice attachments' }),
  ),
  Client: t.Optional(ClientDetailsApiModelSchema),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  DiscountAmount: t.Optional(
    t.Number({ format: 'double', description: 'Amount that goes as a discount' }),
  ),
  Duedate: t.Optional(
    t.Date({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  EnablePartialPayments: t.Optional(
    t.Boolean({
      description: 'Indicate that the invoice allows the user to pay the invoice partially',
    }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Invoice id',
    }),
  ),
  InvoiceCategoryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the invoice was issued' })),
  Items: t.Optional(t.Array(InvoiceItemApiModelSchema, { description: 'List of invoice items' })),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the invoice' })),
  Number: t.Optional(t.String({ description: 'Unique invoice number' })),
  PaymentGateways: t.Optional(
    t.Array(InvoiceGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this invoice',
    }),
  ),
  Payments: t.Optional(
    t.Array(InvoicePaymentApiModelSchema, { description: 'List of invoice payments' }),
  ),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  RecurringProfile: t.Optional(InvoiceRecurringApiModelSchema),
  RecurringProfileId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: t.Optional(
    t.Boolean({ description: 'Should send email reminders to client?' }),
  ),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], {
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the invoice without tax' }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Amount that goes to the tax' })),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
  TotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of the invoice with tax' }),
  ),
})

export const InvoiceMessageSchema = t.Object({
  AttachPdf: t.Optional(t.Boolean()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Message: t.Optional(t.String()),
  SendToSelf: t.Optional(t.Boolean()),
  Subject: t.Optional(t.String()),
  Type: t.Optional(t.UnionEnum(['SendInvoice', 'SendInvoiceReminder'], { default: undefined })),
})

export const InvoiceUpdateAttachmentApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice attachment',
    }),
  ),
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const InvoiceUpdateItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Amount per unit' })),
  Description: t.Optional(
    t.String({ description: 'Additional description attached to the invoice item' }),
  ),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage for the overall amount' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of invoice item',
    }),
  ),
  Quantity: t.Optional(
    t.Number({ format: 'double', description: 'Quantity in total used for the work type' }),
  ),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Tax applied on the item',
    }),
  ),
  TaxPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' }),
  ),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Work type (Name of the service)',
    }),
  ),
})

export const InvoiceUpdateApiModelSchema = t.Object({
  Attachments: t.Optional(
    t.Array(InvoiceUpdateAttachmentApiModelSchema, { description: 'List of invoice attachments' }),
  ),
  ClientId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The client to whom this invoice is assigned',
    }),
  ),
  ClonedFromId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Indicate from which invoice this invoice has been cloned from',
    }),
  ),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the currency for the invoice amounts',
    }),
  ),
  Duedate: t.Optional(
    t.Date({ description: 'Indicates when the invoice will be proclamed as due' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Invoice id',
    }),
  ),
  InvoiceCategoryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the invoice category',
    }),
  ),
  IssuedOn: t.Optional(t.Date({ description: 'Indicates when the invoice was issued' })),
  Items: t.Optional(
    t.Array(InvoiceUpdateItemApiModelSchema, { description: 'List of invoice items' }),
  ),
  Notes: t.Optional(t.String({ description: 'Internal note regarding the invoice' })),
  Number: t.Optional(t.String({ description: 'Unique invoice number' })),
  PaymentGateways: t.Optional(
    t.Array(InvoiceGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this invoice',
    }),
  ),
  PoNumber: t.Optional(t.String({ description: 'Unique number generated by the buyer' })),
  RecurringProfile: t.Optional(InvoiceRecurringApiModelSchema),
  RecurringProfileId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Hold the id of the recurring profile',
    }),
  ),
  ShouldSendReminders: t.Optional(
    t.Boolean({ description: 'Should send email reminders to client?' }),
  ),
  Status: t.Optional(
    t.UnionEnum(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void'], {
      description: 'Indicate the status of the invoice (paid/unpaid/overdue)',
      default: undefined,
    }),
  ),
  Terms: t.Optional(t.String({ description: 'Terms of agreement' })),
})

export const InvoiceUriApiModelSchema = t.Object({
  Link: t.Optional(t.String({ description: 'Unique link to the invoice' })),
})

export const ListResultEstimationDetailsApiModelSchema = t.Object({
  Count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  ErrorMessages: t.Optional(t.Array(IErrorInfoSchema)),
  IsFaulted: t.Optional(t.Boolean()),
  Result: t.Optional(t.Array(EstimationDetailsApiModelSchema)),
  TotalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ListResultInvoiceCategoryApiModelSchema = t.Object({
  Count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  ErrorMessages: t.Optional(t.Array(IErrorInfoSchema)),
  IsFaulted: t.Optional(t.Boolean()),
  Result: t.Optional(t.Array(InvoiceCategoryApiModelSchema)),
  TotalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ListResultInvoiceDetailsApiModelSchema = t.Object({
  Count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  ErrorMessages: t.Optional(t.Array(IErrorInfoSchema)),
  IsFaulted: t.Optional(t.Boolean()),
  Result: t.Optional(t.Array(InvoiceDetailsApiModelSchema)),
  TotalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const OrderBillingDetailsApiModelSchema = t.Object({
  Address: t.Optional(t.String({ description: 'Client street and number' })),
  CountryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client country id',
    }),
  ),
  Email: t.Optional(t.String({ description: 'Client email' })),
  Name: t.Optional(t.String({ description: 'Client name' })),
  PhoneNumber: t.Optional(t.String({ description: 'Client phone number' })),
})

export const OrderShippingDetailsApiModelSchema = t.Object({
  Address: t.Optional(t.String({ description: 'Client street and number' })),
  CountryId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Client country id',
    }),
  ),
  Email: t.Optional(t.String({ description: 'Client email' })),
  Name: t.Optional(t.String({ description: 'Client name' })),
  PhoneNumber: t.Optional(t.String({ description: 'Client phone number' })),
})

export const OrderDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(t.String({ description: 'Product short link' })),
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  CouponCode: t.Optional(t.String({ description: 'Coupon to apply in order to get the discount' })),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  DiscountAmount: t.Optional(t.Number({ format: 'double', description: 'Discount amount' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  Note: t.Optional(t.String({ description: 'Customer note to seller' })),
  OrderBillingDetails: t.Optional(OrderBillingDetailsApiModelSchema),
  OrderShippingDetails: t.Optional(OrderShippingDetailsApiModelSchema),
  ProductId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product id',
    }),
  ),
  Referral: t.Optional(t.String({ description: 'Represent the referral for this order' })),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(
      [
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ],
      { description: 'Order status', default: undefined },
    ),
  ),
  SubTotalAmount: t.Optional(t.Number({ format: 'double', description: 'Sub total amount' })),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Tax amount' })),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount' })),
  TotalWithShipping: t.Optional(
    t.Number({ format: 'double', description: 'Total amount with shipping' }),
  ),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const ListResultOrderDetailsApiModelSchema = t.Object({
  Count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  ErrorMessages: t.Optional(t.Array(IErrorInfoSchema)),
  IsFaulted: t.Optional(t.Boolean()),
  Result: t.Optional(t.Array(OrderDetailsApiModelSchema)),
  TotalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const TaxSchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  Percentage: t.Optional(t.Number({ format: 'double' })),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const WorkTypeSchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Title: t.Optional(t.String()),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PaymentLinkItemSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double' })),
  DiscountAmount: t.Optional(t.Number({ format: 'double' })),
  DiscountPercentage: t.Optional(t.Number({ format: 'double' })),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  PaymentLinkId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Quantity: t.Optional(t.Number({ format: 'double' })),
  SubTotalAmount: t.Optional(t.Number({ format: 'double' })),
  Tax: t.Optional(TaxSchema),
  TaxAmount: t.Optional(t.Number({ format: 'double' })),
  TaxId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  TaxPercentage: t.Optional(t.Number({ format: 'double' })),
  TotalAmount: t.Optional(t.Number({ format: 'double' })),
  WorkType: t.Optional(WorkTypeSchema),
  WorkTypeId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const UiLanguageSchema = t.Object({
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  UiCulture: t.Optional(t.String()),
})

export const UserSettingsSchema = t.Object({
  AccountantEmail: t.Optional(t.String()),
  Address: t.Optional(t.String()),
  ApiKey: t.Optional(t.String()),
  ApiSecret: t.Optional(t.String()),
  BackgroundImage: t.Optional(t.String()),
  Bank: t.Optional(t.String()),
  BankAccount: t.Optional(t.String()),
  Cname: t.Optional(t.String()),
  CompanyRegistrationNumber: t.Optional(t.String()),
  Country: t.Optional(CountrySchema),
  CountryId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Currency: t.Optional(CurrencySchema),
  CurrencyId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  CurrencySymbol: t.Optional(t.String()),
  DefaultDateFormat: t.Optional(t.String()),
  DefaultDueDateInDays: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  DoNotTrack: t.Optional(t.Boolean()),
  EnableClientPortal: t.Optional(t.Boolean()),
  EnablePredictiveInvoicing: t.Optional(t.Boolean()),
  EnableRecurringInvoicing: t.Optional(t.Boolean()),
  HasInvoiceLogo: t.Optional(t.Boolean()),
  Iban: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceTemplate: t.Optional(
    t.UnionEnum(['Default', 'Template1', 'Template2'], { default: undefined }),
  ),
  InvoiceTemplateColorHex: t.Optional(t.String()),
  PhoneNumber: t.Optional(t.String()),
  Profession: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  ReceiveSmsNotifications: t.Optional(t.Boolean()),
  ReferralProgram: t.Optional(t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })),
  StoreCheckoutFields: t.Optional(
    t.UnionEnum(['ShowMinimumRequiredFields', 'ShowAllFields'], { default: undefined }),
  ),
  StoreColorHex: t.Optional(t.String()),
  StoreCurrency: t.Optional(CurrencySchema),
  StoreCurrencyId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StoreCustomJavaScript: t.Optional(t.String()),
  StoreDescription: t.Optional(t.String()),
  StoreEmail: t.Optional(t.String()),
  StoreLanguage: t.Optional(UiLanguageSchema),
  StoreLanguageId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StoreName: t.Optional(t.String()),
  StorePurchaseEmailMessage: t.Optional(t.String()),
  StorePurchaseThankYouMessage: t.Optional(t.String()),
  StoreTextColorHex: t.Optional(t.String()),
  StoreUrl: t.Optional(t.String()),
  SubscribeToProductEmails: t.Optional(t.Boolean()),
  Swift: t.Optional(t.String()),
  Terms: t.Optional(t.String()),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UserSignature: t.Optional(t.String()),
  VatNumber: t.Optional(t.String()),
  YearsOfExperience: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const SubscriptionPlanSchema = t.Object({
  CancellatedOn: t.Optional(t.Date()),
  CouponCode: t.Optional(t.String()),
  CurrencyCode: t.Optional(t.String()),
  ExternalIdentifier: t.Optional(t.String()),
  Features: t.Optional(
    t.Array(
      t.UnionEnum(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'], {
        default: undefined,
      }),
    ),
  ),
  HasDuePayment: t.Optional(t.Boolean()),
  HasDuePaymentSince: t.Optional(t.Date()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Identifier: t.Optional(t.String()),
  IsActive: t.Optional(t.Boolean()),
  IsLifetime: t.Optional(t.Boolean()),
  LastPaymentOn: t.Optional(t.Date()),
  MaxClients: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  OnHold: t.Optional(t.Boolean()),
  OrderIdentifier: t.Optional(t.String()),
  Price: t.Optional(t.Number({ format: 'double' })),
  Recurrence: t.Optional(t.UnionEnum(['Monthly', 'Yearly'], { default: undefined })),
  SaleId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  Status: t.Optional(
    t.UnionEnum(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent'], {
      default: undefined,
    }),
  ),
  SystemCancelationReason: t.Optional(
    t.UnionEnum(['FailToCaptureFee', 'Fraud'], { default: undefined }),
  ),
  TrialEndsOn: t.Optional(t.Date()),
  TrialNumberOfDays: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  TrialStartsOn: t.Optional(t.Date()),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const UserSchema = t.Object({
  ActionNotificationsLastReadOn: t.Optional(t.Date()),
  Email: t.Optional(t.String()),
  ExternalConnections: t.Optional(t.Array(ExternalConnectionSchema)),
  HasBeenOnboarded: t.Optional(t.Boolean()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  IsLocked: t.Optional(t.Boolean()),
  IsVerified: t.Optional(t.Boolean()),
  KnowledgeNotificationsLastReadOn: t.Optional(t.Date()),
  LastSeenOn: t.Optional(t.Date()),
  Name: t.Optional(t.String()),
  Password: t.Optional(t.String()),
  PasswordSalt: t.Optional(t.String()),
  ReferralPath: t.Optional(t.String()),
  ReferredUsers: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ReferrerKey: t.Optional(t.String()),
  Settings: t.Optional(UserSettingsSchema),
  Status: t.Optional(t.UnionEnum(['Normal', 'Fraudlent', 'Locked'], { default: undefined })),
  SubscriptionPlan: t.Optional(SubscriptionPlanSchema),
  Type: t.Optional(
    t.UnionEnum(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator'], {
      default: undefined,
    }),
  ),
  Username: t.Optional(t.String()),
  VerifiedOn: t.Optional(t.Date()),
  YearsOfExperience: t.Optional(
    t.UnionEnum(['One', 'OneToThree', 'ThreeToFive', 'SixPlus'], { default: undefined }),
  ),
})

export const PaymentLinkSchema = t.Object({
  AccessToken: t.Optional(t.String()),
  Client: t.Optional(ClientSchema),
  ClientId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Currency: t.Optional(CurrencySchema),
  CurrencyId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  DiscountAmount: t.Optional(t.Number({ format: 'double' })),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Invoice: t.Optional(InvoiceSchema),
  Items: t.Optional(t.Array(PaymentLinkItemSchema)),
  Number: t.Optional(t.String()),
  SubTotalAmount: t.Optional(t.Number({ format: 'double' })),
  TaxAmount: t.Optional(t.Number({ format: 'double' })),
  TotalAmount: t.Optional(t.Number({ format: 'double' })),
  User: t.Optional(UserSchema),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ListResultPaymentLinkSchema = t.Object({
  Count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  ErrorMessages: t.Optional(t.Array(IErrorInfoSchema)),
  IsFaulted: t.Optional(t.Boolean()),
  Result: t.Optional(t.Array(PaymentLinkSchema)),
  TotalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ProductDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(t.String({ description: 'Product short link' })),
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  ButtonCallToAction: t.Optional(
    t.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
  ),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product id',
    }),
  ),
  IsFeatured: t.Optional(
    t.Boolean({ description: 'Indicate that the product is set as featured' }),
  ),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(['Active', 'NotAvailable', 'Inactive'], {
      description: 'Product availability status',
      default: undefined,
    }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Subtotal amount of product' }),
  ),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount of product' })),
  TotalWithShipping: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of product with shipping' }),
  ),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const ListResultProductDetailsApiModelSchema = t.Object({
  Count: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  ErrorMessages: t.Optional(t.Array(IErrorInfoSchema)),
  IsFaulted: t.Optional(t.Boolean()),
  Result: t.Optional(t.Array(ProductDetailsApiModelSchema)),
  TotalCount: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const OrderAttachmentApiModelSchema = t.Object({
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const OrderItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Work item cost' })),
  Description: t.Optional(t.String({ description: 'General description' })),
  ProductItemId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key product item id',
    }),
  ),
  Quantity: t.Optional(t.Number({ format: 'double', description: 'Work item quantity' })),
  ReferenceId: t.Optional(t.String({ description: 'Order SKU' })),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Subtotal amount of product' }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Tax amount' })),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Tax id',
    }),
  ),
  TaxPercentage: t.Optional(t.Number({ format: 'double', description: 'Tax percentage' })),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount of product' })),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key work type id',
    }),
  ),
})

export const OrderCreateApiModelSchema = t.Object({
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  Attachments: t.Optional(
    t.Array(OrderAttachmentApiModelSchema, { description: 'List of Order attachments' }),
  ),
  CouponCode: t.Optional(t.String({ description: 'Coupon to apply in order to get the discount' })),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  DiscountAmount: t.Optional(t.Number({ format: 'double', description: 'Discount amount' })),
  Items: t.Optional(t.Array(OrderItemApiModelSchema, { description: 'List of Order items' })),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  Note: t.Optional(t.String({ description: 'Customer note to seller' })),
  OrderBillingDetails: t.Optional(OrderBillingDetailsApiModelSchema),
  OrderShippingDetails: t.Optional(OrderShippingDetailsApiModelSchema),
  ProductId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product id',
    }),
  ),
  Referral: t.Optional(t.String({ description: 'Represent the referral for this order' })),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(
      [
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ],
      { description: 'Order status', default: undefined },
    ),
  ),
  SubTotalAmount: t.Optional(t.Number({ format: 'double', description: 'Sub total amount' })),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Tax amount' })),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount' })),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const OrderDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of order to be deleted',
    }),
  ),
})

export const OrderFullDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(t.String({ description: 'Product short link' })),
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  Attachments: t.Optional(
    t.Array(OrderAttachmentApiModelSchema, { description: 'List of Order attachments' }),
  ),
  CouponCode: t.Optional(t.String({ description: 'Coupon to apply in order to get the discount' })),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  DiscountAmount: t.Optional(t.Number({ format: 'double', description: 'Discount amount' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Order id',
    }),
  ),
  Items: t.Optional(t.Array(OrderItemApiModelSchema, { description: 'List of Order items' })),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  Note: t.Optional(t.String({ description: 'Customer note to seller' })),
  OrderBillingDetails: t.Optional(OrderBillingDetailsApiModelSchema),
  OrderShippingDetails: t.Optional(OrderShippingDetailsApiModelSchema),
  ProductId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product id',
    }),
  ),
  Referral: t.Optional(t.String({ description: 'Represent the referral for this order' })),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(
      [
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ],
      { description: 'Order status', default: undefined },
    ),
  ),
  SubTotalAmount: t.Optional(t.Number({ format: 'double', description: 'Sub total amount' })),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Tax amount' })),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount' })),
  TotalWithShipping: t.Optional(
    t.Number({ format: 'double', description: 'Total amount with shipping' }),
  ),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const PaymentGatewayInputFieldSchema = t.Object({
  IsConfigurable: t.Optional(t.Boolean()),
  Name: t.Optional(t.String()),
  Type: t.Optional(t.UnionEnum(['Input', 'Dropdown'], { default: undefined })),
  Value: t.Optional(t.String()),
  Values: t.Optional(t.Array(t.String())),
})

export const PaymentGatewaySchema = t.Object({
  CanDisconnect: t.Optional(t.Boolean()),
  ClientImportUri: t.Optional(t.String()),
  ConnectionType: t.Optional(
    t.UnionEnum(['OAuth', 'InputFields', 'Dropdown'], { default: undefined }),
  ),
  ExternalConnectionId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Fields: t.Optional(t.Array(PaymentGatewayInputFieldSchema)),
  IsConnected: t.Optional(t.Boolean()),
  IsEnabled: t.Optional(t.Boolean()),
  MaximumAmount: t.Optional(t.Number({ format: 'double' })),
  MinimumAmount: t.Optional(t.Number({ format: 'double' })),
  Name: t.Optional(t.String()),
  OAuthUri: t.Optional(t.String()),
  RefundUri: t.Optional(t.String()),
  SupportedCurrencies: t.Optional(t.Array(CurrencySchema)),
  SupportsClientsImport: t.Optional(t.Boolean()),
  SupportsInstantCheckout: t.Optional(t.Boolean()),
  SupportsRefund: t.Optional(t.Boolean()),
})

export const PaymentGatewayDetailsApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Name of the payment gateway' })),
  SupportedCurrencies: t.Optional(
    t.Array(CurrencyApiModelSchema, { description: 'List of supported currencies.' }),
  ),
})

export const PaymentLinkUriApiModelSchema = t.Object({
  Link: t.Optional(t.String({ description: 'Unique link to the invoice' })),
})

export const ProductAttachmentApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product attachment id',
    }),
  ),
  Link: t.Optional(t.String({ description: 'Link to the file' })),
  ObfuscatedFileName: t.Optional(
    t.String({ description: 'Hashed file name to avoid url wildguessing' }),
  ),
  OriginalFileName: t.Optional(t.String({ description: 'Name of the file' })),
  Size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'File size number in bytes',
    }),
  ),
  Type: t.Optional(
    t.UnionEnum(['External', 'Uploaded'], {
      description: 'Type of the link (Attached or external)',
      default: undefined,
    }),
  ),
})

export const ProductCouponApiModelSchema = t.Object({
  Code: t.Optional(t.String({ description: 'Coupon to apply in order to get the discount' })),
  DiscountAmount: t.Optional(t.Number({ format: 'double', description: 'Discount amount' })),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product coupon id',
    }),
  ),
  ValidUntil: t.Optional(t.Date({ description: 'Coupon expiration date' })),
})

export const ProductDiscountApiModelSchema = t.Object({
  DiscountAmount: t.Optional(t.Number({ format: 'double', description: 'Discount amount' })),
  DiscountPercentage: t.Optional(
    t.Number({ format: 'double', description: 'Discount percentage' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product discount id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name' })),
  ValidFrom: t.Optional(t.Date({ description: 'Discount start date' })),
  ValidTo: t.Optional(t.Date({ description: 'Discount expiration date' })),
})

export const ProductItemApiModelSchema = t.Object({
  Cost: t.Optional(t.Number({ format: 'double', description: 'Work item cost' })),
  Description: t.Optional(t.String({ description: 'General description' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product item id',
    }),
  ),
  MinimumQuantity: t.Optional(
    t.Number({
      format: 'double',
      description: 'Minimum required quantity in order to buy a work item',
    }),
  ),
  ReferenceId: t.Optional(t.String({ description: 'Product SKU' })),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Subtotal amount of product' }),
  ),
  TaxAmount: t.Optional(t.Number({ format: 'double', description: 'Tax amount' })),
  TaxId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Tax id',
    }),
  ),
  TaxPercentage: t.Optional(t.Number({ format: 'double', description: 'Tax percentage' })),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount of product' })),
  WorkTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key work type id',
    }),
  ),
})

export const ProductGatewayApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Payment gateway name' })),
})

export const ProductCreateApiModelSchema = t.Object({
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  Attachments: t.Optional(
    t.Array(ProductAttachmentApiModelSchema, { description: 'List of product attachments' }),
  ),
  ButtonCallToAction: t.Optional(
    t.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
  ),
  Coupons: t.Optional(
    t.Array(ProductCouponApiModelSchema, { description: 'List of product coupons' }),
  ),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  Discounts: t.Optional(
    t.Array(ProductDiscountApiModelSchema, { description: 'List of product discounts' }),
  ),
  IsFeatured: t.Optional(
    t.Boolean({ description: 'Indicate that the product is set as featured' }),
  ),
  Items: t.Optional(t.Array(ProductItemApiModelSchema, { description: 'List of product items' })),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  PaymentGateways: t.Optional(
    t.Array(ProductGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this product',
    }),
  ),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(['Active', 'NotAvailable', 'Inactive'], {
      description: 'Product availability status',
      default: undefined,
    }),
  ),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const ProductDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of product to be deleted',
    }),
  ),
})

export const ProductFullDetailsApiModelSchema = t.Object({
  AccessToken: t.Optional(t.String({ description: 'Product short link' })),
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  Attachments: t.Optional(
    t.Array(ProductAttachmentApiModelSchema, { description: 'List of product attachments' }),
  ),
  ButtonCallToAction: t.Optional(
    t.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
  ),
  Coupons: t.Optional(
    t.Array(ProductCouponApiModelSchema, { description: 'List of product coupons' }),
  ),
  Currency: t.Optional(CurrencyDetailsApiModelSchema),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  Discounts: t.Optional(
    t.Array(ProductDiscountApiModelSchema, { description: 'List of product discounts' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product id',
    }),
  ),
  IsFeatured: t.Optional(
    t.Boolean({ description: 'Indicate that the product is set as featured' }),
  ),
  Items: t.Optional(t.Array(ProductItemApiModelSchema, { description: 'List of product items' })),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  PaymentGateways: t.Optional(
    t.Array(ProductGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this product',
    }),
  ),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(['Active', 'NotAvailable', 'Inactive'], {
      description: 'Product availability status',
      default: undefined,
    }),
  ),
  SubTotalAmount: t.Optional(
    t.Number({ format: 'double', description: 'Subtotal amount of product' }),
  ),
  TotalAmount: t.Optional(t.Number({ format: 'double', description: 'Total amount of product' })),
  TotalWithShipping: t.Optional(
    t.Number({ format: 'double', description: 'Total amount of product with shipping' }),
  ),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const ProductUpdateApiModelSchema = t.Object({
  AfterPaymentDescription: t.Optional(t.String({ description: 'After payment description' })),
  Attachments: t.Optional(
    t.Array(ProductAttachmentApiModelSchema, { description: 'List of product attachments' }),
  ),
  ButtonCallToAction: t.Optional(
    t.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
  ),
  Coupons: t.Optional(
    t.Array(ProductCouponApiModelSchema, { description: 'List of product coupons' }),
  ),
  CurrencyId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Foreign key Currency',
    }),
  ),
  Description: t.Optional(t.String({ description: 'Product description' })),
  Discounts: t.Optional(
    t.Array(ProductDiscountApiModelSchema, { description: 'List of product discounts' }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Product id',
    }),
  ),
  IsFeatured: t.Optional(
    t.Boolean({ description: 'Indicate that the product is set as featured' }),
  ),
  Items: t.Optional(t.Array(ProductItemApiModelSchema, { description: 'List of product items' })),
  Name: t.Optional(t.String({ description: 'Product alias' })),
  PaymentGateways: t.Optional(
    t.Array(ProductGatewayApiModelSchema, {
      description: 'List of enabled payment gateways for this product',
    }),
  ),
  ShippingAmount: t.Optional(
    t.Number({ format: 'double', description: 'Cost for shipping the product' }),
  ),
  ShippingDescription: t.Optional(t.String({ description: 'Client instructions for shipping' })),
  Status: t.Optional(
    t.UnionEnum(['Active', 'NotAvailable', 'Inactive'], {
      description: 'Product availability status',
      default: undefined,
    }),
  ),
  WhatHappensNextDescription: t.Optional(
    t.String({ description: 'What happens next description' }),
  ),
})

export const QueryOptionsSchema = t.Object({
  Page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const QueuedInvoiceSchema = t.Object({
  ClonedFromId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Invoice: t.Optional(InvoiceSchema),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  RecurringProfileId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  ScheduledFor: t.Optional(t.Date()),
  Status: t.Optional(
    t.UnionEnum(['Pending', 'Cancelled', 'Failed', 'Processed'], { default: undefined }),
  ),
  UserId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const RecurringProfileSchema = t.Object({
  DayOfMonth: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  DayOfWeek: t.Optional(
    t.UnionEnum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], {
      default: undefined,
    }),
  ),
  DueDateInDays: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  EndOfRecurrance: t.Optional(t.Date()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  InvoiceId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Month: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  RecurrancePattern: t.Optional(
    t.UnionEnum(['Daily', 'Weekly', 'Monthly', 'Yearly'], { default: undefined }),
  ),
  RecurranceValue: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StartOfRecurrance: t.Optional(t.Date()),
  Status: t.Optional(
    t.UnionEnum(['Pending', 'Active', 'Cancelled', 'Finished'], { default: undefined }),
  ),
  Title: t.Optional(t.String()),
})

export const SearchRequestSchema = t.Object({
  Order: t.Optional(t.UnionEnum(['None', 'Asc', 'Desc'], { default: undefined })),
  OrderBy: t.Optional(t.String()),
  Page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  PageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Query: t.Optional(t.String()),
})

export const SendEstimationToClientApiModelSchema = t.Object({
  AttachPdf: t.Optional(t.Boolean({ description: 'Should attach pdf file' })),
  EstimationId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the estimation',
    }),
  ),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the estimation',
    }),
  ),
  Message: t.Optional(t.String({ description: 'Message to be embedded in the email' })),
  SendToSelf: t.Optional(t.Boolean({ description: 'Should email copy be send to self' })),
  Subject: t.Optional(t.String({ description: 'Subject for the email' })),
})

export const SendInvoiceToAccountantApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the invoice',
    }),
  ),
})

export const SendInvoiceToClientApiModelSchema = t.Object({
  AttachPdf: t.Optional(t.Boolean({ description: 'Should attach pdf file' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the invoice',
    }),
  ),
  InvoiceId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of the invoice',
    }),
  ),
  Message: t.Optional(t.String({ description: 'Message to be embedded in the email' })),
  SendToSelf: t.Optional(t.Boolean({ description: 'Should email copy be send to self' })),
  Subject: t.Optional(t.String({ description: 'Subject for the email' })),
})

export const TaxCreateApiModelSchema = t.Object({
  Name: t.Optional(t.String({ description: 'Name of the task' })),
  Percentage: t.Optional(t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' })),
})

export const TaxDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of tax to be deleted',
    }),
  ),
})

export const TaxDetailsApiModelSchema = t.Object({
  CreatedOn: t.Optional(t.Date({ description: 'Date of creation' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the task' })),
  Percentage: t.Optional(t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' })),
})

export const TaxUpdateApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the task' })),
  Percentage: t.Optional(t.Number({ format: 'double', description: 'Task percentage. Ex: 18%' })),
})

export const UILanguageDetailsApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Name: t.Optional(t.String({ description: 'Name of the country' })),
  UiCulture: t.Optional(t.String({ description: 'Ui culture options' })),
})

export const WorkTypeCreateApiModelSchema = t.Object({
  Title: t.Optional(
    t.String({
      description: 'Indicates the title of of the work type (Logo design, development...)',
    }),
  ),
})

export const WorkTypeDeleteApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of work type to be deleted',
    }),
  ),
})

export const WorkTypeDetailsApiModelSchema = t.Object({
  CreatedOn: t.Optional(t.Date({ description: 'Date of creation' })),
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Title: t.Optional(
    t.String({
      description: 'Indicates the title of of the work type (Logo design, development...)',
    }),
  ),
})

export const WorkTypeUpdateApiModelSchema = t.Object({
  Id: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Entity id',
    }),
  ),
  Title: t.Optional(
    t.String({
      description: 'Indicates the title of of the work type (Logo design, development...)',
    }),
  ),
})
