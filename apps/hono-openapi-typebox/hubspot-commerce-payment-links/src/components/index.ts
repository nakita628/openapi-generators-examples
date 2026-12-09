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

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token that indicates the position after the last item in the current page, used to fetch the next page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const FormFieldOptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A string providing additional information or context about the form field option.',
        examples: [null],
      }),
    ),
    label: Type.String({
      description: 'A string representing the display name of the form field option.',
      examples: [null],
    }),
    value: Type.String({
      description:
        'A string representing the underlying value associated with the form field option.',
      examples: [null],
    }),
  },
  { ref: 'FormFieldOption', examples: [null] },
)

export type FormFieldOption = Static<typeof FormFieldOptionSchema>

export const PaymentLinkFormFieldSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'A description of the form field, providing additional context or instructions, represented as a string.',
        examples: [null],
      }),
    ),
    isRequired: Type.Boolean({
      description: 'A boolean indicating whether this form field is required to be filled out.',
      examples: [null],
    }),
    label: Type.String({
      description:
        'The label for the form field, which is displayed to users, represented as a string.',
      examples: [null],
    }),
    objectType: Type.Union([Type.Literal('COMPANY'), Type.Literal('CONTACT')], {
      description:
        "The type of object this form field is associated with, represented as a string. Valid values include 'CONTACT' and 'COMPANY'.",
      examples: [null],
    }),
    options: Type.Array(FormFieldOptionSchema, {
      description:
        'An array of options available for this form field, each represented as a FormFieldOption object.',
      examples: [null],
    }),
    propertyName: Type.String({
      description:
        'The name of the property associated with this form field, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'PaymentLinkFormField', examples: [null] },
)

export type PaymentLinkFormField = Static<typeof PaymentLinkFormFieldSchema>

export const DealConfigurationsSchema = Type.Object(
  {
    createNewDealOnPurchase: Type.Boolean({
      description:
        'A boolean indicating whether a new deal should be created in HubSpot upon a purchase. Required field.',
      examples: [null],
    }),
    pipelineStageId: Type.Optional(
      Type.String({
        description:
          'The identifier for the pipeline stage where the new deal will be placed. This is a string value.',
        examples: [null],
      }),
    ),
  },
  { ref: 'DealConfigurations', examples: [null] },
)

export type DealConfigurations = Static<typeof DealConfigurationsSchema>

export const DiscountResponseSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this discount has been archived. A boolean value.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this discount was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this discount was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique identifier for this discount.', examples: [null] }),
    label: Type.Optional(
      Type.String({ description: 'A descriptive label for the discount.', examples: [null] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this discount was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    value: Type.Optional(
      Type.Number({ description: 'The numerical value of the discount.', examples: [null] }),
    ),
    valueType: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('PERCENT')], {
        description: "The type of discount value, which can be either 'FIXED' or 'PERCENT'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'DiscountResponse', examples: [null] },
)

export type DiscountResponse = Static<typeof DiscountResponseSchema>

export const ExpirationSettingsSchema = Type.Object(
  {
    expirationDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the payment link will expire, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    maxPurchases: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of purchases allowed for this payment link. It is an integer value.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ExpirationSettings', examples: [null] },
)

export type ExpirationSettings = Static<typeof ExpirationSettingsSchema>

export const FeeResponseSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this fee has been archived. A boolean value.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this fee was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this fee was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique identifier for this fee.', examples: [null] }),
    label: Type.Optional(
      Type.String({ description: 'A descriptive label for the fee.', examples: [null] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this fee was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    value: Type.Optional(
      Type.Number({
        description: 'The monetary value of the fee. A number representing the fee amount.',
        examples: [null],
      }),
    ),
    valueType: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('PERCENT')], {
        description: "The type of value for the fee, which can be either 'FIXED' or 'PERCENT'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'FeeResponse', examples: [null] },
)

export type FeeResponse = Static<typeof FeeResponseSchema>

export const PriceEntrySchema = Type.Object(
  {
    currencyCode: Type.String({
      description: 'The currency code for the price, represented as a string.',
      examples: [null],
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum quantity for which this price is applicable, represented as a string.',
        examples: [null],
      }),
    ),
    price: Type.Number({
      description: 'The price of the item, represented as a number.',
      examples: [null],
    }),
  },
  { ref: 'PriceEntry', examples: [null] },
)

export type PriceEntry = Static<typeof PriceEntrySchema>

export const PricingSchema = Type.Object(
  {
    prices: Type.Array(PriceEntrySchema, {
      description:
        'An array of price entries, each detailing a specific price point within the pricing model.',
      examples: [null],
    }),
    pricingModel: Type.Union(
      [
        Type.Literal('FLAT'),
        Type.Literal('GRADUATED'),
        Type.Literal('STAIRSTEP'),
        Type.Literal('VOLUME'),
      ],
      {
        description:
          "The type of pricing model applied. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        examples: [null],
      },
    ),
  },
  { ref: 'Pricing', examples: [null] },
)

export type Pricing = Static<typeof PricingSchema>

export const LineItemSchema = Type.Object(
  {
    acv: Type.Optional(
      Type.Number({
        description: 'The annual contract value for the line item.',
        examples: [null],
      }),
    ),
    allowBuyerSelectedQuantity: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the buyer can select the quantity of the line item.',
        examples: [null],
      }),
    ),
    amount: Type.Optional(
      Type.Number({
        description:
          'The total amount for the line item, calculated as price multiplied by quantity.',
        examples: [null],
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the line item is archived.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the line item was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    arr: Type.Optional(
      Type.Number({
        description: 'The annual recurring revenue for the line item.',
        examples: [null],
      }),
    ),
    billingCycleAnchorDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The anchor date for the billing cycle, in ISO 8601 date format.',
        examples: [null],
      }),
    ),
    billingPeriodEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The end date of the billing period, in ISO 8601 date format.',
        examples: [null],
      }),
    ),
    billingPeriodStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The start date of the billing period, in ISO 8601 date format.',
        examples: [null],
      }),
    ),
    billingStartDelayDays: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of days to delay the start of billing.',
        examples: [null],
      }),
    ),
    billingStartDelayMonths: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of months to delay the start of billing.',
        examples: [null],
      }),
    ),
    billingStartDelayType: Type.Optional(
      Type.Union(
        [
          Type.Literal('HS_BILLING_START_DELAY_DAYS'),
          Type.Literal('HS_BILLING_START_DELAY_MONTHS'),
          Type.Literal('HS_RECURRING_BILLING_START_DATE'),
        ],
        {
          description:
            "The type of delay for the start of billing. Valid values include 'HS_BILLING_START_DELAY_DAYS', 'HS_BILLING_START_DELAY_MONTHS', and 'HS_RECURRING_BILLING_START_DATE'.",
          examples: [null],
        },
      ),
    ),
    buyerSelectedQuantityMax: Type.Optional(
      Type.Number({
        description: 'The maximum quantity the buyer can select for the line item.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMin: Type.Optional(
      Type.Number({
        description: 'The minimum quantity the buyer can select for the line item.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the line item was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'A text description of the line item.', examples: [null] }),
    ),
    discount: Type.Optional(
      Type.Number({ description: 'The discount applied to the line item.', examples: [null] }),
    ),
    discountPercentage: Type.Optional(
      Type.Number({
        description: 'The percentage discount applied to the line item.',
        examples: [null],
      }),
    ),
    effectiveUnitPrice: Type.Optional(
      Type.Number({
        description: 'The effective price per unit after discounts.',
        examples: [null],
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description: 'An external identifier for the line item, used for integration purposes.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique identifier for the line item.', examples: [null] }),
    images: Type.Optional(
      Type.String({
        description: 'A URL or identifier for images associated with the line item.',
        examples: [null],
      }),
    ),
    isEditablePrice: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the price of the line item is editable.',
        examples: [null],
      }),
    ),
    isOptional: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the line item is optional.',
        examples: [null],
      }),
    ),
    isParent: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this line item is a parent line item.',
        examples: [null],
      }),
    ),
    lineItemCurrencyCode: Type.Optional(
      Type.String({
        description: 'The currency code for the line item, following ISO 4217 format.',
        examples: [null],
      }),
    ),
    mrr: Type.Optional(
      Type.Number({
        description: 'The monthly recurring revenue for the line item.',
        examples: [null],
      }),
    ),
    name: Type.String({ description: 'The name of the line item.', examples: [null] }),
    parentLineItemId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the parent line item.',
        examples: [null],
      }),
    ),
    positionOnQuote: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The position of the line item on a quote, represented as an integer.',
        examples: [null],
      }),
    ),
    postTaxAmount: Type.Optional(
      Type.Number({ description: 'The amount after taxes are applied.', examples: [null] }),
    ),
    preDiscountAmount: Type.Optional(
      Type.Number({
        description: 'The amount before any discounts are applied.',
        examples: [null],
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description: 'The price of a single unit of the line item.',
        examples: [null],
      }),
    ),
    priceBookId: Type.Optional(
      Type.String({
        description: 'The identifier for the price book associated with the line item.',
        examples: [null],
      }),
    ),
    pricing: PricingSchema,
    pricingModel: Type.Optional(
      Type.Union(
        [
          Type.Literal('FLAT'),
          Type.Literal('GRADUATED'),
          Type.Literal('STAIRSTEP'),
          Type.Literal('VOLUME'),
        ],
        {
          description:
            "The pricing model used for the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
          examples: [null],
        },
      ),
    ),
    productId: Type.Optional(
      Type.String({
        description: 'The identifier for the product associated with the line item.',
        examples: [null],
      }),
    ),
    productType: Type.Optional(
      Type.String({ description: 'The type of product for the line item.', examples: [null] }),
    ),
    quantity: Type.Number({
      description: 'The quantity of the line item, represented as a number.',
      examples: [null],
    }),
    rampKey: Type.Optional(
      Type.String({
        description: 'A key used to identify the ramp schedule for the line item.',
        examples: [null],
      }),
    ),
    recurringBillingDayOfMonth: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The day of the month when recurring billing occurs.',
        examples: [null],
      }),
    ),
    recurringBillingEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The end date for recurring billing, in ISO 8601 date format.',
        examples: [null],
      }),
    ),
    recurringBillingFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNUALLY'),
          Type.Literal('BIWEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('PER_FIVE_YEARS'),
          Type.Literal('PER_FOUR_YEARS'),
          Type.Literal('PER_SIX_MONTHS'),
          Type.Literal('PER_THREE_YEARS'),
          Type.Literal('PER_TWO_YEARS'),
          Type.Literal('QUARTERLY'),
          Type.Literal('WEEKLY'),
        ],
        {
          description:
            "The frequency of recurring billing for the line item. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
          examples: [null],
        },
      ),
    ),
    recurringBillingNumberOfPayments: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of payments for the recurring billing cycle.',
        examples: [null],
      }),
    ),
    recurringBillingPeriod: Type.Optional(
      Type.String({ description: 'The period for recurring billing.', examples: [null] }),
    ),
    recurringBillingStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The start date for recurring billing, in ISO 8601 date format.',
        examples: [null],
      }),
    ),
    recurringBillingTerms: Type.Optional(
      Type.Union([Type.Literal('AUTOMATICALLY_RENEW'), Type.Literal('FIXED')], {
        description:
          "The terms of recurring billing. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        examples: [null],
      }),
    ),
    richTextDescription: Type.Optional(
      Type.String({
        description: 'A rich text formatted description of the line item.',
        examples: [null],
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description: 'The stock keeping unit (SKU) identifier for the line item.',
        examples: [null],
      }),
    ),
    tax: Type.Optional(
      Type.Number({ description: 'The tax amount applied to the line item.', examples: [null] }),
    ),
    taxAmount: Type.Optional(
      Type.Number({ description: 'The total tax amount for this line item.', examples: [null] }),
    ),
    taxCategory: Type.Optional(
      Type.String({
        description: 'The tax category applicable to this line item.',
        examples: [null],
      }),
    ),
    taxRateGroupId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the tax rate group.',
        examples: [null],
      }),
    ),
    tcv: Type.Optional(
      Type.Number({ description: 'The total contract value for the line item.', examples: [null] }),
    ),
    termInMonths: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The term length for the line item in months.',
        examples: [null],
      }),
    ),
    tierAmount: Type.Optional(
      Type.Number({
        description: 'The tiered amount applicable to the line item.',
        examples: [null],
      }),
    ),
    totalDiscount: Type.Optional(
      Type.Number({
        description: 'The total discount amount applied to the line item.',
        examples: [null],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the line item was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    variantId: Type.Optional(
      Type.String({
        description: 'The identifier for the product variant associated with the line item.',
        examples: [null],
      }),
    ),
  },
  { ref: 'LineItem', examples: [null] },
)

export type LineItem = Static<typeof LineItemSchema>

export const TaxResponseSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether this tax entry is archived. A boolean value.',
        examples: [null],
      }),
    ),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this tax entry was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this tax entry was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique identifier for this tax entry.', examples: [null] }),
    label: Type.Optional(
      Type.String({ description: 'A descriptive label for this tax entry.', examples: [null] }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this tax entry was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    value: Type.Optional(
      Type.Number({ description: 'The numerical value of the tax.', examples: [null] }),
    ),
    valueType: Type.Optional(
      Type.Union([Type.Literal('FIXED'), Type.Literal('PERCENT')], {
        description: "The type of value for the tax, which can be either 'FIXED' or 'PERCENT'.",
        examples: [null],
      }),
    ),
  },
  { ref: 'TaxResponse', examples: [null] },
)

