import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token that indicates the position after the last item in the current page, used to fetch the next page of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const FormFieldOptionSchema = type({
  'description?': type('string').describe(
    'A string providing additional information or context about the form field option.',
  ),
  label: type('string').describe(
    'A string representing the display name of the form field option.',
  ),
  value: type('string').describe(
    'A string representing the underlying value associated with the form field option.',
  ),
})

export type FormFieldOption = typeof FormFieldOptionSchema.infer

export const PaymentLinkFormFieldSchema = type({
  'description?': type('string').describe(
    'A description of the form field, providing additional context or instructions, represented as a string.',
  ),
  isRequired: type('boolean').describe(
    'A boolean indicating whether this form field is required to be filled out.',
  ),
  label: type('string').describe(
    'The label for the form field, which is displayed to users, represented as a string.',
  ),
  objectType: type("'COMPANY' | 'CONTACT'").describe(
    "The type of object this form field is associated with, represented as a string. Valid values include 'CONTACT' and 'COMPANY'.",
  ),
  options: type(FormFieldOptionSchema)
    .array()
    .describe(
      'An array of options available for this form field, each represented as a FormFieldOption object.',
    ),
  propertyName: type('string').describe(
    'The name of the property associated with this form field, represented as a string.',
  ),
})

export type PaymentLinkFormField = typeof PaymentLinkFormFieldSchema.infer

export const DealConfigurationsSchema = type({
  createNewDealOnPurchase: type('boolean').describe(
    'A boolean indicating whether a new deal should be created in HubSpot upon a purchase. Required field.',
  ),
  'pipelineStageId?': type('string').describe(
    'The identifier for the pipeline stage where the new deal will be placed. This is a string value.',
  ),
})

export type DealConfigurations = typeof DealConfigurationsSchema.infer

export const DiscountResponseSchema = type({
  'archived?': type('boolean').describe(
    'Indicates whether this discount has been archived. A boolean value.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this discount was archived, in ISO 8601 format.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this discount was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this discount.'),
  'label?': type('string').describe('A descriptive label for the discount.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this discount was last updated, in ISO 8601 format.'),
  'value?': type('number').describe('The numerical value of the discount.'),
  'valueType?': type("'FIXED' | 'PERCENT'").describe(
    "The type of discount value, which can be either 'FIXED' or 'PERCENT'.",
  ),
})

export type DiscountResponse = typeof DiscountResponseSchema.infer

export const ExpirationSettingsSchema = type({
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payment link will expire, in ISO 8601 format.'),
  'maxPurchases?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of purchases allowed for this payment link. It is an integer value.',
  ),
})

export type ExpirationSettings = typeof ExpirationSettingsSchema.infer

export const FeeResponseSchema = type({
  'archived?': type('boolean').describe(
    'Indicates whether this fee has been archived. A boolean value.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this fee was archived, in ISO 8601 format.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this fee was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this fee.'),
  'label?': type('string').describe('A descriptive label for the fee.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this fee was last updated, in ISO 8601 format.'),
  'value?': type('number').describe(
    'The monetary value of the fee. A number representing the fee amount.',
  ),
  'valueType?': type("'FIXED' | 'PERCENT'").describe(
    "The type of value for the fee, which can be either 'FIXED' or 'PERCENT'.",
  ),
})

export type FeeResponse = typeof FeeResponseSchema.infer

export const PriceEntrySchema = type({
  currencyCode: type('string').describe(
    'The currency code for the price, represented as a string.',
  ),
  'maxQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum quantity for which this price is applicable, represented as a string.',
  ),
  price: type('number').describe('The price of the item, represented as a number.'),
})

export type PriceEntry = typeof PriceEntrySchema.infer

export const PricingSchema = type({
  prices: type(PriceEntrySchema)
    .array()
    .describe(
      'An array of price entries, each detailing a specific price point within the pricing model.',
    ),
  pricingModel: type("'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME'").describe(
    "The type of pricing model applied. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
  ),
})

export type Pricing = typeof PricingSchema.infer

