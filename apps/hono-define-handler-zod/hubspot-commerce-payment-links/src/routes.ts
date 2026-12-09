import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token that indicates the position after the last item in the current page, used to fetch the next page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const FormFieldOptionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A string providing additional information or context about the form field option.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A string representing the display name of the form field option.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'A string representing the underlying value associated with the form field option.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FormFieldOption = z.infer<typeof FormFieldOptionSchema>

export const PaymentLinkFormFieldSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'A description of the form field, providing additional context or instructions, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    isRequired: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this form field is required to be filled out.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description:
          'The label for the form field, which is displayed to users, represented as a string.',
        examples: [null],
      }),
    objectType: z
      .enum(['COMPANY', 'CONTACT'])
      .meta({
        description:
          "The type of object this form field is associated with, represented as a string. Valid values include 'CONTACT' and 'COMPANY'.",
        examples: [null],
      }),
    options: z
      .array(FormFieldOptionSchema)
      .meta({
        description:
          'An array of options available for this form field, each represented as a FormFieldOption object.',
        examples: [null],
      }),
    propertyName: z
      .string()
      .meta({
        description:
          'The name of the property associated with this form field, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PaymentLinkFormField = z.infer<typeof PaymentLinkFormFieldSchema>

export const DealConfigurationsSchema = z
  .object({
    createNewDealOnPurchase: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether a new deal should be created in HubSpot upon a purchase. Required field.',
        examples: [null],
      }),
    pipelineStageId: z
      .string()
      .meta({
        description:
          'The identifier for the pipeline stage where the new deal will be placed. This is a string value.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type DealConfigurations = z.infer<typeof DealConfigurationsSchema>

export const DiscountResponseSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'Indicates whether this discount has been archived. A boolean value.',
        examples: [null],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this discount was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this discount was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this discount.', examples: [null] }),
    label: z
      .string()
      .meta({ description: 'A descriptive label for the discount.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this discount was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The numerical value of the discount.', examples: [null] })
      .exactOptional(),
    valueType: z
      .enum(['FIXED', 'PERCENT'])
      .meta({
        description: "The type of discount value, which can be either 'FIXED' or 'PERCENT'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type DiscountResponse = z.infer<typeof DiscountResponseSchema>

export const ExpirationSettingsSchema = z
  .object({
    expirationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the payment link will expire, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    maxPurchases: z
      .int32()
      .meta({
        description:
          'The maximum number of purchases allowed for this payment link. It is an integer value.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExpirationSettings = z.infer<typeof ExpirationSettingsSchema>

export const FeeResponseSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'Indicates whether this fee has been archived. A boolean value.',
        examples: [null],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this fee was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this fee was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier for this fee.', examples: [null] }),
    label: z
      .string()
      .meta({ description: 'A descriptive label for the fee.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this fee was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .number()
      .meta({
        description: 'The monetary value of the fee. A number representing the fee amount.',
        examples: [null],
      })
      .exactOptional(),
    valueType: z
      .enum(['FIXED', 'PERCENT'])
      .meta({
        description: "The type of value for the fee, which can be either 'FIXED' or 'PERCENT'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type FeeResponse = z.infer<typeof FeeResponseSchema>

export const PriceEntrySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description: 'The currency code for the price, represented as a string.',
        examples: [null],
      }),
    maxQuantity: z
      .int32()
      .meta({
        description:
          'The maximum quantity for which this price is applicable, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    price: z
      .number()
      .meta({ description: 'The price of the item, represented as a number.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PriceEntry = z.infer<typeof PriceEntrySchema>

export const PricingSchema = z
  .object({
    prices: z
      .array(PriceEntrySchema)
      .meta({
        description:
          'An array of price entries, each detailing a specific price point within the pricing model.',
        examples: [null],
      }),
    pricingModel: z
      .enum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'])
      .meta({
        description:
          "The type of pricing model applied. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Pricing = z.infer<typeof PricingSchema>

export const LineItemSchema = z
  .object({
    acv: z
      .number()
      .meta({ description: 'The annual contract value for the line item.', examples: [null] })
      .exactOptional(),
    allowBuyerSelectedQuantity: z
      .boolean()
      .meta({
        description: 'Indicates whether the buyer can select the quantity of the line item.',
        examples: [null],
      })
      .exactOptional(),
    amount: z
      .number()
      .meta({
        description:
          'The total amount for the line item, calculated as price multiplied by quantity.',
        examples: [null],
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: 'Indicates whether the line item is archived.', examples: [null] })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the line item was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    arr: z
      .number()
      .meta({ description: 'The annual recurring revenue for the line item.', examples: [null] })
      .exactOptional(),
    billingCycleAnchorDate: z.iso
      .date()
      .meta({
        description: 'The anchor date for the billing cycle, in ISO 8601 date format.',
        examples: [null],
      })
      .exactOptional(),
    billingPeriodEndDate: z.iso
      .date()
      .meta({
        description: 'The end date of the billing period, in ISO 8601 date format.',
        examples: [null],
      })
      .exactOptional(),
    billingPeriodStartDate: z.iso
      .date()
      .meta({
        description: 'The start date of the billing period, in ISO 8601 date format.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayDays: z
      .int32()
      .meta({ description: 'The number of days to delay the start of billing.', examples: [null] })
      .exactOptional(),
    billingStartDelayMonths: z
      .int32()
      .meta({
        description: 'The number of months to delay the start of billing.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayType: z
      .enum([
        'HS_BILLING_START_DELAY_DAYS',
        'HS_BILLING_START_DELAY_MONTHS',
        'HS_RECURRING_BILLING_START_DATE',
      ])
      .meta({
        description:
          "The type of delay for the start of billing. Valid values include 'HS_BILLING_START_DELAY_DAYS', 'HS_BILLING_START_DELAY_MONTHS', and 'HS_RECURRING_BILLING_START_DATE'.",
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMax: z
      .number()
      .meta({
        description: 'The maximum quantity the buyer can select for the line item.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMin: z
      .number()
      .meta({
        description: 'The minimum quantity the buyer can select for the line item.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the line item was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A text description of the line item.', examples: [null] })
      .exactOptional(),
    discount: z
      .number()
      .meta({ description: 'The discount applied to the line item.', examples: [null] })
      .exactOptional(),
    discountPercentage: z
      .number()
      .meta({ description: 'The percentage discount applied to the line item.', examples: [null] })
      .exactOptional(),
    effectiveUnitPrice: z
      .number()
      .meta({ description: 'The effective price per unit after discounts.', examples: [null] })
      .exactOptional(),
    externalId: z
      .string()
      .meta({
        description: 'An external identifier for the line item, used for integration purposes.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the line item.', examples: [null] }),
    images: z
      .string()
      .meta({
        description: 'A URL or identifier for images associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    isEditablePrice: z
      .boolean()
      .meta({
        description: 'Indicates whether the price of the line item is editable.',
        examples: [null],
      })
      .exactOptional(),
    isOptional: z
      .boolean()
      .meta({ description: 'Indicates whether the line item is optional.', examples: [null] })
      .exactOptional(),
    isParent: z
      .boolean()
      .meta({
        description: 'Indicates whether this line item is a parent line item.',
        examples: [null],
      })
      .exactOptional(),
    lineItemCurrencyCode: z
      .string()
      .meta({
        description: 'The currency code for the line item, following ISO 4217 format.',
        examples: [null],
      })
      .exactOptional(),
    mrr: z
      .number()
      .meta({ description: 'The monthly recurring revenue for the line item.', examples: [null] })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the line item.', examples: [null] }),
    parentLineItemId: z
      .string()
      .meta({ description: 'The unique identifier for the parent line item.', examples: [null] })
      .exactOptional(),
    positionOnQuote: z
      .int32()
      .meta({
        description: 'The position of the line item on a quote, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    postTaxAmount: z
      .number()
      .meta({ description: 'The amount after taxes are applied.', examples: [null] })
      .exactOptional(),
    preDiscountAmount: z
      .number()
      .meta({ description: 'The amount before any discounts are applied.', examples: [null] })
      .exactOptional(),
    price: z
      .number()
      .meta({ description: 'The price of a single unit of the line item.', examples: [null] })
      .exactOptional(),
    priceBookId: z
      .string()
      .meta({
        description: 'The identifier for the price book associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    pricing: PricingSchema,
    pricingModel: z
      .enum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'])
      .meta({
        description:
          "The pricing model used for the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        examples: [null],
      })
      .exactOptional(),
    productId: z
      .string()
      .meta({
        description: 'The identifier for the product associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    productType: z
      .string()
      .meta({ description: 'The type of product for the line item.', examples: [null] })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description: 'The quantity of the line item, represented as a number.',
        examples: [null],
      }),
    rampKey: z
      .string()
      .meta({
        description: 'A key used to identify the ramp schedule for the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingDayOfMonth: z
      .int32()
      .meta({
        description: 'The day of the month when recurring billing occurs.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingEndDate: z.iso
      .date()
      .meta({
        description: 'The end date for recurring billing, in ISO 8601 date format.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingFrequency: z
      .enum([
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
      ])
      .meta({
        description:
          "The frequency of recurring billing for the line item. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
        examples: [null],
      })
      .exactOptional(),
    recurringBillingNumberOfPayments: z
      .int32()
      .meta({
        description: 'The number of payments for the recurring billing cycle.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingPeriod: z
      .string()
      .meta({ description: 'The period for recurring billing.', examples: [null] })
      .exactOptional(),
    recurringBillingStartDate: z.iso
      .date()
      .meta({
        description: 'The start date for recurring billing, in ISO 8601 date format.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingTerms: z
      .enum(['AUTOMATICALLY_RENEW', 'FIXED'])
      .meta({
        description:
          "The terms of recurring billing. Valid values include 'AUTOMATICALLY_RENEW' and 'FIXED'.",
        examples: [null],
      })
      .exactOptional(),
    richTextDescription: z
      .string()
      .meta({
        description: 'A rich text formatted description of the line item.',
        examples: [null],
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({
        description: 'The stock keeping unit (SKU) identifier for the line item.',
        examples: [null],
      })
      .exactOptional(),
    tax: z
      .number()
      .meta({ description: 'The tax amount applied to the line item.', examples: [null] })
      .exactOptional(),
    taxAmount: z
      .number()
      .meta({ description: 'The total tax amount for this line item.', examples: [null] })
      .exactOptional(),
    taxCategory: z
      .string()
      .meta({ description: 'The tax category applicable to this line item.', examples: [null] })
      .exactOptional(),
    taxRateGroupId: z
      .string()
      .meta({ description: 'The unique identifier for the tax rate group.', examples: [null] })
      .exactOptional(),
    tcv: z
      .number()
      .meta({ description: 'The total contract value for the line item.', examples: [null] })
      .exactOptional(),
    termInMonths: z
      .int32()
      .meta({ description: 'The term length for the line item in months.', examples: [null] })
      .exactOptional(),
    tierAmount: z
      .number()
      .meta({ description: 'The tiered amount applicable to the line item.', examples: [null] })
      .exactOptional(),
    totalDiscount: z
      .number()
      .meta({
        description: 'The total discount amount applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the line item was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    variantId: z
      .string()
      .meta({
        description: 'The identifier for the product variant associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type LineItem = z.infer<typeof LineItemSchema>

export const TaxResponseSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'Indicates whether this tax entry is archived. A boolean value.',
        examples: [null],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this tax entry was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this tax entry was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for this tax entry.', examples: [null] }),
    label: z
      .string()
      .meta({ description: 'A descriptive label for this tax entry.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this tax entry was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .number()
      .meta({ description: 'The numerical value of the tax.', examples: [null] })
      .exactOptional(),
    valueType: z
      .enum(['FIXED', 'PERCENT'])
      .meta({
        description: "The type of value for the tax, which can be either 'FIXED' or 'PERCENT'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type TaxResponse = z.infer<typeof TaxResponseSchema>

export const PaymentLinkResponseSchema = z
  .object({
    acceptedPaymentMethods: z
      .array(
        z
          .enum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        examples: [null],
      }),
    additionalFormFields: z
      .array(PaymentLinkFormFieldSchema)
      .meta({
        description: 'An array of additional form fields included in the payment link.',
        examples: [null],
      }),
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the payment link is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the payment link was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    automatedSalesTaxEnabled: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether automated sales tax is enabled for the payment link.',
        examples: [null],
      }),
    businessUnitId: z
      .string()
      .meta({
        description:
          'The business unit ID associated with the payment link, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    checkoutFeeIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of checkout fee IDs associated with the payment link.',
        examples: [null],
      }),
    collectFullBillingAddress: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
        examples: [null],
      }),
    collectShippingAddress: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to collect the shipping address during checkout.',
        examples: [null],
      }),
    completedPurchaseCount: z
      .int32()
      .meta({
        description: 'The number of completed purchases made through this payment link.',
        examples: [null],
      }),
    createContractOnPurchase: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether a contract should be created upon purchase.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the payment link was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description: 'The currency code for the payment link, represented as a string.',
        examples: [null],
      }),
    dealConfigurations: DealConfigurationsSchema.exactOptional(),
    descriptionHtml: z
      .string()
      .meta({
        description: 'The HTML description of the payment link, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    discountCodeEnabled: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
        examples: [null],
      }),
    discounts: z
      .array(DiscountResponseSchema)
      .meta({
        description: 'An array of discount objects associated with the payment link.',
        examples: [null],
      }),
    domainId: z
      .string()
      .meta({
        description: 'The domain ID associated with the payment link, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    expirationSettings: ExpirationSettingsSchema.exactOptional(),
    fees: z
      .array(FeeResponseSchema)
      .meta({
        description: 'An array of fee objects associated with the payment link.',
        examples: [null],
      }),
    formGuid: z
      .string()
      .meta({
        description: 'The form GUID associated with the payment link, represented as a string.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the payment link, represented as a string.',
        examples: [null],
      }),
    includeEmailInSuccessRedirect: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include the email in the success redirect URL.',
        examples: [null],
      }),
    isOneTimeUseEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the payment link is enabled for one-time use.',
        examples: [null],
      }),
    lineItems: z
      .array(LineItemSchema)
      .meta({
        description: 'An array of line items associated with the payment link.',
        examples: [null],
      }),
    paymentLinkName: z
      .string()
      .meta({
        description: 'The name of the payment link, represented as a string.',
        examples: [null],
      }),
    paymentLinkUrl: z
      .string()
      .meta({
        description: 'The URL of the payment link, represented as a string.',
        examples: [null],
      }),
    state: z
      .enum(['OFF', 'ON'])
      .meta({
        description:
          "The current state of the payment link, represented as a string. Valid values include 'ON' and 'OFF'.",
        examples: [null],
      }),
    storePaymentMethodAtCheckout: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to store the payment method at checkout.',
        examples: [null],
      }),
    successUrl: z
      .string()
      .meta({
        description: 'The URL to redirect to upon successful payment, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    taxes: z
      .array(TaxResponseSchema)
      .meta({
        description: 'An array of tax objects associated with the payment link.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the payment link was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PaymentLinkResponse = z.infer<typeof PaymentLinkResponseSchema>

export const CollectionResponsePaymentLinkResponseForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PaymentLinkResponseSchema)
      .meta({
        description:
          'An array of PaymentLinkResponse objects, each representing a payment link with its associated details.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePaymentLinkResponseForwardPaging = z.infer<
  typeof CollectionResponsePaymentLinkResponseForwardPagingSchema
>

export const DiscountRequestSchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'A descriptive label for the discount. This is a string.',
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description: 'The numerical value of the discount to be applied. This is a number.',
        examples: [null],
      }),
    valueType: z
      .enum(['FIXED', 'PERCENT'])
      .meta({
        description: "The type of discount value, which can either be 'FIXED' or 'PERCENT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type DiscountRequest = z.infer<typeof DiscountRequestSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const FeeRequestSchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'A descriptive label for the fee, represented as a string.',
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description:
          'The numerical value of the fee. This is a number representing either a fixed amount or a percentage, depending on the valueType.',
        examples: [null],
      }),
    valueType: z
      .enum(['FIXED', 'PERCENT'])
      .meta({
        description:
          "The type of the fee value, indicating whether it is a fixed amount or a percentage. Valid values include 'FIXED' and 'PERCENT'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FeeRequest = z.infer<typeof FeeRequestSchema>

export const PriceUpdateEntrySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({
        description: 'The currency code in which the price is specified, represented as a string.',
        examples: [null],
      }),
    maxQuantity: z
      .int32()
      .meta({
        description:
          'The maximum quantity for which this price is applicable, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    price: z
      .number()
      .meta({
        description:
          'An object representing the price details. The specific structure of this object is not detailed in the specification.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PriceUpdateEntry = z.infer<typeof PriceUpdateEntrySchema>

export const PricingFullUpdateRequestSchema = z
  .object({
    prices: z
      .array(PriceUpdateEntrySchema)
      .meta({
        description:
          'An array of PriceUpdateEntry objects, each specifying the price details such as currency code and price amount for different quantities.',
        examples: [null],
      }),
    pricingModel: z
      .enum(['FLAT', 'GRADUATED', 'STAIRSTEP', 'VOLUME'])
      .meta({
        description:
          "The pricing model applied to the line item. Valid values include 'FLAT', 'GRADUATED', 'STAIRSTEP', and 'VOLUME'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PricingFullUpdateRequest = z.infer<typeof PricingFullUpdateRequestSchema>

export const LineItemCloneCreateRequestSchema = z
  .object({
    allowBuyerSelectedQuantity: z
      .boolean()
      .meta({
        description:
          'An object indicating whether the buyer can select the quantity of the line item.',
        examples: [null],
      })
      .exactOptional(),
    billingCycleAnchorDate: z.iso
      .date()
      .meta({
        description:
          'An object representing the anchor date for the billing cycle of the line item.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayDays: z
      .int32()
      .meta({
        description:
          'An object representing the number of days to delay the start of billing for the line item.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayMonths: z
      .int32()
      .meta({
        description:
          'An object representing the number of months to delay the start of billing for the line item.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMax: z
      .number()
      .meta({
        description:
          'An object representing the maximum quantity the buyer can select for the line item.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMin: z
      .number()
      .meta({
        description:
          'An object representing the minimum quantity the buyer can select for the line item.',
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'An object representing the description of the line item.',
        examples: [null],
      })
      .exactOptional(),
    discount: z
      .number()
      .meta({
        description: 'An object representing the discount applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    discountPercentage: z
      .number()
      .meta({
        description: 'An object representing the discount percentage applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    externalId: z
      .string()
      .meta({
        description: 'An object representing an external identifier for the line item.',
        examples: [null],
      })
      .exactOptional(),
    images: z
      .string()
      .meta({
        description: 'An object representing the images associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    isEditablePrice: z
      .boolean()
      .meta({
        description: 'An object indicating whether the price of the line item is editable.',
        examples: [null],
      })
      .exactOptional(),
    isOptional: z
      .boolean()
      .meta({
        description: 'An object indicating whether the line item is optional.',
        examples: [null],
      })
      .exactOptional(),
    lineItemCurrencyCode: z
      .string()
      .meta({
        description: 'An object representing the currency code for the line item.',
        examples: [null],
      })
      .exactOptional(),
    mode: z
      .literal('CLONE')
      .default('CLONE')
      .meta({
        description:
          "A string indicating the mode of the line item creation, which is 'CLONE' for this component.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'An object representing the name of the line item.', examples: [null] })
      .exactOptional(),
    positionOnQuote: z
      .int32()
      .meta({
        description: 'An object representing the position of the line item on the quote.',
        examples: [null],
      })
      .exactOptional(),
    priceBookId: z
      .string()
      .meta({
        description: 'An object representing the price book ID associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    pricing: PricingFullUpdateRequestSchema,
    productType: z
      .string()
      .meta({
        description: 'An object representing the type of product for the line item.',
        examples: [null],
      })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description: 'An object representing the quantity of the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingEndDate: z.iso
      .date()
      .meta({
        description: 'An object representing the end date for recurring billing of the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingFrequency: z
      .enum([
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
      ])
      .meta({
        description: 'An object representing the frequency of recurring billing for the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingPeriod: z
      .string()
      .meta({
        description:
          'An object representing the billing period for recurring billing of the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingStartDate: z.iso
      .date()
      .meta({
        description:
          'An object representing the start date for recurring billing of the line item.',
        examples: [null],
      })
      .exactOptional(),
    richTextDescription: z
      .string()
      .meta({
        description: 'An object representing the rich text description of the line item.',
        examples: [null],
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({
        description: 'An object representing the stock keeping unit (SKU) of the line item.',
        examples: [null],
      })
      .exactOptional(),
    sourceLineItemId: z
      .string()
      .meta({
        description: 'A string representing the ID of the source line item being cloned.',
        examples: [null],
      }),
    taxCategory: z
      .string()
      .meta({
        description: 'An object representing the tax category of the line item.',
        examples: [null],
      })
      .exactOptional(),
    taxRateGroupId: z
      .string()
      .meta({
        description: 'An object representing the tax rate group ID for the line item.',
        examples: [null],
      })
      .exactOptional(),
    variantId: z
      .string()
      .meta({
        description: 'An object representing the variant ID of the line item.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type LineItemCloneCreateRequest = z.infer<typeof LineItemCloneCreateRequestSchema>

export const LineItemCustomCreateRequestSchema = z
  .object({
    allowBuyerSelectedQuantity: z
      .boolean()
      .meta({
        description: 'A boolean specifying if the buyer can select the quantity of the line item.',
        examples: [null],
      })
      .exactOptional(),
    billingCycleAnchorDate: z.iso
      .date()
      .meta({
        description: 'A string in date format representing the anchor date for the billing cycle.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayDays: z
      .int32()
      .meta({
        description: 'An integer indicating the number of days to delay the start of billing.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayMonths: z
      .int32()
      .meta({
        description: 'An integer indicating the number of months to delay the start of billing.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMax: z
      .number()
      .meta({
        description: 'A number indicating the maximum quantity the buyer can select.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMin: z
      .number()
      .meta({
        description: 'A number indicating the minimum quantity the buyer can select.',
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A string providing a description of the line item.', examples: [null] })
      .exactOptional(),
    discount: z
      .number()
      .meta({
        description: 'A number representing the discount applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    discountPercentage: z
      .number()
      .meta({
        description: 'A number indicating the discount percentage applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    externalId: z
      .string()
      .meta({
        description: 'A string representing an external identifier for the line item.',
        examples: [null],
      })
      .exactOptional(),
    images: z
      .string()
      .meta({
        description:
          'A string containing URLs or identifiers for images associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    isEditablePrice: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the price of the line item is editable.',
        examples: [null],
      })
      .exactOptional(),
    isOptional: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the line item is optional.',
        examples: [null],
      })
      .exactOptional(),
    lineItemCurrencyCode: z
      .string()
      .meta({
        description: 'A string representing the currency code for the line item.',
        examples: [null],
      })
      .exactOptional(),
    mode: z
      .literal('CUSTOM')
      .default('CUSTOM')
      .meta({
        description: "A string that indicates the mode of the line item, which is set to 'CUSTOM'.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the line item.', examples: [null] }),
    positionOnQuote: z
      .int32()
      .meta({
        description: 'An integer indicating the position of the line item on a quote.',
        examples: [null],
      })
      .exactOptional(),
    priceBookId: z
      .string()
      .meta({
        description: 'A string that identifies the price book associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    pricing: PricingFullUpdateRequestSchema,
    productId: z
      .string()
      .meta({
        description: 'A string that identifies the product associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    productType: z
      .string()
      .meta({
        description: 'A string indicating the type of product for the line item.',
        examples: [null],
      })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description: 'A number indicating the quantity of the line item.',
        examples: [null],
      }),
    recurringBillingEndDate: z.iso
      .date()
      .meta({
        description: 'A string in date format indicating the end date of recurring billing.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingFrequency: z
      .enum([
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
      ])
      .meta({
        description:
          "A string specifying the frequency of recurring billing. Valid values include 'ANNUALLY', 'BIWEEKLY', 'MONTHLY', 'PER_FIVE_YEARS', 'PER_FOUR_YEARS', 'PER_SIX_MONTHS', 'PER_THREE_YEARS', 'PER_TWO_YEARS', 'QUARTERLY', and 'WEEKLY'.",
        examples: [null],
      })
      .exactOptional(),
    recurringBillingPeriod: z
      .string()
      .meta({
        description: 'A string representing the period of recurring billing.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingStartDate: z.iso
      .date()
      .meta({
        description: 'A string in date format indicating the start date of recurring billing.',
        examples: [null],
      })
      .exactOptional(),
    richTextDescription: z
      .string()
      .meta({
        description: 'A string containing a rich text description of the line item.',
        examples: [null],
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({
        description: 'A string representing the stock keeping unit (SKU) of the line item.',
        examples: [null],
      })
      .exactOptional(),
    taxCategory: z
      .string()
      .meta({
        description: 'A string representing the tax category of the line item.',
        examples: [null],
      })
      .exactOptional(),
    taxRateGroupId: z
      .string()
      .meta({
        description: 'The tax rate group ID associated with the line item as a string.',
        examples: [null],
      })
      .exactOptional(),
    variantId: z
      .string()
      .meta({
        description: 'A string representing the variant identifier of the product.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type LineItemCustomCreateRequest = z.infer<typeof LineItemCustomCreateRequestSchema>

export const LineItemFromProductCreateRequestSchema = z
  .object({
    allowBuyerSelectedQuantity: z
      .boolean()
      .meta({
        description:
          'An object indicating whether the buyer can select the quantity of the product.',
        examples: [null],
      })
      .exactOptional(),
    billingCycleAnchorDate: z.iso
      .date()
      .meta({
        description: 'An object representing the anchor date for the billing cycle.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayDays: z
      .int32()
      .meta({
        description: 'An object representing the number of days to delay the start of billing.',
        examples: [null],
      })
      .exactOptional(),
    billingStartDelayMonths: z
      .int32()
      .meta({
        description: 'An object representing the number of months to delay the start of billing.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMax: z
      .number()
      .meta({
        description: 'An object representing the maximum quantity the buyer can select.',
        examples: [null],
      })
      .exactOptional(),
    buyerSelectedQuantityMin: z
      .number()
      .meta({
        description: 'An object representing the minimum quantity the buyer can select.',
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An object representing the description of the product associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    discount: z
      .number()
      .meta({
        description: 'An object representing any discount applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    discountPercentage: z
      .number()
      .meta({
        description: 'An object representing the percentage discount applied to the line item.',
        examples: [null],
      })
      .exactOptional(),
    externalId: z
      .string()
      .meta({
        description: 'An object representing an external identifier for the line item.',
        examples: [null],
      })
      .exactOptional(),
    images: z
      .string()
      .meta({
        description: 'An object representing images associated with the product.',
        examples: [null],
      })
      .exactOptional(),
    isEditablePrice: z
      .boolean()
      .meta({
        description: 'An object indicating whether the price of the line item is editable.',
        examples: [null],
      })
      .exactOptional(),
    isOptional: z
      .boolean()
      .meta({
        description: 'An object indicating whether the line item is optional.',
        examples: [null],
      })
      .exactOptional(),
    lineItemCurrencyCode: z
      .string()
      .meta({
        description: 'An object representing the currency code for the line item.',
        examples: [null],
      })
      .exactOptional(),
    mode: z
      .literal('FROM_PRODUCT')
      .default('FROM_PRODUCT')
      .meta({
        description:
          "A string indicating the mode of the line item creation. The default and only valid value is 'FROM_PRODUCT'.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'An object representing the name of the product associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    positionOnQuote: z
      .int32()
      .meta({
        description: 'An object representing the position of the line item on a quote.',
        examples: [null],
      })
      .exactOptional(),
    priceBookId: z
      .string()
      .meta({
        description: 'An object representing the ID of the price book associated with the product.',
        examples: [null],
      })
      .exactOptional(),
    pricing: PricingFullUpdateRequestSchema,
    productId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the product.',
        examples: [null],
      }),
    productType: z
      .string()
      .meta({ description: 'An object representing the type of product.', examples: [null] })
      .exactOptional(),
    quantity: z
      .number()
      .meta({
        description:
          'An object representing the quantity of the product to be included in the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingEndDate: z.iso
      .date()
      .meta({
        description: 'An object representing the end date of the recurring billing cycle.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingFrequency: z
      .enum([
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
      ])
      .meta({
        description: 'An object representing the frequency of recurring billing for the line item.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingPeriod: z
      .string()
      .meta({
        description: 'An object representing the period of the recurring billing cycle.',
        examples: [null],
      })
      .exactOptional(),
    recurringBillingStartDate: z.iso
      .date()
      .meta({
        description: 'An object representing the start date of the recurring billing cycle.',
        examples: [null],
      })
      .exactOptional(),
    richTextDescription: z
      .string()
      .meta({
        description:
          'An object representing a rich text description of the product associated with the line item.',
        examples: [null],
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({
        description: 'An object representing the stock keeping unit (SKU) of the product.',
        examples: [null],
      })
      .exactOptional(),
    taxCategory: z
      .string()
      .meta({
        description: 'An object representing the tax category of the product.',
        examples: [null],
      })
      .exactOptional(),
    taxRateGroupId: z
      .string()
      .meta({
        description: 'An object representing the tax rate group ID for the product.',
        examples: [null],
      })
      .exactOptional(),
    variantId: z
      .string()
      .meta({
        description: 'An object representing the variant ID of the product.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type LineItemFromProductCreateRequest = z.infer<
  typeof LineItemFromProductCreateRequestSchema
>

export const TaxRequestSchema = z
  .object({
    label: z
      .string()
      .meta({
        description:
          'A string that provides a label or description for the tax, used for identification or display purposes.',
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description:
          'The numeric value of the tax. It represents the amount or percentage, depending on the valueType.',
        examples: [null],
      }),
    valueType: z
      .enum(['FIXED', 'PERCENT'])
      .meta({
        description:
          "A string indicating the type of tax value. Valid values are 'FIXED' for a fixed amount and 'PERCENT' for a percentage-based tax.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TaxRequest = z.infer<typeof TaxRequestSchema>

export const PaymentLinkCreateRequestSchema = z
  .object({
    acceptedPaymentMethods: z
      .array(
        z
          .enum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of accepted payment methods for the payment link. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        examples: [null],
      }),
    additionalFormFields: z
      .array(PaymentLinkFormFieldSchema)
      .meta({
        description:
          'An array of PaymentLinkFormField objects representing additional form fields to be included in the payment link.',
        examples: [null],
      }),
    automatedSalesTaxEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether automated sales tax is enabled.',
        examples: [null],
      })
      .exactOptional(),
    businessUnitId: z
      .string()
      .meta({
        description: 'A string representing the business unit ID associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    collectFullBillingAddress: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
        examples: [null],
      })
      .exactOptional(),
    collectShippingAddress: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the shipping address should be collected during checkout.',
        examples: [null],
      })
      .exactOptional(),
    createContractOnPurchase: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to create a contract upon purchase.',
        examples: [null],
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description: 'The currency code for the payment, represented as a string.',
        examples: [null],
      }),
    dealConfigurations: DealConfigurationsSchema.exactOptional(),
    descriptionHtml: z
      .string()
      .meta({
        description: 'A string containing the HTML description of the payment link.',
        examples: [null],
      })
      .exactOptional(),
    discount: DiscountRequestSchema.exactOptional(),
    discountCodeEnabled: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
        examples: [null],
      })
      .exactOptional(),
    discountObjectId: z
      .string()
      .meta({
        description:
          'A string representing the object ID of a discount associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    domainId: z
      .string()
      .meta({
        description: 'The domain ID associated with the payment link, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    enableDefaultCheckoutFees: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether default checkout fees are enabled.',
        examples: [null],
      }),
    expirationSettings: ExpirationSettingsSchema.exactOptional(),
    feeObjectIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of fee objects associated with the payment link.',
        examples: [null],
      }),
    fees: z
      .array(FeeRequestSchema)
      .meta({
        description:
          'An array of FeeRequest objects, representing the fees to be applied to the payment link.',
        examples: [null],
      }),
    includeEmailInSuccessRedirect: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include the email in the success redirect URL.',
        examples: [null],
      }),
    isOneTimeUseEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the payment link is enabled for one-time use.',
        examples: [null],
      }),
    lineItemObjectIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of line item object IDs associated with the payment link, each represented as a string.',
        examples: [null],
      }),
    lineItems: z
      .array(
        z
          .xor([
            LineItemCustomCreateRequestSchema,
            LineItemFromProductCreateRequestSchema,
            LineItemCloneCreateRequestSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of line items, which can be custom, from a product, or cloned, as defined by their respective schemas.',
        examples: [null],
      }),
    paymentLinkName: z
      .string()
      .meta({
        description: 'The name of the payment link. It is a string value.',
        examples: [null],
      }),
    state: z
      .enum(['OFF', 'ON'])
      .meta({
        description:
          "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
        examples: [null],
      }),
    storePaymentMethodAtCheckout: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to store the payment method at checkout.',
        examples: [null],
      })
      .exactOptional(),
    successUrl: z
      .string()
      .meta({
        description: 'A string that defines the URL to redirect to upon successful payment.',
        examples: [null],
      })
      .exactOptional(),
    taxObjectIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of string IDs representing tax objects associated with the payment link.',
        examples: [null],
      }),
    taxes: z
      .array(TaxRequestSchema)
      .meta({
        description:
          'An array of TaxRequest objects, each representing a tax associated with the payment link.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PaymentLinkCreateRequest = z.infer<typeof PaymentLinkCreateRequestSchema>

export const PaymentLinkUpdateRequestSchema = z
  .object({
    acceptedPaymentMethods: z
      .array(
        z
          .enum(['CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', 'PADS', 'AFFIRM', 'KLARNA'])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of strings indicating the accepted payment methods. Valid values include 'CREDIT_OR_DEBIT_CARD', 'ACH', 'SEPA', 'BACS', and 'PADS'.",
        examples: [null],
      })
      .exactOptional(),
    additionalFormFields: z
      .array(PaymentLinkFormFieldSchema)
      .meta({
        description:
          'An array of PaymentLinkFormField objects representing additional form fields for the payment link.',
        examples: [null],
      })
      .exactOptional(),
    automatedSalesTaxEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether automated sales tax is enabled.',
        examples: [null],
      })
      .exactOptional(),
    businessUnitId: z
      .string()
      .meta({
        description:
          'An object representing the business unit ID associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    collectFullBillingAddress: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to collect the full billing address during checkout.',
        examples: [null],
      })
      .exactOptional(),
    collectShippingAddress: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to collect the shipping address during checkout.',
        examples: [null],
      })
      .exactOptional(),
    createContractOnPurchase: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether a contract should be created upon purchase.',
        examples: [null],
      })
      .exactOptional(),
    currencyCode: z
      .string()
      .meta({
        description: 'The currency code for the payment link, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    dealConfigurations: DealConfigurationsSchema,
    descriptionHtml: z
      .string()
      .meta({
        description: 'An object containing the HTML description of the payment link.',
        examples: [null],
      })
      .exactOptional(),
    discount: DiscountRequestSchema.exactOptional(),
    discountCodeEnabled: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether discount codes are enabled for the payment link.',
        examples: [null],
      })
      .exactOptional(),
    discountObjectId: z
      .string()
      .meta({
        description:
          'An object representing the discount object ID associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    domainId: z
      .string()
      .meta({
        description: 'An object representing the domain ID associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    enableDefaultCheckoutFees: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether default checkout fees are enabled.',
        examples: [null],
      })
      .exactOptional(),
    expirationSettings: ExpirationSettingsSchema,
    feeObjectIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of fee objects associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    fees: z
      .array(FeeRequestSchema)
      .meta({
        description:
          'An array of FeeRequest objects representing the fees associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    includeEmailInSuccessRedirect: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to include the email in the success redirect.',
        examples: [null],
      })
      .exactOptional(),
    isOneTimeUseEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the payment link is enabled for one-time use.',
        examples: [null],
      })
      .exactOptional(),
    lineItemObjectIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of line item objects associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    lineItems: z
      .array(
        z
          .xor([
            LineItemCustomCreateRequestSchema,
            LineItemFromProductCreateRequestSchema,
            LineItemCloneCreateRequestSchema,
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of line item objects, which can be of types LineItemCustomCreateRequest, LineItemFromProductCreateRequest, or LineItemCloneCreateRequest.',
        examples: [null],
      })
      .exactOptional(),
    paymentLinkName: z
      .string()
      .meta({
        description: 'The name of the payment link, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    state: z
      .enum(['OFF', 'ON'])
      .meta({
        description:
          "The state of the payment link, represented as a string. Valid values are 'ON' and 'OFF'.",
        examples: [null],
      })
      .exactOptional(),
    storePaymentMethodAtCheckout: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the payment method should be stored at checkout.',
        examples: [null],
      })
      .exactOptional(),
    successUrl: z
      .string()
      .meta({
        description:
          'An object representing the success URL where the user is redirected after a successful transaction.',
        examples: [null],
      })
      .exactOptional(),
    taxObjectIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of tax objects associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
    taxes: z
      .array(TaxRequestSchema)
      .meta({
        description:
          'An array of TaxRequest objects representing the taxes associated with the payment link.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PaymentLinkUpdateRequest = z.infer<typeof PaymentLinkUpdateRequestSchema>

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
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(20)
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePaymentLinkResponseForwardPagingSchema,
})

export const postCommercePaymentLinks202609PaymentLinksHandler = defineHandler({
  json: PaymentLinkCreateRequestSchema,
  response: PaymentLinkResponseSchema,
})

export const getCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: z.object({ paymentLinkId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    archived: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PaymentLinkResponseSchema,
})

export const deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: z.object({ paymentLinkId: z.string().meta({ examples: [null] }) }),
})

export const patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdHandler = defineHandler({
  param: z.object({ paymentLinkId: z.string().meta({ examples: [null] }) }),
  json: PaymentLinkUpdateRequestSchema,
  response: PaymentLinkResponseSchema,
})
