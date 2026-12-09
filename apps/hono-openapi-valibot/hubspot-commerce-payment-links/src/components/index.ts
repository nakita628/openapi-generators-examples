import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NextPageSchema = v.pipe(
  v.pipe(
    v.object({
      after: v.pipe(
        v.string(),
        v.description(
          'A string token that indicates the position after the last item in the current page, used to fetch the next page of results.',
        ),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description('A string URL that provides a direct link to the next page of results.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NextPage' }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ next: NextPageSchema })),
    v.description(
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ForwardPaging' }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const FormFieldOptionSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string providing additional information or context about the form field option.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('A string representing the display name of the form field option.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description(
          'A string representing the underlying value associated with the form field option.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FormFieldOption' }),
)

export type FormFieldOption = v.InferOutput<typeof FormFieldOptionSchema>

export const PaymentLinkFormFieldSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A description of the form field, providing additional context or instructions, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      isRequired: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether this form field is required to be filled out.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'The label for the form field, which is displayed to users, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectType: v.pipe(
        v.picklist(['COMPANY', 'CONTACT']),
        v.description(
          "The type of object this form field is associated with, represented as a string. Valid values include 'CONTACT' and 'COMPANY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      options: v.pipe(
        v.array(FormFieldOptionSchema),
        v.description(
          'An array of options available for this form field, each represented as a FormFieldOption object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      propertyName: v.pipe(
        v.string(),
        v.description(
          'The name of the property associated with this form field, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PaymentLinkFormField' }),
)

export type PaymentLinkFormField = v.InferOutput<typeof PaymentLinkFormFieldSchema>

export const DealConfigurationsSchema = v.pipe(
  v.pipe(
    v.object({
      createNewDealOnPurchase: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether a new deal should be created in HubSpot upon a purchase. Required field.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pipelineStageId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The identifier for the pipeline stage where the new deal will be placed. This is a string value.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DealConfigurations' }),
)

export type DealConfigurations = v.InferOutput<typeof DealConfigurationsSchema>

export const DiscountResponseSchema = v.pipe(
  v.pipe(
    v.object({
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether this discount has been archived. A boolean value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this discount was archived, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this discount was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this discount.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('A descriptive label for the discount.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when this discount was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.number(),
          v.description('The numerical value of the discount.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      valueType: v.optional(
        v.pipe(
          v.picklist(['FIXED', 'PERCENT']),
          v.description("The type of discount value, which can be either 'FIXED' or 'PERCENT'."),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DiscountResponse' }),
)

export type DiscountResponse = v.InferOutput<typeof DiscountResponseSchema>

export const ExpirationSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expirationDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the payment link will expire, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
        maxPurchases: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of purchases allowed for this payment link. It is an integer value.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExpirationSettings' }),
)

export type ExpirationSettings = v.InferOutput<typeof ExpirationSettingsSchema>

export const FeeResponseSchema = v.pipe(
  v.pipe(
    v.object({
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether this fee has been archived. A boolean value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this fee was archived, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this fee was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this fee.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('A descriptive label for the fee.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this fee was last updated, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.number(),
          v.description('The monetary value of the fee. A number representing the fee amount.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      valueType: v.optional(
        v.pipe(
          v.picklist(['FIXED', 'PERCENT']),
          v.description("The type of value for the fee, which can be either 'FIXED' or 'PERCENT'."),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FeeResponse' }),
)

export type FeeResponse = v.InferOutput<typeof FeeResponseSchema>

export const PriceEntrySchema = v.pipe(
  v.pipe(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The currency code for the price, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      maxQuantity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum quantity for which this price is applicable, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      price: v.pipe(
        v.number(),
        v.description('The price of the item, represented as a number.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PriceEntry' }),
)

export type PriceEntry = v.InferOutput<typeof PriceEntrySchema>

export const PricingSchema = v.pipe(
  v.pipe(
    v.object({
      prices: v.pipe(
        v.array(PriceEntrySchema),
        v.description(
          'An array of price entries, each detailing a specific price point within the pricing model.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pricingModel: v.pipe(
        v.picklist(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']),
        v.description(
          "The type of pricing model applied. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Pricing' }),
)

export type Pricing = v.InferOutput<typeof PricingSchema>

export const LineItemSchema = v.pipe(
  v.pipe(
    v.object({
      acv: v.optional(
        v.pipe(
          v.number(),
          v.description('The annual contract value for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      allowBuyerSelectedQuantity: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the buyer can select the quantity of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The total amount for the line item, calculated as price multiplied by quantity.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the line item is archived.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the line item was archived, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      arr: v.optional(
        v.pipe(
          v.number(),
          v.description('The annual recurring revenue for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingCycleAnchorDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The anchor date for the billing cycle, in ISO 8601 date format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingPeriodEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The end date of the billing period, in ISO 8601 date format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingPeriodStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The start date of the billing period, in ISO 8601 date format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of days to delay the start of billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayMonths: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of months to delay the start of billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayType: v.optional(
        v.pipe(
          v.picklist([
            'HS_BILLING_START_DELAY_DAYS',
            'HS_BILLING_START_DELAY_MONTHS',
            'HS_RECURRING_BILLING_START_DATE',
          ]),
          v.description(
            "The type of delay for the start of billing. Valid values include 'HS_BILLING_START_DELAY_DAYS', 'HS_BILLING_START_DELAY_MONTHS', and 'HS_RECURRING_BILLING_START_DATE'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMax: v.optional(
        v.pipe(
          v.number(),
          v.description('The maximum quantity the buyer can select for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMin: v.optional(
        v.pipe(
          v.number(),
          v.description('The minimum quantity the buyer can select for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the line item was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A text description of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.number(),
          v.description('The discount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountPercentage: v.optional(
        v.pipe(
          v.number(),
          v.description('The percentage discount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      effectiveUnitPrice: v.optional(
        v.pipe(
          v.number(),
          v.description('The effective price per unit after discounts.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description('An external identifier for the line item, used for integration purposes.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the line item.'),
        v.metadata({ examples: [null] }),
      ),
      images: v.optional(
        v.pipe(
          v.string(),
          v.description('A URL or identifier for images associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isEditablePrice: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the price of the line item is editable.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isOptional: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the line item is optional.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isParent: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether this line item is a parent line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      lineItemCurrencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('The currency code for the line item, following ISO 4217 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      mrr: v.optional(
        v.pipe(
          v.number(),
          v.description('The monthly recurring revenue for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the line item.'),
        v.metadata({ examples: [null] }),
      ),
      parentLineItemId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier for the parent line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      positionOnQuote: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The position of the line item on a quote, represented as an integer.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      postTaxAmount: v.optional(
        v.pipe(
          v.number(),
          v.description('The amount after taxes are applied.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      preDiscountAmount: v.optional(
        v.pipe(
          v.number(),
          v.description('The amount before any discounts are applied.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      price: v.optional(
        v.pipe(
          v.number(),
          v.description('The price of a single unit of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      priceBookId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier for the price book associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      pricing: PricingSchema,
      pricingModel: v.optional(
        v.pipe(
          v.picklist(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']),
          v.description(
            "The pricing model used for the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      productId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier for the product associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      productType: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of product for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      quantity: v.pipe(
        v.number(),
        v.description('The quantity of the line item, represented as a number.'),
        v.metadata({ examples: [null] }),
      ),
      rampKey: v.optional(
        v.pipe(
          v.string(),
          v.description('A key used to identify the ramp schedule for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingDayOfMonth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The day of the month when recurring billing occurs.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The end date for recurring billing, in ISO 8601 date format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingFrequency: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The frequency of recurring billing for the line item. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingNumberOfPayments: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The number of payments for the recurring billing cycle.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingPeriod: v.optional(
        v.pipe(
          v.string(),
          v.description('The period for recurring billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The start date for recurring billing, in ISO 8601 date format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingTerms: v.optional(
        v.pipe(
          v.picklist(['AUTOMATICALLY_RENEW', 'FIXED']),
          v.description(
            "The terms of recurring billing. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      richTextDescription: v.optional(
        v.pipe(
          v.string(),
          v.description('A rich text formatted description of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.string(),
          v.description('The stock keeping unit (SKU) identifier for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      tax: v.optional(
        v.pipe(
          v.number(),
          v.description('The tax amount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxAmount: v.optional(
        v.pipe(
          v.number(),
          v.description('The total tax amount for this line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('The tax category applicable to this line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxRateGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier for the tax rate group.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      tcv: v.optional(
        v.pipe(
          v.number(),
          v.description('The total contract value for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      termInMonths: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The term length for the line item in months.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      tierAmount: v.optional(
        v.pipe(
          v.number(),
          v.description('The tiered amount applicable to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      totalDiscount: v.optional(
        v.pipe(
          v.number(),
          v.description('The total discount amount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the line item was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      variantId: v.optional(
        v.pipe(
          v.string(),
          v.description('The identifier for the product variant associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'LineItem' }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const TaxResponseSchema = v.pipe(
  v.pipe(
    v.object({
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether this tax entry is archived. A boolean value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this tax entry was archived, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this tax entry was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for this tax entry.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('A descriptive label for this tax entry.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when this tax entry was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.number(),
          v.description('The numerical value of the tax.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      valueType: v.optional(
        v.pipe(
          v.picklist(['FIXED', 'PERCENT']),
          v.description("The type of value for the tax, which can be either 'FIXED' or 'PERCENT'."),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TaxResponse' }),
)

export type TaxResponse = v.InferOutput<typeof TaxResponseSchema>

export const PaymentLinkResponseSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedPaymentMethods: v.pipe(
        v.array(
          v.pipe(
            v.picklist(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA']),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      additionalFormFields: v.pipe(
        v.array(PaymentLinkFormFieldSchema),
        v.description('An array of additional form fields included in the payment link.'),
        v.metadata({ examples: [null] }),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the payment link is archived.'),
        v.metadata({ examples: [null] }),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the payment link was archived, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      automatedSalesTaxEnabled: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether automated sales tax is enabled for the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      businessUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The business unit ID associated with the payment link, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      checkoutFeeIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of checkout fee IDs associated with the payment link.'),
        v.metadata({ examples: [null] }),
      ),
      collectFullBillingAddress: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to collect the full billing address during checkout.',
        ),
        v.metadata({ examples: [null] }),
      ),
      collectShippingAddress: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to collect the shipping address during checkout.',
        ),
        v.metadata({ examples: [null] }),
      ),
      completedPurchaseCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of completed purchases made through this payment link.'),
        v.metadata({ examples: [null] }),
      ),
      createContractOnPurchase: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether a contract should be created upon purchase.'),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the payment link was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description('The currency code for the payment link, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      dealConfigurations: v.optional(DealConfigurationsSchema),
      descriptionHtml: v.optional(
        v.pipe(
          v.string(),
          v.description('The HTML description of the payment link, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountCodeEnabled: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether discount codes are enabled for the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      discounts: v.pipe(
        v.array(DiscountResponseSchema),
        v.description('An array of discount objects associated with the payment link.'),
        v.metadata({ examples: [null] }),
      ),
      domainId: v.optional(
        v.pipe(
          v.string(),
          v.description('The domain ID associated with the payment link, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      expirationSettings: v.optional(ExpirationSettingsSchema),
      fees: v.pipe(
        v.array(FeeResponseSchema),
        v.description('An array of fee objects associated with the payment link.'),
        v.metadata({ examples: [null] }),
      ),
      formGuid: v.pipe(
        v.string(),
        v.description('The form GUID associated with the payment link, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the payment link, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      includeEmailInSuccessRedirect: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include the email in the success redirect URL.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isOneTimeUseEnabled: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the payment link is enabled for one-time use.'),
        v.metadata({ examples: [null] }),
      ),
      lineItems: v.pipe(
        v.array(LineItemSchema),
        v.description('An array of line items associated with the payment link.'),
        v.metadata({ examples: [null] }),
      ),
      paymentLinkName: v.pipe(
        v.string(),
        v.description('The name of the payment link, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      paymentLinkUrl: v.pipe(
        v.string(),
        v.description('The URL of the payment link, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      state: v.pipe(
        v.picklist(['OFF', 'ON']),
        v.description(
          "The current state of the payment link, represented as a string. Valid values include 'ON' and 'OFF'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      storePaymentMethodAtCheckout: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether to store the payment method at checkout.'),
        v.metadata({ examples: [null] }),
      ),
      successUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL to redirect to upon successful payment, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxes: v.pipe(
        v.array(TaxResponseSchema),
        v.description('An array of tax objects associated with the payment link.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the payment link was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PaymentLinkResponse' }),
)

export type PaymentLinkResponse = v.InferOutput<typeof PaymentLinkResponseSchema>

export const CollectionResponsePaymentLinkResponseForwardPagingSchema = v.pipe(
  v.pipe(
    v.object({
      paging: v.optional(ForwardPagingSchema),
      results: v.pipe(
        v.array(PaymentLinkResponseSchema),
        v.description(
          'An array of PaymentLinkResponse objects, each representing a payment link with its associated details.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponsePaymentLinkResponseForwardPaging' }),
)

export type CollectionResponsePaymentLinkResponseForwardPaging = v.InferOutput<
  typeof CollectionResponsePaymentLinkResponseForwardPagingSchema
>

export const DiscountRequestSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('A descriptive label for the discount. This is a string.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.number(),
        v.description('The numerical value of the discount to be applied. This is a number.'),
        v.metadata({ examples: [null] }),
      ),
      valueType: v.pipe(
        v.picklist(['FIXED', 'PERCENT']),
        v.description("The type of discount value, which can either be 'FIXED' or 'PERCENT'."),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DiscountRequest' }),
)

export type DiscountRequest = v.InferOutput<typeof DiscountRequestSchema>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('The status code associated with the error detail'),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the field or parameter in which the error was found.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description('further information about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FeeRequestSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.string(),
        v.description('A descriptive label for the fee, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The numerical value of the fee. This is a number representing either a fixed amount or a percentage, depending on the valueType.',
        ),
        v.metadata({ examples: [null] }),
      ),
      valueType: v.pipe(
        v.picklist(['FIXED', 'PERCENT']),
        v.description(
          "The type of the fee value, indicating whether it is a fixed amount or a percentage. Valid values include 'FIXED' and 'PERCENT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FeeRequest' }),
)

export type FeeRequest = v.InferOutput<typeof FeeRequestSchema>

export const PriceUpdateEntrySchema = v.pipe(
  v.pipe(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description(
          'The currency code in which the price is specified, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      maxQuantity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum quantity for which this price is applicable, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      price: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'An object representing the price details. The specific structure of this object is not detailed in the specification.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PriceUpdateEntry' }),
)

export type PriceUpdateEntry = v.InferOutput<typeof PriceUpdateEntrySchema>

export const PricingFullUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      prices: v.pipe(
        v.array(PriceUpdateEntrySchema),
        v.description(
          'An array of PriceUpdateEntry objects, each specifying the price details such as currency code and price amount for different quantities.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pricingModel: v.pipe(
        v.picklist(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME']),
        v.description(
          "The pricing model applied to the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PricingFullUpdateRequest' }),
)

export type PricingFullUpdateRequest = v.InferOutput<typeof PricingFullUpdateRequestSchema>

export const LineItemCloneCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      allowBuyerSelectedQuantity: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'An object indicating whether the buyer can select the quantity of the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingCycleAnchorDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'An object representing the anchor date for the billing cycle of the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An object representing the number of days to delay the start of billing for the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayMonths: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An object representing the number of months to delay the start of billing for the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMax: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'An object representing the maximum quantity the buyer can select for the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMin: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'An object representing the minimum quantity the buyer can select for the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the description of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing the discount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountPercentage: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing the discount percentage applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing an external identifier for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      images: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the images associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isEditablePrice: v.optional(
        v.pipe(
          v.boolean(),
          v.description('An object indicating whether the price of the line item is editable.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isOptional: v.optional(
        v.pipe(
          v.boolean(),
          v.description('An object indicating whether the line item is optional.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      lineItemCurrencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the currency code for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      mode: v.pipe(
        v.optional(v.literal('CLONE'), 'CLONE'),
        v.description(
          "A string indicating the mode of the line item creation, which is 'CLONE' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the name of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      positionOnQuote: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An object representing the position of the line item on the quote.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      priceBookId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the price book ID associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      pricing: PricingFullUpdateRequestSchema,
      productType: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the type of product for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing the quantity of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'An object representing the end date for recurring billing of the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingFrequency: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'An object representing the frequency of recurring billing for the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingPeriod: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the billing period for recurring billing of the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'An object representing the start date for recurring billing of the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      richTextDescription: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the rich text description of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the stock keeping unit (SKU) of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sourceLineItemId: v.pipe(
        v.string(),
        v.description('A string representing the ID of the source line item being cloned.'),
        v.metadata({ examples: [null] }),
      ),
      taxCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the tax category of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxRateGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the tax rate group ID for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      variantId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the variant ID of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'LineItemCloneCreateRequest' }),
)

export type LineItemCloneCreateRequest = v.InferOutput<typeof LineItemCloneCreateRequestSchema>

export const LineItemCustomCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      allowBuyerSelectedQuantity: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean specifying if the buyer can select the quantity of the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingCycleAnchorDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'A string in date format representing the anchor date for the billing cycle.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the number of days to delay the start of billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayMonths: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the number of months to delay the start of billing.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMax: v.optional(
        v.pipe(
          v.number(),
          v.description('A number indicating the maximum quantity the buyer can select.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMin: v.optional(
        v.pipe(
          v.number(),
          v.description('A number indicating the minimum quantity the buyer can select.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a description of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.number(),
          v.description('A number representing the discount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountPercentage: v.optional(
        v.pipe(
          v.number(),
          v.description('A number indicating the discount percentage applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing an external identifier for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      images: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string containing URLs or identifiers for images associated with the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      isEditablePrice: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the price of the line item is editable.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isOptional: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the line item is optional.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      lineItemCurrencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the currency code for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      mode: v.pipe(
        v.optional(v.literal('CUSTOM'), 'CUSTOM'),
        v.description(
          "A string that indicates the mode of the line item, which is set to 'CUSTOM'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A string representing the name of the line item.'),
        v.metadata({ examples: [null] }),
      ),
      positionOnQuote: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the position of the line item on a quote.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      priceBookId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that identifies the price book associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      pricing: PricingFullUpdateRequestSchema,
      productId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that identifies the product associated with the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      productType: v.optional(
        v.pipe(
          v.string(),
          v.description('A string indicating the type of product for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      quantity: v.pipe(
        v.number(),
        v.description('A number indicating the quantity of the line item.'),
        v.metadata({ examples: [null] }),
      ),
      recurringBillingEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('A string in date format indicating the end date of recurring billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingFrequency: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "A string specifying the frequency of recurring billing. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingPeriod: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the period of recurring billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('A string in date format indicating the start date of recurring billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      richTextDescription: v.optional(
        v.pipe(
          v.string(),
          v.description('A string containing a rich text description of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the stock keeping unit (SKU) of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the tax category of the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxRateGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description('The tax rate group ID associated with the line item as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      variantId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the variant identifier of the product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'LineItemCustomCreateRequest' }),
)

export type LineItemCustomCreateRequest = v.InferOutput<typeof LineItemCustomCreateRequestSchema>

export const LineItemFromProductCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      allowBuyerSelectedQuantity: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'An object indicating whether the buyer can select the quantity of the product.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingCycleAnchorDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('An object representing the anchor date for the billing cycle.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An object representing the number of days to delay the start of billing.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      billingStartDelayMonths: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An object representing the number of months to delay the start of billing.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMax: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing the maximum quantity the buyer can select.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      buyerSelectedQuantityMin: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing the minimum quantity the buyer can select.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the description of the product associated with the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing any discount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountPercentage: v.optional(
        v.pipe(
          v.number(),
          v.description('An object representing the percentage discount applied to the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      externalId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing an external identifier for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      images: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing images associated with the product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isEditablePrice: v.optional(
        v.pipe(
          v.boolean(),
          v.description('An object indicating whether the price of the line item is editable.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isOptional: v.optional(
        v.pipe(
          v.boolean(),
          v.description('An object indicating whether the line item is optional.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      lineItemCurrencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the currency code for the line item.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      mode: v.pipe(
        v.optional(v.literal('FROM_PRODUCT'), 'FROM_PRODUCT'),
        v.description(
          "A string indicating the mode of the line item creation. The default and only valid value is 'FROM_PRODUCT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the name of the product associated with the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      positionOnQuote: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An object representing the position of the line item on a quote.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      priceBookId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the ID of the price book associated with the product.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      pricing: PricingFullUpdateRequestSchema,
      productId: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier of the product.'),
        v.metadata({ examples: [null] }),
      ),
      productType: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the type of product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'An object representing the quantity of the product to be included in the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('An object representing the end date of the recurring billing cycle.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingFrequency: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'An object representing the frequency of recurring billing for the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingPeriod: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the period of the recurring billing cycle.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      recurringBillingStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('An object representing the start date of the recurring billing cycle.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      richTextDescription: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing a rich text description of the product associated with the line item.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the stock keeping unit (SKU) of the product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the tax category of the product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxRateGroupId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the tax rate group ID for the product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      variantId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the variant ID of the product.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'LineItemFromProductCreateRequest' }),
)

export type LineItemFromProductCreateRequest = v.InferOutput<
  typeof LineItemFromProductCreateRequestSchema
>

export const TaxRequestSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.string(),
        v.description(
          'A string that provides a label or description for the tax, used for identification or display purposes.',
        ),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.number(),
        v.description(
          'The numeric value of the tax. It represents the amount or percentage, depending on the valueType.',
        ),
        v.metadata({ examples: [null] }),
      ),
      valueType: v.pipe(
        v.picklist(['FIXED', 'PERCENT']),
        v.description(
          "A string indicating the type of tax value. Valid values are 'FIXED' for a fixed amount and 'PERCENT' for a percentage-based tax.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TaxRequest' }),
)

export type TaxRequest = v.InferOutput<typeof TaxRequestSchema>

export const PaymentLinkCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedPaymentMethods: v.pipe(
        v.array(
          v.pipe(
            v.picklist(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA']),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      additionalFormFields: v.pipe(
        v.array(PaymentLinkFormFieldSchema),
        v.description(
          'An array of PaymentLinkFormField objects representing additional form fields to be included in the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      automatedSalesTaxEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether automated sales tax is enabled.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      businessUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the business unit ID associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      collectFullBillingAddress: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether to collect the full billing address during checkout.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      collectShippingAddress: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether the shipping address should be collected during checkout.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createContractOnPurchase: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether to create a contract upon purchase.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      currencyCode: v.pipe(
        v.string(),
        v.description('The currency code for the payment, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      dealConfigurations: v.optional(DealConfigurationsSchema),
      descriptionHtml: v.optional(
        v.pipe(
          v.string(),
          v.description('A string containing the HTML description of the payment link.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discount: v.optional(DiscountRequestSchema),
      discountCodeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether discount codes are enabled for the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountObjectId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the object ID of a discount associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      domainId: v.optional(
        v.pipe(
          v.string(),
          v.description('The domain ID associated with the payment link, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      enableDefaultCheckoutFees: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether default checkout fees are enabled.'),
        v.metadata({ examples: [null] }),
      ),
      expirationSettings: v.optional(ExpirationSettingsSchema),
      feeObjectIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of fee objects associated with the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      fees: v.pipe(
        v.array(FeeRequestSchema),
        v.description(
          'An array of FeeRequest objects, representing the fees to be applied to the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      includeEmailInSuccessRedirect: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include the email in the success redirect URL.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isOneTimeUseEnabled: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the payment link is enabled for one-time use.'),
        v.metadata({ examples: [null] }),
      ),
      lineItemObjectIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of line item object IDs associated with the payment link, each represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lineItems: v.pipe(
        v.array(
          v.pipe(
            v.union([
              LineItemCustomCreateRequestSchema,
              LineItemFromProductCreateRequestSchema,
              LineItemCloneCreateRequestSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of line items, which can be custom, from a product, or cloned, as defined by their respective schemas.',
        ),
        v.metadata({ examples: [null] }),
      ),
      paymentLinkName: v.pipe(
        v.string(),
        v.description('The name of the payment link. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      state: v.pipe(
        v.picklist(['OFF', 'ON']),
        v.description(
          "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      storePaymentMethodAtCheckout: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether to store the payment method at checkout.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      successUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that defines the URL to redirect to upon successful payment.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxObjectIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of string IDs representing tax objects associated with the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      taxes: v.pipe(
        v.array(TaxRequestSchema),
        v.description(
          'An array of TaxRequest objects, each representing a tax associated with the payment link.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PaymentLinkCreateRequest' }),
)

export type PaymentLinkCreateRequest = v.InferOutput<typeof PaymentLinkCreateRequestSchema>

export const PaymentLinkUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedPaymentMethods: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist([
                'CREDIT_OR_DEBIT_CARD',
                'ACH',
                'SEPA',
                'BACS',
                'PADS',
                'AFFIRM',
                'KLARNA',
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      additionalFormFields: v.optional(
        v.pipe(
          v.array(PaymentLinkFormFieldSchema),
          v.description(
            'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      automatedSalesTaxEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether automated sales tax is enabled.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      businessUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the business unit ID associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      collectFullBillingAddress: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether to collect the full billing address during checkout.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      collectShippingAddress: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether to collect the shipping address during checkout.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createContractOnPurchase: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether a contract should be created upon purchase.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      currencyCode: v.optional(
        v.pipe(
          v.string(),
          v.description('The currency code for the payment link, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      dealConfigurations: DealConfigurationsSchema,
      descriptionHtml: v.optional(
        v.pipe(
          v.string(),
          v.description('An object containing the HTML description of the payment link.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      discount: v.optional(DiscountRequestSchema),
      discountCodeEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether discount codes are enabled for the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      discountObjectId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the discount object ID associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      domainId: v.optional(
        v.pipe(
          v.string(),
          v.description('An object representing the domain ID associated with the payment link.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      enableDefaultCheckoutFees: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether default checkout fees are enabled.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      expirationSettings: ExpirationSettingsSchema,
      feeObjectIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of fee objects associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      fees: v.optional(
        v.pipe(
          v.array(FeeRequestSchema),
          v.description(
            'An array of FeeRequest objects representing the fees associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeEmailInSuccessRedirect: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether to include the email in the success redirect.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      isOneTimeUseEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether the payment link is enabled for one-time use.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      lineItemObjectIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of line item objects associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      lineItems: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.union([
                LineItemCustomCreateRequestSchema,
                LineItemFromProductCreateRequestSchema,
                LineItemCloneCreateRequestSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      paymentLinkName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the payment link, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.picklist(['OFF', 'ON']),
          v.description(
            "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      storePaymentMethodAtCheckout: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether the payment method should be stored at checkout.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      successUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing the success URL where the user is redirected after a successful transaction.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxObjectIds: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of tax objects associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      taxes: v.optional(
        v.pipe(
          v.array(TaxRequestSchema),
          v.description(
            'An array of TaxRequest objects representing the taxes associated with the payment link.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PaymentLinkUpdateRequest' }),
)

export type PaymentLinkUpdateRequest = v.InferOutput<typeof PaymentLinkUpdateRequestSchema>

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