export const LineItemSchema = type({
  'acv?': type('number').describe('The annual contract value for the line item.'),
  'allowBuyerSelectedQuantity?': type('boolean').describe(
    'Indicates whether the buyer can select the quantity of the line item.',
  ),
  'amount?': type('number').describe(
    'The total amount for the line item, calculated as price multiplied by quantity.',
  ),
  'archived?': type('boolean').describe('Indicates whether the line item is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the line item was archived, in ISO 8601 format.'),
  'arr?': type('number').describe('The annual recurring revenue for the line item.'),
  'billingCycleAnchorDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The anchor date for the billing cycle, in ISO 8601 date format.'),
  'billingPeriodEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date of the billing period, in ISO 8601 date format.'),
  'billingPeriodStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date of the billing period, in ISO 8601 date format.'),
  'billingStartDelayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of days to delay the start of billing.'),
  'billingStartDelayMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of months to delay the start of billing.'),
  'billingStartDelayType?': type(
    "'HS_BILLING_START_DELAY_DAYS' | 'HS_BILLING_START_DELAY_MONTHS' | 'HS_RECURRING_BILLING_START_DATE'",
  ).describe(
    "The type of delay for the start of billing. Valid values include 'HS_BILLING_START_DELAY_DAYS', 'HS_BILLING_START_DELAY_MONTHS', and 'HS_RECURRING_BILLING_START_DATE'.",
  ),
  'buyerSelectedQuantityMax?': type('number').describe(
    'The maximum quantity the buyer can select for the line item.',
  ),
  'buyerSelectedQuantityMin?': type('number').describe(
    'The minimum quantity the buyer can select for the line item.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the line item was created, in ISO 8601 format.'),
  'description?': type('string').describe('A text description of the line item.'),
  'discount?': type('number').describe('The discount applied to the line item.'),
  'discountPercentage?': type('number').describe(
    'The percentage discount applied to the line item.',
  ),
  'effectiveUnitPrice?': type('number').describe('The effective price per unit after discounts.'),
  'externalId?': type('string').describe(
    'An external identifier for the line item, used for integration purposes.',
  ),
  id: type('string').describe('The unique identifier for the line item.'),
  'images?': type('string').describe(
    'A URL or identifier for images associated with the line item.',
  ),
  'isEditablePrice?': type('boolean').describe(
    'Indicates whether the price of the line item is editable.',
  ),
  'isOptional?': type('boolean').describe('Indicates whether the line item is optional.'),
  'isParent?': type('boolean').describe('Indicates whether this line item is a parent line item.'),
  'lineItemCurrencyCode?': type('string').describe(
    'The currency code for the line item, following ISO 4217 format.',
  ),
  'mrr?': type('number').describe('The monthly recurring revenue for the line item.'),
  name: type('string').describe('The name of the line item.'),
  'parentLineItemId?': type('string').describe('The unique identifier for the parent line item.'),
  'positionOnQuote?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The position of the line item on a quote, represented as an integer.',
  ),
  'postTaxAmount?': type('number').describe('The amount after taxes are applied.'),
  'preDiscountAmount?': type('number').describe('The amount before any discounts are applied.'),
  'price?': type('number').describe('The price of a single unit of the line item.'),
  'priceBookId?': type('string').describe(
    'The identifier for the price book associated with the line item.',
  ),
  pricing: PricingSchema,
  'pricingModel?': type("'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME'").describe(
    "The pricing model used for the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
  ),
  'productId?': type('string').describe(
    'The identifier for the product associated with the line item.',
  ),
  'productType?': type('string').describe('The type of product for the line item.'),
  quantity: type('number').describe('The quantity of the line item, represented as a number.'),
  'rampKey?': type('string').describe(
    'A key used to identify the ramp schedule for the line item.',
  ),
  'recurringBillingDayOfMonth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The day of the month when recurring billing occurs.'),
  'recurringBillingEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The end date for recurring billing, in ISO 8601 date format.'),
  'recurringBillingFrequency?': type(
    "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
  ).describe(
    "The frequency of recurring billing for the line item. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
  ),
  'recurringBillingNumberOfPayments?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of payments for the recurring billing cycle.'),
  'recurringBillingPeriod?': type('string').describe('The period for recurring billing.'),
  'recurringBillingStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The start date for recurring billing, in ISO 8601 date format.'),
  'recurringBillingTerms?': type("'AUTOMATICALLY_RENEW' | 'FIXED'").describe(
    "The terms of recurring billing. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
  ),
  'richTextDescription?': type('string').describe(
    'A rich text formatted description of the line item.',
  ),
  'sku?': type('string').describe('The stock keeping unit (SKU) identifier for the line item.'),
  'tax?': type('number').describe('The tax amount applied to the line item.'),
  'taxAmount?': type('number').describe('The total tax amount for this line item.'),
  'taxCategory?': type('string').describe('The tax category applicable to this line item.'),
  'taxRateGroupId?': type('string').describe('The unique identifier for the tax rate group.'),
  'tcv?': type('number').describe('The total contract value for the line item.'),
  'termInMonths?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The term length for the line item in months.',
  ),
  'tierAmount?': type('number').describe('The tiered amount applicable to the line item.'),
  'totalDiscount?': type('number').describe('The total discount amount applied to the line item.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the line item was last updated, in ISO 8601 format.'),
  'variantId?': type('string').describe(
    'The identifier for the product variant associated with the line item.',
  ),
})

