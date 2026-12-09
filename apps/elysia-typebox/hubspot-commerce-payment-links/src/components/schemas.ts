import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token that indicates the position after the last item in the current page, used to fetch the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const FormFieldOptionSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description:
          'A string providing additional information or context about the form field option.',
      }),
    ),
    label: t.String({
      example: null,
      description: 'A string representing the display name of the form field option.',
    }),
    value: t.String({
      example: null,
      description:
        'A string representing the underlying value associated with the form field option.',
    }),
  },
  { example: null },
)

export const PaymentLinkFormFieldSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description:
          'A description of the form field, providing additional context or instructions, represented as a string.',
      }),
    ),
    isRequired: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this form field is required to be filled out.',
    }),
    label: t.String({
      example: null,
      description:
        'The label for the form field, which is displayed to users, represented as a string.',
    }),
    objectType: t.UnionEnum(['COMPANY', 'CONTACT'], {
      example: null,
      description:
        "The type of object this form field is associated with, represented as a string. Valid values include 'CONTACT' and 'COMPANY'.",
      default: undefined,
    }),
    options: t.Array(FormFieldOptionSchema, {
      example: null,
      description:
        'An array of options available for this form field, each represented as a FormFieldOption object.',
    }),
    propertyName: t.String({
      example: null,
      description:
        'The name of the property associated with this form field, represented as a string.',
    }),
  },
  { example: null },
)

export const DealConfigurationsSchema = t.Object(
  {
    createNewDealOnPurchase: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether a new deal should be created in HubSpot upon a purchase. Required field.',
    }),
    pipelineStageId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier for the pipeline stage where the new deal will be placed. This is a string value.',
      }),
    ),
  },
  { example: null },
)

export const DiscountResponseSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether this discount has been archived. A boolean value.',
      }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this discount was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this discount was created, in ISO 8601 format.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for this discount.' }),
    label: t.Optional(
      t.String({ example: null, description: 'A descriptive label for the discount.' }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this discount was last updated, in ISO 8601 format.',
      }),
    ),
    value: t.Optional(
      t.Number({ example: null, description: 'The numerical value of the discount.' }),
    ),
    valueType: t.Optional(
      t.UnionEnum(['FIXED', 'PERCENT'], {
        example: null,
        description: "The type of discount value, which can be either 'FIXED' or 'PERCENT'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const ExpirationSettingsSchema = t.Object(
  {
    expirationDate: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the payment link will expire, in ISO 8601 format.',
      }),
    ),
    maxPurchases: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The maximum number of purchases allowed for this payment link. It is an integer value.',
      }),
    ),
  },
  { example: null },
)

