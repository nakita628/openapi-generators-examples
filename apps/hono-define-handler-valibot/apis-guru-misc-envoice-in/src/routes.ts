import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivitySchema = v.partial(
  v.object({
    EstimationId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    EstimationNumber: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceNumber: v.string(),
    Link: v.string(),
    Message: v.string(),
    OrderId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    OrderNumber: v.string(),
    Type: v.picklist([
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
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ClientSchema = v.partial(
  v.object({
    Address: v.string(),
    ClientCountryId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ClientCurrencyId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    CompanyRegistrationNumber: v.string(),
    DefaultDueDateInDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    Email: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    PhoneNumber: v.string(),
    UiLanguageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Vat: v.string(),
  }),
)

export type Client = v.InferOutput<typeof ClientSchema>

export const AdditionalClientEmailSchema = v.partial(
  v.object({
    Client: ClientSchema,
    ClientId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Email: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AdditionalClientEmail = v.InferOutput<typeof AdditionalClientEmailSchema>

export const AdditionalClientEmailApiModelSchema = v.partial(
  v.object({ Email: v.pipe(v.string(), v.description('CC')) }),
)

export type AdditionalClientEmailApiModel = v.InferOutput<
  typeof AdditionalClientEmailApiModelSchema
>

export const ChangeOrderStatusApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order Id'),
    ),
    Reason: v.pipe(v.string(), v.description('Reason for status change')),
    Status: v.pipe(
      v.picklist([
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ]),
      v.description('New status of the order'),
    ),
  }),
)

export type ChangeOrderStatusApiModel = v.InferOutput<typeof ChangeOrderStatusApiModelSchema>

export const ChangeStatusApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Invoice Id'),
    ),
    Status: v.pipe(
      v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
      v.description('New status of the invoice'),
    ),
  }),
)

export type ChangeStatusApiModel = v.InferOutput<typeof ChangeStatusApiModelSchema>

export const ClientCreateApiModelSchema = v.partial(
  v.object({
    AdditionalEmails: v.pipe(
      v.array(AdditionalClientEmailApiModelSchema),
      v.description('Client additional emails contact for CC'),
    ),
    Address: v.pipe(v.string(), v.description('Client business address')),
    ClientCountryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicates the country where the clients is from'),
    ),
    ClientCurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicates the default system currency used by the user for the client'),
    ),
    CompanyRegistrationNumber: v.pipe(
      v.string(),
      v.description("Client's Company Registration Number"),
    ),
    DefaultDueDateInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Client custom payment terms'),
    ),
    Email: v.pipe(v.string(), v.description('Client email')),
    Name: v.pipe(v.string(), v.description('Name of the client')),
    PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
    UiLanguageId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold a value of the language in which the invoice will be sent'),
    ),
    Vat: v.pipe(v.string(), v.description("Client's VAT number")),
  }),
)

export type ClientCreateApiModel = v.InferOutput<typeof ClientCreateApiModelSchema>

export const ClientDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of client to be deleted'),
    ),
  }),
)

export type ClientDeleteApiModel = v.InferOutput<typeof ClientDeleteApiModelSchema>

export const ClientDetailsApiModelSchema = v.partial(
  v.object({
    AdditionalEmails: v.pipe(
      v.array(AdditionalClientEmailApiModelSchema),
      v.description('Client additional emails contact for CC'),
    ),
    Address: v.pipe(v.string(), v.description('Client business address')),
    ClientCountryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicates the country where the clients is from'),
    ),
    ClientCurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicates the default system currency used by the user for the client'),
    ),
    CompanyRegistrationNumber: v.pipe(
      v.string(),
      v.description("Client's Company Registration Number"),
    ),
    CreatedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of creation'),
    ),
    DefaultDueDateInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Client custom payment terms'),
    ),
    Email: v.pipe(v.string(), v.description('Client email')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the client')),
    PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
    UiLanguageId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold a value of the language in which the invoice will be sent'),
    ),
    Vat: v.pipe(v.string(), v.description("Client's VAT number")),
  }),
)

export type ClientDetailsApiModel = v.InferOutput<typeof ClientDetailsApiModelSchema>

export const ClientUpdateApiModelSchema = v.partial(
  v.object({
    AdditionalEmails: v.pipe(
      v.array(AdditionalClientEmailApiModelSchema),
      v.description('Client additional emails contact for CC'),
    ),
    Address: v.pipe(v.string(), v.description('Client business address')),
    ClientCountryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicates the country where the clients is from'),
    ),
    ClientCurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicates the default system currency used by the user for the client'),
    ),
    CompanyRegistrationNumber: v.pipe(
      v.string(),
      v.description("Client's Company Registration Number"),
    ),
    DefaultDueDateInDays: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Client custom payment terms'),
    ),
    Email: v.pipe(v.string(), v.description('Client email')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the client')),
    PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
    UiLanguageId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold a value of the language in which the invoice will be sent'),
    ),
    Vat: v.pipe(v.string(), v.description("Client's VAT number")),
  }),
)

export type ClientUpdateApiModel = v.InferOutput<typeof ClientUpdateApiModelSchema>

export const CountrySchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    Value: v.string(),
  }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountryDetailsApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the country')),
    Value: v.pipe(v.string(), v.description('Country short code')),
  }),
)

export type CountryDetailsApiModel = v.InferOutput<typeof CountryDetailsApiModelSchema>

export const CurrencySchema = v.partial(
  v.object({
    Code: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    Symbol: v.string(),
    Value: v.string(),
  }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const CurrencyApiModelSchema = v.partial(
  v.object({
    Name: v.pipe(v.string(), v.description('Name of the currency')),
    Value: v.pipe(v.string(), v.description('Currency short code')),
  }),
)

export type CurrencyApiModel = v.InferOutput<typeof CurrencyApiModelSchema>

export const CurrencyDetailsApiModelSchema = v.partial(
  v.object({
    Code: v.pipe(v.string(), v.description('Currency short numeric code')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the country')),
    Symbol: v.pipe(v.string(), v.description('Currency symbol')),
    Value: v.pipe(v.string(), v.description('Currency short alpha code')),
  }),
)

export type CurrencyDetailsApiModel = v.InferOutput<typeof CurrencyDetailsApiModelSchema>

export const EstimationActivityApiModelSchema = v.partial(
  v.object({
    EstimationNumber: v.pipe(
      v.string(),
      v.description('Indicates to which estimation this activity refers to'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of estimation activity'),
    ),
    Link: v.pipe(
      v.string(),
      v.description(
        'Url which point out to a certain activity action. Ex: Click to view the payment',
      ),
    ),
    Message: v.pipe(v.string(), v.description('Message associated with the activity')),
    Type: v.pipe(
      v.picklist([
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
      v.description('Type of the activity'),
    ),
  }),
)

export type EstimationActivityApiModel = v.InferOutput<typeof EstimationActivityApiModelSchema>

export const EstimationAttachmentApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of estimation attachment'),
    ),
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type EstimationAttachmentApiModel = v.InferOutput<typeof EstimationAttachmentApiModelSchema>

export const EstimationChangeStatusApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Estimation Id'),
    ),
    Status: v.pipe(
      v.picklist(['Draft', 'Accepted', 'Rejected']),
      v.description('New status of the estimation'),
    ),
  }),
)

export type EstimationChangeStatusApiModel = v.InferOutput<
  typeof EstimationChangeStatusApiModelSchema
>

export const EstimationCreateAttachmentApiModelSchema = v.partial(
  v.object({
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type EstimationCreateAttachmentApiModel = v.InferOutput<
  typeof EstimationCreateAttachmentApiModelSchema
>

export const EstimationCreateItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Amount per unit')),
    Description: v.pipe(
      v.string(),
      v.description('Additional description attached to the estimation item'),
    ),
    DiscountPercentage: v.pipe(
      v.number(),
      v.description('Discount percentage for the overall amount'),
    ),
    Quantity: v.pipe(v.number(), v.description('Quantity in total used for the work type')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Tax applied on the item'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Work type (Name of the service)'),
    ),
  }),
)

export type EstimationCreateItemApiModel = v.InferOutput<typeof EstimationCreateItemApiModelSchema>

export const EstimationGatewayApiModelSchema = v.partial(
  v.object({ Name: v.pipe(v.string(), v.description('Name of the payment gateway')) }),
)

export type EstimationGatewayApiModel = v.InferOutput<typeof EstimationGatewayApiModelSchema>

export const EstimationCreateApiModelSchema = v.partial(
  v.object({
    Attachments: v.pipe(
      v.array(EstimationCreateAttachmentApiModelSchema),
      v.description('List of estimation attachments'),
    ),
    ClientId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The client to whom this estimation is assigned'),
    ),
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which estimation this estimation has been cloned from'),
    ),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the currency for the estimation amounts'),
    ),
    ExpiresOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation will be proclamed as due'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation was issued'),
    ),
    Items: v.pipe(
      v.array(EstimationCreateItemApiModelSchema),
      v.description('List of estimation items'),
    ),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
    Number: v.pipe(v.string(), v.description('Unique estimation number')),
    PaymentGateways: v.pipe(
      v.array(EstimationGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this estimation'),
    ),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    Status: v.pipe(
      v.picklist(['Draft', 'Accepted', 'Rejected']),
      v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
    ),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
  }),
)

export type EstimationCreateApiModel = v.InferOutput<typeof EstimationCreateApiModelSchema>

export const EstimationDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of estimation to be deleted'),
    ),
  }),
)

export type EstimationDeleteApiModel = v.InferOutput<typeof EstimationDeleteApiModelSchema>

export const EstimationDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(
      v.string(),
      v.description('Security access token used for accessing the estimation anonymously'),
    ),
    Client: ClientDetailsApiModelSchema,
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which estimation this estimation has been cloned from'),
    ),
    Currency: CurrencyDetailsApiModelSchema,
    DiscountAmount: v.pipe(v.number(), v.description('Amount that goes as a discount')),
    ExpiresOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation will be proclamed as due'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Estimation id'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation was issued'),
    ),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
    Number: v.pipe(v.string(), v.description('Unique estimation number')),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    Status: v.pipe(
      v.picklist(['Draft', 'Accepted', 'Rejected']),
      v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Total amount of the estimation without tax')),
    TaxAmount: v.pipe(v.number(), v.description('Amount that goes to the tax')),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of the estimation with tax')),
  }),
)

export type EstimationDetailsApiModel = v.InferOutput<typeof EstimationDetailsApiModelSchema>

export const EstimationItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Amount per unit')),
    Description: v.pipe(
      v.string(),
      v.description('Additional description attached to the estimation item'),
    ),
    DiscountAmount: v.pipe(v.number(), v.description('Amount that goes as a discount')),
    DiscountPercentage: v.pipe(
      v.number(),
      v.description('Discount percentage for the overall amount'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of estimation item'),
    ),
    Quantity: v.pipe(v.number(), v.description('Quantity in total used for the work type')),
    SubTotalAmount: v.pipe(
      v.number(),
      v.description('Sub-Total amount of the estimation item (Amount without tax)'),
    ),
    TaxAmount: v.pipe(v.number(), v.description('Amount that goes to the tax')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Tax applied on the item'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of the estimation item')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Work type (Name of the service)'),
    ),
  }),
)

export type EstimationItemApiModel = v.InferOutput<typeof EstimationItemApiModelSchema>

export const EstimationFullDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(
      v.string(),
      v.description('Security access token used for accessing the estimation anonymously'),
    ),
    Activities: v.pipe(
      v.array(EstimationActivityApiModelSchema),
      v.description('List of estimation activities. estimation audit log'),
    ),
    Attachments: v.pipe(
      v.array(EstimationAttachmentApiModelSchema),
      v.description('List of estimation attachments'),
    ),
    Client: ClientDetailsApiModelSchema,
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which estimation this estimation has been cloned from'),
    ),
    Currency: CurrencyDetailsApiModelSchema,
    DiscountAmount: v.pipe(v.number(), v.description('Amount that goes as a discount')),
    ExpiresOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation will be proclamed as due'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Estimation id'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation was issued'),
    ),
    Items: v.pipe(v.array(EstimationItemApiModelSchema), v.description('List of estimation items')),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
    Number: v.pipe(v.string(), v.description('Unique estimation number')),
    PaymentGateways: v.pipe(
      v.array(EstimationGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this estimation'),
    ),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    Status: v.pipe(
      v.picklist(['Draft', 'Accepted', 'Rejected']),
      v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Total amount of the estimation without tax')),
    TaxAmount: v.pipe(v.number(), v.description('Amount that goes to the tax')),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of the estimation with tax')),
  }),
)