export type LineItem = typeof LineItemSchema.infer

export const TaxResponseSchema = type({
  'archived?': type('boolean').describe(
    'Indicates whether this tax entry is archived. A boolean value.',
  ),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this tax entry was archived, in ISO 8601 format.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this tax entry was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for this tax entry.'),
  'label?': type('string').describe('A descriptive label for this tax entry.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this tax entry was last updated, in ISO 8601 format.'),
  'value?': type('number').describe('The numerical value of the tax.'),
  'valueType?': type("'FIXED' | 'PERCENT'").describe(
    "The type of value for the tax, which can be either 'FIXED' or 'PERCENT'.",
  ),
})

export type TaxResponse = typeof TaxResponseSchema.infer

export const PaymentLinkResponseSchema = type({
  acceptedPaymentMethods: type(
    "'CREDIT_OR_DEBIT_CARD' | 'ACH' | 'SEPA' | 'BACS' | 'PADS' | 'AFFIRM' | 'KLARNA'",
  )
    .array()
    .describe(
      "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
    ),
  additionalFormFields: type(PaymentLinkFormFieldSchema)
    .array()
    .describe('An array of additional form fields included in the payment link.'),
  archived: type('boolean').describe('A boolean indicating whether the payment link is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payment link was archived, in ISO 8601 format.'),
  automatedSalesTaxEnabled: type('boolean').describe(
    'A boolean indicating whether automated sales tax is enabled for the payment link.',
  ),
  'businessUnitId?': type('string').describe(
    'The business unit ID associated with the payment link, represented as a string.',
  ),
  checkoutFeeIds: type('string[]').describe(
    'An array of checkout fee IDs associated with the payment link.',
  ),
  collectFullBillingAddress: type('boolean').describe(
    'A boolean indicating whether to collect the full billing address during checkout.',
  ),
  collectShippingAddress: type('boolean').describe(
    'A boolean indicating whether to collect the shipping address during checkout.',
  ),
  completedPurchaseCount: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of completed purchases made through this payment link.'),
  createContractOnPurchase: type('boolean').describe(
    'A boolean indicating whether a contract should be created upon purchase.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payment link was created, in ISO 8601 format.'),
  currencyCode: type('string').describe(
    'The currency code for the payment link, represented as a string.',
  ),
  'dealConfigurations?': DealConfigurationsSchema,
  'descriptionHtml?': type('string').describe(
    'The HTML description of the payment link, represented as a string.',
  ),
  discountCodeEnabled: type('boolean').describe(
    'A boolean indicating whether discount codes are enabled for the payment link.',
  ),
  discounts: type(DiscountResponseSchema)
    .array()
    .describe('An array of discount objects associated with the payment link.'),
  'domainId?': type('string').describe(
    'The domain ID associated with the payment link, represented as a string.',
  ),
  'expirationSettings?': ExpirationSettingsSchema,
  fees: type(FeeResponseSchema)
    .array()
    .describe('An array of fee objects associated with the payment link.'),
  formGuid: type('string').describe(
    'The form GUID associated with the payment link, represented as a string.',
  ),
  id: type('string').describe(
    'The unique identifier for the payment link, represented as a string.',
  ),
  includeEmailInSuccessRedirect: type('boolean').describe(
    'A boolean indicating whether to include the email in the success redirect URL.',
  ),
  isOneTimeUseEnabled: type('boolean').describe(
    'A boolean indicating whether the payment link is enabled for one-time use.',
  ),
  lineItems: type(LineItemSchema)
    .array()
    .describe('An array of line items associated with the payment link.'),
  paymentLinkName: type('string').describe(
    'The name of the payment link, represented as a string.',
  ),
  paymentLinkUrl: type('string').describe('The URL of the payment link, represented as a string.'),
  state: type("'OFF' | 'ON'").describe(
    "The current state of the payment link, represented as a string. Valid values include 'ON' and 'OFF'.",
  ),
  storePaymentMethodAtCheckout: type('boolean').describe(
    'A boolean indicating whether to store the payment method at checkout.',
  ),
  'successUrl?': type('string').describe(
    'The URL to redirect to upon successful payment, represented as a string.',
  ),
  taxes: type(TaxResponseSchema)
    .array()
    .describe('An array of tax objects associated with the payment link.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the payment link was last updated, in ISO 8601 format.'),
})