export const FeeResponseSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether this fee has been archived. A boolean value.',
      }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this fee was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this fee was created, in ISO 8601 format.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for this fee.' }),
    label: t.Optional(t.String({ example: null, description: 'A descriptive label for the fee.' })),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this fee was last updated, in ISO 8601 format.',
      }),
    ),
    value: t.Optional(
      t.Number({
        example: null,
        description: 'The monetary value of the fee. A number representing the fee amount.',
      }),
    ),
    valueType: t.Optional(
      t.UnionEnum(['FIXED', 'PERCENT'], {
        example: null,
        description: "The type of value for the fee, which can be either 'FIXED' or 'PERCENT'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const PriceEntrySchema = t.Object(
  {
    currencyCode: t.String({
      example: null,
      description: 'The currency code for the price, represented as a string.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The maximum quantity for which this price is applicable, represented as a string.',
      }),
    ),
    price: t.Number({
      example: null,
      description: 'The price of the item, represented as a number.',
    }),
  },
  { example: null },
)

export const PricingSchema = t.Object(
  {
    prices: t.Array(PriceEntrySchema, {
      example: null,
      description:
        'An array of price entries, each detailing a specific price point within the pricing model.',
    }),
    pricingModel: t.UnionEnum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'], {
      example: null,
      description:
        "The type of pricing model applied. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const LineItemSchema = t.Object(
  {
    acv: t.Optional(
      t.Number({ example: null, description: 'The annual contract value for the line item.' }),
    ),
    allowBuyerSelectedQuantity: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the buyer can select the quantity of the line item.',
      }),
    ),
    amount: t.Optional(
      t.Number({
        example: null,
        description:
          'The total amount for the line item, calculated as price multiplied by quantity.',
      }),
    ),
    archived: t.Optional(
      t.Boolean({ example: null, description: 'Indicates whether the line item is archived.' }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the line item was archived, in ISO 8601 format.',
      }),
    ),
    arr: t.Optional(
      t.Number({ example: null, description: 'The annual recurring revenue for the line item.' }),
    ),
    billingCycleAnchorDate: t.Optional(
      t.Date({
        example: null,
        description: 'The anchor date for the billing cycle, in ISO 8601 date format.',
      }),
    ),
    billingPeriodEndDate: t.Optional(
      t.Date({
        example: null,
        description: 'The end date of the billing period, in ISO 8601 date format.',
      }),
    ),
    billingPeriodStartDate: t.Optional(
      t.Date({
        example: null,
        description: 'The start date of the billing period, in ISO 8601 date format.',
      }),
    ),
    billingStartDelayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of days to delay the start of billing.',
      }),
    ),
    billingStartDelayMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of months to delay the start of billing.',
      }),
    ),
    billingStartDelayType: t.Optional(
      t.UnionEnum(
        [
          'HS_BILLING_START_DELAY_DAYS',
          'HS_BILLING_START_DELAY_MONTHS',
          'HS_RECURRING_BILLING_START_DATE',
        ],
        {
          example: null,
          description:
            "The type of delay for the start of billing. Valid values include 'HS_BILLING_START_DELAY_DAYS', 'HS_BILLING_START_DELAY_MONTHS', and 'HS_RECURRING_BILLING_START_DATE'.",
          default: undefined,
        },
      ),
    ),
    buyerSelectedQuantityMax: t.Optional(
      t.Number({
        example: null,
        description: 'The maximum quantity the buyer can select for the line item.',
      }),
    ),
    buyerSelectedQuantityMin: t.Optional(
      t.Number({
        example: null,
        description: 'The minimum quantity the buyer can select for the line item.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the line item was created, in ISO 8601 format.',
      }),
    ),
    description: t.Optional(
      t.String({ example: null, description: 'A text description of the line item.' }),
    ),
    discount: t.Optional(
      t.Number({ example: null, description: 'The discount applied to the line item.' }),
    ),
    discountPercentage: t.Optional(
      t.Number({ example: null, description: 'The percentage discount applied to the line item.' }),
    ),
    effectiveUnitPrice: t.Optional(
      t.Number({ example: null, description: 'The effective price per unit after discounts.' }),
    ),
    externalId: t.Optional(
      t.String({
        example: null,
        description: 'An external identifier for the line item, used for integration purposes.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for the line item.' }),
    images: t.Optional(
      t.String({
        example: null,
        description: 'A URL or identifier for images associated with the line item.',
      }),
    ),
    isEditablePrice: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the price of the line item is editable.',
      }),
    ),
    isOptional: t.Optional(
      t.Boolean({ example: null, description: 'Indicates whether the line item is optional.' }),
    ),
    isParent: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether this line item is a parent line item.',
      }),
    ),
    lineItemCurrencyCode: t.Optional(
      t.String({
        example: null,
        description: 'The currency code for the line item, following ISO 4217 format.',
      }),
    ),
    mrr: t.Optional(
      t.Number({ example: null, description: 'The monthly recurring revenue for the line item.' }),
    ),
    name: t.String({ example: null, description: 'The name of the line item.' }),
    parentLineItemId: t.Optional(
      t.String({ example: null, description: 'The unique identifier for the parent line item.' }),
    ),
    positionOnQuote: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The position of the line item on a quote, represented as an integer.',
      }),
    ),
    postTaxAmount: t.Optional(
      t.Number({ example: null, description: 'The amount after taxes are applied.' }),
    ),
    preDiscountAmount: t.Optional(
      t.Number({ example: null, description: 'The amount before any discounts are applied.' }),
    ),
    price: t.Optional(
      t.Number({ example: null, description: 'The price of a single unit of the line item.' }),
    ),
    priceBookId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the price book associated with the line item.',
      }),
    ),
    pricing: PricingSchema,
    pricingModel: t.Optional(
      t.UnionEnum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'], {
        example: null,
        description:
          "The pricing model used for the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        default: undefined,
      }),
    ),
    productId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the product associated with the line item.',
      }),
    ),
    productType: t.Optional(
      t.String({ example: null, description: 'The type of product for the line item.' }),
    ),
    quantity: t.Number({
      example: null,
      description: 'The quantity of the line item, represented as a number.',
    }),
    rampKey: t.Optional(
      t.String({
        example: null,
        description: 'A key used to identify the ramp schedule for the line item.',
      }),
    ),
    recurringBillingDayOfMonth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The day of the month when recurring billing occurs.',
      }),
    ),
    recurringBillingEndDate: t.Optional(
      t.Date({
        example: null,
        description: 'The end date for recurring billing, in ISO 8601 date format.',
      }),
    ),
    recurringBillingFrequency: t.Optional(
      t.UnionEnum(
        [
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ],
        {
          example: null,
          description:
            "The frequency of recurring billing for the line item. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
          default: undefined,
        },
      ),
    ),
    recurringBillingNumberOfPayments: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of payments for the recurring billing cycle.',
      }),
    ),
    recurringBillingPeriod: t.Optional(
      t.String({ example: null, description: 'The period for recurring billing.' }),
    ),
    recurringBillingStartDate: t.Optional(
      t.Date({
        example: null,
        description: 'The start date for recurring billing, in ISO 8601 date format.',
      }),
    ),
    recurringBillingTerms: t.Optional(
      t.UnionEnum(['AUTOMATICALLY_RENEW', 'FIXED'], {
        example: null,
        description:
          "The terms of recurring billing. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        default: undefined,
      }),
    ),
    richTextDescription: t.Optional(
      t.String({
        example: null,
        description: 'A rich text formatted description of the line item.',
      }),
    ),
    sku: t.Optional(
      t.String({
        example: null,
        description: 'The stock keeping unit (SKU) identifier for the line item.',
      }),
    ),
    tax: t.Optional(
      t.Number({ example: null, description: 'The tax amount applied to the line item.' }),
    ),
    taxAmount: t.Optional(
      t.Number({ example: null, description: 'The total tax amount for this line item.' }),
    ),
    taxCategory: t.Optional(
      t.String({ example: null, description: 'The tax category applicable to this line item.' }),
    ),
    taxRateGroupId: t.Optional(
      t.String({ example: null, description: 'The unique identifier for the tax rate group.' }),
    ),
    tcv: t.Optional(
      t.Number({ example: null, description: 'The total contract value for the line item.' }),
    ),
    termInMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The term length for the line item in months.',
      }),
    ),
    tierAmount: t.Optional(
      t.Number({ example: null, description: 'The tiered amount applicable to the line item.' }),
    ),
    totalDiscount: t.Optional(
      t.Number({
        example: null,
        description: 'The total discount amount applied to the line item.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the line item was last updated, in ISO 8601 format.',
      }),
    ),
    variantId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the product variant associated with the line item.',
      }),
    ),
  },
  { example: null },
)