export type EstimationFullDetailsApiModel = v.InferOutput<
  typeof EstimationFullDetailsApiModelSchema
>

export const EstimationUpdateAttachmentApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of estimation attachment'),
    ),
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type EstimationUpdateAttachmentApiModel = v.InferOutput<
  typeof EstimationUpdateAttachmentApiModelSchema
>

export const EstimationUpdateItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Amount per unit')),
    Description: v.pipe(
      v.string(),
      v.description('Additional description attached to the estimation item'),
    ),
    DiscountPercentage: v.pipe(
      v.number(),
      v.description('Discount percentage for the overall amount'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of estimation item'),
    ),
    Quantity: v.pipe(v.number(), v.description('Quantity in total used for the work type')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Tax applied on the item'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Work type (Name of the service)'),
    ),
  }),
)

export type EstimationUpdateItemApiModel = v.InferOutput<typeof EstimationUpdateItemApiModelSchema>

export const EstimationUpdateApiModelSchema = v.partial(
  v.object({
    Attachments: v.pipe(
      v.array(EstimationUpdateAttachmentApiModelSchema),
      v.description('List of estimation attachments'),
    ),
    ClientId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The client to whom this estimation is assigned'),
    ),
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which estimation this estimation has been cloned from'),
    ),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the currency for the estimation amounts'),
    ),
    ExpiresOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation will be proclamed as due'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('estimation id'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the estimation was issued'),
    ),
    Items: v.pipe(
      v.array(EstimationUpdateItemApiModelSchema),
      v.description('List of estimation items'),
    ),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
    Number: v.pipe(v.string(), v.description('Unique estimation number')),
    PaymentGateways: v.pipe(
      v.array(EstimationGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this estimation'),
    ),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    Status: v.pipe(
      v.picklist(['Draft', 'Accepted', 'Rejected']),
      v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
    ),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
  }),
)

export type EstimationUpdateApiModel = v.InferOutput<typeof EstimationUpdateApiModelSchema>

export const EstimationUriApiModelSchema = v.partial(
  v.object({ Link: v.pipe(v.string(), v.description('Unique link to the estimation')) }),
)

export type EstimationUriApiModel = v.InferOutput<typeof EstimationUriApiModelSchema>

export const ExternalConnectionSchema = v.partial(
  v.object({
    AccessToken: v.string(),
    AccessTokenSecret: v.string(),
    Data: v.string(),
    ExpiresOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ExternalUserId: v.string(),
    ExternalUsername: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Provider: v.string(),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ExternalConnection = v.InferOutput<typeof ExternalConnectionSchema>

export const IErrorInfoSchema = v.partial(
  v.object({
    Code: v.pipe(v.string(), v.metadata({ readOnly: true })),
    FaultMessage: v.pipe(v.string(), v.metadata({ readOnly: true })),
    Group: v.pipe(v.string(), v.metadata({ readOnly: true })),
    UserVisibleMessage: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type IErrorInfo = v.InferOutput<typeof IErrorInfoSchema>

export const InvoiceAttachmentSchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Link: v.string(),
    ObfuscatedFileName: v.string(),
    OriginalFileName: v.string(),
    Size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Type: v.picklist(['External', 'Uploaded']),
  }),
)

export type InvoiceAttachment = v.InferOutput<typeof InvoiceAttachmentSchema>

export const InvoiceItemSchema = v.partial(
  v.object({
    Cost: v.number(),
    Description: v.string(),
    DiscountAmount: v.number(),
    DiscountPercentage: v.number(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Quantity: v.number(),
    SubTotalAmount: v.number(),
    TaxAmount: v.number(),
    TaxId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    TaxPercentage: v.number(),
    TotalAmount: v.number(),
    WorkTypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type InvoiceItem = v.InferOutput<typeof InvoiceItemSchema>

export const PaymentGatewayForInvoiceSchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
  }),
)

export type PaymentGatewayForInvoice = v.InferOutput<typeof PaymentGatewayForInvoiceSchema>

type InvoiceType = {
  AccessToken?: string | undefined
  Activities?: v.InferOutput<typeof ActivitySchema>[] | undefined
  Attachments?: v.InferOutput<typeof InvoiceAttachmentSchema>[] | undefined
  ClientId?: number | undefined
  ClonedFromId?: number | undefined
  CurrencyId?: number | undefined
  DiscountAmount?: number | undefined
  Duedate?: string | undefined
  EnablePartialPayments?: boolean | undefined
  EstimationId?: number | undefined
  Id?: number | undefined
  InvoiceCategoryId?: number | undefined
  IsDigitallySigned?: boolean | undefined
  IssuedOn?: string | undefined
  Items?: v.InferOutput<typeof InvoiceItemSchema>[] | undefined
  Notes?: string | undefined
  Number?: string | undefined
  OrderId?: number | undefined
  PaymentGateways?: v.InferOutput<typeof PaymentGatewayForInvoiceSchema>[] | undefined
  PaymentLinkId?: number | undefined
  Payments?: v.InferOutput<typeof PaymentSchema>[] | undefined
  PoNumber?: string | undefined
  RecurringProfileId?: number | undefined
  ShouldSendReminders?: boolean | undefined
  Status?: 'Draft' | 'Paid' | 'Unpaid' | 'Overdue' | 'Void' | undefined
  SubTotalAmount?: number | undefined
  TaxAmount?: number | undefined
  Terms?: string | undefined
  TotalAmount?: number | undefined
  UserId?: number | undefined
}

export const InvoiceSchema: v.GenericSchema<InvoiceType> = v.partial(
  v.object({
    AccessToken: v.string(),
    Activities: v.array(ActivitySchema),
    Attachments: v.array(InvoiceAttachmentSchema),
    ClientId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ClonedFromId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    CurrencyId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    DiscountAmount: v.number(),
    Duedate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    EnablePartialPayments: v.boolean(),
    EstimationId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceCategoryId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    IsDigitallySigned: v.boolean(),
    IssuedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Items: v.array(InvoiceItemSchema),
    Notes: v.string(),
    Number: v.string(),
    OrderId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PaymentGateways: v.array(PaymentGatewayForInvoiceSchema),
    PaymentLinkId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Payments: v.array(v.lazy(() => PaymentSchema)),
    PoNumber: v.string(),
    RecurringProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ShouldSendReminders: v.boolean(),
    Status: v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
    SubTotalAmount: v.number(),
    TaxAmount: v.number(),
    Terms: v.string(),
    TotalAmount: v.number(),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

type PaymentType = {
  Amount?: number | undefined
  Id?: number | undefined
  Invoice?: v.InferOutput<typeof InvoiceSchema> | undefined
  InvoiceId?: number | undefined
  IsAutomatic?: boolean | undefined
  Note?: string | undefined
  PaidOn?: string | undefined
  ReferenceId?: string | undefined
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
    | undefined
}

export const PaymentSchema: v.GenericSchema<PaymentType> = v.partial(
  v.object({
    Amount: v.number(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Invoice: v.lazy(() => InvoiceSchema),
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    IsAutomatic: v.boolean(),
    Note: v.string(),
    PaidOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ReferenceId: v.string(),
    Type: v.picklist([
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
  }),
)

export type Payment = v.InferOutput<typeof PaymentSchema>

export const InvoiceActivityApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice activity'),
    ),
    InvoiceNumber: v.pipe(
      v.string(),
      v.description('Indicates to which invoice this activity refers to'),
    ),
    Link: v.pipe(
      v.string(),
      v.description(
        'Url which point out to a certain activity action. Ex: Click to view the payment',
      ),
    ),
    Message: v.pipe(v.string(), v.description('Message associated with the activity')),
    Type: v.pipe(
      v.picklist([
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
      v.description('Type of the activity'),
    ),
  }),
)

export type InvoiceActivityApiModel = v.InferOutput<typeof InvoiceActivityApiModelSchema>

export const InvoiceAttachmentApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice attachment'),
    ),
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type InvoiceAttachmentApiModel = v.InferOutput<typeof InvoiceAttachmentApiModelSchema>

export const InvoiceCategoryApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Category name')),
  }),
)

export type InvoiceCategoryApiModel = v.InferOutput<typeof InvoiceCategoryApiModelSchema>

export const InvoiceCategoryCreateApiModelSchema = v.partial(
  v.object({ Name: v.pipe(v.string(), v.description('Category name')) }),
)

export type InvoiceCategoryCreateApiModel = v.InferOutput<
  typeof InvoiceCategoryCreateApiModelSchema
>

export const InvoiceCategoryDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type InvoiceCategoryDeleteApiModel = v.InferOutput<
  typeof InvoiceCategoryDeleteApiModelSchema
>

export const InvoiceCategoryUpdateApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Category name')),
  }),
)

export type InvoiceCategoryUpdateApiModel = v.InferOutput<
  typeof InvoiceCategoryUpdateApiModelSchema
>

export const InvoiceCreateAttachmentApiModelSchema = v.partial(
  v.object({
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type InvoiceCreateAttachmentApiModel = v.InferOutput<
  typeof InvoiceCreateAttachmentApiModelSchema
>

export const InvoiceCreateItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Amount per unit')),
    Description: v.pipe(
      v.string(),
      v.description('Additional description attached to the invoice item'),
    ),
    DiscountPercentage: v.pipe(
      v.number(),
      v.description('Discount percentage for the overall amount'),
    ),
    Quantity: v.pipe(v.number(), v.description('Quantity in total used for the work type')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Tax applied on the item'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Work type (Name of the service)'),
    ),
  }),
)

export type InvoiceCreateItemApiModel = v.InferOutput<typeof InvoiceCreateItemApiModelSchema>

export const InvoiceGatewayApiModelSchema = v.partial(
  v.object({ Name: v.pipe(v.string(), v.description('Name of the payment gateway')) }),
)

export type InvoiceGatewayApiModel = v.InferOutput<typeof InvoiceGatewayApiModelSchema>

export const InvoiceRecurringApiModelSchema = v.pipe(
  v.partial(
    v.object({
      DayOfMonth: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Day of month when the recurrance should happen'),
      ),
      DayOfWeek: v.pipe(
        v.picklist(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
        v.description('Day when the recurrance should happen'),
      ),
      DueDateInDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of days for the client to pay the invoice after issuing it'),
      ),
      EndOfRecurrance: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indcate the date when the recurrance should stop'),
      ),
      Month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Month when the recurrance should happen'),
      ),
      RecurrancePattern: v.pipe(
        v.picklist(['Daily', 'Weekly', 'Monthly', 'Yearly']),
        v.description('How often the recurrance occurs'),
      ),
      RecurranceValue: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week'),
      ),
      StartOfRecurrance: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indcate the date when the recurrance has started'),
      ),
      Status: v.pipe(
        v.picklist(['Pending', 'Active', 'Cancelled', 'Finished']),
        v.description('The status of the recurrance'),
      ),
      Title: v.pipe(
        v.string(),
        v.description(
          'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
        ),
      ),
    }),
  ),
  v.description('Definition of invoice recurring profile'),
)

export type InvoiceRecurringApiModel = v.InferOutput<typeof InvoiceRecurringApiModelSchema>

export const InvoiceCreateApiModelSchema = v.partial(
  v.object({
    Attachments: v.pipe(
      v.array(InvoiceCreateAttachmentApiModelSchema),
      v.description('List of invoice attachments'),
    ),
    ClientId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The client to whom this invoice is assigned'),
    ),
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which invoice this invoice has been cloned from'),
    ),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the currency for the invoice amounts'),
    ),
    Duedate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice will be proclamed as due'),
    ),
    InvoiceCategoryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the invoice category'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice was issued'),
    ),
    Items: v.pipe(v.array(InvoiceCreateItemApiModelSchema), v.description('List of invoice items')),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
    Number: v.pipe(v.string(), v.description('Unique invoice number')),
    PaymentGateways: v.pipe(
      v.array(InvoiceGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this invoice'),
    ),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    RecurringProfile: InvoiceRecurringApiModelSchema,
    RecurringProfileId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the recurring profile'),
    ),
    ShouldSendReminders: v.pipe(
      v.boolean(),
      v.description('Should send email reminders to client?'),
    ),
    Status: v.pipe(
      v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
      v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
    ),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
  }),
)