export type PaymentLinkResponse = typeof PaymentLinkResponseSchema.infer

export const CollectionResponsePaymentLinkResponseForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PaymentLinkResponseSchema)
    .array()
    .describe(
      'An array of PaymentLinkResponse objects, each representing a payment link with its associated details.',
    ),
})

export type CollectionResponsePaymentLinkResponseForwardPaging =
  typeof CollectionResponsePaymentLinkResponseForwardPagingSchema.infer

export const DiscountRequestSchema = type({
  label: type('string').describe('A descriptive label for the discount. This is a string.'),
  value: type('number').describe(
    'The numerical value of the discount to be applied. This is a number.',
  ),
  valueType: type("'FIXED' | 'PERCENT'").describe(
    "The type of discount value, which can either be 'FIXED' or 'PERCENT'.",
  ),
})

export type DiscountRequest = typeof DiscountRequestSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const FeeRequestSchema = type({
  label: type('string').describe('A descriptive label for the fee, represented as a string.'),
  value: type('number').describe(
    'The numerical value of the fee. This is a number representing either a fixed amount or a percentage, depending on the valueType.',
  ),
  valueType: type("'FIXED' | 'PERCENT'").describe(
    "The type of the fee value, indicating whether it is a fixed amount or a percentage. Valid values include 'FIXED' and 'PERCENT'.",
  ),
})

export type FeeRequest = typeof FeeRequestSchema.infer

export const PriceUpdateEntrySchema = type({
  currencyCode: type('string').describe(
    'The currency code in which the price is specified, represented as a string.',
  ),
  'maxQuantity?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum quantity for which this price is applicable, represented as a string.',
  ),
  'price?': type('number').describe(
    'An object representing the price details. The specific structure of this object is not detailed in the specification.',
  ),
})

export type PriceUpdateEntry = typeof PriceUpdateEntrySchema.infer

export const PricingFullUpdateRequestSchema = type({
  prices: type(PriceUpdateEntrySchema)
    .array()
    .describe(
      'An array of PriceUpdateEntry objects, each specifying the price details such as currency code and price amount for different quantities.',
    ),
  pricingModel: type("'FLAT' | 'GRADUATED' | 'STAIRSTEP' | 'VOLUME'").describe(
    "The pricing model applied to the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
  ),
})

export type PricingFullUpdateRequest = typeof PricingFullUpdateRequestSchema.infer

