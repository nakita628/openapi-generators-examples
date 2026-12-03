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

export const ActivitySchema = Type.Object(
  {
    EstimationId: Type.Optional(Type.Integer()),
    EstimationNumber: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    InvoiceId: Type.Optional(Type.Integer()),
    InvoiceNumber: Type.Optional(Type.String()),
    Link: Type.Optional(Type.String()),
    Message: Type.Optional(Type.String()),
    OrderId: Type.Optional(Type.Integer()),
    OrderNumber: Type.Optional(Type.String()),
    Type: Type.Optional(
      Type.Union([
        Type.Literal('Created'),
        Type.Literal('Draft'),
        Type.Literal('Cloned'),
        Type.Literal('SentViaEmail'),
        Type.Literal('SentViaSms'),
        Type.Literal('SentReminderViaEmail'),
        Type.Literal('SentReminderViaSms'),
        Type.Literal('Opened'),
        Type.Literal('Viewed'),
        Type.Literal('Rejected'),
        Type.Literal('Updated'),
        Type.Literal('Paid'),
        Type.Literal('Unpaid'),
        Type.Literal('Overdue'),
        Type.Literal('NewManualPayment'),
        Type.Literal('NewPaymentWithPaypal'),
        Type.Literal('NewPaymentWithStripe'),
        Type.Literal('NewPaymentWithPayoneer'),
        Type.Literal('SentToAccountant'),
        Type.Literal('DownloadedAsPdf'),
        Type.Literal('MarkAsPaidByTheClient'),
        Type.Literal('OpenedAttachment'),
        Type.Literal('NewPaymentWithSquare'),
        Type.Literal('NewPaymentWithKlikAndPay'),
        Type.Literal('NewPaymentWithRazorpay'),
        Type.Literal('NewPaymentWithWepay'),
        Type.Literal('NewPaymentWithHalkbank'),
        Type.Literal('ChangeStatus'),
        Type.Literal('OrderUpdated'),
        Type.Literal('OrderCreated'),
        Type.Literal('NewPaymentWithTwoCheckout'),
        Type.Literal('NewPaymentWithPaymentWall'),
        Type.Literal('NewPaymentWithBamboraEU'),
        Type.Literal('NewPaymentWithBamboraNA'),
        Type.Literal('Void'),
        Type.Literal('NewPaymentWithNlb'),
        Type.Literal('NewPaymentWithAuthorizeNet'),
        Type.Literal('NewPaymentWithBraintree'),
        Type.Literal('EstimationCreated'),
        Type.Literal('EstimationDraft'),
        Type.Literal('EstimationCloned'),
        Type.Literal('EstimationSentViaEmail'),
        Type.Literal('EstimationOpened'),
        Type.Literal('EstimationViewed'),
        Type.Literal('EstimationAccepted'),
        Type.Literal('EstimationRejected'),
        Type.Literal('EstimationUpdated'),
        Type.Literal('EstimationDownloadedAsPdf'),
        Type.Literal('InvoiceDigitallySigned'),
      ]),
    ),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const ClientSchema = Type.Object(
  {
    Address: Type.Optional(Type.String()),
    ClientCountryId: Type.Optional(Type.Integer()),
    ClientCurrencyId: Type.Optional(Type.Integer()),
    CompanyRegistrationNumber: Type.Optional(Type.String()),
    DefaultDueDateInDays: Type.Optional(Type.Integer()),
    Email: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    PhoneNumber: Type.Optional(Type.String()),
    UiLanguageId: Type.Optional(Type.Integer()),
    UserId: Type.Optional(Type.Integer()),
    Vat: Type.Optional(Type.String()),
  },
  { ref: 'Client' },
)

export type Client = Static<typeof ClientSchema>

export const AdditionalClientEmailSchema = Type.Object(
  {
    Client: Type.Optional(ClientSchema),
    ClientId: Type.Optional(Type.Integer()),
    Email: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
  },
  { ref: 'AdditionalClientEmail' },
)

export type AdditionalClientEmail = Static<typeof AdditionalClientEmailSchema>

export const AdditionalClientEmailApiModelSchema = Type.Object(
  { Email: Type.Optional(Type.String({ description: 'CC' })) },
  { ref: 'AdditionalClientEmailApiModel' },
)

export type AdditionalClientEmailApiModel = Static<typeof AdditionalClientEmailApiModelSchema>

export const ChangeOrderStatusApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Order Id' })),
    Reason: Type.Optional(Type.String({ description: 'Reason for status change' })),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PendingPayment'),
          Type.Literal('Processing'),
          Type.Literal('Shipped'),
          Type.Literal('Completed'),
          Type.Literal('OnHold'),
          Type.Literal('Cancelled'),
          Type.Literal('Refunded'),
          Type.Literal('Failed'),
        ],
        { description: 'New status of the order' },
      ),
    ),
  },
  { ref: 'ChangeOrderStatusApiModel' },
)

export type ChangeOrderStatusApiModel = Static<typeof ChangeOrderStatusApiModelSchema>

export const ChangeStatusApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Invoice Id' })),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ],
        { description: 'New status of the invoice' },
      ),
    ),
  },
  { ref: 'ChangeStatusApiModel' },
)

export type ChangeStatusApiModel = Static<typeof ChangeStatusApiModelSchema>

export const ClientCreateApiModelSchema = Type.Object(
  {
    AdditionalEmails: Type.Optional(
      Type.Array(AdditionalClientEmailApiModelSchema, {
        description: 'Client additional emails contact for CC',
      }),
    ),
    Address: Type.Optional(Type.String({ description: 'Client business address' })),
    ClientCountryId: Type.Optional(
      Type.Integer({ description: 'Indicates the country where the clients is from' }),
    ),
    ClientCurrencyId: Type.Optional(
      Type.Integer({
        description: 'Indicates the default system currency used by the user for the client',
      }),
    ),
    CompanyRegistrationNumber: Type.Optional(
      Type.String({ description: "Client's Company Registration Number" }),
    ),
    DefaultDueDateInDays: Type.Optional(
      Type.Integer({ description: 'Client custom payment terms' }),
    ),
    Email: Type.Optional(Type.String({ description: 'Client email' })),
    Name: Type.Optional(Type.String({ description: 'Name of the client' })),
    PhoneNumber: Type.Optional(Type.String({ description: 'Client phone numer' })),
    UiLanguageId: Type.Optional(
      Type.Integer({
        description: 'Hold a value of the language in which the invoice will be sent',
      }),
    ),
    Vat: Type.Optional(Type.String({ description: "Client's VAT number" })),
  },
  { ref: 'ClientCreateApiModel' },
)

export type ClientCreateApiModel = Static<typeof ClientCreateApiModelSchema>

export const ClientDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of client to be deleted' })) },
  { ref: 'ClientDeleteApiModel' },
)

export type ClientDeleteApiModel = Static<typeof ClientDeleteApiModelSchema>

export const ClientDetailsApiModelSchema = Type.Object(
  {
    AdditionalEmails: Type.Optional(
      Type.Array(AdditionalClientEmailApiModelSchema, {
        description: 'Client additional emails contact for CC',
      }),
    ),
    Address: Type.Optional(Type.String({ description: 'Client business address' })),
    ClientCountryId: Type.Optional(
      Type.Integer({ description: 'Indicates the country where the clients is from' }),
    ),
    ClientCurrencyId: Type.Optional(
      Type.Integer({
        description: 'Indicates the default system currency used by the user for the client',
      }),
    ),
    CompanyRegistrationNumber: Type.Optional(
      Type.String({ description: "Client's Company Registration Number" }),
    ),
    CreatedOn: Type.Optional(Type.String({ format: 'date-time', description: 'Date of creation' })),
    DefaultDueDateInDays: Type.Optional(
      Type.Integer({ description: 'Client custom payment terms' }),
    ),
    Email: Type.Optional(Type.String({ description: 'Client email' })),
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the client' })),
    PhoneNumber: Type.Optional(Type.String({ description: 'Client phone numer' })),
    UiLanguageId: Type.Optional(
      Type.Integer({
        description: 'Hold a value of the language in which the invoice will be sent',
      }),
    ),
    Vat: Type.Optional(Type.String({ description: "Client's VAT number" })),
  },
  { ref: 'ClientDetailsApiModel' },
)

export type ClientDetailsApiModel = Static<typeof ClientDetailsApiModelSchema>

export const ClientUpdateApiModelSchema = Type.Object(
  {
    AdditionalEmails: Type.Optional(
      Type.Array(AdditionalClientEmailApiModelSchema, {
        description: 'Client additional emails contact for CC',
      }),
    ),
    Address: Type.Optional(Type.String({ description: 'Client business address' })),
    ClientCountryId: Type.Optional(
      Type.Integer({ description: 'Indicates the country where the clients is from' }),
    ),
    ClientCurrencyId: Type.Optional(
      Type.Integer({
        description: 'Indicates the default system currency used by the user for the client',
      }),
    ),
    CompanyRegistrationNumber: Type.Optional(
      Type.String({ description: "Client's Company Registration Number" }),
    ),
    DefaultDueDateInDays: Type.Optional(
      Type.Integer({ description: 'Client custom payment terms' }),
    ),
    Email: Type.Optional(Type.String({ description: 'Client email' })),
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the client' })),
    PhoneNumber: Type.Optional(Type.String({ description: 'Client phone numer' })),
    UiLanguageId: Type.Optional(
      Type.Integer({
        description: 'Hold a value of the language in which the invoice will be sent',
      }),
    ),
    Vat: Type.Optional(Type.String({ description: "Client's VAT number" })),
  },
  { ref: 'ClientUpdateApiModel' },
)

export type ClientUpdateApiModel = Static<typeof ClientUpdateApiModelSchema>

export const CountrySchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    Value: Type.Optional(Type.String()),
  },
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const CountryDetailsApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the country' })),
    Value: Type.Optional(Type.String({ description: 'Country short code' })),
  },
  { ref: 'CountryDetailsApiModel' },
)

export type CountryDetailsApiModel = Static<typeof CountryDetailsApiModelSchema>

export const CurrencySchema = Type.Object(
  {
    Code: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    Symbol: Type.Optional(Type.String()),
    Value: Type.Optional(Type.String()),
  },
  { ref: 'Currency' },
)

export type Currency = Static<typeof CurrencySchema>

export const CurrencyApiModelSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Name of the currency' })),
    Value: Type.Optional(Type.String({ description: 'Currency short code' })),
  },
  { ref: 'CurrencyApiModel' },
)

export type CurrencyApiModel = Static<typeof CurrencyApiModelSchema>

export const CurrencyDetailsApiModelSchema = Type.Object(
  {
    Code: Type.Optional(Type.String({ description: 'Currency short numeric code' })),
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the country' })),
    Symbol: Type.Optional(Type.String({ description: 'Currency symbol' })),
    Value: Type.Optional(Type.String({ description: 'Currency short alpha code' })),
  },
  { ref: 'CurrencyDetailsApiModel' },
)

export type CurrencyDetailsApiModel = Static<typeof CurrencyDetailsApiModelSchema>