export type InvoiceCreateApiModel = v.InferOutput<typeof InvoiceCreateApiModelSchema>

export const InvoiceDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice to be deleted'),
    ),
  }),
)

export type InvoiceDeleteApiModel = v.InferOutput<typeof InvoiceDeleteApiModelSchema>

export const InvoiceDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(
      v.string(),
      v.description('Security access token used for accessing the invoice anonymously'),
    ),
    Client: ClientDetailsApiModelSchema,
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which invoice this invoice has been cloned from'),
    ),
    Currency: CurrencyDetailsApiModelSchema,
    DiscountAmount: v.pipe(v.number(), v.description('Amount that goes as a discount')),
    Duedate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice will be proclamed as due'),
    ),
    EnablePartialPayments: v.pipe(
      v.boolean(),
      v.description('Indicate that the invoice allows the user to pay the invoice partially'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Invoice id'),
    ),
    InvoiceCategoryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the invoice category'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice was issued'),
    ),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
    Number: v.pipe(v.string(), v.description('Unique invoice number')),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    RecurringProfile: InvoiceRecurringApiModelSchema,
    RecurringProfileId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the recurring profile'),
    ),
    ShouldSendReminders: v.pipe(
      v.boolean(),
      v.description('Should send email reminders to client?'),
    ),
    Status: v.pipe(
      v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
      v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Total amount of the invoice without tax')),
    TaxAmount: v.pipe(v.number(), v.description('Amount that goes to the tax')),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of the invoice with tax')),
  }),
)

export type InvoiceDetailsApiModel = v.InferOutput<typeof InvoiceDetailsApiModelSchema>

export const InvoiceItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Amount per unit')),
    Description: v.pipe(
      v.string(),
      v.description('Additional description attached to the invoice item'),
    ),
    DiscountAmount: v.pipe(v.number(), v.description('Amount that goes as a discount')),
    DiscountPercentage: v.pipe(
      v.number(),
      v.description('Discount percentage for the overall amount'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice item'),
    ),
    Quantity: v.pipe(v.number(), v.description('Quantity in total used for the work type')),
    SubTotalAmount: v.pipe(
      v.number(),
      v.description('Sub-Total amount of the invoice item (Amount without tax)'),
    ),
    TaxAmount: v.pipe(v.number(), v.description('Amount that goes to the tax')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Tax applied on the item'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of the invoice item')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Work type (Name of the service)'),
    ),
  }),
)

export type InvoiceItemApiModel = v.InferOutput<typeof InvoiceItemApiModelSchema>

export const InvoicePaymentApiModelSchema = v.partial(
  v.object({
    Amount: v.pipe(v.number(), v.description('Total amount of the payment')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice payment'),
    ),
    IsAutomatic: v.pipe(
      v.boolean(),
      v.description('Indicate if the payment is automatic or manual'),
    ),
    Note: v.pipe(v.string(), v.description('Internal payment note')),
    PaidOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the payment was done by the client'),
    ),
    ReferenceId: v.pipe(v.string(), v.description('Id of the payment')),
    Type: v.pipe(
      v.picklist([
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
      v.description('Type of payment'),
    ),
  }),
)

export type InvoicePaymentApiModel = v.InferOutput<typeof InvoicePaymentApiModelSchema>

export const InvoiceFullDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(
      v.string(),
      v.description('Security access token used for accessing the invoice anonymously'),
    ),
    Activities: v.pipe(
      v.array(InvoiceActivityApiModelSchema),
      v.description('List of invoice activities. Invoice audit log'),
    ),
    Attachments: v.pipe(
      v.array(InvoiceAttachmentApiModelSchema),
      v.description('List of invoice attachments'),
    ),
    Client: ClientDetailsApiModelSchema,
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which invoice this invoice has been cloned from'),
    ),
    Currency: CurrencyDetailsApiModelSchema,
    DiscountAmount: v.pipe(v.number(), v.description('Amount that goes as a discount')),
    Duedate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice will be proclamed as due'),
    ),
    EnablePartialPayments: v.pipe(
      v.boolean(),
      v.description('Indicate that the invoice allows the user to pay the invoice partially'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Invoice id'),
    ),
    InvoiceCategoryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the invoice category'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice was issued'),
    ),
    Items: v.pipe(v.array(InvoiceItemApiModelSchema), v.description('List of invoice items')),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
    Number: v.pipe(v.string(), v.description('Unique invoice number')),
    PaymentGateways: v.pipe(
      v.array(InvoiceGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this invoice'),
    ),
    Payments: v.pipe(
      v.array(InvoicePaymentApiModelSchema),
      v.description('List of invoice payments'),
    ),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    RecurringProfile: InvoiceRecurringApiModelSchema,
    RecurringProfileId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the recurring profile'),
    ),
    ShouldSendReminders: v.pipe(
      v.boolean(),
      v.description('Should send email reminders to client?'),
    ),
    Status: v.pipe(
      v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
      v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Total amount of the invoice without tax')),
    TaxAmount: v.pipe(v.number(), v.description('Amount that goes to the tax')),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of the invoice with tax')),
  }),
)

export type InvoiceFullDetailsApiModel = v.InferOutput<typeof InvoiceFullDetailsApiModelSchema>

export const InvoiceMessageSchema = v.partial(
  v.object({
    AttachPdf: v.boolean(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Message: v.string(),
    SendToSelf: v.boolean(),
    Subject: v.string(),
    Type: v.picklist(['SendInvoice', 'SendInvoiceReminder']),
  }),
)

export type InvoiceMessage = v.InferOutput<typeof InvoiceMessageSchema>

export const InvoiceUpdateAttachmentApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice attachment'),
    ),
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type InvoiceUpdateAttachmentApiModel = v.InferOutput<
  typeof InvoiceUpdateAttachmentApiModelSchema
>

export const InvoiceUpdateItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Amount per unit')),
    Description: v.pipe(
      v.string(),
      v.description('Additional description attached to the invoice item'),
    ),
    DiscountPercentage: v.pipe(
      v.number(),
      v.description('Discount percentage for the overall amount'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of invoice item'),
    ),
    Quantity: v.pipe(v.number(), v.description('Quantity in total used for the work type')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Tax applied on the item'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Work type (Name of the service)'),
    ),
  }),
)

export type InvoiceUpdateItemApiModel = v.InferOutput<typeof InvoiceUpdateItemApiModelSchema>

export const InvoiceUpdateApiModelSchema = v.partial(
  v.object({
    Attachments: v.pipe(
      v.array(InvoiceUpdateAttachmentApiModelSchema),
      v.description('List of invoice attachments'),
    ),
    ClientId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The client to whom this invoice is assigned'),
    ),
    ClonedFromId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Indicate from which invoice this invoice has been cloned from'),
    ),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the currency for the invoice amounts'),
    ),
    Duedate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice will be proclamed as due'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Invoice id'),
    ),
    InvoiceCategoryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the invoice category'),
    ),
    IssuedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Indicates when the invoice was issued'),
    ),
    Items: v.pipe(v.array(InvoiceUpdateItemApiModelSchema), v.description('List of invoice items')),
    Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
    Number: v.pipe(v.string(), v.description('Unique invoice number')),
    PaymentGateways: v.pipe(
      v.array(InvoiceGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this invoice'),
    ),
    PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
    RecurringProfile: InvoiceRecurringApiModelSchema,
    RecurringProfileId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Hold the id of the recurring profile'),
    ),
    ShouldSendReminders: v.pipe(
      v.boolean(),
      v.description('Should send email reminders to client?'),
    ),
    Status: v.pipe(
      v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
      v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
    ),
    Terms: v.pipe(v.string(), v.description('Terms of agreement')),
  }),
)

export type InvoiceUpdateApiModel = v.InferOutput<typeof InvoiceUpdateApiModelSchema>

export const InvoiceUriApiModelSchema = v.partial(
  v.object({ Link: v.pipe(v.string(), v.description('Unique link to the invoice')) }),
)

export type InvoiceUriApiModel = v.InferOutput<typeof InvoiceUriApiModelSchema>

export const ListResultEstimationDetailsApiModelSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ErrorMessages: v.array(IErrorInfoSchema),
    IsFaulted: v.boolean(),
    Result: v.array(EstimationDetailsApiModelSchema),
    TotalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ListResultEstimationDetailsApiModel = v.InferOutput<
  typeof ListResultEstimationDetailsApiModelSchema
>

export const ListResultInvoiceCategoryApiModelSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ErrorMessages: v.array(IErrorInfoSchema),
    IsFaulted: v.boolean(),
    Result: v.array(InvoiceCategoryApiModelSchema),
    TotalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ListResultInvoiceCategoryApiModel = v.InferOutput<
  typeof ListResultInvoiceCategoryApiModelSchema
>

export const ListResultInvoiceDetailsApiModelSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ErrorMessages: v.array(IErrorInfoSchema),
    IsFaulted: v.boolean(),
    Result: v.array(InvoiceDetailsApiModelSchema),
    TotalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ListResultInvoiceDetailsApiModel = v.InferOutput<
  typeof ListResultInvoiceDetailsApiModelSchema
>

export const OrderBillingDetailsApiModelSchema = v.partial(
  v.object({
    Address: v.pipe(v.string(), v.description('Client street and number')),
    CountryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Client country id'),
    ),
    Email: v.pipe(v.string(), v.description('Client email')),
    Name: v.pipe(v.string(), v.description('Client name')),
    PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
  }),
)

export type OrderBillingDetailsApiModel = v.InferOutput<typeof OrderBillingDetailsApiModelSchema>

export const OrderShippingDetailsApiModelSchema = v.partial(
  v.object({
    Address: v.pipe(v.string(), v.description('Client street and number')),
    CountryId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Client country id'),
    ),
    Email: v.pipe(v.string(), v.description('Client email')),
    Name: v.pipe(v.string(), v.description('Client name')),
    PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
  }),
)

export type OrderShippingDetailsApiModel = v.InferOutput<typeof OrderShippingDetailsApiModelSchema>