export const TaxResponseSchema = t.Object(
  {
    archived: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether this tax entry is archived. A boolean value.',
      }),
    ),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this tax entry was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this tax entry was created, in ISO 8601 format.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique identifier for this tax entry.' }),
    label: t.Optional(
      t.String({ example: null, description: 'A descriptive label for this tax entry.' }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this tax entry was last updated, in ISO 8601 format.',
      }),
    ),
    value: t.Optional(t.Number({ example: null, description: 'The numerical value of the tax.' })),
    valueType: t.Optional(
      t.UnionEnum(['FIXED', 'PERCENT'], {
        example: null,
        description: "The type of value for the tax, which can be either 'FIXED' or 'PERCENT'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const PaymentLinkResponseSchema = t.Object(
  {
    acceptedPaymentMethods: t.Array(
      t.UnionEnum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'], {
        example: null,
        default: undefined,
      }),
      {
        example: null,
        description:
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
      },
    ),
    additionalFormFields: t.Array(PaymentLinkFormFieldSchema, {
      example: null,
      description: 'An array of additional form fields included in the payment link.',
    }),
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the payment link is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the payment link was archived, in ISO 8601 format.',
      }),
    ),
    automatedSalesTaxEnabled: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether automated sales tax is enabled for the payment link.',
    }),
    businessUnitId: t.Optional(
      t.String({
        example: null,
        description:
          'The business unit ID associated with the payment link, represented as a string.',
      }),
    ),
    checkoutFeeIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of checkout fee IDs associated with the payment link.',
    }),
    collectFullBillingAddress: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to collect the full billing address during checkout.',
    }),
    collectShippingAddress: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to collect the shipping address during checkout.',
    }),
    completedPurchaseCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of completed purchases made through this payment link.',
    }),
    createContractOnPurchase: t.Boolean({
      example: null,
      description: 'A boolean indicating whether a contract should be created upon purchase.',
    }),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the payment link was created, in ISO 8601 format.',
      }),
    ),
    currencyCode: t.String({
      example: null,
      description: 'The currency code for the payment link, represented as a string.',
    }),
    dealConfigurations: t.Optional(DealConfigurationsSchema),
    descriptionHtml: t.Optional(
      t.String({
        example: null,
        description: 'The HTML description of the payment link, represented as a string.',
      }),
    ),
    discountCodeEnabled: t.Boolean({
      example: null,
      description: 'A boolean indicating whether discount codes are enabled for the payment link.',
    }),
    discounts: t.Array(DiscountResponseSchema, {
      example: null,
      description: 'An array of discount objects associated with the payment link.',
    }),
    domainId: t.Optional(
      t.String({
        example: null,
        description: 'The domain ID associated with the payment link, represented as a string.',
      }),
    ),
    expirationSettings: t.Optional(ExpirationSettingsSchema),
    fees: t.Array(FeeResponseSchema, {
      example: null,
      description: 'An array of fee objects associated with the payment link.',
    }),
    formGuid: t.String({
      example: null,
      description: 'The form GUID associated with the payment link, represented as a string.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the payment link, represented as a string.',
    }),
    includeEmailInSuccessRedirect: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to include the email in the success redirect URL.',
    }),
    isOneTimeUseEnabled: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the payment link is enabled for one-time use.',
    }),
    lineItems: t.Array(LineItemSchema, {
      example: null,
      description: 'An array of line items associated with the payment link.',
    }),
    paymentLinkName: t.String({
      example: null,
      description: 'The name of the payment link, represented as a string.',
    }),
    paymentLinkUrl: t.String({
      example: null,
      description: 'The URL of the payment link, represented as a string.',
    }),
    state: t.UnionEnum(['OFF', 'ON'], {
      example: null,
      description:
        "The current state of the payment link, represented as a string. Valid values include 'ON' and 'OFF'.",
      default: undefined,
    }),
    storePaymentMethodAtCheckout: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to store the payment method at checkout.',
    }),
    successUrl: t.Optional(
      t.String({
        example: null,
        description: 'The URL to redirect to upon successful payment, represented as a string.',
      }),
    ),
    taxes: t.Array(TaxResponseSchema, {
      example: null,
      description: 'An array of tax objects associated with the payment link.',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the payment link was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePaymentLinkResponseForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PaymentLinkResponseSchema, {
      example: null,
      description:
        'An array of PaymentLinkResponse objects, each representing a payment link with its associated details.',
    }),
  },
  { example: null },
)