export const EstimationActivityApiModelSchema = Type.Object(
  {
    EstimationNumber: Type.Optional(
      Type.String({ description: 'Indicates to which estimation this activity refers to' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Id of estimation activity' })),
    Link: Type.Optional(
      Type.String({
        description:
          'Url which point out to a certain activity action. Ex: Click to view the payment',
      }),
    ),
    Message: Type.Optional(Type.String({ description: 'Message associated with the activity' })),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Created'),
          Type.Literal('Draft'),
          Type.Literal('Cloned'),
          Type.Literal('SentViaEmail'),
          Type.Literal('SentViaSms'),
          Type.Literal('SentReminderViaEmail'),
          Type.Literal('SentReminderViaSms'),
          Type.Literal('Opened'),
          Type.Literal('Viewed'),
          Type.Literal('Rejected'),
          Type.Literal('Updated'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('NewManualPayment'),
          Type.Literal('NewPaymentWithPaypal'),
          Type.Literal('NewPaymentWithStripe'),
          Type.Literal('NewPaymentWithPayoneer'),
          Type.Literal('SentToAccountant'),
          Type.Literal('DownloadedAsPdf'),
          Type.Literal('MarkAsPaidByTheClient'),
          Type.Literal('OpenedAttachment'),
          Type.Literal('NewPaymentWithSquare'),
          Type.Literal('NewPaymentWithKlikAndPay'),
          Type.Literal('NewPaymentWithRazorpay'),
          Type.Literal('NewPaymentWithWepay'),
          Type.Literal('NewPaymentWithHalkbank'),
          Type.Literal('ChangeStatus'),
          Type.Literal('OrderUpdated'),
          Type.Literal('OrderCreated'),
          Type.Literal('NewPaymentWithTwoCheckout'),
          Type.Literal('NewPaymentWithPaymentWall'),
          Type.Literal('NewPaymentWithBamboraEU'),
          Type.Literal('NewPaymentWithBamboraNA'),
          Type.Literal('Void'),
          Type.Literal('NewPaymentWithNlb'),
          Type.Literal('NewPaymentWithAuthorizeNet'),
          Type.Literal('NewPaymentWithBraintree'),
          Type.Literal('EstimationCreated'),
          Type.Literal('EstimationDraft'),
          Type.Literal('EstimationCloned'),
          Type.Literal('EstimationSentViaEmail'),
          Type.Literal('EstimationOpened'),
          Type.Literal('EstimationViewed'),
          Type.Literal('EstimationAccepted'),
          Type.Literal('EstimationRejected'),
          Type.Literal('EstimationUpdated'),
          Type.Literal('EstimationDownloadedAsPdf'),
          Type.Literal('InvoiceDigitallySigned'),
        ],
        { description: 'Type of the activity' },
      ),
    ),
  },
  { ref: 'EstimationActivityApiModel' },
)

export type EstimationActivityApiModel = Static<typeof EstimationActivityApiModelSchema>

export const EstimationAttachmentApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Id of estimation attachment' })),
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'EstimationAttachmentApiModel' },
)

export type EstimationAttachmentApiModel = Static<typeof EstimationAttachmentApiModelSchema>

export const EstimationChangeStatusApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Estimation Id' })),
    Status: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description: 'New status of the estimation',
      }),
    ),
  },
  { ref: 'EstimationChangeStatusApiModel' },
)

export type EstimationChangeStatusApiModel = Static<typeof EstimationChangeStatusApiModelSchema>

export const EstimationCreateAttachmentApiModelSchema = Type.Object(
  {
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'EstimationCreateAttachmentApiModel' },
)

export type EstimationCreateAttachmentApiModel = Static<
  typeof EstimationCreateAttachmentApiModelSchema
>

export const EstimationCreateItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Amount per unit' })),
    Description: Type.Optional(
      Type.String({ description: 'Additional description attached to the estimation item' }),
    ),
    DiscountPercentage: Type.Optional(
      Type.Number({ description: 'Discount percentage for the overall amount' }),
    ),
    Quantity: Type.Optional(
      Type.Number({ description: 'Quantity in total used for the work type' }),
    ),
    TaxId: Type.Optional(Type.Integer({ description: 'Tax applied on the item' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Work type (Name of the service)' })),
  },
  { ref: 'EstimationCreateItemApiModel' },
)

export type EstimationCreateItemApiModel = Static<typeof EstimationCreateItemApiModelSchema>

export const EstimationGatewayApiModelSchema = Type.Object(
  { Name: Type.Optional(Type.String({ description: 'Name of the payment gateway' })) },
  { ref: 'EstimationGatewayApiModel' },
)

export type EstimationGatewayApiModel = Static<typeof EstimationGatewayApiModelSchema>

export const EstimationCreateApiModelSchema = Type.Object(
  {
    Attachments: Type.Optional(
      Type.Array(EstimationCreateAttachmentApiModelSchema, {
        description: 'List of estimation attachments',
      }),
    ),
    ClientId: Type.Optional(
      Type.Integer({ description: 'The client to whom this estimation is assigned' }),
    ),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which estimation this estimation has been cloned from',
      }),
    ),
    CurrencyId: Type.Optional(
      Type.Integer({ description: 'Id of the currency for the estimation amounts' }),
    ),
    ExpiresOn: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the estimation will be proclamed as due',
      }),
    ),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the estimation was issued' }),
    ),
    Items: Type.Optional(
      Type.Array(EstimationCreateItemApiModelSchema, { description: 'List of estimation items' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the estimation' })),
    Number: Type.Optional(Type.String({ description: 'Unique estimation number' })),
    PaymentGateways: Type.Optional(
      Type.Array(EstimationGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this estimation',
      }),
    ),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    Status: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      }),
    ),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
  },
  { ref: 'EstimationCreateApiModel' },
)

export type EstimationCreateApiModel = Static<typeof EstimationCreateApiModelSchema>

export const EstimationDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of estimation to be deleted' })) },
  { ref: 'EstimationDeleteApiModel' },
)

export type EstimationDeleteApiModel = Static<typeof EstimationDeleteApiModelSchema>

export const EstimationDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.String({
        description: 'Security access token used for accessing the estimation anonymously',
      }),
    ),
    Client: Type.Optional(ClientDetailsApiModelSchema),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which estimation this estimation has been cloned from',
      }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Amount that goes as a discount' })),
    ExpiresOn: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the estimation will be proclamed as due',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Estimation id' })),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the estimation was issued' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the estimation' })),
    Number: Type.Optional(Type.String({ description: 'Unique estimation number' })),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    Status: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      }),
    ),
    SubTotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the estimation without tax' }),
    ),
    TaxAmount: Type.Optional(Type.Number({ description: 'Amount that goes to the tax' })),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
    TotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the estimation with tax' }),
    ),
  },
  { ref: 'EstimationDetailsApiModel' },
)

export type EstimationDetailsApiModel = Static<typeof EstimationDetailsApiModelSchema>

export const EstimationItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Amount per unit' })),
    Description: Type.Optional(
      Type.String({ description: 'Additional description attached to the estimation item' }),
    ),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Amount that goes as a discount' })),
    DiscountPercentage: Type.Optional(
      Type.Number({ description: 'Discount percentage for the overall amount' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Id of estimation item' })),
    Quantity: Type.Optional(
      Type.Number({ description: 'Quantity in total used for the work type' }),
    ),
    SubTotalAmount: Type.Optional(
      Type.Number({ description: 'Sub-Total amount of the estimation item (Amount without tax)' }),
    ),
    TaxAmount: Type.Optional(Type.Number({ description: 'Amount that goes to the tax' })),
    TaxId: Type.Optional(Type.Integer({ description: 'Tax applied on the item' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount of the estimation item' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Work type (Name of the service)' })),
  },
  { ref: 'EstimationItemApiModel' },
)

export type EstimationItemApiModel = Static<typeof EstimationItemApiModelSchema>

export const EstimationFullDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.String({
        description: 'Security access token used for accessing the estimation anonymously',
      }),
    ),
    Activities: Type.Optional(
      Type.Array(EstimationActivityApiModelSchema, {
        description: 'List of estimation activities. estimation audit log',
      }),
    ),
    Attachments: Type.Optional(
      Type.Array(EstimationAttachmentApiModelSchema, {
        description: 'List of estimation attachments',
      }),
    ),
    Client: Type.Optional(ClientDetailsApiModelSchema),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which estimation this estimation has been cloned from',
      }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Amount that goes as a discount' })),
    ExpiresOn: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the estimation will be proclamed as due',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Estimation id' })),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the estimation was issued' }),
    ),
    Items: Type.Optional(
      Type.Array(EstimationItemApiModelSchema, { description: 'List of estimation items' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the estimation' })),
    Number: Type.Optional(Type.String({ description: 'Unique estimation number' })),
    PaymentGateways: Type.Optional(
      Type.Array(EstimationGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this estimation',
      }),
    ),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    Status: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      }),
    ),
    SubTotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the estimation without tax' }),
    ),
    TaxAmount: Type.Optional(Type.Number({ description: 'Amount that goes to the tax' })),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
    TotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the estimation with tax' }),
    ),
  },
  { ref: 'EstimationFullDetailsApiModel' },
)

export type EstimationFullDetailsApiModel = Static<typeof EstimationFullDetailsApiModelSchema>

export const EstimationUpdateAttachmentApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Id of estimation attachment' })),
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'EstimationUpdateAttachmentApiModel' },
)

export type EstimationUpdateAttachmentApiModel = Static<
  typeof EstimationUpdateAttachmentApiModelSchema
>

export const EstimationUpdateItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Amount per unit' })),
    Description: Type.Optional(
      Type.String({ description: 'Additional description attached to the estimation item' }),
    ),
    DiscountPercentage: Type.Optional(
      Type.Number({ description: 'Discount percentage for the overall amount' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Id of estimation item' })),
    Quantity: Type.Optional(
      Type.Number({ description: 'Quantity in total used for the work type' }),
    ),
    TaxId: Type.Optional(Type.Integer({ description: 'Tax applied on the item' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Work type (Name of the service)' })),
  },
  { ref: 'EstimationUpdateItemApiModel' },
)

export type EstimationUpdateItemApiModel = Static<typeof EstimationUpdateItemApiModelSchema>

export const EstimationUpdateApiModelSchema = Type.Object(
  {
    Attachments: Type.Optional(
      Type.Array(EstimationUpdateAttachmentApiModelSchema, {
        description: 'List of estimation attachments',
      }),
    ),
    ClientId: Type.Optional(
      Type.Integer({ description: 'The client to whom this estimation is assigned' }),
    ),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which estimation this estimation has been cloned from',
      }),
    ),
    CurrencyId: Type.Optional(
      Type.Integer({ description: 'Id of the currency for the estimation amounts' }),
    ),
    ExpiresOn: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the estimation will be proclamed as due',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'estimation id' })),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the estimation was issued' }),
    ),
    Items: Type.Optional(
      Type.Array(EstimationUpdateItemApiModelSchema, { description: 'List of estimation items' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the estimation' })),
    Number: Type.Optional(Type.String({ description: 'Unique estimation number' })),
    PaymentGateways: Type.Optional(
      Type.Array(EstimationGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this estimation',
      }),
    ),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    Status: Type.Optional(
      Type.Union([Type.Literal('Draft'), Type.Literal('Accepted'), Type.Literal('Rejected')], {
        description: 'Indicate the status of the estimation (paid/unpaid/overdue)',
      }),
    ),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
  },
  { ref: 'EstimationUpdateApiModel' },
)

export type EstimationUpdateApiModel = Static<typeof EstimationUpdateApiModelSchema>

export const EstimationUriApiModelSchema = Type.Object(
  { Link: Type.Optional(Type.String({ description: 'Unique link to the estimation' })) },
  { ref: 'EstimationUriApiModel' },
)

export type EstimationUriApiModel = Static<typeof EstimationUriApiModelSchema>

