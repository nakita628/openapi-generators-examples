import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token that indicates the position after the last item in the current page, used to fetch the next page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const FormFieldOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string providing additional information or context about the form field option.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A string representing the display name of the form field option.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'A string representing the underlying value associated with the form field option.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FormFieldOption = Schema.Schema.Type<typeof FormFieldOptionSchema>

export const PaymentLinkFormFieldSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of the form field, providing additional context or instructions, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  isRequired: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this form field is required to be filled out.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description:
      'The label for the form field, which is displayed to users, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  objectType: Schema.Literals(['COMPANY', 'CONTACT']).annotate({
    description:
      "The type of object this form field is associated with, represented as a string. Valid values include 'CONTACT' and 'COMPANY'.",
    jsonSchemaExamples: [null],
  }),
  options: Schema.Array(FormFieldOptionSchema).annotate({
    description:
      'An array of options available for this form field, each represented as a FormFieldOption object.',
    jsonSchemaExamples: [null],
  }),
  propertyName: Schema.String.annotate({
    description:
      'The name of the property associated with this form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PaymentLinkFormField = Schema.Schema.Type<typeof PaymentLinkFormFieldSchema>

export const DealConfigurationsSchema = Schema.Struct({
  createNewDealOnPurchase: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether a new deal should be created in HubSpot upon a purchase. Required field.',
    jsonSchemaExamples: [null],
  }),
  pipelineStageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The identifier for the pipeline stage where the new deal will be placed. This is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type DealConfigurations = Schema.Schema.Type<typeof DealConfigurationsSchema>

export const DiscountResponseSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this discount has been archived. A boolean value.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this discount was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this discount was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this discount.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A descriptive label for the discount.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this discount was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The numerical value of the discount.',
      jsonSchemaExamples: [null],
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals(['FIXED', 'PERCENT']).annotate({
      description: "The type of discount value, which can be either 'FIXED' or 'PERCENT'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type DiscountResponse = Schema.Schema.Type<typeof DiscountResponseSchema>

export const ExpirationSettingsSchema = Schema.Struct({
  expirationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the payment link will expire, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  maxPurchases: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of purchases allowed for this payment link. It is an integer value.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExpirationSettings = Schema.Schema.Type<typeof ExpirationSettingsSchema>

export const FeeResponseSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this fee has been archived. A boolean value.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this fee was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this fee was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this fee.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A descriptive label for the fee.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this fee was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The monetary value of the fee. A number representing the fee amount.',
      jsonSchemaExamples: [null],
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals(['FIXED', 'PERCENT']).annotate({
      description: "The type of value for the fee, which can be either 'FIXED' or 'PERCENT'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type FeeResponse = Schema.Schema.Type<typeof FeeResponseSchema>

export const PriceEntrySchema = Schema.Struct({
  currencyCode: Schema.String.annotate({
    description: 'The currency code for the price, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum quantity for which this price is applicable, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  price: Schema.Number.annotate({
    description: 'The price of the item, represented as a number.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceEntry = Schema.Schema.Type<typeof PriceEntrySchema>

export const PricingSchema = Schema.Struct({
  prices: Schema.Array(PriceEntrySchema).annotate({
    description:
      'An array of price entries, each detailing a specific price point within the pricing model.',
    jsonSchemaExamples: [null],
  }),
  pricingModel: Schema.Literals(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']).annotate({
    description:
      "The type of pricing model applied. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type Pricing = Schema.Schema.Type<typeof PricingSchema>

export const LineItemSchema = Schema.Struct({
  acv: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The annual contract value for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  allowBuyerSelectedQuantity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the buyer can select the quantity of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount for the line item, calculated as price multiplied by quantity.',
      jsonSchemaExamples: [null],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the line item is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the line item was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  arr: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The annual recurring revenue for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingCycleAnchorDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The anchor date for the billing cycle, in ISO 8601 date format.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingPeriodEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The end date of the billing period, in ISO 8601 date format.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingPeriodStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The start date of the billing period, in ISO 8601 date format.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of days to delay the start of billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of months to delay the start of billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayType: Schema.optionalKey(
    Schema.Literals([
      'HS_BILLING_START_DELAY_DAYS',
      'HS_BILLING_START_DELAY_MONTHS',
      'HS_RECURRING_BILLING_START_DATE',
    ]).annotate({
      description:
        "The type of delay for the start of billing. Valid values include 'HS_BILLING_START_DELAY_DAYS', 'HS_BILLING_START_DELAY_MONTHS', and 'HS_RECURRING_BILLING_START_DATE'.",
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The maximum quantity the buyer can select for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMin: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum quantity the buyer can select for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the line item was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A text description of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The discount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The percentage discount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  effectiveUnitPrice: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The effective price per unit after discounts.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An external identifier for the line item, used for integration purposes.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the line item.',
    jsonSchemaExamples: [null],
  }),
  images: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL or identifier for images associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  isEditablePrice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the price of the line item is editable.',
      jsonSchemaExamples: [null],
    }),
  ),
  isOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the line item is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  isParent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this line item is a parent line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  lineItemCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code for the line item, following ISO 4217 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  mrr: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The monthly recurring revenue for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the line item.',
    jsonSchemaExamples: [null],
  }),
  parentLineItemId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the parent line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  positionOnQuote: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The position of the line item on a quote, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  ),
  postTaxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount after taxes are applied.',
      jsonSchemaExamples: [null],
    }),
  ),
  preDiscountAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The amount before any discounts are applied.',
      jsonSchemaExamples: [null],
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The price of a single unit of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  priceBookId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the price book associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  pricing: PricingSchema,
  pricingModel: Schema.optionalKey(
    Schema.Literals(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']).annotate({
      description:
        "The pricing model used for the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
      jsonSchemaExamples: [null],
    }),
  ),
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the product associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  productType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of product for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  quantity: Schema.Number.annotate({
    description: 'The quantity of the line item, represented as a number.',
    jsonSchemaExamples: [null],
  }),
  rampKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A key used to identify the ramp schedule for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingDayOfMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The day of the month when recurring billing occurs.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The end date for recurring billing, in ISO 8601 date format.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingFrequency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The frequency of recurring billing for the line item. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingNumberOfPayments: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of payments for the recurring billing cycle.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The period for recurring billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'The start date for recurring billing, in ISO 8601 date format.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingTerms: Schema.optionalKey(
    Schema.Literals(['AUTOMATICALLY_RENEW', 'FIXED']).annotate({
      description:
        "The terms of recurring billing. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
      jsonSchemaExamples: [null],
    }),
  ),
  richTextDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A rich text formatted description of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The stock keeping unit (SKU) identifier for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  tax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The tax amount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total tax amount for this line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tax category applicable to this line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxRateGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the tax rate group.',
      jsonSchemaExamples: [null],
    }),
  ),
  tcv: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total contract value for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  termInMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The term length for the line item in months.',
      jsonSchemaExamples: [null],
    }),
  ),
  tierAmount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The tiered amount applicable to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  totalDiscount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The total discount amount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the line item was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  variantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the product variant associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const TaxResponseSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this tax entry is archived. A boolean value.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this tax entry was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this tax entry was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for this tax entry.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A descriptive label for this tax entry.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this tax entry was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The numerical value of the tax.',
      jsonSchemaExamples: [null],
    }),
  ),
  valueType: Schema.optionalKey(
    Schema.Literals(['FIXED', 'PERCENT']).annotate({
      description: "The type of value for the tax, which can be either 'FIXED' or 'PERCENT'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type TaxResponse = Schema.Schema.Type<typeof TaxResponseSchema>

export const PaymentLinkResponseSchema = Schema.Struct({
  acceptedPaymentMethods: Schema.Array(
    Schema.Literals([
      'CREDIT_OR_DEBIT_CARD',
      'ACH',
      'SEPA',
      'BACS',
      'PADS',
      'AFFIRM',
      'KLARNA',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
    jsonSchemaExamples: [null],
  }),
  additionalFormFields: Schema.Array(PaymentLinkFormFieldSchema).annotate({
    description: 'An array of additional form fields included in the payment link.',
    jsonSchemaExamples: [null],
  }),
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the payment link is archived.',
    jsonSchemaExamples: [null],
  }),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the payment link was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  automatedSalesTaxEnabled: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether automated sales tax is enabled for the payment link.',
    jsonSchemaExamples: [null],
  }),
  businessUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The business unit ID associated with the payment link, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  checkoutFeeIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of checkout fee IDs associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  collectFullBillingAddress: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to collect the full billing address during checkout.',
    jsonSchemaExamples: [null],
  }),
  collectShippingAddress: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to collect the shipping address during checkout.',
    jsonSchemaExamples: [null],
  }),
  completedPurchaseCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The number of completed purchases made through this payment link.',
    jsonSchemaExamples: [null],
  }),
  createContractOnPurchase: Schema.Boolean.annotate({
    description: 'A boolean indicating whether a contract should be created upon purchase.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the payment link was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyCode: Schema.String.annotate({
    description: 'The currency code for the payment link, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  dealConfigurations: Schema.optionalKey(DealConfigurationsSchema),
  descriptionHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The HTML description of the payment link, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountCodeEnabled: Schema.Boolean.annotate({
    description: 'A boolean indicating whether discount codes are enabled for the payment link.',
    jsonSchemaExamples: [null],
  }),
  discounts: Schema.Array(DiscountResponseSchema).annotate({
    description: 'An array of discount objects associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  domainId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain ID associated with the payment link, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  expirationSettings: Schema.optionalKey(ExpirationSettingsSchema),
  fees: Schema.Array(FeeResponseSchema).annotate({
    description: 'An array of fee objects associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  formGuid: Schema.String.annotate({
    description: 'The form GUID associated with the payment link, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the payment link, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  includeEmailInSuccessRedirect: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include the email in the success redirect URL.',
    jsonSchemaExamples: [null],
  }),
  isOneTimeUseEnabled: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the payment link is enabled for one-time use.',
    jsonSchemaExamples: [null],
  }),
  lineItems: Schema.Array(LineItemSchema).annotate({
    description: 'An array of line items associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  paymentLinkName: Schema.String.annotate({
    description: 'The name of the payment link, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  paymentLinkUrl: Schema.String.annotate({
    description: 'The URL of the payment link, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  state: Schema.Literals(['OFF', 'ON']).annotate({
    description:
      "The current state of the payment link, represented as a string. Valid values include 'ON' and 'OFF'.",
    jsonSchemaExamples: [null],
  }),
  storePaymentMethodAtCheckout: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to store the payment method at checkout.',
    jsonSchemaExamples: [null],
  }),
  successUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL to redirect to upon successful payment, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxes: Schema.Array(TaxResponseSchema).annotate({
    description: 'An array of tax objects associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the payment link was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PaymentLinkResponse = Schema.Schema.Type<typeof PaymentLinkResponseSchema>

export const CollectionResponsePaymentLinkResponseForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PaymentLinkResponseSchema).annotate({
    description:
      'An array of PaymentLinkResponse objects, each representing a payment link with its associated details.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePaymentLinkResponseForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePaymentLinkResponseForwardPagingSchema
>

export const DiscountRequestSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'A descriptive label for the discount. This is a string.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Number.annotate({
    description: 'The numerical value of the discount to be applied. This is a number.',
    jsonSchemaExamples: [null],
  }),
  valueType: Schema.Literals(['FIXED', 'PERCENT']).annotate({
    description: "The type of discount value, which can either be 'FIXED' or 'PERCENT'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type DiscountRequest = Schema.Schema.Type<typeof DiscountRequestSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FeeRequestSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'A descriptive label for the fee, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Number.annotate({
    description:
      'The numerical value of the fee. This is a number representing either a fixed amount or a percentage, depending on the valueType.',
    jsonSchemaExamples: [null],
  }),
  valueType: Schema.Literals(['FIXED', 'PERCENT']).annotate({
    description:
      "The type of the fee value, indicating whether it is a fixed amount or a percentage. Valid values include 'FIXED' and 'PERCENT'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FeeRequest = Schema.Schema.Type<typeof FeeRequestSchema>

export const PriceUpdateEntrySchema = Schema.Struct({
  currencyCode: Schema.String.annotate({
    description: 'The currency code in which the price is specified, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  maxQuantity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum quantity for which this price is applicable, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An object representing the price details. The specific structure of this object is not detailed in the specification.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PriceUpdateEntry = Schema.Schema.Type<typeof PriceUpdateEntrySchema>

export const PricingFullUpdateRequestSchema = Schema.Struct({
  prices: Schema.Array(PriceUpdateEntrySchema).annotate({
    description:
      'An array of PriceUpdateEntry objects, each specifying the price details such as currency code and price amount for different quantities.',
    jsonSchemaExamples: [null],
  }),
  pricingModel: Schema.Literals(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']).annotate({
    description:
      "The pricing model applied to the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PricingFullUpdateRequest = Schema.Schema.Type<typeof PricingFullUpdateRequestSchema>

export const LineItemCloneCreateRequestSchema = Schema.Struct({
  allowBuyerSelectedQuantity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'An object indicating whether the buyer can select the quantity of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingCycleAnchorDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An object representing the anchor date for the billing cycle of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An object representing the number of days to delay the start of billing for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An object representing the number of months to delay the start of billing for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMax: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An object representing the maximum quantity the buyer can select for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMin: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An object representing the minimum quantity the buyer can select for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the description of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing the discount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing the discount percentage applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing an external identifier for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  images: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the images associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  isEditablePrice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An object indicating whether the price of the line item is editable.',
      jsonSchemaExamples: [null],
    }),
  ),
  isOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An object indicating whether the line item is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  lineItemCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the currency code for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  mode: Schema.Literal('CLONE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CLONE')))
    .annotate({
      description:
        "A string indicating the mode of the line item creation, which is 'CLONE' for this component.",
      jsonSchemaExamples: [null],
    }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the name of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  positionOnQuote: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An object representing the position of the line item on the quote.',
      jsonSchemaExamples: [null],
    }),
  ),
  priceBookId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the price book ID associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  pricing: PricingFullUpdateRequestSchema,
  productType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the type of product for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing the quantity of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An object representing the end date for recurring billing of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingFrequency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'An object representing the frequency of recurring billing for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object representing the billing period for recurring billing of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An object representing the start date for recurring billing of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  richTextDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the rich text description of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the stock keeping unit (SKU) of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  sourceLineItemId: Schema.String.annotate({
    description: 'A string representing the ID of the source line item being cloned.',
    jsonSchemaExamples: [null],
  }),
  taxCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the tax category of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxRateGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the tax rate group ID for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  variantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the variant ID of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type LineItemCloneCreateRequest = Schema.Schema.Type<typeof LineItemCloneCreateRequestSchema>

export const LineItemCustomCreateRequestSchema = Schema.Struct({
  allowBuyerSelectedQuantity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean specifying if the buyer can select the quantity of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingCycleAnchorDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'A string in date format representing the anchor date for the billing cycle.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the number of days to delay the start of billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the number of months to delay the start of billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'A number indicating the maximum quantity the buyer can select.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMin: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'A number indicating the minimum quantity the buyer can select.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'A number representing the discount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'A number indicating the discount percentage applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing an external identifier for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  images: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string containing URLs or identifiers for images associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  isEditablePrice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the price of the line item is editable.',
      jsonSchemaExamples: [null],
    }),
  ),
  isOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the line item is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  lineItemCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the currency code for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  mode: Schema.Literal('CUSTOM')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CUSTOM')))
    .annotate({
      description: "A string that indicates the mode of the line item, which is set to 'CUSTOM'.",
      jsonSchemaExamples: [null],
    }),
  name: Schema.String.annotate({
    description: 'A string representing the name of the line item.',
    jsonSchemaExamples: [null],
  }),
  positionOnQuote: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the position of the line item on a quote.',
      jsonSchemaExamples: [null],
    }),
  ),
  priceBookId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that identifies the price book associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  pricing: PricingFullUpdateRequestSchema,
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that identifies the product associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  productType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the type of product for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  quantity: Schema.Number.annotate({
    description: 'A number indicating the quantity of the line item.',
    jsonSchemaExamples: [null],
  }),
  recurringBillingEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'A string in date format indicating the end date of recurring billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingFrequency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "A string specifying the frequency of recurring billing. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the period of recurring billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'A string in date format indicating the start date of recurring billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  richTextDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing a rich text description of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the stock keeping unit (SKU) of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the tax category of the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxRateGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tax rate group ID associated with the line item as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  variantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the variant identifier of the product.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type LineItemCustomCreateRequest = Schema.Schema.Type<
  typeof LineItemCustomCreateRequestSchema