export const DiscountRequestSchema = t.Object(
  {
    label: t.String({
      example: null,
      description: 'A descriptive label for the discount. This is a string.',
    }),
    value: t.Number({
      example: null,
      description: 'The numerical value of the discount to be applied. This is a number.',
    }),
    valueType: t.UnionEnum(['FIXED', 'PERCENT'], {
      example: null,
      description: "The type of discount value, which can either be 'FIXED' or 'PERCENT'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const FeeRequestSchema = t.Object(
  {
    label: t.String({
      example: null,
      description: 'A descriptive label for the fee, represented as a string.',
    }),
    value: t.Number({
      example: null,
      description:
        'The numerical value of the fee. This is a number representing either a fixed amount or a percentage, depending on the valueType.',
    }),
    valueType: t.UnionEnum(['FIXED', 'PERCENT'], {
      example: null,
      description:
        "The type of the fee value, indicating whether it is a fixed amount or a percentage. Valid values include 'FIXED' and 'PERCENT'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PriceUpdateEntrySchema = t.Object(
  {
    currencyCode: t.String({
      example: null,
      description: 'The currency code in which the price is specified, represented as a string.',
    }),
    maxQuantity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The maximum quantity for which this price is applicable, represented as a string.',
      }),
    ),
    price: t.Optional(
      t.Number({
        example: null,
        description:
          'An object representing the price details. The specific structure of this object is not detailed in the specification.',
      }),
    ),
  },
  { example: null },
)

export const PricingFullUpdateRequestSchema = t.Object(
  {
    prices: t.Array(PriceUpdateEntrySchema, {
      example: null,
      description:
        'An array of PriceUpdateEntry objects, each specifying the price details such as currency code and price amount for different quantities.',
    }),
    pricingModel: t.UnionEnum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'], {
      example: null,
      description:
        "The pricing model applied to the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const LineItemCloneCreateRequestSchema = t.Object(
  {
    allowBuyerSelectedQuantity: t.Optional(
      t.Boolean({
        example: null,
        description:
          'An object indicating whether the buyer can select the quantity of the line item.',
      }),
    ),
    billingCycleAnchorDate: t.Optional(
      t.Date({
        example: null,
        description:
          'An object representing the anchor date for the billing cycle of the line item.',
      }),
    ),
    billingStartDelayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An object representing the number of days to delay the start of billing for the line item.',
      }),
    ),
    billingStartDelayMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An object representing the number of months to delay the start of billing for the line item.',
      }),
    ),
    buyerSelectedQuantityMax: t.Optional(
      t.Number({
        example: null,
        description:
          'An object representing the maximum quantity the buyer can select for the line item.',
      }),
    ),
    buyerSelectedQuantityMin: t.Optional(
      t.Number({
        example: null,
        description:
          'An object representing the minimum quantity the buyer can select for the line item.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the description of the line item.',
      }),
    ),
    discount: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing the discount applied to the line item.',
      }),
    ),
    discountPercentage: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing the discount percentage applied to the line item.',
      }),
    ),
    externalId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing an external identifier for the line item.',
      }),
    ),
    images: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the images associated with the line item.',
      }),
    ),
    isEditablePrice: t.Optional(
      t.Boolean({
        example: null,
        description: 'An object indicating whether the price of the line item is editable.',
      }),
    ),
    isOptional: t.Optional(
      t.Boolean({
        example: null,
        description: 'An object indicating whether the line item is optional.',
      }),
    ),
    lineItemCurrencyCode: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the currency code for the line item.',
      }),
    ),
    mode: t.Literal('CLONE', {
      example: null,
      description:
        "A string indicating the mode of the line item creation, which is 'CLONE' for this component.",
      default: 'CLONE',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'An object representing the name of the line item.' }),
    ),
    positionOnQuote: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An object representing the position of the line item on the quote.',
      }),
    ),
    priceBookId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the price book ID associated with the line item.',
      }),
    ),
    pricing: PricingFullUpdateRequestSchema,
    productType: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the type of product for the line item.',
      }),
    ),
    quantity: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing the quantity of the line item.',
      }),
    ),
    recurringBillingEndDate: t.Optional(
      t.Date({
        example: null,
        description: 'An object representing the end date for recurring billing of the line item.',
      }),
    ),
    recurringBillingFrequency: t.Optional(
      t.UnionEnum(
        [
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ],
        {
          example: null,
          description:
            'An object representing the frequency of recurring billing for the line item.',
          default: undefined,
        },
      ),
    ),
    recurringBillingPeriod: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the billing period for recurring billing of the line item.',
      }),
    ),
    recurringBillingStartDate: t.Optional(
      t.Date({
        example: null,
        description:
          'An object representing the start date for recurring billing of the line item.',
      }),
    ),
    richTextDescription: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the rich text description of the line item.',
      }),
    ),
    sku: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the stock keeping unit (SKU) of the line item.',
      }),
    ),
    sourceLineItemId: t.String({
      example: null,
      description: 'A string representing the ID of the source line item being cloned.',
    }),
    taxCategory: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the tax category of the line item.',
      }),
    ),
    taxRateGroupId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the tax rate group ID for the line item.',
      }),
    ),
    variantId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the variant ID of the line item.',
      }),
    ),
  },
  { example: null, title: 'CLONE' },
)