export const ExternalConnectionSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String()),
    AccessTokenSecret: Type.Optional(Type.String()),
    Data: Type.Optional(Type.String()),
    ExpiresOn: Type.Optional(Type.String({ format: 'date-time' })),
    ExternalUserId: Type.Optional(Type.String()),
    ExternalUsername: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    Provider: Type.Optional(Type.String()),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'ExternalConnection' },
)

export type ExternalConnection = Static<typeof ExternalConnectionSchema>

export const IErrorInfoSchema = Type.Object(
  {
    Code: Type.Optional(Type.String({ readOnly: true })),
    FaultMessage: Type.Optional(Type.String({ readOnly: true })),
    Group: Type.Optional(Type.String({ readOnly: true })),
    UserVisibleMessage: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'IErrorInfo' },
)

export type IErrorInfo = Static<typeof IErrorInfoSchema>

export const InvoiceAttachmentSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer()),
    InvoiceId: Type.Optional(Type.Integer()),
    Link: Type.Optional(Type.String()),
    ObfuscatedFileName: Type.Optional(Type.String()),
    OriginalFileName: Type.Optional(Type.String()),
    Size: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.Literal('External'), Type.Literal('Uploaded')])),
  },
  { ref: 'InvoiceAttachment' },
)

export type InvoiceAttachment = Static<typeof InvoiceAttachmentSchema>

export const InvoiceItemSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number()),
    Description: Type.Optional(Type.String()),
    DiscountAmount: Type.Optional(Type.Number()),
    DiscountPercentage: Type.Optional(Type.Number()),
    Id: Type.Optional(Type.Integer()),
    InvoiceId: Type.Optional(Type.Integer()),
    Quantity: Type.Optional(Type.Number()),
    SubTotalAmount: Type.Optional(Type.Number()),
    TaxAmount: Type.Optional(Type.Number()),
    TaxId: Type.Optional(Type.Integer()),
    TaxPercentage: Type.Optional(Type.Number()),
    TotalAmount: Type.Optional(Type.Number()),
    WorkTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'InvoiceItem' },
)

export type InvoiceItem = Static<typeof InvoiceItemSchema>

export const PaymentGatewayForInvoiceSchema = Type.Object(
  { Id: Type.Optional(Type.Integer()), Name: Type.Optional(Type.String()) },
  { ref: 'PaymentGatewayForInvoice' },
)

export type PaymentGatewayForInvoice = Static<typeof PaymentGatewayForInvoiceSchema>

export const InvoiceSchema = Type.Cyclic(
  {
    PaymentSchema: Type.Object({
      Amount: Type.Optional(Type.Number()),
      Id: Type.Optional(Type.Integer()),
      Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      InvoiceId: Type.Optional(Type.Integer()),
      IsAutomatic: Type.Optional(Type.Boolean()),
      Note: Type.Optional(Type.String()),
      PaidOn: Type.Optional(Type.String({ format: 'date-time' })),
      ReferenceId: Type.Optional(Type.String()),
      Type: Type.Optional(
        Type.Union([
          Type.Literal('Other'),
          Type.Literal('Paypal'),
          Type.Literal('Stripe'),
          Type.Literal('Payoneer'),
          Type.Literal('Bank'),
          Type.Literal('Cash'),
          Type.Literal('Cheque'),
          Type.Literal('Ach'),
          Type.Literal('Sepa'),
          Type.Literal('Square'),
          Type.Literal('KlikAndPay'),
          Type.Literal('Razorpay'),
          Type.Literal('Wepay'),
          Type.Literal('Halkbank'),
          Type.Literal('TwoCheckout'),
          Type.Literal('PaymentWall'),
          Type.Literal('BamboraEU'),
          Type.Literal('BamboraNA'),
          Type.Literal('Nlb'),
          Type.Literal('AuthorizeNet'),
          Type.Literal('Braintree'),
        ]),
      ),
    }),
    InvoiceSchema: Type.Object({
      AccessToken: Type.Optional(Type.String()),
      Activities: Type.Optional(Type.Array(ActivitySchema)),
      Attachments: Type.Optional(Type.Array(InvoiceAttachmentSchema)),
      ClientId: Type.Optional(Type.Integer()),
      ClonedFromId: Type.Optional(Type.Integer()),
      CurrencyId: Type.Optional(Type.Integer()),
      DiscountAmount: Type.Optional(Type.Number()),
      Duedate: Type.Optional(Type.String({ format: 'date-time' })),
      EnablePartialPayments: Type.Optional(Type.Boolean()),
      EstimationId: Type.Optional(Type.Integer()),
      Id: Type.Optional(Type.Integer()),
      InvoiceCategoryId: Type.Optional(Type.Integer()),
      IsDigitallySigned: Type.Optional(Type.Boolean()),
      IssuedOn: Type.Optional(Type.String({ format: 'date-time' })),
      Items: Type.Optional(Type.Array(InvoiceItemSchema)),
      Notes: Type.Optional(Type.String()),
      Number: Type.Optional(Type.String()),
      OrderId: Type.Optional(Type.Integer()),
      PaymentGateways: Type.Optional(Type.Array(PaymentGatewayForInvoiceSchema)),
      PaymentLinkId: Type.Optional(Type.Integer()),
      Payments: Type.Optional(Type.Array(Type.Ref('PaymentSchema'))),
      PoNumber: Type.Optional(Type.String()),
      RecurringProfileId: Type.Optional(Type.Integer()),
      ShouldSendReminders: Type.Optional(Type.Boolean()),
      Status: Type.Optional(
        Type.Union([
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ]),
      ),
      SubTotalAmount: Type.Optional(Type.Number()),
      TaxAmount: Type.Optional(Type.Number()),
      Terms: Type.Optional(Type.String()),
      TotalAmount: Type.Optional(Type.Number()),
      UserId: Type.Optional(Type.Integer()),
    }),
  },
  'InvoiceSchema',
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const PaymentSchema = Type.Cyclic(
  {
    InvoiceSchema: Type.Object({
      AccessToken: Type.Optional(Type.String()),
      Activities: Type.Optional(Type.Array(ActivitySchema)),
      Attachments: Type.Optional(Type.Array(InvoiceAttachmentSchema)),
      ClientId: Type.Optional(Type.Integer()),
      ClonedFromId: Type.Optional(Type.Integer()),
      CurrencyId: Type.Optional(Type.Integer()),
      DiscountAmount: Type.Optional(Type.Number()),
      Duedate: Type.Optional(Type.String({ format: 'date-time' })),
      EnablePartialPayments: Type.Optional(Type.Boolean()),
      EstimationId: Type.Optional(Type.Integer()),
      Id: Type.Optional(Type.Integer()),
      InvoiceCategoryId: Type.Optional(Type.Integer()),
      IsDigitallySigned: Type.Optional(Type.Boolean()),
      IssuedOn: Type.Optional(Type.String({ format: 'date-time' })),
      Items: Type.Optional(Type.Array(InvoiceItemSchema)),
      Notes: Type.Optional(Type.String()),
      Number: Type.Optional(Type.String()),
      OrderId: Type.Optional(Type.Integer()),
      PaymentGateways: Type.Optional(Type.Array(PaymentGatewayForInvoiceSchema)),
      PaymentLinkId: Type.Optional(Type.Integer()),
      Payments: Type.Optional(Type.Array(Type.Ref('PaymentSchema'))),
      PoNumber: Type.Optional(Type.String()),
      RecurringProfileId: Type.Optional(Type.Integer()),
      ShouldSendReminders: Type.Optional(Type.Boolean()),
      Status: Type.Optional(
        Type.Union([
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ]),
      ),
      SubTotalAmount: Type.Optional(Type.Number()),
      TaxAmount: Type.Optional(Type.Number()),
      Terms: Type.Optional(Type.String()),
      TotalAmount: Type.Optional(Type.Number()),
      UserId: Type.Optional(Type.Integer()),
    }),
    PaymentSchema: Type.Object({
      Amount: Type.Optional(Type.Number()),
      Id: Type.Optional(Type.Integer()),
      Invoice: Type.Optional(Type.Ref('InvoiceSchema')),
      InvoiceId: Type.Optional(Type.Integer()),
      IsAutomatic: Type.Optional(Type.Boolean()),
      Note: Type.Optional(Type.String()),
      PaidOn: Type.Optional(Type.String({ format: 'date-time' })),
      ReferenceId: Type.Optional(Type.String()),
      Type: Type.Optional(
        Type.Union([
          Type.Literal('Other'),
          Type.Literal('Paypal'),
          Type.Literal('Stripe'),
          Type.Literal('Payoneer'),
          Type.Literal('Bank'),
          Type.Literal('Cash'),
          Type.Literal('Cheque'),
          Type.Literal('Ach'),
          Type.Literal('Sepa'),
          Type.Literal('Square'),
          Type.Literal('KlikAndPay'),
          Type.Literal('Razorpay'),
          Type.Literal('Wepay'),
          Type.Literal('Halkbank'),
          Type.Literal('TwoCheckout'),
          Type.Literal('PaymentWall'),
          Type.Literal('BamboraEU'),
          Type.Literal('BamboraNA'),
          Type.Literal('Nlb'),
          Type.Literal('AuthorizeNet'),
          Type.Literal('Braintree'),
        ]),
      ),
    }),
  },
  'PaymentSchema',
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const InvoiceActivityApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Id of invoice activity' })),
    InvoiceNumber: Type.Optional(
      Type.String({ description: 'Indicates to which invoice this activity refers to' }),
    ),
    Link: Type.Optional(
      Type.String({
        description:
          'Url which point out to a certain activity action. Ex: Click to view the payment',
      }),
    ),
    Message: Type.Optional(Type.String({ description: 'Message associated with the activity' })),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Created'),
          Type.Literal('Draft'),
          Type.Literal('Cloned'),
          Type.Literal('SentViaEmail'),
          Type.Literal('SentViaSms'),
          Type.Literal('SentReminderViaEmail'),
          Type.Literal('SentReminderViaSms'),
          Type.Literal('Opened'),
          Type.Literal('Viewed'),
          Type.Literal('Rejected'),
          Type.Literal('Updated'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('NewManualPayment'),
          Type.Literal('NewPaymentWithPaypal'),
          Type.Literal('NewPaymentWithStripe'),
          Type.Literal('NewPaymentWithPayoneer'),
          Type.Literal('SentToAccountant'),
          Type.Literal('DownloadedAsPdf'),
          Type.Literal('MarkAsPaidByTheClient'),
          Type.Literal('OpenedAttachment'),
          Type.Literal('NewPaymentWithSquare'),
          Type.Literal('NewPaymentWithKlikAndPay'),
          Type.Literal('NewPaymentWithRazorpay'),
          Type.Literal('NewPaymentWithWepay'),
          Type.Literal('NewPaymentWithHalkbank'),
          Type.Literal('ChangeStatus'),
          Type.Literal('OrderUpdated'),
          Type.Literal('OrderCreated'),
          Type.Literal('NewPaymentWithTwoCheckout'),
          Type.Literal('NewPaymentWithPaymentWall'),
          Type.Literal('NewPaymentWithBamboraEU'),
          Type.Literal('NewPaymentWithBamboraNA'),
          Type.Literal('Void'),
          Type.Literal('NewPaymentWithNlb'),
          Type.Literal('NewPaymentWithAuthorizeNet'),
          Type.Literal('NewPaymentWithBraintree'),
          Type.Literal('EstimationCreated'),
          Type.Literal('EstimationDraft'),
          Type.Literal('EstimationCloned'),
          Type.Literal('EstimationSentViaEmail'),
          Type.Literal('EstimationOpened'),
          Type.Literal('EstimationViewed'),
          Type.Literal('EstimationAccepted'),
          Type.Literal('EstimationRejected'),
          Type.Literal('EstimationUpdated'),
          Type.Literal('EstimationDownloadedAsPdf'),
          Type.Literal('InvoiceDigitallySigned'),
        ],
        { description: 'Type of the activity' },
      ),
    ),
  },
  { ref: 'InvoiceActivityApiModel' },
)