export type TaxResponse = Static<typeof TaxResponseSchema>

export const PaymentLinkResponseSchema = Type.Object(
  {
    acceptedPaymentMethods: Type.Array(
      Type.Union(
        [
          Type.Literal('CREDIT_OR_DEBIT_CARD'),
          Type.Literal('ACH'),
          Type.Literal('SEPA'),
          Type.Literal('BACS'),
          Type.Literal('PADS'),
          Type.Literal('AFFIRM'),
          Type.Literal('KLARNA'),
        ],
        { examples: [null] },
      ),
      {
        description:
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        examples: [null],
      },
    ),
    additionalFormFields: Type.Array(PaymentLinkFormFieldSchema, {
      description: 'An array of additional form fields included in the payment link.',
      examples: [null],
    }),
    archived: Type.Boolean({
      description: 'A boolean indicating whether the payment link is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the payment link was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    automatedSalesTaxEnabled: Type.Boolean({
      description:
        'A boolean indicating whether automated sales tax is enabled for the payment link.',
      examples: [null],
    }),
    businessUnitId: Type.Optional(
      Type.String({
        description:
          'The business unit ID associated with the payment link, represented as a string.',
        examples: [null],
      }),
    ),
    checkoutFeeIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of checkout fee IDs associated with the payment link.',
      examples: [null],
    }),
    collectFullBillingAddress: Type.Boolean({
      description:
        'A boolean indicating whether to collect the full billing address during checkout.',
      examples: [null],
    }),
    collectShippingAddress: Type.Boolean({
      description: 'A boolean indicating whether to collect the shipping address during checkout.',
      examples: [null],
    }),
    completedPurchaseCount: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of completed purchases made through this payment link.',
      examples: [null],
    }),
    createContractOnPurchase: Type.Boolean({
      description: 'A boolean indicating whether a contract should be created upon purchase.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the payment link was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    currencyCode: Type.String({
      description: 'The currency code for the payment link, represented as a string.',
      examples: [null],
    }),
    dealConfigurations: Type.Optional(DealConfigurationsSchema),
    descriptionHtml: Type.Optional(
      Type.String({
        description: 'The HTML description of the payment link, represented as a string.',
        examples: [null],
      }),
    ),
    discountCodeEnabled: Type.Boolean({
      description: 'A boolean indicating whether discount codes are enabled for the payment link.',
      examples: [null],
    }),
    discounts: Type.Array(DiscountResponseSchema, {
      description: 'An array of discount objects associated with the payment link.',
      examples: [null],
    }),
    domainId: Type.Optional(
      Type.String({
        description: 'The domain ID associated with the payment link, represented as a string.',
        examples: [null],
      }),
    ),
    expirationSettings: Type.Optional(ExpirationSettingsSchema),
    fees: Type.Array(FeeResponseSchema, {
      description: 'An array of fee objects associated with the payment link.',
      examples: [null],
    }),
    formGuid: Type.String({
      description: 'The form GUID associated with the payment link, represented as a string.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the payment link, represented as a string.',
      examples: [null],
    }),
    includeEmailInSuccessRedirect: Type.Boolean({
      description: 'A boolean indicating whether to include the email in the success redirect URL.',
      examples: [null],
    }),
    isOneTimeUseEnabled: Type.Boolean({
      description: 'A boolean indicating whether the payment link is enabled for one-time use.',
      examples: [null],
    }),
    lineItems: Type.Array(LineItemSchema, {
      description: 'An array of line items associated with the payment link.',
      examples: [null],
    }),
    paymentLinkName: Type.String({
      description: 'The name of the payment link, represented as a string.',
      examples: [null],
    }),
    paymentLinkUrl: Type.String({
      description: 'The URL of the payment link, represented as a string.',
      examples: [null],
    }),
    state: Type.Union([Type.Literal('OFF'), Type.Literal('ON')], {
      description:
        "The current state of the payment link, represented as a string. Valid values include 'ON' and 'OFF'.",
      examples: [null],
    }),
    storePaymentMethodAtCheckout: Type.Boolean({
      description: 'A boolean indicating whether to store the payment method at checkout.',
      examples: [null],
    }),
    successUrl: Type.Optional(
      Type.String({
        description: 'The URL to redirect to upon successful payment, represented as a string.',
        examples: [null],
      }),
    ),
    taxes: Type.Array(TaxResponseSchema, {
      description: 'An array of tax objects associated with the payment link.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the payment link was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PaymentLinkResponse', examples: [null] },
)