export const LineItemCustomCreateRequestSchema = t.Object(
  {
    allowBuyerSelectedQuantity: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean specifying if the buyer can select the quantity of the line item.',
      }),
    ),
    billingCycleAnchorDate: t.Optional(
      t.Date({
        example: null,
        description: 'A string in date format representing the anchor date for the billing cycle.',
      }),
    ),
    billingStartDelayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the number of days to delay the start of billing.',
      }),
    ),
    billingStartDelayMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the number of months to delay the start of billing.',
      }),
    ),
    buyerSelectedQuantityMax: t.Optional(
      t.Number({
        example: null,
        description: 'A number indicating the maximum quantity the buyer can select.',
      }),
    ),
    buyerSelectedQuantityMin: t.Optional(
      t.Number({
        example: null,
        description: 'A number indicating the minimum quantity the buyer can select.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a description of the line item.',
      }),
    ),
    discount: t.Optional(
      t.Number({
        example: null,
        description: 'A number representing the discount applied to the line item.',
      }),
    ),
    discountPercentage: t.Optional(
      t.Number({
        example: null,
        description: 'A number indicating the discount percentage applied to the line item.',
      }),
    ),
    externalId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing an external identifier for the line item.',
      }),
    ),
    images: t.Optional(
      t.String({
        example: null,
        description:
          'A string containing URLs or identifiers for images associated with the line item.',
      }),
    ),
    isEditablePrice: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the price of the line item is editable.',
      }),
    ),
    isOptional: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the line item is optional.',
      }),
    ),
    lineItemCurrencyCode: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the currency code for the line item.',
      }),
    ),
    mode: t.Literal('CUSTOM', {
      example: null,
      description: "A string that indicates the mode of the line item, which is set to 'CUSTOM'.",
      default: 'CUSTOM',
    }),
    name: t.String({
      example: null,
      description: 'A string representing the name of the line item.',
    }),
    positionOnQuote: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the position of the line item on a quote.',
      }),
    ),
    priceBookId: t.Optional(
      t.String({
        example: null,
        description: 'A string that identifies the price book associated with the line item.',
      }),
    ),
    pricing: PricingFullUpdateRequestSchema,
    productId: t.Optional(
      t.String({
        example: null,
        description: 'A string that identifies the product associated with the line item.',
      }),
    ),
    productType: t.Optional(
      t.String({
        example: null,
        description: 'A string indicating the type of product for the line item.',
      }),
    ),
    quantity: t.Number({
      example: null,
      description: 'A number indicating the quantity of the line item.',
    }),
    recurringBillingEndDate: t.Optional(
      t.Date({
        example: null,
        description: 'A string in date format indicating the end date of recurring billing.',
      }),
    ),
    recurringBillingFrequency: t.Optional(
      t.UnionEnum(
        [
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ],
        {
          example: null,
          description:
            "A string specifying the frequency of recurring billing. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
          default: undefined,
        },
      ),
    ),
    recurringBillingPeriod: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the period of recurring billing.',
      }),
    ),
    recurringBillingStartDate: t.Optional(
      t.Date({
        example: null,
        description: 'A string in date format indicating the start date of recurring billing.',
      }),
    ),
    richTextDescription: t.Optional(
      t.String({
        example: null,
        description: 'A string containing a rich text description of the line item.',
      }),
    ),
    sku: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the stock keeping unit (SKU) of the line item.',
      }),
    ),
    taxCategory: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the tax category of the line item.',
      }),
    ),
    taxRateGroupId: t.Optional(
      t.String({
        example: null,
        description: 'The tax rate group ID associated with the line item as a string.',
      }),
    ),
    variantId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the variant identifier of the product.',
      }),
    ),
  },
  { example: null, title: 'CUSTOM' },
)