export type InvoiceActivityApiModel = Static<typeof InvoiceActivityApiModelSchema>

export const InvoiceAttachmentApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Id of invoice attachment' })),
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'InvoiceAttachmentApiModel' },
)

export type InvoiceAttachmentApiModel = Static<typeof InvoiceAttachmentApiModelSchema>

export const InvoiceCategoryApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Category name' })),
  },
  { ref: 'InvoiceCategoryApiModel' },
)

export type InvoiceCategoryApiModel = Static<typeof InvoiceCategoryApiModelSchema>

export const InvoiceCategoryCreateApiModelSchema = Type.Object(
  { Name: Type.Optional(Type.String({ description: 'Category name' })) },
  { ref: 'InvoiceCategoryCreateApiModel' },
)

export type InvoiceCategoryCreateApiModel = Static<typeof InvoiceCategoryCreateApiModelSchema>

export const InvoiceCategoryDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer()) },
  { ref: 'InvoiceCategoryDeleteApiModel' },
)

export type InvoiceCategoryDeleteApiModel = Static<typeof InvoiceCategoryDeleteApiModelSchema>

export const InvoiceCategoryUpdateApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Category name' })),
  },
  { ref: 'InvoiceCategoryUpdateApiModel' },
)

export type InvoiceCategoryUpdateApiModel = Static<typeof InvoiceCategoryUpdateApiModelSchema>

export const InvoiceCreateAttachmentApiModelSchema = Type.Object(
  {
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'InvoiceCreateAttachmentApiModel' },
)

export type InvoiceCreateAttachmentApiModel = Static<typeof InvoiceCreateAttachmentApiModelSchema>

export const InvoiceCreateItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Amount per unit' })),
    Description: Type.Optional(
      Type.String({ description: 'Additional description attached to the invoice item' }),
    ),
    DiscountPercentage: Type.Optional(
      Type.Number({ description: 'Discount percentage for the overall amount' }),
    ),
    Quantity: Type.Optional(
      Type.Number({ description: 'Quantity in total used for the work type' }),
    ),
    TaxId: Type.Optional(Type.Integer({ description: 'Tax applied on the item' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Work type (Name of the service)' })),
  },
  { ref: 'InvoiceCreateItemApiModel' },
)

export type InvoiceCreateItemApiModel = Static<typeof InvoiceCreateItemApiModelSchema>

export const InvoiceGatewayApiModelSchema = Type.Object(
  { Name: Type.Optional(Type.String({ description: 'Name of the payment gateway' })) },
  { ref: 'InvoiceGatewayApiModel' },
)

export type InvoiceGatewayApiModel = Static<typeof InvoiceGatewayApiModelSchema>

export const InvoiceRecurringApiModelSchema = Type.Object(
  {
    DayOfMonth: Type.Optional(
      Type.Integer({ description: 'Day of month when the recurrance should happen' }),
    ),
    DayOfWeek: Type.Optional(
      Type.Union(
        [
          Type.Literal('Sunday'),
          Type.Literal('Monday'),
          Type.Literal('Tuesday'),
          Type.Literal('Wednesday'),
          Type.Literal('Thursday'),
          Type.Literal('Friday'),
          Type.Literal('Saturday'),
        ],
        { description: 'Day when the recurrance should happen' },
      ),
    ),
    DueDateInDays: Type.Optional(
      Type.Integer({
        description: 'Total number of days for the client to pay the invoice after issuing it',
      }),
    ),
    EndOfRecurrance: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indcate the date when the recurrance should stop',
      }),
    ),
    Month: Type.Optional(Type.Integer({ description: 'Month when the recurrance should happen' })),
    RecurrancePattern: Type.Optional(
      Type.Union(
        [
          Type.Literal('Daily'),
          Type.Literal('Weekly'),
          Type.Literal('Monthly'),
          Type.Literal('Yearly'),
        ],
        { description: 'How often the recurrance occurs' },
      ),
    ),
    RecurranceValue: Type.Optional(
      Type.Integer({
        description: 'Recurring every [value] RecurrancePattern\r\nEx: Recur every 1 week',
      }),
    ),
    StartOfRecurrance: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indcate the date when the recurrance has started',
      }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Pending'),
          Type.Literal('Active'),
          Type.Literal('Cancelled'),
          Type.Literal('Finished'),
        ],
        { description: 'The status of the recurrance' },
      ),
    ),
    Title: Type.Optional(
      Type.String({
        description:
          'Title of the recurring profile. \r\nEx: BRAND PACKAGE - 2017-08-16 - 2018-08-16',
      }),
    ),
  },
  { ref: 'InvoiceRecurringApiModel', description: 'Definition of invoice recurring profile' },
)

export type InvoiceRecurringApiModel = Static<typeof InvoiceRecurringApiModelSchema>

export const InvoiceCreateApiModelSchema = Type.Object(
  {
    Attachments: Type.Optional(
      Type.Array(InvoiceCreateAttachmentApiModelSchema, {
        description: 'List of invoice attachments',
      }),
    ),
    ClientId: Type.Optional(
      Type.Integer({ description: 'The client to whom this invoice is assigned' }),
    ),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which invoice this invoice has been cloned from',
      }),
    ),
    CurrencyId: Type.Optional(
      Type.Integer({ description: 'Id of the currency for the invoice amounts' }),
    ),
    Duedate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the invoice will be proclamed as due',
      }),
    ),
    InvoiceCategoryId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the invoice category' }),
    ),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the invoice was issued' }),
    ),
    Items: Type.Optional(
      Type.Array(InvoiceCreateItemApiModelSchema, { description: 'List of invoice items' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the invoice' })),
    Number: Type.Optional(Type.String({ description: 'Unique invoice number' })),
    PaymentGateways: Type.Optional(
      Type.Array(InvoiceGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this invoice',
      }),
    ),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    RecurringProfile: Type.Optional(InvoiceRecurringApiModelSchema),
    RecurringProfileId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the recurring profile' }),
    ),
    ShouldSendReminders: Type.Optional(
      Type.Boolean({ description: 'Should send email reminders to client?' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ],
        { description: 'Indicate the status of the invoice (paid/unpaid/overdue)' },
      ),
    ),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
  },
  { ref: 'InvoiceCreateApiModel' },
)

export type InvoiceCreateApiModel = Static<typeof InvoiceCreateApiModelSchema>

export const InvoiceDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of invoice to be deleted' })) },
  { ref: 'InvoiceDeleteApiModel' },
)

export type InvoiceDeleteApiModel = Static<typeof InvoiceDeleteApiModelSchema>

export const InvoiceDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.String({
        description: 'Security access token used for accessing the invoice anonymously',
      }),
    ),
    Client: Type.Optional(ClientDetailsApiModelSchema),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which invoice this invoice has been cloned from',
      }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Amount that goes as a discount' })),
    Duedate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the invoice will be proclamed as due',
      }),
    ),
    EnablePartialPayments: Type.Optional(
      Type.Boolean({
        description: 'Indicate that the invoice allows the user to pay the invoice partially',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Invoice id' })),
    InvoiceCategoryId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the invoice category' }),
    ),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the invoice was issued' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the invoice' })),
    Number: Type.Optional(Type.String({ description: 'Unique invoice number' })),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    RecurringProfile: Type.Optional(InvoiceRecurringApiModelSchema),
    RecurringProfileId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the recurring profile' }),
    ),
    ShouldSendReminders: Type.Optional(
      Type.Boolean({ description: 'Should send email reminders to client?' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ],
        { description: 'Indicate the status of the invoice (paid/unpaid/overdue)' },
      ),
    ),
    SubTotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the invoice without tax' }),
    ),
    TaxAmount: Type.Optional(Type.Number({ description: 'Amount that goes to the tax' })),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
    TotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the invoice with tax' }),
    ),
  },
  { ref: 'InvoiceDetailsApiModel' },
)

export type InvoiceDetailsApiModel = Static<typeof InvoiceDetailsApiModelSchema>

export const InvoiceItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Amount per unit' })),
    Description: Type.Optional(
      Type.String({ description: 'Additional description attached to the invoice item' }),
    ),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Amount that goes as a discount' })),
    DiscountPercentage: Type.Optional(
      Type.Number({ description: 'Discount percentage for the overall amount' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Id of invoice item' })),
    Quantity: Type.Optional(
      Type.Number({ description: 'Quantity in total used for the work type' }),
    ),
    SubTotalAmount: Type.Optional(
      Type.Number({ description: 'Sub-Total amount of the invoice item (Amount without tax)' }),
    ),
    TaxAmount: Type.Optional(Type.Number({ description: 'Amount that goes to the tax' })),
    TaxId: Type.Optional(Type.Integer({ description: 'Tax applied on the item' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount of the invoice item' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Work type (Name of the service)' })),
  },
  { ref: 'InvoiceItemApiModel' },
)

export type InvoiceItemApiModel = Static<typeof InvoiceItemApiModelSchema>

export const InvoicePaymentApiModelSchema = Type.Object(
  {
    Amount: Type.Optional(Type.Number({ description: 'Total amount of the payment' })),
    Id: Type.Optional(Type.Integer({ description: 'Id of invoice payment' })),
    IsAutomatic: Type.Optional(
      Type.Boolean({ description: 'Indicate if the payment is automatic or manual' }),
    ),
    Note: Type.Optional(Type.String({ description: 'Internal payment note' })),
    PaidOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the payment was done by the client' }),
    ),
    ReferenceId: Type.Optional(Type.String({ description: 'Id of the payment' })),
    Type: Type.Optional(
      Type.Union(
        [
          Type.Literal('Other'),
          Type.Literal('Paypal'),
          Type.Literal('Stripe'),
          Type.Literal('Payoneer'),
          Type.Literal('Bank'),
          Type.Literal('Cash'),
          Type.Literal('Cheque'),
          Type.Literal('Ach'),
          Type.Literal('Sepa'),
          Type.Literal('Square'),
          Type.Literal('KlikAndPay'),
          Type.Literal('Razorpay'),
          Type.Literal('Wepay'),
          Type.Literal('Halkbank'),
          Type.Literal('TwoCheckout'),
          Type.Literal('PaymentWall'),
          Type.Literal('BamboraEU'),
          Type.Literal('BamboraNA'),
          Type.Literal('Nlb'),
          Type.Literal('AuthorizeNet'),
          Type.Literal('Braintree'),
        ],
        { description: 'Type of payment' },
      ),
    ),
  },
  { ref: 'InvoicePaymentApiModel' },
)

export type InvoicePaymentApiModel = Static<typeof InvoicePaymentApiModelSchema>