export type PaymentLinkResponse = Static<typeof PaymentLinkResponseSchema>

export const CollectionResponsePaymentLinkResponseForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PaymentLinkResponseSchema, {
      description:
        'An array of PaymentLinkResponse objects, each representing a payment link with its associated details.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePaymentLinkResponseForwardPaging', examples: [null] },
)

export type CollectionResponsePaymentLinkResponseForwardPaging = Static<
  typeof CollectionResponsePaymentLinkResponseForwardPagingSchema
>

export const DiscountRequestSchema = Type.Object(
  {
    label: Type.String({
      description: 'A descriptive label for the discount. This is a string.',
      examples: [null],
    }),
    value: Type.Number({
      description: 'The numerical value of the discount to be applied. This is a number.',
      examples: [null],
    }),
    valueType: Type.Union([Type.Literal('FIXED'), Type.Literal('PERCENT')], {
      description: "The type of discount value, which can either be 'FIXED' or 'PERCENT'.",
      examples: [null],
    }),
  },
  { ref: 'DiscountRequest', examples: [null] },
)

export type DiscountRequest = Static<typeof DiscountRequestSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const FeeRequestSchema = Type.Object(
  {
    label: Type.String({
      description: 'A descriptive label for the fee, represented as a string.',
      examples: [null],
    }),
    value: Type.Number({
      description:
        'The numerical value of the fee. This is a number representing either a fixed amount or a percentage, depending on the valueType.',
      examples: [null],
    }),
    valueType: Type.Union([Type.Literal('FIXED'), Type.Literal('PERCENT')], {
      description:
        "The type of the fee value, indicating whether it is a fixed amount or a percentage. Valid values include 'FIXED' and 'PERCENT'.",
      examples: [null],
    }),
  },
  { ref: 'FeeRequest', examples: [null] },
)