export const OrderDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(v.string(), v.description('Product short link')),
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    CouponCode: v.pipe(v.string(), v.description('Coupon to apply in order to get the discount')),
    Currency: CurrencyDetailsApiModelSchema,
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    DiscountAmount: v.pipe(v.number(), v.description('Discount amount')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order id'),
    ),
    Name: v.pipe(v.string(), v.description('Product alias')),
    Note: v.pipe(v.string(), v.description('Customer note to seller')),
    OrderBillingDetails: OrderBillingDetailsApiModelSchema,
    OrderShippingDetails: OrderShippingDetailsApiModelSchema,
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product id'),
    ),
    Referral: v.pipe(v.string(), v.description('Represent the referral for this order')),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist([
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ]),
      v.description('Order status'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Sub total amount')),
    TaxAmount: v.pipe(v.number(), v.description('Tax amount')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount')),
    TotalWithShipping: v.pipe(v.number(), v.description('Total amount with shipping')),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type OrderDetailsApiModel = v.InferOutput<typeof OrderDetailsApiModelSchema>

export const ListResultOrderDetailsApiModelSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ErrorMessages: v.array(IErrorInfoSchema),
    IsFaulted: v.boolean(),
    Result: v.array(OrderDetailsApiModelSchema),
    TotalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ListResultOrderDetailsApiModel = v.InferOutput<
  typeof ListResultOrderDetailsApiModelSchema
>

export const TaxSchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    Percentage: v.number(),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type Tax = v.InferOutput<typeof TaxSchema>

export const WorkTypeSchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Title: v.string(),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WorkType = v.InferOutput<typeof WorkTypeSchema>

export const PaymentLinkItemSchema = v.partial(
  v.object({
    Cost: v.number(),
    DiscountAmount: v.number(),
    DiscountPercentage: v.number(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PaymentLinkId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Quantity: v.number(),
    SubTotalAmount: v.number(),
    Tax: TaxSchema,
    TaxAmount: v.number(),
    TaxId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    TaxPercentage: v.number(),
    TotalAmount: v.number(),
    WorkType: WorkTypeSchema,
    WorkTypeId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PaymentLinkItem = v.InferOutput<typeof PaymentLinkItemSchema>

export const UiLanguageSchema = v.partial(
  v.object({
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    UiCulture: v.string(),
  }),
)

export type UiLanguage = v.InferOutput<typeof UiLanguageSchema>

export const UserSettingsSchema = v.partial(
  v.object({
    AccountantEmail: v.string(),
    Address: v.string(),
    ApiKey: v.string(),
    ApiSecret: v.string(),
    BackgroundImage: v.string(),
    Bank: v.string(),
    BankAccount: v.string(),
    Cname: v.string(),
    CompanyRegistrationNumber: v.string(),
    Country: CountrySchema,
    CountryId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Currency: CurrencySchema,
    CurrencyId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    CurrencySymbol: v.string(),
    DefaultDateFormat: v.string(),
    DefaultDueDateInDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    DoNotTrack: v.boolean(),
    EnableClientPortal: v.boolean(),
    EnablePredictiveInvoicing: v.boolean(),
    EnableRecurringInvoicing: v.boolean(),
    HasInvoiceLogo: v.boolean(),
    Iban: v.string(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceTemplate: v.picklist(['Default', 'Template1', 'Template2']),
    InvoiceTemplateColorHex: v.string(),
    PhoneNumber: v.string(),
    Profession: v.picklist([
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
    ReceiveSmsNotifications: v.boolean(),
    ReferralProgram: v.picklist(['Enabled', 'Disabled']),
    StoreCheckoutFields: v.picklist(['ShowMinimumRequiredFields', 'ShowAllFields']),
    StoreColorHex: v.string(),
    StoreCurrency: CurrencySchema,
    StoreCurrencyId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    StoreCustomJavaScript: v.string(),
    StoreDescription: v.string(),
    StoreEmail: v.string(),
    StoreLanguage: UiLanguageSchema,
    StoreLanguageId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    StoreName: v.string(),
    StorePurchaseEmailMessage: v.string(),
    StorePurchaseThankYouMessage: v.string(),
    StoreTextColorHex: v.string(),
    StoreUrl: v.string(),
    SubscribeToProductEmails: v.boolean(),
    Swift: v.string(),
    Terms: v.string(),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    UserSignature: v.string(),
    VatNumber: v.string(),
    YearsOfExperience: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type UserSettings = v.InferOutput<typeof UserSettingsSchema>

export const SubscriptionPlanSchema = v.partial(
  v.object({
    CancellatedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    CouponCode: v.string(),
    CurrencyCode: v.string(),
    ExternalIdentifier: v.string(),
    Features: v.array(v.picklist(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
    HasDuePayment: v.boolean(),
    HasDuePaymentSince: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Identifier: v.string(),
    IsActive: v.boolean(),
    IsLifetime: v.boolean(),
    LastPaymentOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    MaxClients: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Name: v.string(),
    OnHold: v.boolean(),
    OrderIdentifier: v.string(),
    Price: v.number(),
    Recurrence: v.picklist(['Monthly', 'Yearly']),
    SaleId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    Status: v.picklist(['ActiveTrial', 'ExpiredTrial', 'Active', 'Canceled', 'Fraudlent']),
    SystemCancelationReason: v.picklist(['FailToCaptureFee', 'Fraud']),
    TrialEndsOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    TrialNumberOfDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    TrialStartsOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SubscriptionPlan = v.InferOutput<typeof SubscriptionPlanSchema>

export const UserSchema = v.partial(
  v.object({
    ActionNotificationsLastReadOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Email: v.string(),
    ExternalConnections: v.array(ExternalConnectionSchema),
    HasBeenOnboarded: v.boolean(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    IsLocked: v.boolean(),
    IsVerified: v.boolean(),
    KnowledgeNotificationsLastReadOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    LastSeenOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Name: v.string(),
    Password: v.string(),
    PasswordSalt: v.string(),
    ReferralPath: v.string(),
    ReferredUsers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ReferrerKey: v.string(),
    Settings: UserSettingsSchema,
    Status: v.picklist(['Normal', 'Fraudlent', 'Locked']),
    SubscriptionPlan: SubscriptionPlanSchema,
    Type: v.picklist(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
    Username: v.string(),
    VerifiedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    YearsOfExperience: v.picklist(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const PaymentLinkSchema = v.partial(
  v.object({
    AccessToken: v.string(),
    Client: ClientSchema,
    ClientId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Currency: CurrencySchema,
    CurrencyId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    DiscountAmount: v.number(),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Invoice: InvoiceSchema,
    Items: v.array(PaymentLinkItemSchema),
    Number: v.string(),
    SubTotalAmount: v.number(),
    TaxAmount: v.number(),
    TotalAmount: v.number(),
    User: UserSchema,
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PaymentLink = v.InferOutput<typeof PaymentLinkSchema>

export const ListResultPaymentLinkSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ErrorMessages: v.array(IErrorInfoSchema),
    IsFaulted: v.boolean(),
    Result: v.array(PaymentLinkSchema),
    TotalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ListResultPaymentLink = v.InferOutput<typeof ListResultPaymentLinkSchema>

export const ProductDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(v.string(), v.description('Product short link')),
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    ButtonCallToAction: v.pipe(
      v.string(),
      v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
    ),
    Currency: CurrencyDetailsApiModelSchema,
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product id'),
    ),
    IsFeatured: v.pipe(v.boolean(), v.description('Indicate that the product is set as featured')),
    Name: v.pipe(v.string(), v.description('Product alias')),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist(['Active', 'NotAvailable', 'Inactive']),
      v.description('Product availability status'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Subtotal amount of product')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of product')),
    TotalWithShipping: v.pipe(v.number(), v.description('Total amount of product with shipping')),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type ProductDetailsApiModel = v.InferOutput<typeof ProductDetailsApiModelSchema>

export const ListResultProductDetailsApiModelSchema = v.partial(
  v.object({
    Count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ErrorMessages: v.array(IErrorInfoSchema),
    IsFaulted: v.boolean(),
    Result: v.array(ProductDetailsApiModelSchema),
    TotalCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ListResultProductDetailsApiModel = v.InferOutput<
  typeof ListResultProductDetailsApiModelSchema
>

export const OrderAttachmentApiModelSchema = v.partial(
  v.object({
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type OrderAttachmentApiModel = v.InferOutput<typeof OrderAttachmentApiModelSchema>

export const OrderItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Work item cost')),
    Description: v.pipe(v.string(), v.description('General description')),
    ProductItemId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key product item id'),
    ),
    Quantity: v.pipe(v.number(), v.description('Work item quantity')),
    ReferenceId: v.pipe(v.string(), v.description('Order SKU')),
    SubTotalAmount: v.pipe(v.number(), v.description('Subtotal amount of product')),
    TaxAmount: v.pipe(v.number(), v.description('Tax amount')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Tax id'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Tax percentage')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of product')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key work type id'),
    ),
  }),
)

export type OrderItemApiModel = v.InferOutput<typeof OrderItemApiModelSchema>

export const OrderCreateApiModelSchema = v.partial(
  v.object({
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    Attachments: v.pipe(
      v.array(OrderAttachmentApiModelSchema),
      v.description('List of Order attachments'),
    ),
    CouponCode: v.pipe(v.string(), v.description('Coupon to apply in order to get the discount')),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    DiscountAmount: v.pipe(v.number(), v.description('Discount amount')),
    Items: v.pipe(v.array(OrderItemApiModelSchema), v.description('List of Order items')),
    Name: v.pipe(v.string(), v.description('Product alias')),
    Note: v.pipe(v.string(), v.description('Customer note to seller')),
    OrderBillingDetails: OrderBillingDetailsApiModelSchema,
    OrderShippingDetails: OrderShippingDetailsApiModelSchema,
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product id'),
    ),
    Referral: v.pipe(v.string(), v.description('Represent the referral for this order')),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist([
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ]),
      v.description('Order status'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Sub total amount')),
    TaxAmount: v.pipe(v.number(), v.description('Tax amount')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount')),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type OrderCreateApiModel = v.InferOutput<typeof OrderCreateApiModelSchema>

export const OrderDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of order to be deleted'),
    ),
  }),
)

export type OrderDeleteApiModel = v.InferOutput<typeof OrderDeleteApiModelSchema>

export const OrderFullDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(v.string(), v.description('Product short link')),
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    Attachments: v.pipe(
      v.array(OrderAttachmentApiModelSchema),
      v.description('List of Order attachments'),
    ),
    CouponCode: v.pipe(v.string(), v.description('Coupon to apply in order to get the discount')),
    Currency: CurrencyDetailsApiModelSchema,
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    DiscountAmount: v.pipe(v.number(), v.description('Discount amount')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Order id'),
    ),
    Items: v.pipe(v.array(OrderItemApiModelSchema), v.description('List of Order items')),
    Name: v.pipe(v.string(), v.description('Product alias')),
    Note: v.pipe(v.string(), v.description('Customer note to seller')),
    OrderBillingDetails: OrderBillingDetailsApiModelSchema,
    OrderShippingDetails: OrderShippingDetailsApiModelSchema,
    ProductId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product id'),
    ),
    Referral: v.pipe(v.string(), v.description('Represent the referral for this order')),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist([
        'PendingPayment',
        'Processing',
        'Shipped',
        'Completed',
        'OnHold',
        'Cancelled',
        'Refunded',
        'Failed',
      ]),
      v.description('Order status'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Sub total amount')),
    TaxAmount: v.pipe(v.number(), v.description('Tax amount')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount')),
    TotalWithShipping: v.pipe(v.number(), v.description('Total amount with shipping')),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type OrderFullDetailsApiModel = v.InferOutput<typeof OrderFullDetailsApiModelSchema>

export const PaymentGatewayInputFieldSchema = v.partial(
  v.object({
    IsConfigurable: v.boolean(),
    Name: v.string(),
    Type: v.picklist(['Input', 'Dropdown']),
    Value: v.string(),
    Values: v.array(v.string()),
  }),
)

export type PaymentGatewayInputField = v.InferOutput<typeof PaymentGatewayInputFieldSchema>

export const PaymentGatewaySchema = v.partial(
  v.object({
    CanDisconnect: v.boolean(),
    ClientImportUri: v.string(),
    ConnectionType: v.picklist(['OAuth', 'InputFields', 'Dropdown']),
    ExternalConnectionId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    Fields: v.array(PaymentGatewayInputFieldSchema),
    IsConnected: v.boolean(),
    IsEnabled: v.boolean(),
    MaximumAmount: v.number(),
    MinimumAmount: v.number(),
    Name: v.string(),
    OAuthUri: v.string(),
    RefundUri: v.string(),
    SupportedCurrencies: v.array(CurrencySchema),
    SupportsClientsImport: v.boolean(),
    SupportsInstantCheckout: v.boolean(),
    SupportsRefund: v.boolean(),
  }),
)

export type PaymentGateway = v.InferOutput<typeof PaymentGatewaySchema>

export const PaymentGatewayDetailsApiModelSchema = v.partial(
  v.object({
    Name: v.pipe(v.string(), v.description('Name of the payment gateway')),
    SupportedCurrencies: v.pipe(
      v.array(CurrencyApiModelSchema),
      v.description('List of supported currencies.'),
    ),
  }),
)

export type PaymentGatewayDetailsApiModel = v.InferOutput<
  typeof PaymentGatewayDetailsApiModelSchema
>

export const PaymentLinkUriApiModelSchema = v.partial(
  v.object({ Link: v.pipe(v.string(), v.description('Unique link to the invoice')) }),
)

export type PaymentLinkUriApiModel = v.InferOutput<typeof PaymentLinkUriApiModelSchema>

export const ProductAttachmentApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product attachment id'),
    ),
    Link: v.pipe(v.string(), v.description('Link to the file')),
    ObfuscatedFileName: v.pipe(
      v.string(),
      v.description('Hashed file name to avoid url wildguessing'),
    ),
    OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
    Size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('File size number in bytes'),
    ),
    Type: v.pipe(
      v.picklist(['External', 'Uploaded']),
      v.description('Type of the link (Attached or external)'),
    ),
  }),
)

export type ProductAttachmentApiModel = v.InferOutput<typeof ProductAttachmentApiModelSchema>

export const ProductCouponApiModelSchema = v.partial(
  v.object({
    Code: v.pipe(v.string(), v.description('Coupon to apply in order to get the discount')),
    DiscountAmount: v.pipe(v.number(), v.description('Discount amount')),
    DiscountPercentage: v.pipe(v.number(), v.description('Discount percentage')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product coupon id'),
    ),
    ValidUntil: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Coupon expiration date'),
    ),
  }),
)

export type ProductCouponApiModel = v.InferOutput<typeof ProductCouponApiModelSchema>

export const ProductDiscountApiModelSchema = v.partial(
  v.object({
    DiscountAmount: v.pipe(v.number(), v.description('Discount amount')),
    DiscountPercentage: v.pipe(v.number(), v.description('Discount percentage')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product discount id'),
    ),
    Name: v.pipe(v.string(), v.description('Name')),
    ValidFrom: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Discount start date'),
    ),
    ValidTo: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Discount expiration date'),
    ),
  }),
)

export type ProductDiscountApiModel = v.InferOutput<typeof ProductDiscountApiModelSchema>

export const ProductItemApiModelSchema = v.partial(
  v.object({
    Cost: v.pipe(v.number(), v.description('Work item cost')),
    Description: v.pipe(v.string(), v.description('General description')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product item id'),
    ),
    MinimumQuantity: v.pipe(
      v.number(),
      v.description('Minimum required quantity in order to buy a work item'),
    ),
    ReferenceId: v.pipe(v.string(), v.description('Product SKU')),
    SubTotalAmount: v.pipe(v.number(), v.description('Subtotal amount of product')),
    TaxAmount: v.pipe(v.number(), v.description('Tax amount')),
    TaxId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Tax id'),
    ),
    TaxPercentage: v.pipe(v.number(), v.description('Tax percentage')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of product')),
    WorkTypeId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key work type id'),
    ),
  }),
)

export type ProductItemApiModel = v.InferOutput<typeof ProductItemApiModelSchema>

export const ProductGatewayApiModelSchema = v.partial(
  v.object({ Name: v.pipe(v.string(), v.description('Payment gateway name')) }),
)

export type ProductGatewayApiModel = v.InferOutput<typeof ProductGatewayApiModelSchema>

export const ProductCreateApiModelSchema = v.partial(
  v.object({
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    Attachments: v.pipe(
      v.array(ProductAttachmentApiModelSchema),
      v.description('List of product attachments'),
    ),
    ButtonCallToAction: v.pipe(
      v.string(),
      v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
    ),
    Coupons: v.pipe(v.array(ProductCouponApiModelSchema), v.description('List of product coupons')),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    Discounts: v.pipe(
      v.array(ProductDiscountApiModelSchema),
      v.description('List of product discounts'),
    ),
    IsFeatured: v.pipe(v.boolean(), v.description('Indicate that the product is set as featured')),
    Items: v.pipe(v.array(ProductItemApiModelSchema), v.description('List of product items')),
    Name: v.pipe(v.string(), v.description('Product alias')),
    PaymentGateways: v.pipe(
      v.array(ProductGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this product'),
    ),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist(['Active', 'NotAvailable', 'Inactive']),
      v.description('Product availability status'),
    ),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type ProductCreateApiModel = v.InferOutput<typeof ProductCreateApiModelSchema>

export const ProductDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of product to be deleted'),
    ),
  }),
)

export type ProductDeleteApiModel = v.InferOutput<typeof ProductDeleteApiModelSchema>

export const ProductFullDetailsApiModelSchema = v.partial(
  v.object({
    AccessToken: v.pipe(v.string(), v.description('Product short link')),
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    Attachments: v.pipe(
      v.array(ProductAttachmentApiModelSchema),
      v.description('List of product attachments'),
    ),
    ButtonCallToAction: v.pipe(
      v.string(),
      v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
    ),
    Coupons: v.pipe(v.array(ProductCouponApiModelSchema), v.description('List of product coupons')),
    Currency: CurrencyDetailsApiModelSchema,
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    Discounts: v.pipe(
      v.array(ProductDiscountApiModelSchema),
      v.description('List of product discounts'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product id'),
    ),
    IsFeatured: v.pipe(v.boolean(), v.description('Indicate that the product is set as featured')),
    Items: v.pipe(v.array(ProductItemApiModelSchema), v.description('List of product items')),
    Name: v.pipe(v.string(), v.description('Product alias')),
    PaymentGateways: v.pipe(
      v.array(ProductGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this product'),
    ),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist(['Active', 'NotAvailable', 'Inactive']),
      v.description('Product availability status'),
    ),
    SubTotalAmount: v.pipe(v.number(), v.description('Subtotal amount of product')),
    TotalAmount: v.pipe(v.number(), v.description('Total amount of product')),
    TotalWithShipping: v.pipe(v.number(), v.description('Total amount of product with shipping')),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type ProductFullDetailsApiModel = v.InferOutput<typeof ProductFullDetailsApiModelSchema>

export const ProductUpdateApiModelSchema = v.partial(
  v.object({
    AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
    Attachments: v.pipe(
      v.array(ProductAttachmentApiModelSchema),
      v.description('List of product attachments'),
    ),
    ButtonCallToAction: v.pipe(
      v.string(),
      v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
    ),
    Coupons: v.pipe(v.array(ProductCouponApiModelSchema), v.description('List of product coupons')),
    CurrencyId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Foreign key Currency'),
    ),
    Description: v.pipe(v.string(), v.description('Product description')),
    Discounts: v.pipe(
      v.array(ProductDiscountApiModelSchema),
      v.description('List of product discounts'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Product id'),
    ),
    IsFeatured: v.pipe(v.boolean(), v.description('Indicate that the product is set as featured')),
    Items: v.pipe(v.array(ProductItemApiModelSchema), v.description('List of product items')),
    Name: v.pipe(v.string(), v.description('Product alias')),
    PaymentGateways: v.pipe(
      v.array(ProductGatewayApiModelSchema),
      v.description('List of enabled payment gateways for this product'),
    ),
    ShippingAmount: v.pipe(v.number(), v.description('Cost for shipping the product')),
    ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
    Status: v.pipe(
      v.picklist(['Active', 'NotAvailable', 'Inactive']),
      v.description('Product availability status'),
    ),
    WhatHappensNextDescription: v.pipe(v.string(), v.description('What happens next description')),
  }),
)

export type ProductUpdateApiModel = v.InferOutput<typeof ProductUpdateApiModelSchema>

export const QueryOptionsSchema = v.partial(
  v.object({
    Page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type QueryOptions = v.InferOutput<typeof QueryOptionsSchema>

export const QueuedInvoiceSchema = v.partial(
  v.object({
    ClonedFromId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Invoice: InvoiceSchema,
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    RecurringProfileId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    ScheduledFor: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Status: v.picklist(['Pending', 'Cancelled', 'Failed', 'Processed']),
    UserId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type QueuedInvoice = v.InferOutput<typeof QueuedInvoiceSchema>

export const RecurringProfileSchema = v.partial(
  v.object({
    DayOfMonth: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    DayOfWeek: v.picklist([
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]),
    DueDateInDays: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    EndOfRecurrance: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    InvoiceId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Month: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    RecurrancePattern: v.picklist(['Daily', 'Weekly', 'Monthly', 'Yearly']),
    RecurranceValue: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    StartOfRecurrance: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Status: v.picklist(['Pending', 'Active', 'Cancelled', 'Finished']),
    Title: v.string(),
  }),
)

export type RecurringProfile = v.InferOutput<typeof RecurringProfileSchema>

export const SearchRequestSchema = v.partial(
  v.object({
    Order: v.picklist(['None', 'Asc', 'Desc']),
    OrderBy: v.string(),
    Page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    PageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    Query: v.string(),
  }),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SendEstimationToClientApiModelSchema = v.partial(
  v.object({
    AttachPdf: v.pipe(v.boolean(), v.description('Should attach pdf file')),
    EstimationId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the estimation'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the estimation'),
    ),
    Message: v.pipe(v.string(), v.description('Message to be embedded in the email')),
    SendToSelf: v.pipe(v.boolean(), v.description('Should email copy be send to self')),
    Subject: v.pipe(v.string(), v.description('Subject for the email')),
  }),
)

export type SendEstimationToClientApiModel = v.InferOutput<
  typeof SendEstimationToClientApiModelSchema
>

export const SendInvoiceToAccountantApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the invoice'),
    ),
  }),
)

export type SendInvoiceToAccountantApiModel = v.InferOutput<
  typeof SendInvoiceToAccountantApiModelSchema
>

export const SendInvoiceToClientApiModelSchema = v.partial(
  v.object({
    AttachPdf: v.pipe(v.boolean(), v.description('Should attach pdf file')),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the invoice'),
    ),
    InvoiceId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of the invoice'),
    ),
    Message: v.pipe(v.string(), v.description('Message to be embedded in the email')),
    SendToSelf: v.pipe(v.boolean(), v.description('Should email copy be send to self')),
    Subject: v.pipe(v.string(), v.description('Subject for the email')),
  }),
)

export type SendInvoiceToClientApiModel = v.InferOutput<typeof SendInvoiceToClientApiModelSchema>

export const TaxCreateApiModelSchema = v.partial(
  v.object({
    Name: v.pipe(v.string(), v.description('Name of the task')),
    Percentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
  }),
)

export type TaxCreateApiModel = v.InferOutput<typeof TaxCreateApiModelSchema>

export const TaxDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of tax to be deleted'),
    ),
  }),
)

export type TaxDeleteApiModel = v.InferOutput<typeof TaxDeleteApiModelSchema>

export const TaxDetailsApiModelSchema = v.partial(
  v.object({
    CreatedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of creation'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the task')),
    Percentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
  }),
)

export type TaxDetailsApiModel = v.InferOutput<typeof TaxDetailsApiModelSchema>

export const TaxUpdateApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the task')),
    Percentage: v.pipe(v.number(), v.description('Task percentage. Ex: 18%')),
  }),
)

export type TaxUpdateApiModel = v.InferOutput<typeof TaxUpdateApiModelSchema>

export const UILanguageDetailsApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Name: v.pipe(v.string(), v.description('Name of the country')),
    UiCulture: v.pipe(v.string(), v.description('Ui culture options')),
  }),
)

export type UILanguageDetailsApiModel = v.InferOutput<typeof UILanguageDetailsApiModelSchema>

export const WorkTypeCreateApiModelSchema = v.partial(
  v.object({
    Title: v.pipe(
      v.string(),
      v.description('Indicates the title of of the work type (Logo design, development...)'),
    ),
  }),
)

export type WorkTypeCreateApiModel = v.InferOutput<typeof WorkTypeCreateApiModelSchema>

export const WorkTypeDeleteApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Id of work type to be deleted'),
    ),
  }),
)

export type WorkTypeDeleteApiModel = v.InferOutput<typeof WorkTypeDeleteApiModelSchema>

export const WorkTypeDetailsApiModelSchema = v.partial(
  v.object({
    CreatedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date of creation'),
    ),
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Title: v.pipe(
      v.string(),
      v.description('Indicates the title of of the work type (Logo design, development...)'),
    ),
  }),
)

export type WorkTypeDetailsApiModel = v.InferOutput<typeof WorkTypeDetailsApiModelSchema>

export const WorkTypeUpdateApiModelSchema = v.partial(
  v.object({
    Id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Entity id'),
    ),
    Title: v.pipe(
      v.string(),
      v.description('Indicates the title of of the work type (Logo design, development...)'),
    ),
  }),
)

