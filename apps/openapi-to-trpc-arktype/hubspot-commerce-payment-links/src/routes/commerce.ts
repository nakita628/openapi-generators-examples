import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponsePaymentLinkResponseForwardPagingSchema,
  DiscountRequestSchema,
  FeeRequestSchema,
  LineItemCloneCreateRequestSchema,
  LineItemCustomCreateRequestSchema,
  LineItemFromProductCreateRequestSchema,
  PaymentLinkCreateRequestSchema,
  PaymentLinkFormFieldSchema,
  PaymentLinkResponseSchema,
  TaxRequestSchema,
} from '../components'

const t = initTRPC.create()

export const commerceRouter = t.router({
  getCommercePaymentLinks202609PaymentLinks: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'createdAfter?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'createdAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'createdBefore?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'updatedAfter?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'updatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'updatedBefore?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(CollectionResponsePaymentLinkResponseForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommercePaymentLinks202609PaymentLinks: t.procedure
    .input(PaymentLinkCreateRequestSchema)
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(type({ paymentLinkId: 'string', 'archived?': 'boolean' }))
    .output(PaymentLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(type({ paymentLinkId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkId: t.procedure
    .input(
      type({
        paymentLinkId: 'string',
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
        businessUnitId: type({}).describe(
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
        dealConfigurations: type({}).describe('An object containing deal configuration settings.'),
        descriptionHtml: type({}).describe(
          'An object containing the HTML description of the payment link.',
        ),
        'discount?': DiscountRequestSchema,
        'discountCodeEnabled?': type('boolean').describe(
          'A boolean indicating whether discount codes are enabled for the payment link.',
        ),
        discountObjectId: type({}).describe(
          'An object representing the discount object ID associated with the payment link.',
        ),
        domainId: type({}).describe(
          'An object representing the domain ID associated with the payment link.',
        ),
        'enableDefaultCheckoutFees?': type('boolean').describe(
          'A boolean indicating whether default checkout fees are enabled.',
        ),
        expirationSettings: type({}).describe(
          'An object representing the expiration settings for the payment link.',
        ),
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
          type(
            type(LineItemCustomCreateRequestSchema).or(LineItemFromProductCreateRequestSchema),
          ).or(LineItemCloneCreateRequestSchema),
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
        successUrl: type({}).describe(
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
      }),
    )
    .output(PaymentLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