export type FeeRequest = Static<typeof FeeRequestSchema>

export const PriceUpdateEntrySchema = Type.Object(
  {
    currencyCode: Type.String({
      description: 'The currency code in which the price is specified, represented as a string.',
      examples: [null],
    }),
    maxQuantity: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum quantity for which this price is applicable, represented as a string.',
        examples: [null],
      }),
    ),
    price: Type.Optional(
      Type.Number({
        description:
          'An object representing the price details. The specific structure of this object is not detailed in the specification.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PriceUpdateEntry', examples: [null] },
)

export type PriceUpdateEntry = Static<typeof PriceUpdateEntrySchema>

export const PricingFullUpdateRequestSchema = Type.Object(
  {
    prices: Type.Array(PriceUpdateEntrySchema, {
      description:
        'An array of PriceUpdateEntry objects, each specifying the price details such as currency code and price amount for different quantities.',
      examples: [null],
    }),
    pricingModel: Type.Union(
      [
        Type.Literal('FLAT'),
        Type.Literal('GRADUATED'),
        Type.Literal('STAIRSTEP'),
        Type.Literal('VOLUME'),
      ],
      {
        description:
          "The pricing model applied to the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        examples: [null],
      },
    ),
  },
  { ref: 'PricingFullUpdateRequest', examples: [null] },
)

export type PricingFullUpdateRequest = Static<typeof PricingFullUpdateRequestSchema>

export const LineItemCloneCreateRequestSchema = Type.Object(
  {
    allowBuyerSelectedQuantity: Type.Optional(
      Type.Boolean({
        description:
          'An object indicating whether the buyer can select the quantity of the line item.',
        examples: [null],
      }),
    ),
    billingCycleAnchorDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'An object representing the anchor date for the billing cycle of the line item.',
        examples: [null],
      }),
    ),
    billingStartDelayDays: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An object representing the number of days to delay the start of billing for the line item.',
        examples: [null],
      }),
    ),
    billingStartDelayMonths: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'An object representing the number of months to delay the start of billing for the line item.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMax: Type.Optional(
      Type.Number({
        description:
          'An object representing the maximum quantity the buyer can select for the line item.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMin: Type.Optional(
      Type.Number({
        description:
          'An object representing the minimum quantity the buyer can select for the line item.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'An object representing the description of the line item.',
        examples: [null],
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'An object representing the discount applied to the line item.',
        examples: [null],
      }),
    ),
    discountPercentage: Type.Optional(
      Type.Number({
        description: 'An object representing the discount percentage applied to the line item.',
        examples: [null],
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description: 'An object representing an external identifier for the line item.',
        examples: [null],
      }),
    ),
    images: Type.Optional(
      Type.String({
        description: 'An object representing the images associated with the line item.',
        examples: [null],
      }),
    ),
    isEditablePrice: Type.Optional(
      Type.Boolean({
        description: 'An object indicating whether the price of the line item is editable.',
        examples: [null],
      }),
    ),
    isOptional: Type.Optional(
      Type.Boolean({
        description: 'An object indicating whether the line item is optional.',
        examples: [null],
      }),
    ),
    lineItemCurrencyCode: Type.Optional(
      Type.String({
        description: 'An object representing the currency code for the line item.',
        examples: [null],
      }),
    ),
    mode: Type.Optional(
      Type.Literal('CLONE', {
        description:
          "A string indicating the mode of the line item creation, which is 'CLONE' for this component.",
        examples: [null],
        default: 'CLONE',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An object representing the name of the line item.',
        examples: [null],
      }),
    ),
    positionOnQuote: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An object representing the position of the line item on the quote.',
        examples: [null],
      }),
    ),
    priceBookId: Type.Optional(
      Type.String({
        description: 'An object representing the price book ID associated with the line item.',
        examples: [null],
      }),
    ),
    pricing: PricingFullUpdateRequestSchema,
    productType: Type.Optional(
      Type.String({
        description: 'An object representing the type of product for the line item.',
        examples: [null],
      }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description: 'An object representing the quantity of the line item.',
        examples: [null],
      }),
    ),
    recurringBillingEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'An object representing the end date for recurring billing of the line item.',
        examples: [null],
      }),
    ),
    recurringBillingFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNUALLY'),
          Type.Literal('BIWEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('PER_FIVE_YEARS'),
          Type.Literal('PER_FOUR_YEARS'),
          Type.Literal('PER_SIX_MONTHS'),
          Type.Literal('PER_THREE_YEARS'),
          Type.Literal('PER_TWO_YEARS'),
          Type.Literal('QUARTERLY'),
          Type.Literal('WEEKLY'),
        ],
        {
          description:
            'An object representing the frequency of recurring billing for the line item.',
          examples: [null],
        },
      ),
    ),
    recurringBillingPeriod: Type.Optional(
      Type.String({
        description:
          'An object representing the billing period for recurring billing of the line item.',
        examples: [null],
      }),
    ),
    recurringBillingStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description:
          'An object representing the start date for recurring billing of the line item.',
        examples: [null],
      }),
    ),
    richTextDescription: Type.Optional(
      Type.String({
        description: 'An object representing the rich text description of the line item.',
        examples: [null],
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description: 'An object representing the stock keeping unit (SKU) of the line item.',
        examples: [null],
      }),
    ),
    sourceLineItemId: Type.String({
      description: 'A string representing the ID of the source line item being cloned.',
      examples: [null],
    }),
    taxCategory: Type.Optional(
      Type.String({
        description: 'An object representing the tax category of the line item.',
        examples: [null],
      }),
    ),
    taxRateGroupId: Type.Optional(
      Type.String({
        description: 'An object representing the tax rate group ID for the line item.',
        examples: [null],
      }),
    ),
    variantId: Type.Optional(
      Type.String({
        description: 'An object representing the variant ID of the line item.',
        examples: [null],
      }),
    ),
  },
  { ref: 'LineItemCloneCreateRequest', examples: [null] },
)