export const LineItemFromProductCreateRequestSchema = t.Object(
  {
    allowBuyerSelectedQuantity: t.Optional(
      t.Boolean({
        example: null,
        description:
          'An object indicating whether the buyer can select the quantity of the product.',
      }),
    ),
    billingCycleAnchorDate: t.Optional(
      t.Date({
        example: null,
        description: 'An object representing the anchor date for the billing cycle.',
      }),
    ),
    billingStartDelayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An object representing the number of days to delay the start of billing.',
      }),
    ),
    billingStartDelayMonths: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An object representing the number of months to delay the start of billing.',
      }),
    ),
    buyerSelectedQuantityMax: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing the maximum quantity the buyer can select.',
      }),
    ),
    buyerSelectedQuantityMin: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing the minimum quantity the buyer can select.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the description of the product associated with the line item.',
      }),
    ),
    discount: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing any discount applied to the line item.',
      }),
    ),
    discountPercentage: t.Optional(
      t.Number({
        example: null,
        description: 'An object representing the percentage discount applied to the line item.',
      }),
    ),
    externalId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing an external identifier for the line item.',
      }),
    ),
    images: t.Optional(
      t.String({
        example: null,
        description: 'An object representing images associated with the product.',
      }),
    ),
    isEditablePrice: t.Optional(
      t.Boolean({
        example: null,
        description: 'An object indicating whether the price of the line item is editable.',
      }),
    ),
    isOptional: t.Optional(
      t.Boolean({
        example: null,
        description: 'An object indicating whether the line item is optional.',
      }),
    ),
    lineItemCurrencyCode: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the currency code for the line item.',
      }),
    ),
    mode: t.Literal('FROM_PRODUCT', {
      example: null,
      description:
        "A string indicating the mode of the line item creation. The default and only valid value is 'FROM_PRODUCT'.",
      default: 'FROM_PRODUCT',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the name of the product associated with the line item.',
      }),
    ),
    positionOnQuote: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An object representing the position of the line item on a quote.',
      }),
    ),
    priceBookId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the ID of the price book associated with the product.',
      }),
    ),
    pricing: PricingFullUpdateRequestSchema,
    productId: t.String({
      example: null,
      description: 'A string representing the unique identifier of the product.',
    }),
    productType: t.Optional(
      t.String({ example: null, description: 'An object representing the type of product.' }),
    ),
    quantity: t.Optional(
      t.Number({
        example: null,
        description:
          'An object representing the quantity of the product to be included in the line item.',
      }),
    ),
    recurringBillingEndDate: t.Optional(
      t.Date({
        example: null,
        description: 'An object representing the end date of the recurring billing cycle.',
      }),
    ),
    recurringBillingFrequency: t.Optional(
      t.UnionEnum(
        [
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ],
        {
          example: null,
          description:
            'An object representing the frequency of recurring billing for the line item.',
          default: undefined,
        },
      ),
    ),
    recurringBillingPeriod: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the period of the recurring billing cycle.',
      }),
    ),
    recurringBillingStartDate: t.Optional(
      t.Date({
        example: null,
        description: 'An object representing the start date of the recurring billing cycle.',
      }),
    ),
    richTextDescription: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing a rich text description of the product associated with the line item.',
      }),
    ),
    sku: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the stock keeping unit (SKU) of the product.',
      }),
    ),
    taxCategory: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the tax category of the product.',
      }),
    ),
    taxRateGroupId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the tax rate group ID for the product.',
      }),
    ),
    variantId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the variant ID of the product.',
      }),
    ),
  },
  { example: null, title: 'FROM_PRODUCT' },
)