export type WorkTypeUpdateApiModel = v.InferOutput<typeof WorkTypeUpdateApiModelSchema>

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
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(ClientDetailsApiModelSchema),
})

export const getApiClientCandeleteHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.boolean(),
})

export const postApiClientDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of client to be deleted'),
      ),
    }),
  ),
  json: ClientDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiClientDetailsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ClientDetailsApiModelSchema,
})

export const postApiClientNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AdditionalEmails: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdditionalClientEmailApiModelSchema),
        ),
        v.description('Client additional emails contact for CC'),
      ),
      Address: v.pipe(v.string(), v.description('Client business address')),
      ClientCountryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicates the country where the clients is from'),
      ),
      ClientCurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicates the default system currency used by the user for the client'),
      ),
      CompanyRegistrationNumber: v.pipe(
        v.string(),
        v.description("Client's Company Registration Number"),
      ),
      DefaultDueDateInDays: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Client custom payment terms'),
      ),
      Email: v.pipe(v.string(), v.description('Client email')),
      Name: v.pipe(v.string(), v.description('Name of the client')),
      PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
      UiLanguageId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Hold a value of the language in which the invoice will be sent'),
      ),
      Vat: v.pipe(v.string(), v.description("Client's VAT number")),
    }),
  ),
  json: ClientCreateApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiClientUpdateHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AdditionalEmails: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdditionalClientEmailApiModelSchema),
        ),
        v.description('Client additional emails contact for CC'),
      ),
      Address: v.pipe(v.string(), v.description('Client business address')),
      ClientCountryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicates the country where the clients is from'),
      ),
      ClientCurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicates the default system currency used by the user for the client'),
      ),
      CompanyRegistrationNumber: v.pipe(
        v.string(),
        v.description("Client's Company Registration Number"),
      ),
      DefaultDueDateInDays: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Client custom payment terms'),
      ),
      Email: v.pipe(v.string(), v.description('Client email')),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Entity id'),
      ),
      Name: v.pipe(v.string(), v.description('Name of the client')),
      PhoneNumber: v.pipe(v.string(), v.description('Client phone numer')),
      UiLanguageId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Hold a value of the language in which the invoice will be sent'),
      ),
      Vat: v.pipe(v.string(), v.description("Client's VAT number")),
    }),
  ),
  json: ClientUpdateApiModelSchema,
})