export const InvoiceFullDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.String({
        description: 'Security access token used for accessing the invoice anonymously',
      }),
    ),
    Activities: Type.Optional(
      Type.Array(InvoiceActivityApiModelSchema, {
        description: 'List of invoice activities. Invoice audit log',
      }),
    ),
    Attachments: Type.Optional(
      Type.Array(InvoiceAttachmentApiModelSchema, { description: 'List of invoice attachments' }),
    ),
    Client: Type.Optional(ClientDetailsApiModelSchema),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which invoice this invoice has been cloned from',
      }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Amount that goes as a discount' })),
    Duedate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the invoice will be proclamed as due',
      }),
    ),
    EnablePartialPayments: Type.Optional(
      Type.Boolean({
        description: 'Indicate that the invoice allows the user to pay the invoice partially',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Invoice id' })),
    InvoiceCategoryId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the invoice category' }),
    ),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the invoice was issued' }),
    ),
    Items: Type.Optional(
      Type.Array(InvoiceItemApiModelSchema, { description: 'List of invoice items' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the invoice' })),
    Number: Type.Optional(Type.String({ description: 'Unique invoice number' })),
    PaymentGateways: Type.Optional(
      Type.Array(InvoiceGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this invoice',
      }),
    ),
    Payments: Type.Optional(
      Type.Array(InvoicePaymentApiModelSchema, { description: 'List of invoice payments' }),
    ),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    RecurringProfile: Type.Optional(InvoiceRecurringApiModelSchema),
    RecurringProfileId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the recurring profile' }),
    ),
    ShouldSendReminders: Type.Optional(
      Type.Boolean({ description: 'Should send email reminders to client?' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ],
        { description: 'Indicate the status of the invoice (paid/unpaid/overdue)' },
      ),
    ),
    SubTotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the invoice without tax' }),
    ),
    TaxAmount: Type.Optional(Type.Number({ description: 'Amount that goes to the tax' })),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
    TotalAmount: Type.Optional(
      Type.Number({ description: 'Total amount of the invoice with tax' }),
    ),
  },
  { ref: 'InvoiceFullDetailsApiModel' },
)

export type InvoiceFullDetailsApiModel = Static<typeof InvoiceFullDetailsApiModelSchema>

export const InvoiceMessageSchema = Type.Object(
  {
    AttachPdf: Type.Optional(Type.Boolean()),
    Id: Type.Optional(Type.Integer()),
    InvoiceId: Type.Optional(Type.Integer()),
    Message: Type.Optional(Type.String()),
    SendToSelf: Type.Optional(Type.Boolean()),
    Subject: Type.Optional(Type.String()),
    Type: Type.Optional(
      Type.Union([Type.Literal('SendInvoice'), Type.Literal('SendInvoiceReminder')]),
    ),
  },
  { ref: 'InvoiceMessage' },
)

export type InvoiceMessage = Static<typeof InvoiceMessageSchema>

export const InvoiceUpdateAttachmentApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Id of invoice attachment' })),
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'InvoiceUpdateAttachmentApiModel' },
)

export type InvoiceUpdateAttachmentApiModel = Static<typeof InvoiceUpdateAttachmentApiModelSchema>

export const InvoiceUpdateItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Amount per unit' })),
    Description: Type.Optional(
      Type.String({ description: 'Additional description attached to the invoice item' }),
    ),
    DiscountPercentage: Type.Optional(
      Type.Number({ description: 'Discount percentage for the overall amount' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Id of invoice item' })),
    Quantity: Type.Optional(
      Type.Number({ description: 'Quantity in total used for the work type' }),
    ),
    TaxId: Type.Optional(Type.Integer({ description: 'Tax applied on the item' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Work type (Name of the service)' })),
  },
  { ref: 'InvoiceUpdateItemApiModel' },
)

export type InvoiceUpdateItemApiModel = Static<typeof InvoiceUpdateItemApiModelSchema>

export const InvoiceUpdateApiModelSchema = Type.Object(
  {
    Attachments: Type.Optional(
      Type.Array(InvoiceUpdateAttachmentApiModelSchema, {
        description: 'List of invoice attachments',
      }),
    ),
    ClientId: Type.Optional(
      Type.Integer({ description: 'The client to whom this invoice is assigned' }),
    ),
    ClonedFromId: Type.Optional(
      Type.Integer({
        description: 'Indicate from which invoice this invoice has been cloned from',
      }),
    ),
    CurrencyId: Type.Optional(
      Type.Integer({ description: 'Id of the currency for the invoice amounts' }),
    ),
    Duedate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Indicates when the invoice will be proclamed as due',
      }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Invoice id' })),
    InvoiceCategoryId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the invoice category' }),
    ),
    IssuedOn: Type.Optional(
      Type.String({ format: 'date-time', description: 'Indicates when the invoice was issued' }),
    ),
    Items: Type.Optional(
      Type.Array(InvoiceUpdateItemApiModelSchema, { description: 'List of invoice items' }),
    ),
    Notes: Type.Optional(Type.String({ description: 'Internal note regarding the invoice' })),
    Number: Type.Optional(Type.String({ description: 'Unique invoice number' })),
    PaymentGateways: Type.Optional(
      Type.Array(InvoiceGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this invoice',
      }),
    ),
    PoNumber: Type.Optional(Type.String({ description: 'Unique number generated by the buyer' })),
    RecurringProfile: Type.Optional(InvoiceRecurringApiModelSchema),
    RecurringProfileId: Type.Optional(
      Type.Integer({ description: 'Hold the id of the recurring profile' }),
    ),
    ShouldSendReminders: Type.Optional(
      Type.Boolean({ description: 'Should send email reminders to client?' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('Paid'),
          Type.Literal('Unpaid'),
          Type.Literal('Overdue'),
          Type.Literal('Void'),
        ],
        { description: 'Indicate the status of the invoice (paid/unpaid/overdue)' },
      ),
    ),
    Terms: Type.Optional(Type.String({ description: 'Terms of agreement' })),
  },
  { ref: 'InvoiceUpdateApiModel' },
)

export type InvoiceUpdateApiModel = Static<typeof InvoiceUpdateApiModelSchema>

export const InvoiceUriApiModelSchema = Type.Object(
  { Link: Type.Optional(Type.String({ description: 'Unique link to the invoice' })) },
  { ref: 'InvoiceUriApiModel' },
)

export type InvoiceUriApiModel = Static<typeof InvoiceUriApiModelSchema>

export const ListResultEstimationDetailsApiModelSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer({ readOnly: true })),
    ErrorMessages: Type.Optional(Type.Array(IErrorInfoSchema)),
    IsFaulted: Type.Optional(Type.Boolean()),
    Result: Type.Optional(Type.Array(EstimationDetailsApiModelSchema)),
    TotalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ListResult_EstimationDetailsApiModel_' },
)

export type ListResultEstimationDetailsApiModel = Static<
  typeof ListResultEstimationDetailsApiModelSchema
>

export const ListResultInvoiceCategoryApiModelSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer({ readOnly: true })),
    ErrorMessages: Type.Optional(Type.Array(IErrorInfoSchema)),
    IsFaulted: Type.Optional(Type.Boolean()),
    Result: Type.Optional(Type.Array(InvoiceCategoryApiModelSchema)),
    TotalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ListResult_InvoiceCategoryApiModel_' },
)

export type ListResultInvoiceCategoryApiModel = Static<
  typeof ListResultInvoiceCategoryApiModelSchema
>

export const ListResultInvoiceDetailsApiModelSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer({ readOnly: true })),
    ErrorMessages: Type.Optional(Type.Array(IErrorInfoSchema)),
    IsFaulted: Type.Optional(Type.Boolean()),
    Result: Type.Optional(Type.Array(InvoiceDetailsApiModelSchema)),
    TotalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ListResult_InvoiceDetailsApiModel_' },
)

export type ListResultInvoiceDetailsApiModel = Static<typeof ListResultInvoiceDetailsApiModelSchema>

export const OrderBillingDetailsApiModelSchema = Type.Object(
  {
    Address: Type.Optional(Type.String({ description: 'Client street and number' })),
    CountryId: Type.Optional(Type.Integer({ description: 'Client country id' })),
    Email: Type.Optional(Type.String({ description: 'Client email' })),
    Name: Type.Optional(Type.String({ description: 'Client name' })),
    PhoneNumber: Type.Optional(Type.String({ description: 'Client phone number' })),
  },
  { ref: 'OrderBillingDetailsApiModel' },
)

export type OrderBillingDetailsApiModel = Static<typeof OrderBillingDetailsApiModelSchema>

export const OrderShippingDetailsApiModelSchema = Type.Object(
  {
    Address: Type.Optional(Type.String({ description: 'Client street and number' })),
    CountryId: Type.Optional(Type.Integer({ description: 'Client country id' })),
    Email: Type.Optional(Type.String({ description: 'Client email' })),
    Name: Type.Optional(Type.String({ description: 'Client name' })),
    PhoneNumber: Type.Optional(Type.String({ description: 'Client phone number' })),
  },
  { ref: 'OrderShippingDetailsApiModel' },
)

export type OrderShippingDetailsApiModel = Static<typeof OrderShippingDetailsApiModelSchema>

export const OrderDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String({ description: 'Product short link' })),
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    CouponCode: Type.Optional(
      Type.String({ description: 'Coupon to apply in order to get the discount' }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Discount amount' })),
    Id: Type.Optional(Type.Integer({ description: 'Order id' })),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    Note: Type.Optional(Type.String({ description: 'Customer note to seller' })),
    OrderBillingDetails: Type.Optional(OrderBillingDetailsApiModelSchema),
    OrderShippingDetails: Type.Optional(OrderShippingDetailsApiModelSchema),
    ProductId: Type.Optional(Type.Integer({ description: 'Product id' })),
    Referral: Type.Optional(Type.String({ description: 'Represent the referral for this order' })),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PendingPayment'),
          Type.Literal('Processing'),
          Type.Literal('Shipped'),
          Type.Literal('Completed'),
          Type.Literal('OnHold'),
          Type.Literal('Cancelled'),
          Type.Literal('Refunded'),
          Type.Literal('Failed'),
        ],
        { description: 'Order status' },
      ),
    ),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Sub total amount' })),
    TaxAmount: Type.Optional(Type.Number({ description: 'Tax amount' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount' })),
    TotalWithShipping: Type.Optional(Type.Number({ description: 'Total amount with shipping' })),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'OrderDetailsApiModel' },
)

export type OrderDetailsApiModel = Static<typeof OrderDetailsApiModelSchema>

export const ListResultOrderDetailsApiModelSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer({ readOnly: true })),
    ErrorMessages: Type.Optional(Type.Array(IErrorInfoSchema)),
    IsFaulted: Type.Optional(Type.Boolean()),
    Result: Type.Optional(Type.Array(OrderDetailsApiModelSchema)),
    TotalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ListResult_OrderDetailsApiModel_' },
)

export type ListResultOrderDetailsApiModel = Static<typeof ListResultOrderDetailsApiModelSchema>

export const TaxSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    Percentage: Type.Optional(Type.Number()),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'Tax' },
)

export type Tax = Static<typeof TaxSchema>

export const WorkTypeSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer()),
    Title: Type.Optional(Type.String()),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'WorkType' },
)

export type WorkType = Static<typeof WorkTypeSchema>

export const PaymentLinkItemSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number()),
    DiscountAmount: Type.Optional(Type.Number()),
    DiscountPercentage: Type.Optional(Type.Number()),
    Id: Type.Optional(Type.Integer()),
    PaymentLinkId: Type.Optional(Type.Integer()),
    Quantity: Type.Optional(Type.Number()),
    SubTotalAmount: Type.Optional(Type.Number()),
    Tax: Type.Optional(TaxSchema),
    TaxAmount: Type.Optional(Type.Number()),
    TaxId: Type.Optional(Type.Integer()),
    TaxPercentage: Type.Optional(Type.Number()),
    TotalAmount: Type.Optional(Type.Number()),
    WorkType: Type.Optional(WorkTypeSchema),
    WorkTypeId: Type.Optional(Type.Integer()),
  },
  { ref: 'PaymentLinkItem' },
)

export type PaymentLinkItem = Static<typeof PaymentLinkItemSchema>