export const TaxRequestSchema = t.Object(
  {
    label: t.String({
      example: null,
      description:
        'A string that provides a label or description for the tax, used for identification or display purposes.',
    }),
    value: t.Number({
      example: null,
      description:
        'The numeric value of the tax. It represents the amount or percentage, depending on the valueType.',
    }),
    valueType: t.UnionEnum(['FIXED', 'PERCENT'], {
      example: null,
      description:
        "A string indicating the type of tax value. Valid values are 'FIXED' for a fixed amount and 'PERCENT' for a percentage-based tax.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PaymentLinkCreateRequestSchema = t.Object(
  {
    acceptedPaymentMethods: t.Array(
      t.UnionEnum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'], {
        example: null,
        default: undefined,
      }),
      {
        example: null,
        description:
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
      },
    ),
    additionalFormFields: t.Array(PaymentLinkFormFieldSchema, {
      example: null,
      description:
        'An array of PaymentLinkFormField objects representing additional form fields to be included in the payment link.',
    }),
    automatedSalesTaxEnabled: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether automated sales tax is enabled.',
      }),
    ),
    businessUnitId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the business unit ID associated with the payment link.',
      }),
    ),
    collectFullBillingAddress: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
      }),
    ),
    collectShippingAddress: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether the shipping address should be collected during checkout.',
      }),
    ),
    createContractOnPurchase: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether to create a contract upon purchase.',
      }),
    ),
    currencyCode: t.String({
      example: null,
      description: 'The currency code for the payment, represented as a string.',
    }),
    dealConfigurations: t.Optional(DealConfigurationsSchema),
    descriptionHtml: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the HTML description of the payment link.',
      }),
    ),
    discount: t.Optional(DiscountRequestSchema),
    discountCodeEnabled: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
      }),
    ),
    discountObjectId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the object ID of a discount associated with the payment link.',
      }),
    ),
    domainId: t.Optional(
      t.String({
        example: null,
        description: 'The domain ID associated with the payment link, represented as a string.',
      }),
    ),
    enableDefaultCheckoutFees: t.Boolean({
      example: null,
      description: 'A boolean indicating whether default checkout fees are enabled.',
    }),
    expirationSettings: t.Optional(ExpirationSettingsSchema),
    feeObjectIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of fee objects associated with the payment link.',
    }),
    fees: t.Array(FeeRequestSchema, {
      example: null,
      description:
        'An array of FeeRequest objects, representing the fees to be applied to the payment link.',
    }),
    includeEmailInSuccessRedirect: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to include the email in the success redirect URL.',
    }),
    isOneTimeUseEnabled: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the payment link is enabled for one-time use.',
    }),
    lineItemObjectIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of line item object IDs associated with the payment link, each represented as a string.',
    }),
    lineItems: t.Array(
      t.Union(
        [
          LineItemCustomCreateRequestSchema,
          LineItemFromProductCreateRequestSchema,
          LineItemCloneCreateRequestSchema,
        ],
        { example: null },
      ),
      {
        example: null,
        description:
          'An array of line items, which can be custom, from a product, or cloned, as defined by their respective schemas.',
      },
    ),
    paymentLinkName: t.String({
      example: null,
      description: 'The name of the payment link. It is a string value.',
    }),
    state: t.UnionEnum(['OFF', 'ON'], {
      example: null,
      description:
        "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
      default: undefined,
    }),
    storePaymentMethodAtCheckout: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether to store the payment method at checkout.',
      }),
    ),
    successUrl: t.Optional(
      t.String({
        example: null,
        description: 'A string that defines the URL to redirect to upon successful payment.',
      }),
    ),
    taxObjectIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of string IDs representing tax objects associated with the payment link.',
    }),
    taxes: t.Array(TaxRequestSchema, {
      example: null,
      description:
        'An array of TaxRequest objects, each representing a tax associated with the payment link.',
    }),
  },
  { example: null },
)