export const LineItemCloneCreateRequestSchema = type({
  'allowBuyerSelectedQuantity?': type('boolean').describe(
    'An object indicating whether the buyer can select the quantity of the line item.',
  ),
  'billingCycleAnchorDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An object representing the anchor date for the billing cycle of the line item.'),
  'billingStartDelayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An object representing the number of days to delay the start of billing for the line item.',
  ),
  'billingStartDelayMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'An object representing the number of months to delay the start of billing for the line item.',
  ),
  'buyerSelectedQuantityMax?': type('number').describe(
    'An object representing the maximum quantity the buyer can select for the line item.',
  ),
  'buyerSelectedQuantityMin?': type('number').describe(
    'An object representing the minimum quantity the buyer can select for the line item.',
  ),
  'description?': type('string').describe(
    'An object representing the description of the line item.',
  ),
  'discount?': type('number').describe(
    'An object representing the discount applied to the line item.',
  ),
  'discountPercentage?': type('number').describe(
    'An object representing the discount percentage applied to the line item.',
  ),
  'externalId?': type('string').describe(
    'An object representing an external identifier for the line item.',
  ),
  'images?': type('string').describe(
    'An object representing the images associated with the line item.',
  ),
  'isEditablePrice?': type('boolean').describe(
    'An object indicating whether the price of the line item is editable.',
  ),
  'isOptional?': type('boolean').describe(
    'An object indicating whether the line item is optional.',
  ),
  'lineItemCurrencyCode?': type('string').describe(
    'An object representing the currency code for the line item.',
  ),
  mode: type("'CLONE'").describe(
    "A string indicating the mode of the line item creation, which is 'CLONE' for this component.",
  ),
  'name?': type('string').describe('An object representing the name of the line item.'),
  'positionOnQuote?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An object representing the position of the line item on the quote.',
  ),
  'priceBookId?': type('string').describe(
    'An object representing the price book ID associated with the line item.',
  ),
  pricing: PricingFullUpdateRequestSchema,
  'productType?': type('string').describe(
    'An object representing the type of product for the line item.',
  ),
  'quantity?': type('number').describe('An object representing the quantity of the line item.'),
  'recurringBillingEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An object representing the end date for recurring billing of the line item.'),
  'recurringBillingFrequency?': type(
    "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
  ).describe('An object representing the frequency of recurring billing for the line item.'),
  'recurringBillingPeriod?': type('string').describe(
    'An object representing the billing period for recurring billing of the line item.',
  ),
  'recurringBillingStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An object representing the start date for recurring billing of the line item.'),
  'richTextDescription?': type('string').describe(
    'An object representing the rich text description of the line item.',
  ),
  'sku?': type('string').describe(
    'An object representing the stock keeping unit (SKU) of the line item.',
  ),
  sourceLineItemId: type('string').describe(
    'A string representing the ID of the source line item being cloned.',
  ),
  'taxCategory?': type('string').describe(
    'An object representing the tax category of the line item.',
  ),
  'taxRateGroupId?': type('string').describe(
    'An object representing the tax rate group ID for the line item.',
  ),
  'variantId?': type('string').describe('An object representing the variant ID of the line item.'),
})

export type LineItemCloneCreateRequest = typeof LineItemCloneCreateRequestSchema.infer

export const LineItemCustomCreateRequestSchema = type({
  'allowBuyerSelectedQuantity?': type('boolean').describe(
    'A boolean specifying if the buyer can select the quantity of the line item.',
  ),
  'billingCycleAnchorDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('A string in date format representing the anchor date for the billing cycle.'),
  'billingStartDelayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer indicating the number of days to delay the start of billing.'),
  'billingStartDelayMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer indicating the number of months to delay the start of billing.'),
  'buyerSelectedQuantityMax?': type('number').describe(
    'A number indicating the maximum quantity the buyer can select.',
  ),
  'buyerSelectedQuantityMin?': type('number').describe(
    'A number indicating the minimum quantity the buyer can select.',
  ),
  'description?': type('string').describe('A string providing a description of the line item.'),
  'discount?': type('number').describe(
    'A number representing the discount applied to the line item.',
  ),
  'discountPercentage?': type('number').describe(
    'A number indicating the discount percentage applied to the line item.',
  ),
  'externalId?': type('string').describe(
    'A string representing an external identifier for the line item.',
  ),
  'images?': type('string').describe(
    'A string containing URLs or identifiers for images associated with the line item.',
  ),
  'isEditablePrice?': type('boolean').describe(
    'A boolean indicating whether the price of the line item is editable.',
  ),
  'isOptional?': type('boolean').describe(
    'A boolean indicating whether the line item is optional.',
  ),
  'lineItemCurrencyCode?': type('string').describe(
    'A string representing the currency code for the line item.',
  ),
  mode: type("'CUSTOM'").describe(
    "A string that indicates the mode of the line item, which is set to 'CUSTOM'.",
  ),
  name: type('string').describe('A string representing the name of the line item.'),
  'positionOnQuote?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the position of the line item on a quote.',
  ),
  'priceBookId?': type('string').describe(
    'A string that identifies the price book associated with the line item.',
  ),
  pricing: PricingFullUpdateRequestSchema,
  'productId?': type('string').describe(
    'A string that identifies the product associated with the line item.',
  ),
  'productType?': type('string').describe(
    'A string indicating the type of product for the line item.',
  ),
  quantity: type('number').describe('A number indicating the quantity of the line item.'),
  'recurringBillingEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('A string in date format indicating the end date of recurring billing.'),
  'recurringBillingFrequency?': type(
    "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
  ).describe(
    "A string specifying the frequency of recurring billing. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
  ),
  'recurringBillingPeriod?': type('string').describe(
    'A string representing the period of recurring billing.',
  ),
  'recurringBillingStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('A string in date format indicating the start date of recurring billing.'),
  'richTextDescription?': type('string').describe(
    'A string containing a rich text description of the line item.',
  ),
  'sku?': type('string').describe(
    'A string representing the stock keeping unit (SKU) of the line item.',
  ),
  'taxCategory?': type('string').describe(
    'A string representing the tax category of the line item.',
  ),
  'taxRateGroupId?': type('string').describe(
    'The tax rate group ID associated with the line item as a string.',
  ),
  'variantId?': type('string').describe(
    'A string representing the variant identifier of the product.',
  ),
})