export type LineItemCloneCreateRequest = Static<typeof LineItemCloneCreateRequestSchema>

export const LineItemCustomCreateRequestSchema = Type.Object(
  {
    allowBuyerSelectedQuantity: Type.Optional(
      Type.Boolean({
        description: 'A boolean specifying if the buyer can select the quantity of the line item.',
        examples: [null],
      }),
    ),
    billingCycleAnchorDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'A string in date format representing the anchor date for the billing cycle.',
        examples: [null],
      }),
    ),
    billingStartDelayDays: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer indicating the number of days to delay the start of billing.',
        examples: [null],
      }),
    ),
    billingStartDelayMonths: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer indicating the number of months to delay the start of billing.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMax: Type.Optional(
      Type.Number({
        description: 'A number indicating the maximum quantity the buyer can select.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMin: Type.Optional(
      Type.Number({
        description: 'A number indicating the minimum quantity the buyer can select.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the line item.',
        examples: [null],
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'A number representing the discount applied to the line item.',
        examples: [null],
      }),
    ),
    discountPercentage: Type.Optional(
      Type.Number({
        description: 'A number indicating the discount percentage applied to the line item.',
        examples: [null],
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description: 'A string representing an external identifier for the line item.',
        examples: [null],
      }),
    ),
    images: Type.Optional(
      Type.String({
        description:
          'A string containing URLs or identifiers for images associated with the line item.',
        examples: [null],
      }),
    ),
    isEditablePrice: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the price of the line item is editable.',
        examples: [null],
      }),
    ),
    isOptional: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the line item is optional.',
        examples: [null],
      }),
    ),
    lineItemCurrencyCode: Type.Optional(
      Type.String({
        description: 'A string representing the currency code for the line item.',
        examples: [null],
      }),
    ),
    mode: Type.Optional(
      Type.Literal('CUSTOM', {
        description: "A string that indicates the mode of the line item, which is set to 'CUSTOM'.",
        examples: [null],
        default: 'CUSTOM',
      }),
    ),
    name: Type.String({
      description: 'A string representing the name of the line item.',
      examples: [null],
    }),
    positionOnQuote: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer indicating the position of the line item on a quote.',
        examples: [null],
      }),
    ),
    priceBookId: Type.Optional(
      Type.String({
        description: 'A string that identifies the price book associated with the line item.',
        examples: [null],
      }),
    ),
    pricing: PricingFullUpdateRequestSchema,
    productId: Type.Optional(
      Type.String({
        description: 'A string that identifies the product associated with the line item.',
        examples: [null],
      }),
    ),
    productType: Type.Optional(
      Type.String({
        description: 'A string indicating the type of product for the line item.',
        examples: [null],
      }),
    ),
    quantity: Type.Number({
      description: 'A number indicating the quantity of the line item.',
      examples: [null],
    }),
    recurringBillingEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'A string in date format indicating the end date of recurring billing.',
        examples: [null],
      }),
    ),
    recurringBillingFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNUALLY'),
          Type.Literal('BIWEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('PER_FIVE_YEARS'),
          Type.Literal('PER_FOUR_YEARS'),
          Type.Literal('PER_SIX_MONTHS'),
          Type.Literal('PER_THREE_YEARS'),
          Type.Literal('PER_TWO_YEARS'),
          Type.Literal('QUARTERLY'),
          Type.Literal('WEEKLY'),
        ],
        {
          description:
            "A string specifying the frequency of recurring billing. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
          examples: [null],
        },
      ),
    ),
    recurringBillingPeriod: Type.Optional(
      Type.String({
        description: 'A string representing the period of recurring billing.',
        examples: [null],
      }),
    ),
    recurringBillingStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'A string in date format indicating the start date of recurring billing.',
        examples: [null],
      }),
    ),
    richTextDescription: Type.Optional(
      Type.String({
        description: 'A string containing a rich text description of the line item.',
        examples: [null],
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description: 'A string representing the stock keeping unit (SKU) of the line item.',
        examples: [null],
      }),
    ),
    taxCategory: Type.Optional(
      Type.String({
        description: 'A string representing the tax category of the line item.',
        examples: [null],
      }),
    ),
    taxRateGroupId: Type.Optional(
      Type.String({
        description: 'The tax rate group ID associated with the line item as a string.',
        examples: [null],
      }),
    ),
    variantId: Type.Optional(
      Type.String({
        description: 'A string representing the variant identifier of the product.',
        examples: [null],
      }),
    ),
  },
  { ref: 'LineItemCustomCreateRequest', examples: [null] },
)