export const PaymentLinkUpdateRequestSchema = t.Object(
  {
    acceptedPaymentMethods: t.Optional(
      t.Array(
        t.UnionEnum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'], {
          example: null,
          default: undefined,
        }),
        {
          example: null,
          description:
            "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        },
      ),
    ),
    additionalFormFields: t.Optional(
      t.Array(PaymentLinkFormFieldSchema, {
        example: null,
        description:
          'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
      }),
    ),
    automatedSalesTaxEnabled: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether automated sales tax is enabled.',
      }),
    ),
    businessUnitId: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the business unit ID associated with the payment link.',
      }),
    ),
    collectFullBillingAddress: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
      }),
    ),
    collectShippingAddress: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether to collect the shipping address during checkout.',
      }),
    ),
    createContractOnPurchase: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether a contract should be created upon purchase.',
      }),
    ),
    currencyCode: t.Optional(
      t.String({
        example: null,
        description: 'The currency code for the payment link, represented as a string.',
      }),
    ),
    dealConfigurations: DealConfigurationsSchema,
    descriptionHtml: t.Optional(
      t.String({
        example: null,
        description: 'An object containing the HTML description of the payment link.',
      }),
    ),
    discount: t.Optional(DiscountRequestSchema),
    discountCodeEnabled: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
      }),
    ),
    discountObjectId: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the discount object ID associated with the payment link.',
      }),
    ),
    domainId: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the domain ID associated with the payment link.',
      }),
    ),
    enableDefaultCheckoutFees: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether default checkout fees are enabled.',
      }),
    ),
    expirationSettings: ExpirationSettingsSchema,
    feeObjectIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of fee objects associated with the payment link.',
      }),
    ),
    fees: t.Optional(
      t.Array(FeeRequestSchema, {
        example: null,
        description:
          'An array of FeeRequest objects representing the fees associated with the payment link.',
      }),
    ),
    includeEmailInSuccessRedirect: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether to include the email in the success redirect.',
      }),
    ),
    isOneTimeUseEnabled: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the payment link is enabled for one-time use.',
      }),
    ),
    lineItemObjectIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of line item objects associated with the payment link.',
      }),
    ),
    lineItems: t.Optional(
      t.Array(
        t.Union(
          [
            LineItemCustomCreateRequestSchema,
            LineItemFromProductCreateRequestSchema,
            LineItemCloneCreateRequestSchema,
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
        },
      ),
    ),
    paymentLinkName: t.Optional(
      t.String({
        example: null,
        description: 'The name of the payment link, represented as a string.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['OFF', 'ON'], {
        example: null,
        description:
          "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
        default: undefined,
      }),
    ),
    storePaymentMethodAtCheckout: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether the payment method should be stored at checkout.',
      }),
    ),
    successUrl: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the success URL where the user is redirected after a successful transaction.',
      }),
    ),
    taxObjectIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of tax objects associated with the payment link.',
      }),
    ),
    taxes: t.Optional(
      t.Array(TaxRequestSchema, {
        example: null,
        description:
          'An array of TaxRequest objects representing the taxes associated with the payment link.',
      }),
    ),
  },
  { example: null },
)