export type LineItemCustomCreateRequest = typeof LineItemCustomCreateRequestSchema.infer

export const LineItemFromProductCreateRequestSchema = type({
  'allowBuyerSelectedQuantity?': type('boolean').describe(
    'An object indicating whether the buyer can select the quantity of the product.',
  ),
  'billingCycleAnchorDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An object representing the anchor date for the billing cycle.'),
  'billingStartDelayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An object representing the number of days to delay the start of billing.'),
  'billingStartDelayMonths?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An object representing the number of months to delay the start of billing.'),
  'buyerSelectedQuantityMax?': type('number').describe(
    'An object representing the maximum quantity the buyer can select.',
  ),
  'buyerSelectedQuantityMin?': type('number').describe(
    'An object representing the minimum quantity the buyer can select.',
  ),
  'description?': type('string').describe(
    'An object representing the description of the product associated with the line item.',
  ),
  'discount?': type('number').describe(
    'An object representing any discount applied to the line item.',
  ),
  'discountPercentage?': type('number').describe(
    'An object representing the percentage discount applied to the line item.',
  ),
  'externalId?': type('string').describe(
    'An object representing an external identifier for the line item.',
  ),
  'images?': type('string').describe('An object representing images associated with the product.'),
  'isEditablePrice?': type('boolean').describe(
    'An object indicating whether the price of the line item is editable.',
  ),
  'isOptional?': type('boolean').describe(
    'An object indicating whether the line item is optional.',
  ),
  'lineItemCurrencyCode?': type('string').describe(
    'An object representing the currency code for the line item.',
  ),
  mode: type("'FROM_PRODUCT'").describe(
    "A string indicating the mode of the line item creation. The default and only valid value is 'FROM_PRODUCT'.",
  ),
  'name?': type('string').describe(
    'An object representing the name of the product associated with the line item.',
  ),
  'positionOnQuote?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An object representing the position of the line item on a quote.',
  ),
  'priceBookId?': type('string').describe(
    'An object representing the ID of the price book associated with the product.',
  ),
  pricing: PricingFullUpdateRequestSchema,
  productId: type('string').describe('A string representing the unique identifier of the product.'),
  'productType?': type('string').describe('An object representing the type of product.'),
  'quantity?': type('number').describe(
    'An object representing the quantity of the product to be included in the line item.',
  ),
  'recurringBillingEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An object representing the end date of the recurring billing cycle.'),
  'recurringBillingFrequency?': type(
    "'ANNUALLY' | 'BIWEEKLY' | 'MONTHLY' | 'PER_FIVE_YEARS' | 'PER_FOUR_YEARS' | 'PER_SIX_MONTHS' | 'PER_THREE_YEARS' | 'PER_TWO_YEARS' | 'QUARTERLY' | 'WEEKLY'",
  ).describe('An object representing the frequency of recurring billing for the line item.'),
  'recurringBillingPeriod?': type('string').describe(
    'An object representing the period of the recurring billing cycle.',
  ),
  'recurringBillingStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('An object representing the start date of the recurring billing cycle.'),
  'richTextDescription?': type('string').describe(
    'An object representing a rich text description of the product associated with the line item.',
  ),
  'sku?': type('string').describe(
    'An object representing the stock keeping unit (SKU) of the product.',
  ),
  'taxCategory?': type('string').describe(
    'An object representing the tax category of the product.',
  ),
  'taxRateGroupId?': type('string').describe(
    'An object representing the tax rate group ID for the product.',
  ),
  'variantId?': type('string').describe('An object representing the variant ID of the product.'),
})

export type LineItemFromProductCreateRequest = typeof LineItemFromProductCreateRequestSchema.infer