>

export const LineItemFromProductCreateRequestSchema = Schema.Struct({
  allowBuyerSelectedQuantity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An object indicating whether the buyer can select the quantity of the product.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingCycleAnchorDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An object representing the anchor date for the billing cycle.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An object representing the number of days to delay the start of billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  billingStartDelayMonths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An object representing the number of months to delay the start of billing.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMax: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing the maximum quantity the buyer can select.',
      jsonSchemaExamples: [null],
    }),
  ),
  buyerSelectedQuantityMin: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing the minimum quantity the buyer can select.',
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object representing the description of the product associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing any discount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'An object representing the percentage discount applied to the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing an external identifier for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  images: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing images associated with the product.',
      jsonSchemaExamples: [null],
    }),
  ),
  isEditablePrice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An object indicating whether the price of the line item is editable.',
      jsonSchemaExamples: [null],
    }),
  ),
  isOptional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'An object indicating whether the line item is optional.',
      jsonSchemaExamples: [null],
    }),
  ),
  lineItemCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the currency code for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  mode: Schema.Literal('FROM_PRODUCT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FROM_PRODUCT')))
    .annotate({
      description:
        "A string indicating the mode of the line item creation. The default and only valid value is 'FROM_PRODUCT'.",
      jsonSchemaExamples: [null],
    }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the name of the product associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  positionOnQuote: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An object representing the position of the line item on a quote.',
      jsonSchemaExamples: [null],
    }),
  ),
  priceBookId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the ID of the price book associated with the product.',
      jsonSchemaExamples: [null],
    }),
  ),
  pricing: PricingFullUpdateRequestSchema,
  productId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the product.',
    jsonSchemaExamples: [null],
  }),
  productType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the type of product.',
      jsonSchemaExamples: [null],
    }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'An object representing the quantity of the product to be included in the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An object representing the end date of the recurring billing cycle.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingFrequency: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'An object representing the frequency of recurring billing for the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingPeriod: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the period of the recurring billing cycle.',
      jsonSchemaExamples: [null],
    }),
  ),
  recurringBillingStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'An object representing the start date of the recurring billing cycle.',
      jsonSchemaExamples: [null],
    }),
  ),
  richTextDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object representing a rich text description of the product associated with the line item.',
      jsonSchemaExamples: [null],
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the stock keeping unit (SKU) of the product.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the tax category of the product.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxRateGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the tax rate group ID for the product.',
      jsonSchemaExamples: [null],
    }),
  ),
  variantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the variant ID of the product.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type LineItemFromProductCreateRequest = Schema.Schema.Type<
  typeof LineItemFromProductCreateRequestSchema