export const getApiEstimationAllHandler = defineHandler({
  query: v.partial(
    v.object({
      'queryOptions.page': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'queryOptions.pageSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ListResultEstimationDetailsApiModelSchema,
})

export const postApiEstimationChangestatusHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Estimation Id'),
      ),
      Status: v.pipe(
        v.picklist(['Draft', 'Accepted', 'Rejected']),
        v.description('New status of the estimation'),
      ),
    }),
  ),
  json: EstimationChangeStatusApiModelSchema,
  response: v.boolean(),
})

export const postApiEstimationConvertHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  json: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiEstimationDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of estimation to be deleted'),
      ),
    }),
  ),
  json: EstimationDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiEstimationDetailsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: EstimationFullDetailsApiModelSchema,
})

export const postApiEstimationNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of estimation attachments'),
      ),
      ClientId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The client to whom this estimation is assigned'),
      ),
      ClonedFromId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicate from which estimation this estimation has been cloned from'),
      ),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the currency for the estimation amounts'),
      ),
      ExpiresOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the estimation will be proclamed as due'),
      ),
      IssuedOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the estimation was issued'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Amount per unit'),
                ),
                Description: v.pipe(
                  v.string(),
                  v.description('Additional description attached to the estimation item'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage for the overall amount'),
                ),
                Quantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Quantity in total used for the work type'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Tax applied on the item'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Task percentage. Ex: 18%'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Work type (Name of the service)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of estimation items'),
      ),
      Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
      Number: v.pipe(v.string(), v.description('Unique estimation number')),
      PaymentGateways: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EstimationGatewayApiModelSchema),
        ),
        v.description('List of enabled payment gateways for this estimation'),
      ),
      PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
      Status: v.pipe(
        v.picklist(['Draft', 'Accepted', 'Rejected']),
        v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
      ),
      Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    }),
  ),
  json: EstimationCreateApiModelSchema,
  response: EstimationFullDetailsApiModelSchema,
})

export const postApiEstimationSendtoclientHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AttachPdf: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Should attach pdf file'),
      ),
      EstimationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the estimation'),
      ),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the estimation'),
      ),
      Message: v.pipe(v.string(), v.description('Message to be embedded in the email')),
      SendToSelf: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Should email copy be send to self'),
      ),
      Subject: v.pipe(v.string(), v.description('Subject for the email')),
    }),
  ),
  json: SendEstimationToClientApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiEstimationStatusHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.picklist(['Draft', 'Accepted', 'Rejected']),
})

export const postApiEstimationUpdateHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Id of estimation attachment'),
                ),
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of estimation attachments'),
      ),
      ClientId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The client to whom this estimation is assigned'),
      ),
      ClonedFromId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicate from which estimation this estimation has been cloned from'),
      ),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the currency for the estimation amounts'),
      ),
      ExpiresOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the estimation will be proclamed as due'),
      ),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('estimation id'),
      ),
      IssuedOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the estimation was issued'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Amount per unit'),
                ),
                Description: v.pipe(
                  v.string(),
                  v.description('Additional description attached to the estimation item'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage for the overall amount'),
                ),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Id of estimation item'),
                ),
                Quantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Quantity in total used for the work type'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Tax applied on the item'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Task percentage. Ex: 18%'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Work type (Name of the service)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of estimation items'),
      ),
      Notes: v.pipe(v.string(), v.description('Internal note regarding the estimation')),
      Number: v.pipe(v.string(), v.description('Unique estimation number')),
      PaymentGateways: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EstimationGatewayApiModelSchema),
        ),
        v.description('List of enabled payment gateways for this estimation'),
      ),
      PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
      Status: v.pipe(
        v.picklist(['Draft', 'Accepted', 'Rejected']),
        v.description('Indicate the status of the estimation (paid/unpaid/overdue)'),
      ),
      Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    }),
  ),
  json: EstimationUpdateApiModelSchema,
  response: EstimationFullDetailsApiModelSchema,
})

export const getApiEstimationUriHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: EstimationUriApiModelSchema,
})

export const getApiGeneralCountriesHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(CountryDetailsApiModelSchema),
})

export const getApiGeneralCurrenciesHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(CurrencyDetailsApiModelSchema),
})

export const getApiGeneralDateformatsHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(v.string()),
})

export const getApiGeneralUilanguagesHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(UILanguageDetailsApiModelSchema),
})

export const getApiInvoiceAllHandler = defineHandler({
  query: v.partial(
    v.object({
      'queryOptions.page': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'queryOptions.pageSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ListResultInvoiceDetailsApiModelSchema,
})

export const getApiInvoiceAllcategoriesHandler = defineHandler({
  query: v.partial(v.object({ query: v.string() })),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ListResultInvoiceCategoryApiModelSchema,
})

export const postApiInvoiceChangestatusHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Invoice Id'),
      ),
      Status: v.pipe(
        v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
        v.description('New status of the invoice'),
      ),
    }),
  ),
  json: ChangeStatusApiModelSchema,
  response: v.boolean(),
})

export const postApiInvoiceDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of invoice to be deleted'),
      ),
    }),
  ),
  json: InvoiceDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiInvoiceDeletecategoryHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  json: InvoiceCategoryDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiInvoiceDetailsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiInvoiceNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of invoice attachments'),
      ),
      ClientId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The client to whom this invoice is assigned'),
      ),
      ClonedFromId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicate from which invoice this invoice has been cloned from'),
      ),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the currency for the invoice amounts'),
      ),
      Duedate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the invoice will be proclamed as due'),
      ),
      InvoiceCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Hold the id of the invoice category'),
      ),
      IssuedOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the invoice was issued'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Amount per unit'),
                ),
                Description: v.pipe(
                  v.string(),
                  v.description('Additional description attached to the invoice item'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage for the overall amount'),
                ),
                Quantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Quantity in total used for the work type'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Tax applied on the item'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Task percentage. Ex: 18%'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Work type (Name of the service)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of invoice items'),
      ),
      Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
      Number: v.pipe(v.string(), v.description('Unique invoice number')),
      PaymentGateways: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InvoiceGatewayApiModelSchema),
        ),
        v.description('List of enabled payment gateways for this invoice'),
      ),
      PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
      RecurringProfile: v.pipe(
        v.partial(
          v.object({
            DayOfMonth: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Day of month when the recurrance should happen'),
            ),
            DayOfWeek: v.pipe(
              v.picklist([
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ]),
              v.description('Day when the recurrance should happen'),
            ),
            DueDateInDays: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Total number of days for the client to pay the invoice after issuing it',
              ),
            ),
            EndOfRecurrance: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Indcate the date when the recurrance should stop'),
            ),
            Month: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Month when the recurrance should happen'),
            ),
            RecurrancePattern: v.pipe(
              v.picklist(['Daily', 'Weekly', 'Monthly', 'Yearly']),
              v.description('How often the recurrance occurs'),
            ),
            RecurranceValue: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week'),
            ),
            StartOfRecurrance: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Indcate the date when the recurrance has started'),
            ),
            Status: v.pipe(
              v.picklist(['Pending', 'Active', 'Cancelled', 'Finished']),
              v.description('The status of the recurrance'),
            ),
            Title: v.pipe(
              v.string(),
              v.description(
                'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
              ),
            ),
          }),
        ),
        v.description('Definition of invoice recurring profile'),
      ),
      RecurringProfileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Hold the id of the recurring profile'),
      ),
      ShouldSendReminders: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Should send email reminders to client?'),
      ),
      Status: v.pipe(
        v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
        v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
      ),
      Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    }),
  ),
  json: InvoiceCreateApiModelSchema,
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiInvoiceNewcategoryHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: InvoiceCategoryCreateApiModelSchema,
  json: InvoiceCategoryCreateApiModelSchema,
  response: InvoiceCategoryApiModelSchema,
})

export const getApiInvoicePdfHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    signedVersion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: InvoiceUriApiModelSchema,
})

export const postApiInvoiceSendtoaccountantHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the invoice'),
      ),
    }),
  ),
  json: SendInvoiceToAccountantApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiInvoiceSendtoclientHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AttachPdf: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Should attach pdf file'),
      ),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the invoice'),
      ),
      InvoiceId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the invoice'),
      ),
      Message: v.pipe(v.string(), v.description('Message to be embedded in the email')),
      SendToSelf: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Should email copy be send to self'),
      ),
      Subject: v.pipe(v.string(), v.description('Subject for the email')),
    }),
  ),
  json: SendInvoiceToClientApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiInvoiceStatusHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
})

export const postApiInvoiceUpdateHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Id of invoice attachment'),
                ),
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of invoice attachments'),
      ),
      ClientId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('The client to whom this invoice is assigned'),
      ),
      ClonedFromId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Indicate from which invoice this invoice has been cloned from'),
      ),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of the currency for the invoice amounts'),
      ),
      Duedate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the invoice will be proclamed as due'),
      ),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Invoice id'),
      ),
      InvoiceCategoryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Hold the id of the invoice category'),
      ),
      IssuedOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Indicates when the invoice was issued'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Amount per unit'),
                ),
                Description: v.pipe(
                  v.string(),
                  v.description('Additional description attached to the invoice item'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage for the overall amount'),
                ),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Id of invoice item'),
                ),
                Quantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Quantity in total used for the work type'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Tax applied on the item'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Task percentage. Ex: 18%'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Work type (Name of the service)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of invoice items'),
      ),
      Notes: v.pipe(v.string(), v.description('Internal note regarding the invoice')),
      Number: v.pipe(v.string(), v.description('Unique invoice number')),
      PaymentGateways: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(InvoiceGatewayApiModelSchema),
        ),
        v.description('List of enabled payment gateways for this invoice'),
      ),
      PoNumber: v.pipe(v.string(), v.description('Unique number generated by the buyer')),
      RecurringProfile: v.pipe(
        v.partial(
          v.object({
            DayOfMonth: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Day of month when the recurrance should happen'),
            ),
            DayOfWeek: v.pipe(
              v.picklist([
                'Sunday',
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
              ]),
              v.description('Day when the recurrance should happen'),
            ),
            DueDateInDays: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description(
                'Total number of days for the client to pay the invoice after issuing it',
              ),
            ),
            EndOfRecurrance: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Indcate the date when the recurrance should stop'),
            ),
            Month: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Month when the recurrance should happen'),
            ),
            RecurrancePattern: v.pipe(
              v.picklist(['Daily', 'Weekly', 'Monthly', 'Yearly']),
              v.description('How often the recurrance occurs'),
            ),
            RecurranceValue: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.description('Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week'),
            ),
            StartOfRecurrance: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Indcate the date when the recurrance has started'),
            ),
            Status: v.pipe(
              v.picklist(['Pending', 'Active', 'Cancelled', 'Finished']),
              v.description('The status of the recurrance'),
            ),
            Title: v.pipe(
              v.string(),
              v.description(
                'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
              ),
            ),
          }),
        ),
        v.description('Definition of invoice recurring profile'),
      ),
      RecurringProfileId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Hold the id of the recurring profile'),
      ),
      ShouldSendReminders: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Should send email reminders to client?'),
      ),
      Status: v.pipe(
        v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
        v.description('Indicate the status of the invoice (paid/unpaid/overdue)'),
      ),
      Terms: v.pipe(v.string(), v.description('Terms of agreement')),
    }),
  ),
  json: InvoiceUpdateApiModelSchema,
  response: InvoiceFullDetailsApiModelSchema,
})

export const postApiInvoiceUpdatecategoryHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Entity id'),
      ),
      Name: v.pipe(v.string(), v.description('Category name')),
    }),
  ),
  json: InvoiceCategoryUpdateApiModelSchema,
  response: InvoiceCategoryApiModelSchema,
})

export const getApiInvoiceUriHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: InvoiceUriApiModelSchema,
})

export const getApiOrderAllHandler = defineHandler({
  query: v.partial(
    v.object({
      'queryOptions.page': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'queryOptions.pageSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ListResultOrderDetailsApiModelSchema,
})

export const postApiOrderChangeshippingdetailsHandler = defineHandler({
  query: v.object({
    orderId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Address: v.pipe(v.string(), v.description('Client street and number')),
      CountryId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Client country id'),
      ),
      Email: v.pipe(v.string(), v.description('Client email')),
      Name: v.pipe(v.string(), v.description('Client name')),
      PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
    }),
  ),
  json: OrderShippingDetailsApiModelSchema,
})

export const postApiOrderChangestatusHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Order Id'),
      ),
      Reason: v.pipe(v.string(), v.description('Reason for status change')),
      Status: v.pipe(
        v.picklist([
          'PendingPayment',
          'Processing',
          'Shipped',
          'Completed',
          'OnHold',
          'Cancelled',
          'Refunded',
          'Failed',
        ]),
        v.description('New status of the order'),
      ),
    }),
  ),
  json: ChangeOrderStatusApiModelSchema,
})

export const postApiOrderDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of order to be deleted'),
      ),
    }),
  ),
  json: OrderDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiOrderDetailsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: OrderFullDetailsApiModelSchema,
})

export const postApiOrderNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of Order attachments'),
      ),
      CouponCode: v.pipe(v.string(), v.description('Coupon to apply in order to get the discount')),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Foreign key Currency'),
      ),
      Description: v.pipe(v.string(), v.description('Product description')),
      DiscountAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Discount amount'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Work item cost'),
                ),
                Description: v.pipe(v.string(), v.description('General description')),
                ProductItemId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key product item id'),
                ),
                Quantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Work item quantity'),
                ),
                ReferenceId: v.pipe(v.string(), v.description('Order SKU')),
                SubTotalAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Subtotal amount of product'),
                ),
                TaxAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Tax amount'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key Tax id'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Tax percentage'),
                ),
                TotalAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Total amount of product'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key work type id'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of Order items'),
      ),
      Name: v.pipe(v.string(), v.description('Product alias')),
      Note: v.pipe(v.string(), v.description('Customer note to seller')),
      OrderBillingDetails: v.partial(
        v.object({
          Address: v.pipe(v.string(), v.description('Client street and number')),
          CountryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Client country id'),
          ),
          Email: v.pipe(v.string(), v.description('Client email')),
          Name: v.pipe(v.string(), v.description('Client name')),
          PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
        }),
      ),
      OrderShippingDetails: v.partial(
        v.object({
          Address: v.pipe(v.string(), v.description('Client street and number')),
          CountryId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Client country id'),
          ),
          Email: v.pipe(v.string(), v.description('Client email')),
          Name: v.pipe(v.string(), v.description('Client name')),
          PhoneNumber: v.pipe(v.string(), v.description('Client phone number')),
        }),
      ),
      ProductId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Product id'),
      ),
      Referral: v.pipe(v.string(), v.description('Represent the referral for this order')),
      ShippingAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Cost for shipping the product'),
      ),
      ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
      Status: v.pipe(
        v.picklist([
          'PendingPayment',
          'Processing',
          'Shipped',
          'Completed',
          'OnHold',
          'Cancelled',
          'Refunded',
          'Failed',
        ]),
        v.description('Order status'),
      ),
      SubTotalAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Sub total amount'),
      ),
      TaxAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Tax amount'),
      ),
      TotalAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Total amount'),
      ),
      WhatHappensNextDescription: v.pipe(
        v.string(),
        v.description('What happens next description'),
      ),
    }),
  ),
  json: OrderCreateApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiPaymentSupportedHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(PaymentGatewayDetailsApiModelSchema),
})

export const getApiPaymentlinkAllHandler = defineHandler({
  query: v.partial(
    v.object({
      'queryOptions.page': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'queryOptions.pageSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ListResultPaymentLinkSchema,
})

export const postApiPaymentlinkDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AccessToken: v.string(),
      Client: v.partial(
        v.object({
          Address: v.string(),
          ClientCountryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ClientCurrencyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          CompanyRegistrationNumber: v.string(),
          DefaultDueDateInDays: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Email: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Name: v.string(),
          PhoneNumber: v.string(),
          UiLanguageId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Vat: v.string(),
        }),
      ),
      ClientId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Currency: v.partial(
        v.object({
          Code: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Name: v.string(),
          Symbol: v.string(),
          Value: v.string(),
        }),
      ),
      CurrencyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      DiscountAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Invoice: v.partial(
        v.object({
          AccessToken: v.string(),
          Activities: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  EstimationId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  EstimationNumber: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceNumber: v.string(),
                  Link: v.string(),
                  Message: v.string(),
                  OrderId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  OrderNumber: v.string(),
                  Type: v.picklist([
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
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          Attachments: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Link: v.string(),
                  ObfuscatedFileName: v.string(),
                  OriginalFileName: v.string(),
                  Size: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  Type: v.picklist(['External', 'Uploaded']),
                }),
              ),
            ),
          ),
          ClientId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ClonedFromId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          CurrencyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          DiscountAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          Duedate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          EnablePartialPayments: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          EstimationId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          InvoiceCategoryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          IsDigitallySigned: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          IssuedOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Items: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Cost: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Description: v.string(),
                  DiscountAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  DiscountPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Quantity: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  SubTotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TaxAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TaxId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  TaxPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  WorkTypeId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          Notes: v.string(),
          Number: v.string(),
          OrderId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PaymentGateways: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                }),
              ),
            ),
          ),
          PaymentLinkId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Payments: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Amount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Invoice: InvoiceSchema,
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  IsAutomatic: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  Note: v.string(),
                  PaidOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  ReferenceId: v.string(),
                  Type: v.picklist([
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
                }),
              ),
            ),
          ),
          PoNumber: v.string(),
          RecurringProfileId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ShouldSendReminders: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          Status: v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
          SubTotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          TaxAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          Terms: v.string(),
          TotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
      Items: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              Cost: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              DiscountAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              DiscountPercentage: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              PaymentLinkId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Quantity: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              SubTotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Tax: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Percentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              TaxAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TaxId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              TaxPercentage: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              WorkType: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Title: v.string(),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              WorkTypeId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
        ),
      ),
      Number: v.string(),
      SubTotalAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      TaxAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      TotalAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      User: v.partial(
        v.object({
          ActionNotificationsLastReadOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Email: v.string(),
          ExternalConnections: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  AccessToken: v.string(),
                  AccessTokenSecret: v.string(),
                  Data: v.string(),
                  ExpiresOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  ExternalUserId: v.string(),
                  ExternalUsername: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Provider: v.string(),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          HasBeenOnboarded: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          IsLocked: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          IsVerified: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          KnowledgeNotificationsLastReadOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          LastSeenOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Name: v.string(),
          Password: v.string(),
          PasswordSalt: v.string(),
          ReferralPath: v.string(),
          ReferredUsers: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ReferrerKey: v.string(),
          Settings: v.partial(
            v.object({
              AccountantEmail: v.string(),
              Address: v.string(),
              ApiKey: v.string(),
              ApiSecret: v.string(),
              BackgroundImage: v.string(),
              Bank: v.string(),
              BankAccount: v.string(),
              Cname: v.string(),
              CompanyRegistrationNumber: v.string(),
              Country: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Value: v.string(),
                }),
              ),
              CountryId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Currency: v.partial(
                v.object({
                  Code: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Symbol: v.string(),
                  Value: v.string(),
                }),
              ),
              CurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              CurrencySymbol: v.string(),
              DefaultDateFormat: v.string(),
              DefaultDueDateInDays: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              DoNotTrack: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EnableClientPortal: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EnablePredictiveInvoicing: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EnableRecurringInvoicing: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              HasInvoiceLogo: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Iban: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              InvoiceTemplate: v.picklist(['Default', 'Template1', 'Template2']),
              InvoiceTemplateColorHex: v.string(),
              PhoneNumber: v.string(),
              Profession: v.picklist([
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
              ReceiveSmsNotifications: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              ReferralProgram: v.picklist(['Enabled', 'Disabled']),
              StoreCheckoutFields: v.picklist(['ShowMinimumRequiredFields', 'ShowAllFields']),
              StoreColorHex: v.string(),
              StoreCurrency: v.partial(
                v.object({
                  Code: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Symbol: v.string(),
                  Value: v.string(),
                }),
              ),
              StoreCurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              StoreCustomJavaScript: v.string(),
              StoreDescription: v.string(),
              StoreEmail: v.string(),
              StoreLanguage: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  UiCulture: v.string(),
                }),
              ),
              StoreLanguageId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              StoreName: v.string(),
              StorePurchaseEmailMessage: v.string(),
              StorePurchaseThankYouMessage: v.string(),
              StoreTextColorHex: v.string(),
              StoreUrl: v.string(),
              SubscribeToProductEmails: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Swift: v.string(),
              Terms: v.string(),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              UserSignature: v.string(),
              VatNumber: v.string(),
              YearsOfExperience: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          Status: v.picklist(['Normal', 'Fraudlent', 'Locked']),
          SubscriptionPlan: v.partial(
            v.object({
              CancellatedOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              CouponCode: v.string(),
              CurrencyCode: v.string(),
              ExternalIdentifier: v.string(),
              Features: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
              ),
              HasDuePayment: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              HasDuePaymentSince: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Identifier: v.string(),
              IsActive: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              IsLifetime: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              LastPaymentOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              MaxClients: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Name: v.string(),
              OnHold: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              OrderIdentifier: v.string(),
              Price: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Recurrence: v.picklist(['Monthly', 'Yearly']),
              SaleId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              Status: v.picklist([
                'ActiveTrial',
                'ExpiredTrial',
                'Active',
                'Canceled',
                'Fraudlent',
              ]),
              SystemCancelationReason: v.picklist(['FailToCaptureFee', 'Fraud']),
              TrialEndsOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              TrialNumberOfDays: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              TrialStartsOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Version: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          Type: v.picklist(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
          Username: v.string(),
          VerifiedOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          YearsOfExperience: v.picklist(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
        }),
      ),
      UserId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  json: PaymentLinkSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiPaymentlinkNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AccessToken: v.string(),
      Client: v.partial(
        v.object({
          Address: v.string(),
          ClientCountryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ClientCurrencyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          CompanyRegistrationNumber: v.string(),
          DefaultDueDateInDays: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Email: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Name: v.string(),
          PhoneNumber: v.string(),
          UiLanguageId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Vat: v.string(),
        }),
      ),
      ClientId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Currency: v.partial(
        v.object({
          Code: v.string(),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Name: v.string(),
          Symbol: v.string(),
          Value: v.string(),
        }),
      ),
      CurrencyId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      DiscountAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      Id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      Invoice: v.partial(
        v.object({
          AccessToken: v.string(),
          Activities: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  EstimationId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  EstimationNumber: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceNumber: v.string(),
                  Link: v.string(),
                  Message: v.string(),
                  OrderId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  OrderNumber: v.string(),
                  Type: v.picklist([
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
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          Attachments: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Link: v.string(),
                  ObfuscatedFileName: v.string(),
                  OriginalFileName: v.string(),
                  Size: v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  Type: v.picklist(['External', 'Uploaded']),
                }),
              ),
            ),
          ),
          ClientId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ClonedFromId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          CurrencyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          DiscountAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          Duedate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          EnablePartialPayments: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          EstimationId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          InvoiceCategoryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          IsDigitallySigned: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          IssuedOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Items: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Cost: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Description: v.string(),
                  DiscountAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  DiscountPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Quantity: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  SubTotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TaxAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TaxId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  TaxPercentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  TotalAmount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  WorkTypeId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          Notes: v.string(),
          Number: v.string(),
          OrderId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PaymentGateways: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                }),
              ),
            ),
          ),
          PaymentLinkId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Payments: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  Amount: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Invoice: InvoiceSchema,
                  InvoiceId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  IsAutomatic: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  Note: v.string(),
                  PaidOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  ReferenceId: v.string(),
                  Type: v.picklist([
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
                }),
              ),
            ),
          ),
          PoNumber: v.string(),
          RecurringProfileId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ShouldSendReminders: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          Status: v.picklist(['Draft', 'Paid', 'Unpaid', 'Overdue', 'Void']),
          SubTotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          TaxAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          Terms: v.string(),
          TotalAmount: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
      Items: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              Cost: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              DiscountAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              DiscountPercentage: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              PaymentLinkId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Quantity: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              SubTotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Tax: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Percentage: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              TaxAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TaxId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              TaxPercentage: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              TotalAmount: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              WorkType: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Title: v.string(),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
              WorkTypeId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
        ),
      ),
      Number: v.string(),
      SubTotalAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      TaxAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      TotalAmount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      User: v.partial(
        v.object({
          ActionNotificationsLastReadOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Email: v.string(),
          ExternalConnections: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  AccessToken: v.string(),
                  AccessTokenSecret: v.string(),
                  Data: v.string(),
                  ExpiresOn: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  ExternalUserId: v.string(),
                  ExternalUsername: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Provider: v.string(),
                  UserId: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
              ),
            ),
          ),
          HasBeenOnboarded: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          Id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          IsLocked: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          IsVerified: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          KnowledgeNotificationsLastReadOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          LastSeenOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Name: v.string(),
          Password: v.string(),
          PasswordSalt: v.string(),
          ReferralPath: v.string(),
          ReferredUsers: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          ReferrerKey: v.string(),
          Settings: v.partial(
            v.object({
              AccountantEmail: v.string(),
              Address: v.string(),
              ApiKey: v.string(),
              ApiSecret: v.string(),
              BackgroundImage: v.string(),
              Bank: v.string(),
              BankAccount: v.string(),
              Cname: v.string(),
              CompanyRegistrationNumber: v.string(),
              Country: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Value: v.string(),
                }),
              ),
              CountryId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Currency: v.partial(
                v.object({
                  Code: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Symbol: v.string(),
                  Value: v.string(),
                }),
              ),
              CurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              CurrencySymbol: v.string(),
              DefaultDateFormat: v.string(),
              DefaultDueDateInDays: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              DoNotTrack: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EnableClientPortal: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EnablePredictiveInvoicing: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              EnableRecurringInvoicing: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              HasInvoiceLogo: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Iban: v.string(),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              InvoiceTemplate: v.picklist(['Default', 'Template1', 'Template2']),
              InvoiceTemplateColorHex: v.string(),
              PhoneNumber: v.string(),
              Profession: v.picklist([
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
              ReceiveSmsNotifications: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              ReferralProgram: v.picklist(['Enabled', 'Disabled']),
              StoreCheckoutFields: v.picklist(['ShowMinimumRequiredFields', 'ShowAllFields']),
              StoreColorHex: v.string(),
              StoreCurrency: v.partial(
                v.object({
                  Code: v.string(),
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  Symbol: v.string(),
                  Value: v.string(),
                }),
              ),
              StoreCurrencyId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              StoreCustomJavaScript: v.string(),
              StoreDescription: v.string(),
              StoreEmail: v.string(),
              StoreLanguage: v.partial(
                v.object({
                  Id: v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  Name: v.string(),
                  UiCulture: v.string(),
                }),
              ),
              StoreLanguageId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              StoreName: v.string(),
              StorePurchaseEmailMessage: v.string(),
              StorePurchaseThankYouMessage: v.string(),
              StoreTextColorHex: v.string(),
              StoreUrl: v.string(),
              SubscribeToProductEmails: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              Swift: v.string(),
              Terms: v.string(),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              UserSignature: v.string(),
              VatNumber: v.string(),
              YearsOfExperience: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          Status: v.picklist(['Normal', 'Fraudlent', 'Locked']),
          SubscriptionPlan: v.partial(
            v.object({
              CancellatedOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              CouponCode: v.string(),
              CurrencyCode: v.string(),
              ExternalIdentifier: v.string(),
              Features: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['Api', 'Teams', 'Clients', 'Shop', 'PaymentLinks', 'Cname'])),
              ),
              HasDuePayment: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              HasDuePaymentSince: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              Id: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Identifier: v.string(),
              IsActive: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              IsLifetime: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              LastPaymentOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              MaxClients: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Name: v.string(),
              OnHold: v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              OrderIdentifier: v.string(),
              Price: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              Recurrence: v.picklist(['Monthly', 'Yearly']),
              SaleId: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              Status: v.picklist([
                'ActiveTrial',
                'ExpiredTrial',
                'Active',
                'Canceled',
                'Fraudlent',
              ]),
              SystemCancelationReason: v.picklist(['FailToCaptureFee', 'Fraud']),
              TrialEndsOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              TrialNumberOfDays: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              TrialStartsOn: v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              UserId: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              Version: v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
          ),
          Type: v.picklist(['Anonymous', 'Customer', 'SystemAdministrator', 'Collaborator']),
          Username: v.string(),
          VerifiedOn: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          YearsOfExperience: v.picklist(['One', 'OneToThree', 'ThreeToFive', 'SixPlus']),
        }),
      ),
      UserId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  json: PaymentLinkSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiPaymentlinkUriHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: PaymentLinkUriApiModelSchema,
})