export const TaxRequestSchema = type({
  label: type('string').describe(
    'A string that provides a label or description for the tax, used for identification or display purposes.',
  ),
  value: type('number').describe(
    'The numeric value of the tax. It represents the amount or percentage, depending on the valueType.',
  ),
  valueType: type("'FIXED' | 'PERCENT'").describe(
    "A string indicating the type of tax value. Valid values are 'FIXED' for a fixed amount and 'PERCENT' for a percentage-based tax.",
  ),
})

export type TaxRequest = typeof TaxRequestSchema.infer

export const PaymentLinkCreateRequestSchema = type({
  acceptedPaymentMethods: type(
    "'CREDIT_OR_DEBIT_CARD' | 'ACH' | 'SEPA' | 'BACS' | 'PADS' | 'AFFIRM' | 'KLARNA'",
  )
    .array()
    .describe(
      "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
    ),
  additionalFormFields: type(PaymentLinkFormFieldSchema)
    .array()
    .describe(
      'An array of PaymentLinkFormField objects representing additional form fields to be included in the payment link.',
    ),
  'automatedSalesTaxEnabled?': type('boolean').describe(
    'A boolean indicating whether automated sales tax is enabled.',
  ),
  'businessUnitId?': type('string').describe(
    'A string representing the business unit ID associated with the payment link.',
  ),
  'collectFullBillingAddress?': type('boolean').describe(
    'A boolean indicating whether to collect the full billing address during checkout.',
  ),
  'collectShippingAddress?': type('boolean').describe(
    'A boolean indicating whether the shipping address should be collected during checkout.',
  ),
  'createContractOnPurchase?': type('boolean').describe(
    'A boolean indicating whether to create a contract upon purchase.',
  ),
  currencyCode: type('string').describe(
    'The currency code for the payment, represented as a string.',
  ),
  'dealConfigurations?': DealConfigurationsSchema,
  'descriptionHtml?': type('string').describe(
    'A string containing the HTML description of the payment link.',
  ),
  'discount?': DiscountRequestSchema,
  'discountCodeEnabled?': type('boolean').describe(
    'A boolean indicating whether discount codes are enabled for the payment link.',
  ),
  'discountObjectId?': type('string').describe(
    'A string representing the object ID of a discount associated with the payment link.',
  ),
  'domainId?': type('string').describe(
    'The domain ID associated with the payment link, represented as a string.',
  ),
  enableDefaultCheckoutFees: type('boolean').describe(
    'A boolean indicating whether default checkout fees are enabled.',
  ),
  'expirationSettings?': ExpirationSettingsSchema,
  feeObjectIds: type('string[]').describe(
    'An array of strings representing the IDs of fee objects associated with the payment link.',
  ),
  fees: type(FeeRequestSchema)
    .array()
    .describe(
      'An array of FeeRequest objects, representing the fees to be applied to the payment link.',
    ),
  includeEmailInSuccessRedirect: type('boolean').describe(
    'A boolean indicating whether to include the email in the success redirect URL.',
  ),
  isOneTimeUseEnabled: type('boolean').describe(
    'A boolean indicating whether the payment link is enabled for one-time use.',
  ),
  lineItemObjectIds: type('string[]').describe(
    'An array of line item object IDs associated with the payment link, each represented as a string.',
  ),
  lineItems: type(
    type(type(LineItemCustomCreateRequestSchema).or(LineItemFromProductCreateRequestSchema)).or(
      LineItemCloneCreateRequestSchema,
    ),
  )
    .array()
    .describe(
      'An array of line items, which can be custom, from a product, or cloned, as defined by their respective schemas.',
    ),
  paymentLinkName: type('string').describe('The name of the payment link. It is a string value.'),
  state: type("'OFF' | 'ON'").describe(
    "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
  ),
  'storePaymentMethodAtCheckout?': type('boolean').describe(
    'A boolean indicating whether to store the payment method at checkout.',
  ),
  'successUrl?': type('string').describe(
    'A string that defines the URL to redirect to upon successful payment.',
  ),
  taxObjectIds: type('string[]').describe(
    'An array of string IDs representing tax objects associated with the payment link.',
  ),
  taxes: type(TaxRequestSchema)
    .array()
    .describe(
      'An array of TaxRequest objects, each representing a tax associated with the payment link.',
    ),
})

export type PaymentLinkCreateRequest = typeof PaymentLinkCreateRequestSchema.infer