export type LineItemCustomCreateRequest = Static<typeof LineItemCustomCreateRequestSchema>

export const LineItemFromProductCreateRequestSchema = Type.Object(
  {
    allowBuyerSelectedQuantity: Type.Optional(
      Type.Boolean({
        description:
          'An object indicating whether the buyer can select the quantity of the product.',
        examples: [null],
      }),
    ),
    billingCycleAnchorDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'An object representing the anchor date for the billing cycle.',
        examples: [null],
      }),
    ),
    billingStartDelayDays: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An object representing the number of days to delay the start of billing.',
        examples: [null],
      }),
    ),
    billingStartDelayMonths: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An object representing the number of months to delay the start of billing.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMax: Type.Optional(
      Type.Number({
        description: 'An object representing the maximum quantity the buyer can select.',
        examples: [null],
      }),
    ),
    buyerSelectedQuantityMin: Type.Optional(
      Type.Number({
        description: 'An object representing the minimum quantity the buyer can select.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An object representing the description of the product associated with the line item.',
        examples: [null],
      }),
    ),
    discount: Type.Optional(
      Type.Number({
        description: 'An object representing any discount applied to the line item.',
        examples: [null],
      }),
    ),
    discountPercentage: Type.Optional(
      Type.Number({
        description: 'An object representing the percentage discount applied to the line item.',
        examples: [null],
      }),
    ),
    externalId: Type.Optional(
      Type.String({
        description: 'An object representing an external identifier for the line item.',
        examples: [null],
      }),
    ),
    images: Type.Optional(
      Type.String({
        description: 'An object representing images associated with the product.',
        examples: [null],
      }),
    ),
    isEditablePrice: Type.Optional(
      Type.Boolean({
        description: 'An object indicating whether the price of the line item is editable.',
        examples: [null],
      }),
    ),
    isOptional: Type.Optional(
      Type.Boolean({
        description: 'An object indicating whether the line item is optional.',
        examples: [null],
      }),
    ),
    lineItemCurrencyCode: Type.Optional(
      Type.String({
        description: 'An object representing the currency code for the line item.',
        examples: [null],
      }),
    ),
    mode: Type.Optional(
      Type.Literal('FROM_PRODUCT', {
        description:
          "A string indicating the mode of the line item creation. The default and only valid value is 'FROM_PRODUCT'.",
        examples: [null],
        default: 'FROM_PRODUCT',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'An object representing the name of the product associated with the line item.',
        examples: [null],
      }),
    ),
    positionOnQuote: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An object representing the position of the line item on a quote.',
        examples: [null],
      }),
    ),
    priceBookId: Type.Optional(
      Type.String({
        description: 'An object representing the ID of the price book associated with the product.',
        examples: [null],
      }),
    ),
    pricing: PricingFullUpdateRequestSchema,
    productId: Type.String({
      description: 'A string representing the unique identifier of the product.',
      examples: [null],
    }),
    productType: Type.Optional(
      Type.String({ description: 'An object representing the type of product.', examples: [null] }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description:
          'An object representing the quantity of the product to be included in the line item.',
        examples: [null],
      }),
    ),
    recurringBillingEndDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'An object representing the end date of the recurring billing cycle.',
        examples: [null],
      }),
    ),
    recurringBillingFrequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('ANNUALLY'),
          Type.Literal('BIWEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('PER_FIVE_YEARS'),
          Type.Literal('PER_FOUR_YEARS'),
          Type.Literal('PER_SIX_MONTHS'),
          Type.Literal('PER_THREE_YEARS'),
          Type.Literal('PER_TWO_YEARS'),
          Type.Literal('QUARTERLY'),
          Type.Literal('WEEKLY'),
        ],
        {
          description:
            'An object representing the frequency of recurring billing for the line item.',
          examples: [null],
        },
      ),
    ),
    recurringBillingPeriod: Type.Optional(
      Type.String({
        description: 'An object representing the period of the recurring billing cycle.',
        examples: [null],
      }),
    ),
    recurringBillingStartDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'An object representing the start date of the recurring billing cycle.',
        examples: [null],
      }),
    ),
    richTextDescription: Type.Optional(
      Type.String({
        description:
          'An object representing a rich text description of the product associated with the line item.',
        examples: [null],
      }),
    ),
    sku: Type.Optional(
      Type.String({
        description: 'An object representing the stock keeping unit (SKU) of the product.',
        examples: [null],
      }),
    ),
    taxCategory: Type.Optional(
      Type.String({
        description: 'An object representing the tax category of the product.',
        examples: [null],
      }),
    ),
    taxRateGroupId: Type.Optional(
      Type.String({
        description: 'An object representing the tax rate group ID for the product.',
        examples: [null],
      }),
    ),
    variantId: Type.Optional(
      Type.String({
        description: 'An object representing the variant ID of the product.',
        examples: [null],
      }),
    ),
  },
  { ref: 'LineItemFromProductCreateRequest', examples: [null] },
)