export const UiLanguageSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    UiCulture: Type.Optional(Type.String()),
  },
  { ref: 'UiLanguage' },
)

export type UiLanguage = Static<typeof UiLanguageSchema>

export const UserSettingsSchema = Type.Object(
  {
    AccountantEmail: Type.Optional(Type.String()),
    Address: Type.Optional(Type.String()),
    ApiKey: Type.Optional(Type.String()),
    ApiSecret: Type.Optional(Type.String()),
    BackgroundImage: Type.Optional(Type.String()),
    Bank: Type.Optional(Type.String()),
    BankAccount: Type.Optional(Type.String()),
    Cname: Type.Optional(Type.String()),
    CompanyRegistrationNumber: Type.Optional(Type.String()),
    Country: Type.Optional(CountrySchema),
    CountryId: Type.Optional(Type.Integer()),
    Currency: Type.Optional(CurrencySchema),
    CurrencyId: Type.Optional(Type.Integer()),
    CurrencySymbol: Type.Optional(Type.String()),
    DefaultDateFormat: Type.Optional(Type.String()),
    DefaultDueDateInDays: Type.Optional(Type.Integer()),
    DoNotTrack: Type.Optional(Type.Boolean()),
    EnableClientPortal: Type.Optional(Type.Boolean()),
    EnablePredictiveInvoicing: Type.Optional(Type.Boolean()),
    EnableRecurringInvoicing: Type.Optional(Type.Boolean()),
    HasInvoiceLogo: Type.Optional(Type.Boolean()),
    Iban: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    InvoiceTemplate: Type.Optional(
      Type.Union([Type.Literal('Default'), Type.Literal('Template1'), Type.Literal('Template2')]),
    ),
    InvoiceTemplateColorHex: Type.Optional(Type.String()),
    PhoneNumber: Type.Optional(Type.String()),
    Profession: Type.Optional(
      Type.Union([
        Type.Literal('Other'),
        Type.Literal('DesignAndCreative'),
        Type.Literal('SoftwareDevelopment'),
        Type.Literal('ContentWritingAndMarketing'),
        Type.Literal('Freelancers'),
        Type.Literal('Consultants'),
        Type.Literal('Smes'),
        Type.Literal('Enterprise'),
        Type.Literal('ECommerce'),
        Type.Literal('Individual'),
      ]),
    ),
    ReceiveSmsNotifications: Type.Optional(Type.Boolean()),
    ReferralProgram: Type.Optional(Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')])),
    StoreCheckoutFields: Type.Optional(
      Type.Union([Type.Literal('ShowMinimumRequiredFields'), Type.Literal('ShowAllFields')]),
    ),
    StoreColorHex: Type.Optional(Type.String()),
    StoreCurrency: Type.Optional(CurrencySchema),
    StoreCurrencyId: Type.Optional(Type.Integer()),
    StoreCustomJavaScript: Type.Optional(Type.String()),
    StoreDescription: Type.Optional(Type.String()),
    StoreEmail: Type.Optional(Type.String()),
    StoreLanguage: Type.Optional(UiLanguageSchema),
    StoreLanguageId: Type.Optional(Type.Integer()),
    StoreName: Type.Optional(Type.String()),
    StorePurchaseEmailMessage: Type.Optional(Type.String()),
    StorePurchaseThankYouMessage: Type.Optional(Type.String()),
    StoreTextColorHex: Type.Optional(Type.String()),
    StoreUrl: Type.Optional(Type.String()),
    SubscribeToProductEmails: Type.Optional(Type.Boolean()),
    Swift: Type.Optional(Type.String()),
    Terms: Type.Optional(Type.String()),
    UserId: Type.Optional(Type.Integer()),
    UserSignature: Type.Optional(Type.String()),
    VatNumber: Type.Optional(Type.String()),
    YearsOfExperience: Type.Optional(Type.Integer()),
  },
  { ref: 'UserSettings' },
)

export type UserSettings = Static<typeof UserSettingsSchema>

export const SubscriptionPlanSchema = Type.Object(
  {
    CancellatedOn: Type.Optional(Type.String({ format: 'date-time' })),
    CouponCode: Type.Optional(Type.String()),
    CurrencyCode: Type.Optional(Type.String()),
    ExternalIdentifier: Type.Optional(Type.String()),
    Features: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Api'),
          Type.Literal('Teams'),
          Type.Literal('Clients'),
          Type.Literal('Shop'),
          Type.Literal('PaymentLinks'),
          Type.Literal('Cname'),
        ]),
      ),
    ),
    HasDuePayment: Type.Optional(Type.Boolean()),
    HasDuePaymentSince: Type.Optional(Type.String({ format: 'date-time' })),
    Id: Type.Optional(Type.Integer()),
    Identifier: Type.Optional(Type.String()),
    IsActive: Type.Optional(Type.Boolean()),
    IsLifetime: Type.Optional(Type.Boolean()),
    LastPaymentOn: Type.Optional(Type.String({ format: 'date-time' })),
    MaxClients: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    OnHold: Type.Optional(Type.Boolean()),
    OrderIdentifier: Type.Optional(Type.String()),
    Price: Type.Optional(Type.Number()),
    Recurrence: Type.Optional(Type.Union([Type.Literal('Monthly'), Type.Literal('Yearly')])),
    SaleId: Type.Optional(Type.Integer()),
    Status: Type.Optional(
      Type.Union([
        Type.Literal('ActiveTrial'),
        Type.Literal('ExpiredTrial'),
        Type.Literal('Active'),
        Type.Literal('Canceled'),
        Type.Literal('Fraudlent'),
      ]),
    ),
    SystemCancelationReason: Type.Optional(
      Type.Union([Type.Literal('FailToCaptureFee'), Type.Literal('Fraud')]),
    ),
    TrialEndsOn: Type.Optional(Type.String({ format: 'date-time' })),
    TrialNumberOfDays: Type.Optional(Type.Integer()),
    TrialStartsOn: Type.Optional(Type.String({ format: 'date-time' })),
    UserId: Type.Optional(Type.Integer()),
    Version: Type.Optional(Type.Integer()),
  },
  { ref: 'SubscriptionPlan' },
)

export type SubscriptionPlan = Static<typeof SubscriptionPlanSchema>

export const UserSchema = Type.Object(
  {
    ActionNotificationsLastReadOn: Type.Optional(Type.String({ format: 'date-time' })),
    Email: Type.Optional(Type.String()),
    ExternalConnections: Type.Optional(Type.Array(ExternalConnectionSchema)),
    HasBeenOnboarded: Type.Optional(Type.Boolean()),
    Id: Type.Optional(Type.Integer()),
    IsLocked: Type.Optional(Type.Boolean()),
    IsVerified: Type.Optional(Type.Boolean()),
    KnowledgeNotificationsLastReadOn: Type.Optional(Type.String({ format: 'date-time' })),
    LastSeenOn: Type.Optional(Type.String({ format: 'date-time' })),
    Name: Type.Optional(Type.String()),
    Password: Type.Optional(Type.String()),
    PasswordSalt: Type.Optional(Type.String()),
    ReferralPath: Type.Optional(Type.String()),
    ReferredUsers: Type.Optional(Type.Integer()),
    ReferrerKey: Type.Optional(Type.String()),
    Settings: Type.Optional(UserSettingsSchema),
    Status: Type.Optional(
      Type.Union([Type.Literal('Normal'), Type.Literal('Fraudlent'), Type.Literal('Locked')]),
    ),
    SubscriptionPlan: Type.Optional(SubscriptionPlanSchema),
    Type: Type.Optional(
      Type.Union([
        Type.Literal('Anonymous'),
        Type.Literal('Customer'),
        Type.Literal('SystemAdministrator'),
        Type.Literal('Collaborator'),
      ]),
    ),
    Username: Type.Optional(Type.String()),
    VerifiedOn: Type.Optional(Type.String({ format: 'date-time' })),
    YearsOfExperience: Type.Optional(
      Type.Union([
        Type.Literal('One'),
        Type.Literal('OneToThree'),
        Type.Literal('ThreeToFive'),
        Type.Literal('SixPlus'),
      ]),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const PaymentLinkSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String()),
    Client: Type.Optional(ClientSchema),
    ClientId: Type.Optional(Type.Integer()),
    Currency: Type.Optional(CurrencySchema),
    CurrencyId: Type.Optional(Type.Integer()),
    DiscountAmount: Type.Optional(Type.Number()),
    Id: Type.Optional(Type.Integer()),
    Invoice: Type.Optional(InvoiceSchema),
    Items: Type.Optional(Type.Array(PaymentLinkItemSchema)),
    Number: Type.Optional(Type.String()),
    SubTotalAmount: Type.Optional(Type.Number()),
    TaxAmount: Type.Optional(Type.Number()),
    TotalAmount: Type.Optional(Type.Number()),
    User: Type.Optional(UserSchema),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'PaymentLink' },
)

export type PaymentLink = Static<typeof PaymentLinkSchema>

export const ListResultPaymentLinkSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer({ readOnly: true })),
    ErrorMessages: Type.Optional(Type.Array(IErrorInfoSchema)),
    IsFaulted: Type.Optional(Type.Boolean()),
    Result: Type.Optional(Type.Array(PaymentLinkSchema)),
    TotalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ListResult_PaymentLink_' },
)

export type ListResultPaymentLink = Static<typeof ListResultPaymentLinkSchema>

export const ProductDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String({ description: 'Product short link' })),
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    ButtonCallToAction: Type.Optional(
      Type.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    Id: Type.Optional(Type.Integer({ description: 'Product id' })),
    IsFeatured: Type.Optional(
      Type.Boolean({ description: 'Indicate that the product is set as featured' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('Active'), Type.Literal('NotAvailable'), Type.Literal('Inactive')], {
        description: 'Product availability status',
      }),
    ),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Subtotal amount of product' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount of product' })),
    TotalWithShipping: Type.Optional(
      Type.Number({ description: 'Total amount of product with shipping' }),
    ),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'ProductDetailsApiModel' },
)

export type ProductDetailsApiModel = Static<typeof ProductDetailsApiModelSchema>

export const ListResultProductDetailsApiModelSchema = Type.Object(
  {
    Count: Type.Optional(Type.Integer({ readOnly: true })),
    ErrorMessages: Type.Optional(Type.Array(IErrorInfoSchema)),
    IsFaulted: Type.Optional(Type.Boolean()),
    Result: Type.Optional(Type.Array(ProductDetailsApiModelSchema)),
    TotalCount: Type.Optional(Type.Integer()),
  },
  { ref: 'ListResult_ProductDetailsApiModel_' },
)

export type ListResultProductDetailsApiModel = Static<typeof ListResultProductDetailsApiModelSchema>

export const OrderAttachmentApiModelSchema = Type.Object(
  {
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'OrderAttachmentApiModel' },
)

export type OrderAttachmentApiModel = Static<typeof OrderAttachmentApiModelSchema>