>

export const TaxRequestSchema = Schema.Struct({
  label: Schema.String.annotate({
    description:
      'A string that provides a label or description for the tax, used for identification or display purposes.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Number.annotate({
    description:
      'The numeric value of the tax. It represents the amount or percentage, depending on the valueType.',
    jsonSchemaExamples: [null],
  }),
  valueType: Schema.Literals(['FIXED', 'PERCENT']).annotate({
    description:
      "A string indicating the type of tax value. Valid values are 'FIXED' for a fixed amount and 'PERCENT' for a percentage-based tax.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TaxRequest = Schema.Schema.Type<typeof TaxRequestSchema>

export const PaymentLinkCreateRequestSchema = Schema.Struct({
  acceptedPaymentMethods: Schema.Array(
    Schema.Literals([
      'CREDIT_OR_DEBIT_CARD',
      'ACH',
      'SEPA',
      'BACS',
      'PADS',
      'AFFIRM',
      'KLARNA',
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
    jsonSchemaExamples: [null],
  }),
  additionalFormFields: Schema.Array(PaymentLinkFormFieldSchema).annotate({
    description:
      'An array of PaymentLinkFormField objects representing additional form fields to be included in the payment link.',
    jsonSchemaExamples: [null],
  }),
  automatedSalesTaxEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether automated sales tax is enabled.',
      jsonSchemaExamples: [null],
    }),
  ),
  businessUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the business unit ID associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  collectFullBillingAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether to collect the full billing address during checkout.',
      jsonSchemaExamples: [null],
    }),
  ),
  collectShippingAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether the shipping address should be collected during checkout.',
      jsonSchemaExamples: [null],
    }),
  ),
  createContractOnPurchase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to create a contract upon purchase.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyCode: Schema.String.annotate({
    description: 'The currency code for the payment, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  dealConfigurations: Schema.optionalKey(DealConfigurationsSchema),
  descriptionHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the HTML description of the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  discount: Schema.optionalKey(DiscountRequestSchema),
  discountCodeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether discount codes are enabled for the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the object ID of a discount associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  domainId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain ID associated with the payment link, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  enableDefaultCheckoutFees: Schema.Boolean.annotate({
    description: 'A boolean indicating whether default checkout fees are enabled.',
    jsonSchemaExamples: [null],
  }),
  expirationSettings: Schema.optionalKey(ExpirationSettingsSchema),
  feeObjectIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of fee objects associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  fees: Schema.Array(FeeRequestSchema).annotate({
    description:
      'An array of FeeRequest objects, representing the fees to be applied to the payment link.',
    jsonSchemaExamples: [null],
  }),
  includeEmailInSuccessRedirect: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include the email in the success redirect URL.',
    jsonSchemaExamples: [null],
  }),
  isOneTimeUseEnabled: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the payment link is enabled for one-time use.',
    jsonSchemaExamples: [null],
  }),
  lineItemObjectIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of line item object IDs associated with the payment link, each represented as a string.',
    jsonSchemaExamples: [null],
  }),
  lineItems: Schema.Array(
    Schema.Union([
      LineItemCustomCreateRequestSchema,
      LineItemFromProductCreateRequestSchema,
      LineItemCloneCreateRequestSchema,
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of line items, which can be custom, from a product, or cloned, as defined by their respective schemas.',
    jsonSchemaExamples: [null],
  }),
  paymentLinkName: Schema.String.annotate({
    description: 'The name of the payment link. It is a string value.',
    jsonSchemaExamples: [null],
  }),
  state: Schema.Literals(['OFF', 'ON']).annotate({
    description:
      "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
    jsonSchemaExamples: [null],
  }),
  storePaymentMethodAtCheckout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to store the payment method at checkout.',
      jsonSchemaExamples: [null],
    }),
  ),
  successUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that defines the URL to redirect to upon successful payment.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxObjectIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of string IDs representing tax objects associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
  taxes: Schema.Array(TaxRequestSchema).annotate({
    description:
      'An array of TaxRequest objects, each representing a tax associated with the payment link.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PaymentLinkCreateRequest = Schema.Schema.Type<typeof PaymentLinkCreateRequestSchema>

export const PaymentLinkUpdateRequestSchema = Schema.Struct({
  acceptedPaymentMethods: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'CREDIT_OR_DEBIT_CARD',
        'ACH',
        'SEPA',
        'BACS',
        'PADS',
        'AFFIRM',
        'KLARNA',
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
      jsonSchemaExamples: [null],
    }),
  ),
  additionalFormFields: Schema.optionalKey(
    Schema.Array(PaymentLinkFormFieldSchema).annotate({
      description:
        'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  automatedSalesTaxEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether automated sales tax is enabled.',
      jsonSchemaExamples: [null],
    }),
  ),
  businessUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the business unit ID associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  collectFullBillingAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether to collect the full billing address during checkout.',
      jsonSchemaExamples: [null],
    }),
  ),
  collectShippingAddress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to collect the shipping address during checkout.',
      jsonSchemaExamples: [null],
    }),
  ),
  createContractOnPurchase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether a contract should be created upon purchase.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The currency code for the payment link, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  dealConfigurations: DealConfigurationsSchema,
  descriptionHtml: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object containing the HTML description of the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  discount: Schema.optionalKey(DiscountRequestSchema),
  discountCodeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether discount codes are enabled for the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  discountObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object representing the discount object ID associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  domainId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An object representing the domain ID associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  enableDefaultCheckoutFees: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether default checkout fees are enabled.',
      jsonSchemaExamples: [null],
    }),
  ),
  expirationSettings: ExpirationSettingsSchema,
  feeObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of fee objects associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  fees: Schema.optionalKey(
    Schema.Array(FeeRequestSchema).annotate({
      description:
        'An array of FeeRequest objects representing the fees associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeEmailInSuccessRedirect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to include the email in the success redirect.',
      jsonSchemaExamples: [null],
    }),
  ),
  isOneTimeUseEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the payment link is enabled for one-time use.',
      jsonSchemaExamples: [null],
    }),
  ),
  lineItemObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of line item objects associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  lineItems: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        LineItemCustomCreateRequestSchema,
        LineItemFromProductCreateRequestSchema,
        LineItemCloneCreateRequestSchema,
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
      jsonSchemaExamples: [null],
    }),
  ),
  paymentLinkName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the payment link, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['OFF', 'ON']).annotate({
      description:
        "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
      jsonSchemaExamples: [null],
    }),
  ),
  storePaymentMethodAtCheckout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the payment method should be stored at checkout.',
      jsonSchemaExamples: [null],
    }),
  ),
  successUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object representing the success URL where the user is redirected after a successful transaction.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxObjectIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of tax objects associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
  taxes: Schema.optionalKey(
    Schema.Array(TaxRequestSchema).annotate({
      description:
        'An array of TaxRequest objects representing the taxes associated with the payment link.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PaymentLinkUpdateRequest = Schema.Schema.Type<typeof PaymentLinkUpdateRequestSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      createdAfter: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdBefore: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ jsonSchemaExamples: [null] }),
      sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      updatedAfter: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePaymentLinkResponseForwardPagingSchema),
})

export const postCommercePaymentLinks202609PaymentLinksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PaymentLinkCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const getCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentLinkId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})

export const deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentLinkId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ paymentLinkId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PaymentLinkUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(PaymentLinkResponseSchema),
})