export type LineItemFromProductCreateRequest = Static<typeof LineItemFromProductCreateRequestSchema>

export const TaxRequestSchema = Type.Object(
  {
    label: Type.String({
      description:
        'A string that provides a label or description for the tax, used for identification or display purposes.',
      examples: [null],
    }),
    value: Type.Number({
      description:
        'The numeric value of the tax. It represents the amount or percentage, depending on the valueType.',
      examples: [null],
    }),
    valueType: Type.Union([Type.Literal('FIXED'), Type.Literal('PERCENT')], {
      description:
        "A string indicating the type of tax value. Valid values are 'FIXED' for a fixed amount and 'PERCENT' for a percentage-based tax.",
      examples: [null],
    }),
  },
  { ref: 'TaxRequest', examples: [null] },
)

export type TaxRequest = Static<typeof TaxRequestSchema>

export const PaymentLinkCreateRequestSchema = Type.Object(
  {
    acceptedPaymentMethods: Type.Array(
      Type.Union(
        [
          Type.Literal('CREDIT_OR_DEBIT_CARD'),
          Type.Literal('ACH'),
          Type.Literal('SEPA'),
          Type.Literal('BACS'),
          Type.Literal('PADS'),
          Type.Literal('AFFIRM'),
          Type.Literal('KLARNA'),
        ],
        { examples: [null] },
      ),
      {
        description:
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        examples: [null],
      },
    ),
    additionalFormFields: Type.Array(PaymentLinkFormFieldSchema, {
      description:
        'An array of PaymentLinkFormField objects representing additional form fields to be included in the payment link.',
      examples: [null],
    }),
    automatedSalesTaxEnabled: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether automated sales tax is enabled.',
        examples: [null],
      }),
    ),
    businessUnitId: Type.Optional(
      Type.String({
        description: 'A string representing the business unit ID associated with the payment link.',
        examples: [null],
      }),
    ),
    collectFullBillingAddress: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
        examples: [null],
      }),
    ),
    collectShippingAddress: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether the shipping address should be collected during checkout.',
        examples: [null],
      }),
    ),
    createContractOnPurchase: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether to create a contract upon purchase.',
        examples: [null],
      }),
    ),
    currencyCode: Type.String({
      description: 'The currency code for the payment, represented as a string.',
      examples: [null],
    }),
    dealConfigurations: Type.Optional(DealConfigurationsSchema),
    descriptionHtml: Type.Optional(
      Type.String({
        description: 'A string containing the HTML description of the payment link.',
        examples: [null],
      }),
    ),
    discount: Type.Optional(DiscountRequestSchema),
    discountCodeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
        examples: [null],
      }),
    ),
    discountObjectId: Type.Optional(
      Type.String({
        description:
          'A string representing the object ID of a discount associated with the payment link.',
        examples: [null],
      }),
    ),
    domainId: Type.Optional(
      Type.String({
        description: 'The domain ID associated with the payment link, represented as a string.',
        examples: [null],
      }),
    ),
    enableDefaultCheckoutFees: Type.Boolean({
      description: 'A boolean indicating whether default checkout fees are enabled.',
      examples: [null],
    }),
    expirationSettings: Type.Optional(ExpirationSettingsSchema),
    feeObjectIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of fee objects associated with the payment link.',
      examples: [null],
    }),
    fees: Type.Array(FeeRequestSchema, {
      description:
        'An array of FeeRequest objects, representing the fees to be applied to the payment link.',
      examples: [null],
    }),
    includeEmailInSuccessRedirect: Type.Boolean({
      description: 'A boolean indicating whether to include the email in the success redirect URL.',
      examples: [null],
    }),
    isOneTimeUseEnabled: Type.Boolean({
      description: 'A boolean indicating whether the payment link is enabled for one-time use.',
      examples: [null],
    }),
    lineItemObjectIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of line item object IDs associated with the payment link, each represented as a string.',
      examples: [null],
    }),
    lineItems: Type.Array(
      Type.Union(
        [
          LineItemCustomCreateRequestSchema,
          LineItemFromProductCreateRequestSchema,
          LineItemCloneCreateRequestSchema,
        ],
        { examples: [null] },
      ),
      {
        description:
          'An array of line items, which can be custom, from a product, or cloned, as defined by their respective schemas.',
        examples: [null],
      },
    ),
    paymentLinkName: Type.String({
      description: 'The name of the payment link. It is a string value.',
      examples: [null],
    }),
    state: Type.Union([Type.Literal('OFF'), Type.Literal('ON')], {
      description:
        "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
      examples: [null],
    }),
    storePaymentMethodAtCheckout: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether to store the payment method at checkout.',
        examples: [null],
      }),
    ),
    successUrl: Type.Optional(
      Type.String({
        description: 'A string that defines the URL to redirect to upon successful payment.',
        examples: [null],
      }),
    ),
    taxObjectIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of string IDs representing tax objects associated with the payment link.',
      examples: [null],
    }),
    taxes: Type.Array(TaxRequestSchema, {
      description:
        'An array of TaxRequest objects, each representing a tax associated with the payment link.',
      examples: [null],
    }),
  },
  { ref: 'PaymentLinkCreateRequest', examples: [null] },
)