export const OrderItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Work item cost' })),
    Description: Type.Optional(Type.String({ description: 'General description' })),
    ProductItemId: Type.Optional(Type.Integer({ description: 'Foreign key product item id' })),
    Quantity: Type.Optional(Type.Number({ description: 'Work item quantity' })),
    ReferenceId: Type.Optional(Type.String({ description: 'Order SKU' })),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Subtotal amount of product' })),
    TaxAmount: Type.Optional(Type.Number({ description: 'Tax amount' })),
    TaxId: Type.Optional(Type.Integer({ description: 'Foreign key Tax id' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Tax percentage' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount of product' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Foreign key work type id' })),
  },
  { ref: 'OrderItemApiModel' },
)

export type OrderItemApiModel = Static<typeof OrderItemApiModelSchema>

export const OrderCreateApiModelSchema = Type.Object(
  {
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    Attachments: Type.Optional(
      Type.Array(OrderAttachmentApiModelSchema, { description: 'List of Order attachments' }),
    ),
    CouponCode: Type.Optional(
      Type.String({ description: 'Coupon to apply in order to get the discount' }),
    ),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Discount amount' })),
    Items: Type.Optional(
      Type.Array(OrderItemApiModelSchema, { description: 'List of Order items' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    Note: Type.Optional(Type.String({ description: 'Customer note to seller' })),
    OrderBillingDetails: Type.Optional(OrderBillingDetailsApiModelSchema),
    OrderShippingDetails: Type.Optional(OrderShippingDetailsApiModelSchema),
    ProductId: Type.Optional(Type.Integer({ description: 'Product id' })),
    Referral: Type.Optional(Type.String({ description: 'Represent the referral for this order' })),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PendingPayment'),
          Type.Literal('Processing'),
          Type.Literal('Shipped'),
          Type.Literal('Completed'),
          Type.Literal('OnHold'),
          Type.Literal('Cancelled'),
          Type.Literal('Refunded'),
          Type.Literal('Failed'),
        ],
        { description: 'Order status' },
      ),
    ),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Sub total amount' })),
    TaxAmount: Type.Optional(Type.Number({ description: 'Tax amount' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount' })),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'OrderCreateApiModel' },
)

export type OrderCreateApiModel = Static<typeof OrderCreateApiModelSchema>

export const OrderDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of order to be deleted' })) },
  { ref: 'OrderDeleteApiModel' },
)

export type OrderDeleteApiModel = Static<typeof OrderDeleteApiModelSchema>

export const OrderFullDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String({ description: 'Product short link' })),
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    Attachments: Type.Optional(
      Type.Array(OrderAttachmentApiModelSchema, { description: 'List of Order attachments' }),
    ),
    CouponCode: Type.Optional(
      Type.String({ description: 'Coupon to apply in order to get the discount' }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Discount amount' })),
    Id: Type.Optional(Type.Integer({ description: 'Order id' })),
    Items: Type.Optional(
      Type.Array(OrderItemApiModelSchema, { description: 'List of Order items' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    Note: Type.Optional(Type.String({ description: 'Customer note to seller' })),
    OrderBillingDetails: Type.Optional(OrderBillingDetailsApiModelSchema),
    OrderShippingDetails: Type.Optional(OrderShippingDetailsApiModelSchema),
    ProductId: Type.Optional(Type.Integer({ description: 'Product id' })),
    Referral: Type.Optional(Type.String({ description: 'Represent the referral for this order' })),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PendingPayment'),
          Type.Literal('Processing'),
          Type.Literal('Shipped'),
          Type.Literal('Completed'),
          Type.Literal('OnHold'),
          Type.Literal('Cancelled'),
          Type.Literal('Refunded'),
          Type.Literal('Failed'),
        ],
        { description: 'Order status' },
      ),
    ),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Sub total amount' })),
    TaxAmount: Type.Optional(Type.Number({ description: 'Tax amount' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount' })),
    TotalWithShipping: Type.Optional(Type.Number({ description: 'Total amount with shipping' })),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'OrderFullDetailsApiModel' },
)

export type OrderFullDetailsApiModel = Static<typeof OrderFullDetailsApiModelSchema>

export const PaymentGatewayInputFieldSchema = Type.Object(
  {
    IsConfigurable: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.String()),
    Type: Type.Optional(Type.Union([Type.Literal('Input'), Type.Literal('Dropdown')])),
    Value: Type.Optional(Type.String()),
    Values: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'PaymentGatewayInputField' },
)

export type PaymentGatewayInputField = Static<typeof PaymentGatewayInputFieldSchema>

export const PaymentGatewaySchema = Type.Object(
  {
    CanDisconnect: Type.Optional(Type.Boolean()),
    ClientImportUri: Type.Optional(Type.String()),
    ConnectionType: Type.Optional(
      Type.Union([Type.Literal('OAuth'), Type.Literal('InputFields'), Type.Literal('Dropdown')]),
    ),
    ExternalConnectionId: Type.Optional(Type.Integer()),
    Fields: Type.Optional(Type.Array(PaymentGatewayInputFieldSchema)),
    IsConnected: Type.Optional(Type.Boolean()),
    IsEnabled: Type.Optional(Type.Boolean()),
    MaximumAmount: Type.Optional(Type.Number()),
    MinimumAmount: Type.Optional(Type.Number()),
    Name: Type.Optional(Type.String()),
    OAuthUri: Type.Optional(Type.String()),
    RefundUri: Type.Optional(Type.String()),
    SupportedCurrencies: Type.Optional(Type.Array(CurrencySchema)),
    SupportsClientsImport: Type.Optional(Type.Boolean()),
    SupportsInstantCheckout: Type.Optional(Type.Boolean()),
    SupportsRefund: Type.Optional(Type.Boolean()),
  },
  { ref: 'PaymentGateway' },
)

export type PaymentGateway = Static<typeof PaymentGatewaySchema>

export const PaymentGatewayDetailsApiModelSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Name of the payment gateway' })),
    SupportedCurrencies: Type.Optional(
      Type.Array(CurrencyApiModelSchema, { description: 'List of supported currencies.' }),
    ),
  },
  { ref: 'PaymentGatewayDetailsApiModel' },
)

export type PaymentGatewayDetailsApiModel = Static<typeof PaymentGatewayDetailsApiModelSchema>

export const PaymentLinkUriApiModelSchema = Type.Object(
  { Link: Type.Optional(Type.String({ description: 'Unique link to the invoice' })) },
  { ref: 'PaymentLinkUriApiModel' },
)

export type PaymentLinkUriApiModel = Static<typeof PaymentLinkUriApiModelSchema>

export const ProductAttachmentApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Product attachment id' })),
    Link: Type.Optional(Type.String({ description: 'Link to the file' })),
    ObfuscatedFileName: Type.Optional(
      Type.String({ description: 'Hashed file name to avoid url wildguessing' }),
    ),
    OriginalFileName: Type.Optional(Type.String({ description: 'Name of the file' })),
    Size: Type.Optional(Type.Integer({ description: 'File size number in bytes' })),
    Type: Type.Optional(
      Type.Union([Type.Literal('External'), Type.Literal('Uploaded')], {
        description: 'Type of the link (Attached or external)',
      }),
    ),
  },
  { ref: 'ProductAttachmentApiModel' },
)

export type ProductAttachmentApiModel = Static<typeof ProductAttachmentApiModelSchema>

export const ProductCouponApiModelSchema = Type.Object(
  {
    Code: Type.Optional(
      Type.String({ description: 'Coupon to apply in order to get the discount' }),
    ),
    DiscountAmount: Type.Optional(Type.Number({ description: 'Discount amount' })),
    DiscountPercentage: Type.Optional(Type.Number({ description: 'Discount percentage' })),
    Id: Type.Optional(Type.Integer({ description: 'Product coupon id' })),
    ValidUntil: Type.Optional(
      Type.String({ format: 'date-time', description: 'Coupon expiration date' }),
    ),
  },
  { ref: 'ProductCouponApiModel' },
)

export type ProductCouponApiModel = Static<typeof ProductCouponApiModelSchema>

export const ProductDiscountApiModelSchema = Type.Object(
  {
    DiscountAmount: Type.Optional(Type.Number({ description: 'Discount amount' })),
    DiscountPercentage: Type.Optional(Type.Number({ description: 'Discount percentage' })),
    Id: Type.Optional(Type.Integer({ description: 'Product discount id' })),
    Name: Type.Optional(Type.String({ description: 'Name' })),
    ValidFrom: Type.Optional(
      Type.String({ format: 'date-time', description: 'Discount start date' }),
    ),
    ValidTo: Type.Optional(
      Type.String({ format: 'date-time', description: 'Discount expiration date' }),
    ),
  },
  { ref: 'ProductDiscountApiModel' },
)

export type ProductDiscountApiModel = Static<typeof ProductDiscountApiModelSchema>

export const ProductItemApiModelSchema = Type.Object(
  {
    Cost: Type.Optional(Type.Number({ description: 'Work item cost' })),
    Description: Type.Optional(Type.String({ description: 'General description' })),
    Id: Type.Optional(Type.Integer({ description: 'Product item id' })),
    MinimumQuantity: Type.Optional(
      Type.Number({ description: 'Minimum required quantity in order to buy a work item' }),
    ),
    ReferenceId: Type.Optional(Type.String({ description: 'Product SKU' })),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Subtotal amount of product' })),
    TaxAmount: Type.Optional(Type.Number({ description: 'Tax amount' })),
    TaxId: Type.Optional(Type.Integer({ description: 'Foreign key Tax id' })),
    TaxPercentage: Type.Optional(Type.Number({ description: 'Tax percentage' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount of product' })),
    WorkTypeId: Type.Optional(Type.Integer({ description: 'Foreign key work type id' })),
  },
  { ref: 'ProductItemApiModel' },
)

export type ProductItemApiModel = Static<typeof ProductItemApiModelSchema>

export const ProductGatewayApiModelSchema = Type.Object(
  { Name: Type.Optional(Type.String({ description: 'Payment gateway name' })) },
  { ref: 'ProductGatewayApiModel' },
)

export type ProductGatewayApiModel = Static<typeof ProductGatewayApiModelSchema>

export const ProductCreateApiModelSchema = Type.Object(
  {
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    Attachments: Type.Optional(
      Type.Array(ProductAttachmentApiModelSchema, { description: 'List of product attachments' }),
    ),
    ButtonCallToAction: Type.Optional(
      Type.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
    ),
    Coupons: Type.Optional(
      Type.Array(ProductCouponApiModelSchema, { description: 'List of product coupons' }),
    ),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    Discounts: Type.Optional(
      Type.Array(ProductDiscountApiModelSchema, { description: 'List of product discounts' }),
    ),
    IsFeatured: Type.Optional(
      Type.Boolean({ description: 'Indicate that the product is set as featured' }),
    ),
    Items: Type.Optional(
      Type.Array(ProductItemApiModelSchema, { description: 'List of product items' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    PaymentGateways: Type.Optional(
      Type.Array(ProductGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this product',
      }),
    ),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('Active'), Type.Literal('NotAvailable'), Type.Literal('Inactive')], {
        description: 'Product availability status',
      }),
    ),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'ProductCreateApiModel' },
)

export type ProductCreateApiModel = Static<typeof ProductCreateApiModelSchema>

export const ProductDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of product to be deleted' })) },
  { ref: 'ProductDeleteApiModel' },
)

export type ProductDeleteApiModel = Static<typeof ProductDeleteApiModelSchema>

export const ProductFullDetailsApiModelSchema = Type.Object(
  {
    AccessToken: Type.Optional(Type.String({ description: 'Product short link' })),
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    Attachments: Type.Optional(
      Type.Array(ProductAttachmentApiModelSchema, { description: 'List of product attachments' }),
    ),
    ButtonCallToAction: Type.Optional(
      Type.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
    ),
    Coupons: Type.Optional(
      Type.Array(ProductCouponApiModelSchema, { description: 'List of product coupons' }),
    ),
    Currency: Type.Optional(CurrencyDetailsApiModelSchema),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    Discounts: Type.Optional(
      Type.Array(ProductDiscountApiModelSchema, { description: 'List of product discounts' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Product id' })),
    IsFeatured: Type.Optional(
      Type.Boolean({ description: 'Indicate that the product is set as featured' }),
    ),
    Items: Type.Optional(
      Type.Array(ProductItemApiModelSchema, { description: 'List of product items' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    PaymentGateways: Type.Optional(
      Type.Array(ProductGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this product',
      }),
    ),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('Active'), Type.Literal('NotAvailable'), Type.Literal('Inactive')], {
        description: 'Product availability status',
      }),
    ),
    SubTotalAmount: Type.Optional(Type.Number({ description: 'Subtotal amount of product' })),
    TotalAmount: Type.Optional(Type.Number({ description: 'Total amount of product' })),
    TotalWithShipping: Type.Optional(
      Type.Number({ description: 'Total amount of product with shipping' }),
    ),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'ProductFullDetailsApiModel' },
)

export type ProductFullDetailsApiModel = Static<typeof ProductFullDetailsApiModelSchema>

export const ProductUpdateApiModelSchema = Type.Object(
  {
    AfterPaymentDescription: Type.Optional(
      Type.String({ description: 'After payment description' }),
    ),
    Attachments: Type.Optional(
      Type.Array(ProductAttachmentApiModelSchema, { description: 'List of product attachments' }),
    ),
    ButtonCallToAction: Type.Optional(
      Type.String({ description: 'Default button call to action\r\nEx: Buy now, subscribe, ...' }),
    ),
    Coupons: Type.Optional(
      Type.Array(ProductCouponApiModelSchema, { description: 'List of product coupons' }),
    ),
    CurrencyId: Type.Optional(Type.Integer({ description: 'Foreign key Currency' })),
    Description: Type.Optional(Type.String({ description: 'Product description' })),
    Discounts: Type.Optional(
      Type.Array(ProductDiscountApiModelSchema, { description: 'List of product discounts' }),
    ),
    Id: Type.Optional(Type.Integer({ description: 'Product id' })),
    IsFeatured: Type.Optional(
      Type.Boolean({ description: 'Indicate that the product is set as featured' }),
    ),
    Items: Type.Optional(
      Type.Array(ProductItemApiModelSchema, { description: 'List of product items' }),
    ),
    Name: Type.Optional(Type.String({ description: 'Product alias' })),
    PaymentGateways: Type.Optional(
      Type.Array(ProductGatewayApiModelSchema, {
        description: 'List of enabled payment gateways for this product',
      }),
    ),
    ShippingAmount: Type.Optional(Type.Number({ description: 'Cost for shipping the product' })),
    ShippingDescription: Type.Optional(
      Type.String({ description: 'Client instructions for shipping' }),
    ),
    Status: Type.Optional(
      Type.Union([Type.Literal('Active'), Type.Literal('NotAvailable'), Type.Literal('Inactive')], {
        description: 'Product availability status',
      }),
    ),
    WhatHappensNextDescription: Type.Optional(
      Type.String({ description: 'What happens next description' }),
    ),
  },
  { ref: 'ProductUpdateApiModel' },
)

export type ProductUpdateApiModel = Static<typeof ProductUpdateApiModelSchema>

export const QueryOptionsSchema = Type.Object(
  { Page: Type.Optional(Type.Integer()), PageSize: Type.Optional(Type.Integer()) },
  { ref: 'QueryOptions' },
)

export type QueryOptions = Static<typeof QueryOptionsSchema>

export const QueuedInvoiceSchema = Type.Object(
  {
    ClonedFromId: Type.Optional(Type.Integer()),
    Id: Type.Optional(Type.Integer()),
    Invoice: Type.Optional(InvoiceSchema),
    InvoiceId: Type.Optional(Type.Integer()),
    RecurringProfileId: Type.Optional(Type.Integer()),
    ScheduledFor: Type.Optional(Type.String({ format: 'date-time' })),
    Status: Type.Optional(
      Type.Union([
        Type.Literal('Pending'),
        Type.Literal('Cancelled'),
        Type.Literal('Failed'),
        Type.Literal('Processed'),
      ]),
    ),
    UserId: Type.Optional(Type.Integer()),
  },
  { ref: 'QueuedInvoice' },
)

export type QueuedInvoice = Static<typeof QueuedInvoiceSchema>

export const RecurringProfileSchema = Type.Object(
  {
    DayOfMonth: Type.Optional(Type.Integer()),
    DayOfWeek: Type.Optional(
      Type.Union([
        Type.Literal('Sunday'),
        Type.Literal('Monday'),
        Type.Literal('Tuesday'),
        Type.Literal('Wednesday'),
        Type.Literal('Thursday'),
        Type.Literal('Friday'),
        Type.Literal('Saturday'),
      ]),
    ),
    DueDateInDays: Type.Optional(Type.Integer()),
    EndOfRecurrance: Type.Optional(Type.String({ format: 'date-time' })),
    Id: Type.Optional(Type.Integer()),
    InvoiceId: Type.Optional(Type.Integer()),
    Month: Type.Optional(Type.Integer()),
    RecurrancePattern: Type.Optional(
      Type.Union([
        Type.Literal('Daily'),
        Type.Literal('Weekly'),
        Type.Literal('Monthly'),
        Type.Literal('Yearly'),
      ]),
    ),
    RecurranceValue: Type.Optional(Type.Integer()),
    StartOfRecurrance: Type.Optional(Type.String({ format: 'date-time' })),
    Status: Type.Optional(
      Type.Union([
        Type.Literal('Pending'),
        Type.Literal('Active'),
        Type.Literal('Cancelled'),
        Type.Literal('Finished'),
      ]),
    ),
    Title: Type.Optional(Type.String()),
  },
  { ref: 'RecurringProfile' },
)

export type RecurringProfile = Static<typeof RecurringProfileSchema>

export const SearchRequestSchema = Type.Object(
  {
    Order: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Asc'), Type.Literal('Desc')]),
    ),
    OrderBy: Type.Optional(Type.String()),
    Page: Type.Optional(Type.Integer()),
    PageSize: Type.Optional(Type.Integer()),
    Query: Type.Optional(Type.String()),
  },
  { ref: 'SearchRequest' },
)

export type SearchRequest = Static<typeof SearchRequestSchema>

export const SendEstimationToClientApiModelSchema = Type.Object(
  {
    AttachPdf: Type.Optional(Type.Boolean({ description: 'Should attach pdf file' })),
    EstimationId: Type.Optional(Type.Integer({ description: 'Id of the estimation' })),
    Id: Type.Optional(Type.Integer({ description: 'Id of the estimation' })),
    Message: Type.Optional(Type.String({ description: 'Message to be embedded in the email' })),
    SendToSelf: Type.Optional(Type.Boolean({ description: 'Should email copy be send to self' })),
    Subject: Type.Optional(Type.String({ description: 'Subject for the email' })),
  },
  { ref: 'SendEstimationToClientApiModel' },
)

export type SendEstimationToClientApiModel = Static<typeof SendEstimationToClientApiModelSchema>

export const SendInvoiceToAccountantApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of the invoice' })) },
  { ref: 'SendInvoiceToAccountantApiModel' },
)

export type SendInvoiceToAccountantApiModel = Static<typeof SendInvoiceToAccountantApiModelSchema>

export const SendInvoiceToClientApiModelSchema = Type.Object(
  {
    AttachPdf: Type.Optional(Type.Boolean({ description: 'Should attach pdf file' })),
    Id: Type.Optional(Type.Integer({ description: 'Id of the invoice' })),
    InvoiceId: Type.Optional(Type.Integer({ description: 'Id of the invoice' })),
    Message: Type.Optional(Type.String({ description: 'Message to be embedded in the email' })),
    SendToSelf: Type.Optional(Type.Boolean({ description: 'Should email copy be send to self' })),
    Subject: Type.Optional(Type.String({ description: 'Subject for the email' })),
  },
  { ref: 'SendInvoiceToClientApiModel' },
)

export type SendInvoiceToClientApiModel = Static<typeof SendInvoiceToClientApiModelSchema>

export const TaxCreateApiModelSchema = Type.Object(
  {
    Name: Type.Optional(Type.String({ description: 'Name of the task' })),
    Percentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
  },
  { ref: 'TaxCreateApiModel' },
)

export type TaxCreateApiModel = Static<typeof TaxCreateApiModelSchema>

export const TaxDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of tax to be deleted' })) },
  { ref: 'TaxDeleteApiModel' },
)

export type TaxDeleteApiModel = Static<typeof TaxDeleteApiModelSchema>

export const TaxDetailsApiModelSchema = Type.Object(
  {
    CreatedOn: Type.Optional(Type.String({ format: 'date-time', description: 'Date of creation' })),
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the task' })),
    Percentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
  },
  { ref: 'TaxDetailsApiModel' },
)

export type TaxDetailsApiModel = Static<typeof TaxDetailsApiModelSchema>

export const TaxUpdateApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the task' })),
    Percentage: Type.Optional(Type.Number({ description: 'Task percentage. Ex: 18%' })),
  },
  { ref: 'TaxUpdateApiModel' },
)