export const getApiProductAllHandler = defineHandler({
  query: v.partial(
    v.object({
      'queryOptions.page': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'queryOptions.pageSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ListResultProductDetailsApiModelSchema,
})

export const postApiProductDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of product to be deleted'),
      ),
    }),
  ),
  json: ProductDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiProductDetailsHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: ProductFullDetailsApiModelSchema,
})

export const postApiProductNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product attachment id'),
                ),
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product attachments'),
      ),
      ButtonCallToAction: v.pipe(
        v.string(),
        v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
      ),
      Coupons: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Code: v.pipe(
                  v.string(),
                  v.description('Coupon to apply in order to get the discount'),
                ),
                DiscountAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount amount'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage'),
                ),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product coupon id'),
                ),
                ValidUntil: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Coupon expiration date'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product coupons'),
      ),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Foreign key Currency'),
      ),
      Description: v.pipe(v.string(), v.description('Product description')),
      Discounts: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                DiscountAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount amount'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage'),
                ),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product discount id'),
                ),
                Name: v.pipe(v.string(), v.description('Name')),
                ValidFrom: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Discount start date'),
                ),
                ValidTo: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Discount expiration date'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product discounts'),
      ),
      IsFeatured: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Indicate that the product is set as featured'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Work item cost'),
                ),
                Description: v.pipe(v.string(), v.description('General description')),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product item id'),
                ),
                MinimumQuantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Minimum required quantity in order to buy a work item'),
                ),
                ReferenceId: v.pipe(v.string(), v.description('Product SKU')),
                SubTotalAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Subtotal amount of product'),
                ),
                TaxAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Tax amount'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key Tax id'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Tax percentage'),
                ),
                TotalAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Total amount of product'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key work type id'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product items'),
      ),
      Name: v.pipe(v.string(), v.description('Product alias')),
      PaymentGateways: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductGatewayApiModelSchema),
        ),
        v.description('List of enabled payment gateways for this product'),
      ),
      ShippingAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Cost for shipping the product'),
      ),
      ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
      Status: v.pipe(
        v.picklist(['Active', 'NotAvailable', 'Inactive']),
        v.description('Product availability status'),
      ),
      WhatHappensNextDescription: v.pipe(
        v.string(),
        v.description('What happens next description'),
      ),
    }),
  ),
  json: ProductCreateApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiProductUpdateHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      AfterPaymentDescription: v.pipe(v.string(), v.description('After payment description')),
      Attachments: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product attachment id'),
                ),
                Link: v.pipe(v.string(), v.description('Link to the file')),
                ObfuscatedFileName: v.pipe(
                  v.string(),
                  v.description('Hashed file name to avoid url wildguessing'),
                ),
                OriginalFileName: v.pipe(v.string(), v.description('Name of the file')),
                Size: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?\d+$/),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description('File size number in bytes'),
                ),
                Type: v.pipe(
                  v.picklist(['External', 'Uploaded']),
                  v.description('Type of the link (Attached or external)'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product attachments'),
      ),
      ButtonCallToAction: v.pipe(
        v.string(),
        v.description('Default button call to action\r\nEx: Buy now, subscribe, ...'),
      ),
      Coupons: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Code: v.pipe(
                  v.string(),
                  v.description('Coupon to apply in order to get the discount'),
                ),
                DiscountAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount amount'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage'),
                ),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product coupon id'),
                ),
                ValidUntil: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Coupon expiration date'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product coupons'),
      ),
      CurrencyId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Foreign key Currency'),
      ),
      Description: v.pipe(v.string(), v.description('Product description')),
      Discounts: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                DiscountAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount amount'),
                ),
                DiscountPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Discount percentage'),
                ),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product discount id'),
                ),
                Name: v.pipe(v.string(), v.description('Name')),
                ValidFrom: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Discount start date'),
                ),
                ValidTo: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Discount expiration date'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product discounts'),
      ),
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Product id'),
      ),
      IsFeatured: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Indicate that the product is set as featured'),
      ),
      Items: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                Cost: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Work item cost'),
                ),
                Description: v.pipe(v.string(), v.description('General description')),
                Id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Product item id'),
                ),
                MinimumQuantity: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Minimum required quantity in order to buy a work item'),
                ),
                ReferenceId: v.pipe(v.string(), v.description('Product SKU')),
                SubTotalAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Subtotal amount of product'),
                ),
                TaxAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Tax amount'),
                ),
                TaxId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key Tax id'),
                ),
                TaxPercentage: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Tax percentage'),
                ),
                TotalAmount: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description('Total amount of product'),
                ),
                WorkTypeId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  v.description('Foreign key work type id'),
                ),
              }),
            ),
          ),
        ),
        v.description('List of product items'),
      ),
      Name: v.pipe(v.string(), v.description('Product alias')),
      PaymentGateways: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ProductGatewayApiModelSchema),
        ),
        v.description('List of enabled payment gateways for this product'),
      ),
      ShippingAmount: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Cost for shipping the product'),
      ),
      ShippingDescription: v.pipe(v.string(), v.description('Client instructions for shipping')),
      Status: v.pipe(
        v.picklist(['Active', 'NotAvailable', 'Inactive']),
        v.description('Product availability status'),
      ),
      WhatHappensNextDescription: v.pipe(
        v.string(),
        v.description('What happens next description'),
      ),
    }),
  ),
  json: ProductUpdateApiModelSchema,
})

export const getApiTaxAllHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(TaxDetailsApiModelSchema),
})

export const postApiTaxDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of tax to be deleted'),
      ),
    }),
  ),
  json: TaxDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiTaxNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Name: v.pipe(v.string(), v.description('Name of the task')),
      Percentage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Task percentage. Ex: 18%'),
      ),
    }),
  ),
  json: TaxCreateApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const postApiTaxUpdateHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Entity id'),
      ),
      Name: v.pipe(v.string(), v.description('Name of the task')),
      Percentage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Task percentage. Ex: 18%'),
      ),
    }),
  ),
  json: TaxUpdateApiModelSchema,
})

export const getApiWorktypeAllHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(WorkTypeDetailsApiModelSchema),
})

export const postApiWorktypeDeleteHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Id of work type to be deleted'),
      ),
    }),
  ),
  json: WorkTypeDeleteApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiWorktypeDetailsHandler = defineHandler({
  query: v.object({
    workTypeId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: WorkTypeDetailsApiModelSchema,
})

export const postApiWorktypeNewHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: WorkTypeCreateApiModelSchema,
  json: WorkTypeCreateApiModelSchema,
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getApiWorktypeSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      'queryOptions.query': v.string(),
      'queryOptions.orderBy': v.string(),
      'queryOptions.order': v.picklist(['None', 'Asc', 'Desc']),
      'queryOptions.page': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'queryOptions.pageSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  response: v.array(WorkTypeDetailsApiModelSchema),
})

export const postApiWorktypeUpdateHandler = defineHandler({
  header: v.object({
    'x-auth-key': v.optional(v.string(), '[authentication key]'),
    'x-auth-secret': v.optional(v.string(), '[authentication secret]'),
  }),
  form: v.partial(
    v.object({
      Id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('Entity id'),
      ),
      Title: v.pipe(
        v.string(),
        v.description('Indicates the title of of the work type (Logo design, development...)'),
      ),
    }),
  ),
  json: WorkTypeUpdateApiModelSchema,
})