export type PaymentLinkCreateRequest = Static<typeof PaymentLinkCreateRequestSchema>

export const PaymentLinkUpdateRequestSchema = Type.Object(
  {
    acceptedPaymentMethods: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('CREDIT_OR_DEBIT_CARD'),
            Type.Literal('ACH'),
            Type.Literal('SEPA'),
            Type.Literal('BACS'),
            Type.Literal('PADS'),
            Type.Literal('AFFIRM'),
            Type.Literal('KLARNA'),
          ],
          { examples: [null] },
        ),
        {
          description:
            "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
          examples: [null],
        },
      ),
    ),
    additionalFormFields: Type.Optional(
      Type.Array(PaymentLinkFormFieldSchema, {
        description:
          'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
        examples: [null],
      }),
    ),
    automatedSalesTaxEnabled: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether automated sales tax is enabled.',
        examples: [null],
      }),
    ),
    businessUnitId: Type.Optional(
      Type.String({
        description:
          'An object representing the business unit ID associated with the payment link.',
        examples: [null],
      }),
    ),
    collectFullBillingAddress: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
        examples: [null],
      }),
    ),
    collectShippingAddress: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether to collect the shipping address during checkout.',
        examples: [null],
      }),
    ),
    createContractOnPurchase: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether a contract should be created upon purchase.',
        examples: [null],
      }),
    ),
    currencyCode: Type.Optional(
      Type.String({
        description: 'The currency code for the payment link, represented as a string.',
        examples: [null],
      }),
    ),
    dealConfigurations: DealConfigurationsSchema,
    descriptionHtml: Type.Optional(
      Type.String({
        description: 'An object containing the HTML description of the payment link.',
        examples: [null],
      }),
    ),
    discount: Type.Optional(DiscountRequestSchema),
    discountCodeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
        examples: [null],
      }),
    ),
    discountObjectId: Type.Optional(
      Type.String({
        description:
          'An object representing the discount object ID associated with the payment link.',
        examples: [null],
      }),
    ),
    domainId: Type.Optional(
      Type.String({
        description: 'An object representing the domain ID associated with the payment link.',
        examples: [null],
      }),
    ),
    enableDefaultCheckoutFees: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether default checkout fees are enabled.',
        examples: [null],
      }),
    ),
    expirationSettings: ExpirationSettingsSchema,
    feeObjectIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of fee objects associated with the payment link.',
        examples: [null],
      }),
    ),
    fees: Type.Optional(
      Type.Array(FeeRequestSchema, {
        description:
          'An array of FeeRequest objects representing the fees associated with the payment link.',
        examples: [null],
      }),
    ),
    includeEmailInSuccessRedirect: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether to include the email in the success redirect.',
        examples: [null],
      }),
    ),
    isOneTimeUseEnabled: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the payment link is enabled for one-time use.',
        examples: [null],
      }),
    ),
    lineItemObjectIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of line item objects associated with the payment link.',
        examples: [null],
      }),
    ),
    lineItems: Type.Optional(
      Type.Array(
        Type.Union(
          [
            LineItemCustomCreateRequestSchema,
            LineItemFromProductCreateRequestSchema,
            LineItemCloneCreateRequestSchema,
          ],
          { examples: [null] },
        ),
        {
          description:
            'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
          examples: [null],
        },
      ),
    ),
    paymentLinkName: Type.Optional(
      Type.String({
        description: 'The name of the payment link, represented as a string.',
        examples: [null],
      }),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('OFF'), Type.Literal('ON')], {
        description:
          "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
        examples: [null],
      }),
    ),
    storePaymentMethodAtCheckout: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether the payment method should be stored at checkout.',
        examples: [null],
      }),
    ),
    successUrl: Type.Optional(
      Type.String({
        description:
          'An object representing the success URL where the user is redirected after a successful transaction.',
        examples: [null],
      }),
    ),
    taxObjectIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of tax objects associated with the payment link.',
        examples: [null],
      }),
    ),
    taxes: Type.Optional(
      Type.Array(TaxRequestSchema, {
        description:
          'An array of TaxRequest objects representing the taxes associated with the payment link.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PaymentLinkUpdateRequest', examples: [null] },
)

export type PaymentLinkUpdateRequest = Static<typeof PaymentLinkUpdateRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'commerce.payment_links.delete': '',
        'commerce.payment_links.read': '',
        'commerce.payment_links.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'commerce.payment_links.delete': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'commerce.payment_links.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'commerce.payment_links.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