export type TaxUpdateApiModel = Static<typeof TaxUpdateApiModelSchema>

export const UILanguageDetailsApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Name: Type.Optional(Type.String({ description: 'Name of the country' })),
    UiCulture: Type.Optional(Type.String({ description: 'Ui culture options' })),
  },
  { ref: 'UILanguageDetailsApiModel' },
)

export type UILanguageDetailsApiModel = Static<typeof UILanguageDetailsApiModelSchema>

export const WorkTypeCreateApiModelSchema = Type.Object(
  {
    Title: Type.Optional(
      Type.String({
        description: 'Indicates the title of of the work type (Logo design, development...)',
      }),
    ),
  },
  { ref: 'WorkTypeCreateApiModel' },
)

export type WorkTypeCreateApiModel = Static<typeof WorkTypeCreateApiModelSchema>

export const WorkTypeDeleteApiModelSchema = Type.Object(
  { Id: Type.Optional(Type.Integer({ description: 'Id of work type to be deleted' })) },
  { ref: 'WorkTypeDeleteApiModel' },
)

export type WorkTypeDeleteApiModel = Static<typeof WorkTypeDeleteApiModelSchema>

export const WorkTypeDetailsApiModelSchema = Type.Object(
  {
    CreatedOn: Type.Optional(Type.String({ format: 'date-time', description: 'Date of creation' })),
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Title: Type.Optional(
      Type.String({
        description: 'Indicates the title of of the work type (Logo design, development...)',
      }),
    ),
  },
  { ref: 'WorkTypeDetailsApiModel' },
)

export type WorkTypeDetailsApiModel = Static<typeof WorkTypeDetailsApiModelSchema>

export const WorkTypeUpdateApiModelSchema = Type.Object(
  {
    Id: Type.Optional(Type.Integer({ description: 'Entity id' })),
    Title: Type.Optional(
      Type.String({
        description: 'Indicates the title of of the work type (Logo design, development...)',
      }),
    ),
  },
  { ref: 'WorkTypeUpdateApiModel' },
)

export type WorkTypeUpdateApiModel = Static<typeof WorkTypeUpdateApiModelSchema>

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
    'application/json': { schema: resolver(toStandardSchemaV1(PaymentLinkSchema)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(toStandardSchemaV1(PaymentLinkSchema)),
    },
    'application/xml': { schema: resolver(toStandardSchemaV1(PaymentLinkSchema)) },
    'text/html': { schema: resolver(toStandardSchemaV1(PaymentLinkSchema)) },
    'text/json': { schema: resolver(toStandardSchemaV1(PaymentLinkSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(PaymentLinkSchema)) },
  },
  required: true,
}