export const PaymentLinkUpdateRequestSchema = type({
  'acceptedPaymentMethods?': type(
    "'CREDIT_OR_DEBIT_CARD' | 'ACH' | 'SEPA' | 'BACS' | 'PADS' | 'AFFIRM' | 'KLARNA'",
  )
    .array()
    .describe(
      "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
    ),
  'additionalFormFields?': type(PaymentLinkFormFieldSchema)
    .array()
    .describe(
      'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
    ),
  'automatedSalesTaxEnabled?': type('boolean').describe(
    'A boolean indicating whether automated sales tax is enabled.',
  ),
  'businessUnitId?': type('string').describe(
    'An object representing the business unit ID associated with the payment link.',
  ),
  'collectFullBillingAddress?': type('boolean').describe(
    'A boolean indicating whether to collect the full billing address during checkout.',
  ),
  'collectShippingAddress?': type('boolean').describe(
    'A boolean indicating whether to collect the shipping address during checkout.',
  ),
  'createContractOnPurchase?': type('boolean').describe(
    'A boolean indicating whether a contract should be created upon purchase.',
  ),
  'currencyCode?': type('string').describe(
    'The currency code for the payment link, represented as a string.',
  ),
  dealConfigurations: DealConfigurationsSchema,
  'descriptionHtml?': type('string').describe(
    'An object containing the HTML description of the payment link.',
  ),
  'discount?': DiscountRequestSchema,
  'discountCodeEnabled?': type('boolean').describe(
    'A boolean indicating whether discount codes are enabled for the payment link.',
  ),
  'discountObjectId?': type('string').describe(
    'An object representing the discount object ID associated with the payment link.',
  ),
  'domainId?': type('string').describe(
    'An object representing the domain ID associated with the payment link.',
  ),
  'enableDefaultCheckoutFees?': type('boolean').describe(
    'A boolean indicating whether default checkout fees are enabled.',
  ),
  expirationSettings: ExpirationSettingsSchema,
  'feeObjectIds?': type('string[]').describe(
    'An array of strings representing the IDs of fee objects associated with the payment link.',
  ),
  'fees?': type(FeeRequestSchema)
    .array()
    .describe(
      'An array of FeeRequest objects representing the fees associated with the payment link.',
    ),
  'includeEmailInSuccessRedirect?': type('boolean').describe(
    'A boolean indicating whether to include the email in the success redirect.',
  ),
  'isOneTimeUseEnabled?': type('boolean').describe(
    'A boolean indicating whether the payment link is enabled for one-time use.',
  ),
  'lineItemObjectIds?': type('string[]').describe(
    'An array of strings representing the IDs of line item objects associated with the payment link.',
  ),
  'lineItems?': type(
    type(type(LineItemCustomCreateRequestSchema).or(LineItemFromProductCreateRequestSchema)).or(
      LineItemCloneCreateRequestSchema,
    ),
  )
    .array()
    .describe(
      'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
    ),
  'paymentLinkName?': type('string').describe(
    'The name of the payment link, represented as a string.',
  ),
  'state?': type("'OFF' | 'ON'").describe(
    "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
  ),
  'storePaymentMethodAtCheckout?': type('boolean').describe(
    'A boolean indicating whether the payment method should be stored at checkout.',
  ),
  'successUrl?': type('string').describe(
    'An object representing the success URL where the user is redirected after a successful transaction.',
  ),
  'taxObjectIds?': type('string[]').describe(
    'An array of strings representing the IDs of tax objects associated with the payment link.',
  ),
  'taxes?': type(TaxRequestSchema)
    .array()
    .describe(
      'An array of TaxRequest objects representing the taxes associated with the payment link.',
    ),
})

export type PaymentLinkUpdateRequest = typeof PaymentLinkUpdateRequestSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCommercePaymentLinks202609PaymentLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'createdAfter?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'createdAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'createdBefore?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'updatedAfter?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'updatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'updatedBefore?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePaymentLinkResponseForwardPagingSchema['~standard'] },
})

export const postCommercePaymentLinks202609PaymentLinksHandler = defineHandler({
  json: { '~standard': PaymentLinkCreateRequestSchema['~standard'] },
  response: { '~standard': PaymentLinkResponseSchema['~standard'] },
})

export const getCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': PaymentLinkResponseSchema['~standard'] },
})

export const deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: 'string' })['~standard'] },
})

export const patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: { '~standard': type({ paymentLinkId: 'string' })['~standard'] },
  json: { '~standard': PaymentLinkUpdateRequestSchema['~standard'] },
  response: { '~standard': PaymentLinkResponseSchema['~standard'] },
})
