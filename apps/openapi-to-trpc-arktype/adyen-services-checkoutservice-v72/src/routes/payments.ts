import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmountSchema,
  ApplicationInfoSchema,
  EnhancedSchemeDataSchema,
  LineItemSchema,
  PaymentAmountUpdateResponseSchema,
  PaymentCancelResponseSchema,
  PaymentCaptureResponseSchema,
  PaymentDetailsRequestSchema,
  PaymentDetailsResponseSchema,
  PaymentRefundResponseSchema,
  PaymentRequestSchema,
  PaymentResponseSchema,
  PaymentReversalResponseSchema,
  PlatformChargebackLogicSchema,
  SplitSchema,
  SubMerchantInfoSchema,
  ThreeDSecureDataSchema,
} from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPayments: t.procedure
    .input(PaymentRequestSchema)
    .output(PaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsDetails: t.procedure
    .input(PaymentDetailsRequestSchema)
    .output(PaymentDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceAmountUpdates: t.procedure
    .input(
      type({
        paymentPspReference: 'string',
        'adjustAuthType?': type(
          "'cardholderInitiatedTransaction' | 'merchantInitiatedTransaction'",
        ).describe(
          'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
        ),
        'adjustAuthorisationData?': type('string').describe(
          'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
        ),
        amount: AmountSchema.describe(
          'The updated amount. The `currency` must match the currency used in authorisation.',
        ),
        'applicationInfo?': ApplicationInfoSchema.describe(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
        'industryUsage?': type("'delayedCharge' | 'installment' | 'noShow'").describe(
          'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
        ),
        'lineItems?': type(LineItemSchema)
          .array()
          .describe(
            'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
          ),
        merchantAccount: type('string').describe(
          'The merchant account that is used to process the payment.',
        ),
        'mpiData?': ThreeDSecureDataSchema.describe(
          'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
        ),
        'reference?': type('string').describe(
          'Your reference for the amount update request. Maximum length: 80 characters.',
        ),
        'splits?': type(SplitSchema)
          .array()
          .describe(
            'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
          ),
      }),
    )
    .output(PaymentAmountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCancels: t.procedure
    .input(
      type({
        paymentPspReference: 'string',
        'applicationInfo?': ApplicationInfoSchema.describe(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
        merchantAccount: type('string').describe(
          'The merchant account that is used to process the payment.',
        ),
        'reference?': type('string').describe(
          'Your reference for the cancel request. Maximum length: 80 characters.',
        ),
      }),
    )
    .output(PaymentCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCaptures: t.procedure
    .input(
      type({
        paymentPspReference: 'string',
        amount: AmountSchema.describe(
          'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
        ),
        'applicationInfo?': ApplicationInfoSchema.describe(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
        'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
        ),
        'lineItems?': type(LineItemSchema)
          .array()
          .describe(
            'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
          ),
        merchantAccount: type('string').describe(
          'The merchant account that is used to process the payment.',
        ),
        'platformChargebackLogic?': PlatformChargebackLogicSchema.describe(
          'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
        ),
        'reference?': type('string').describe(
          'Your reference for the capture request. Maximum length: 80 characters.',
        ),
        'splits?': type(SplitSchema)
          .array()
          .describe(
            'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
          ),
        'subMerchants?': type(SubMerchantInfoSchema).array().describe('A List of sub-merchants.'),
      }),
    )
    .output(PaymentCaptureResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceRefunds: t.procedure
    .input(
      type({
        paymentPspReference: 'string',
        amount: AmountSchema.describe(
          'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
        ),
        'applicationInfo?': ApplicationInfoSchema.describe(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
        'capturePspReference?': type('string').describe(
          'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
        ),
        'enhancedSchemeData?': EnhancedSchemeDataSchema.describe(
          'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
        ),
        'lineItems?': type(LineItemSchema)
          .array()
          .describe(
            'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
          ),
        merchantAccount: type('string').describe(
          'The merchant account that is used to process the payment.',
        ),
        'merchantRefundReason?': type(
          "'FRAUD' | 'CUSTOMER REQUEST' | 'RETURN' | 'DUPLICATE' | 'OTHER' | null",
        ).describe(
          'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
        ),
        'reference?': type('string').describe(
          'Your reference for the refund request. Maximum length: 80 characters.',
        ),
        'splits?': type(SplitSchema)
          .array()
          .describe(
            'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
          ),
        'store?': type('string').describe(
          'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
        ),
      }),
    )
    .output(PaymentRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceReversals: t.procedure
    .input(
      type({
        paymentPspReference: 'string',
        'applicationInfo?': ApplicationInfoSchema.describe(
          'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
        ),
        merchantAccount: type('string').describe(
          'The merchant account that is used to process the payment.',
        ),
        'reference?': type('string').describe(
          'Your reference for the reversal request. Maximum length: 80 characters.',
        ),
      }),
    )
    .output(PaymentReversalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
