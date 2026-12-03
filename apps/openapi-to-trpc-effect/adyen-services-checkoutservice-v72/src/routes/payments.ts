import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(PaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsDetails: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceAmountUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentPspReference: Schema.String,
          adjustAuthType: Schema.optionalKey(
            Schema.Literals([
              'cardholderInitiatedTransaction',
              'merchantInitiatedTransaction',
            ]).annotate({
              description:
                'The type of adjustment. Possible values: \n\n* **cardholderInitiatedTransaction** \n\n* **merchantInitiatedTransaction** \n\n',
            }),
          ),
          adjustAuthorisationData: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The required data to make a [synchronous authorization adjustment](https://docs.adyen.com/online-payments/adjust-authorisation). Pass the corresponding value from the `/payments` response or webhook message.',
            }),
          ),
          amount: AmountSchema.annotate({
            description:
              'The updated amount. The `currency` must match the currency used in authorisation.',
          }),
          applicationInfo: Schema.optionalKey(
            ApplicationInfoSchema.annotate({
              description:
                'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            }),
          ),
          industryUsage: Schema.optionalKey(
            Schema.Literals(['delayedCharge', 'installment', 'noShow']).annotate({
              description:
                'The reason for the amount update. Possible values: \n* **delayedCharge** \n* **noShow** \n* **installment**',
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(LineItemSchema).annotate({
              description:
                'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            }),
          ),
          merchantAccount: Schema.String.annotate({
            description: 'The merchant account that is used to process the payment.',
          }),
          mpiData: Schema.optionalKey(
            ThreeDSecureDataSchema.annotate({
              description:
                'Authentication data from a [merchant plug-in (MPI)](https://en.wikipedia.org/wiki/Merchant_plug-in) like Mastercard SecureCode, Visa Secure, or Cartes Bancaires. Required for cardholder-initiated transaction (CIT) adjustments.',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference for the amount update request. Maximum length: 80 characters.',
            }),
          ),
          splits: Schema.optionalKey(
            Schema.Array(SplitSchema).annotate({
              description:
                'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/process-payments) or [platforms](https://docs.adyen.com/platforms/process-payments).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentAmountUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCancels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentPspReference: Schema.String,
          applicationInfo: Schema.optionalKey(
            ApplicationInfoSchema.annotate({
              description:
                'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            }),
          ),
          merchantAccount: Schema.String.annotate({
            description: 'The merchant account that is used to process the payment.',
          }),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your reference for the cancel request. Maximum length: 80 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceCaptures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentPspReference: Schema.String,
          amount: AmountSchema.annotate({
            description:
              'The amount that you want to capture. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
          }),
          applicationInfo: Schema.optionalKey(
            ApplicationInfoSchema.annotate({
              description:
                'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            }),
          ),
          enhancedSchemeData: Schema.optionalKey(
            EnhancedSchemeDataSchema.annotate({
              description:
                'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(LineItemSchema).annotate({
              description:
                'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            }),
          ),
          merchantAccount: Schema.String.annotate({
            description: 'The merchant account that is used to process the payment.',
          }),
          platformChargebackLogic: Schema.optionalKey(
            PlatformChargebackLogicSchema.annotate({
              description:
                'Defines how to book chargebacks when using [Adyen for Platforms](https://docs.adyen.com/adyen-for-platforms-model).',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your reference for the capture request. Maximum length: 80 characters.',
            }),
          ),
          splits: Schema.optionalKey(
            Schema.Array(SplitSchema).annotate({
              description:
                'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
            }),
          ),
          subMerchants: Schema.optionalKey(
            Schema.Array(SubMerchantInfoSchema).annotate({
              description: 'A List of sub-merchants.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentCaptureResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentPspReference: Schema.String,
          amount: AmountSchema.annotate({
            description:
              'The amount that you want to refund. The `currency` must match the currency used in authorisation, the `value` must be smaller than or equal to the authorised amount.',
          }),
          applicationInfo: Schema.optionalKey(
            ApplicationInfoSchema.annotate({
              description:
                'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            }),
          ),
          capturePspReference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is only available for PayPal refunds. The [`pspReference`](https://docs.adyen.com/api-explorer/Checkout/latest/post/payments#responses-200-pspReference) of the specific capture to refund.',
            }),
          ),
          enhancedSchemeData: Schema.optionalKey(
            EnhancedSchemeDataSchema.annotate({
              description:
                'Enhanced scheme data that may be required for processing the payment. For example, airline information.',
            }),
          ),
          lineItems: Schema.optionalKey(
            Schema.Array(LineItemSchema).annotate({
              description:
                'Price and product information of the refunded items, required for [partial refunds](https://docs.adyen.com/online-payments/refund#refund-a-payment).\n> This field is required for partial refunds with 3x 4x Oney, Affirm, Afterpay, Atome, Clearpay, Klarna, Ratepay, Walley, and Zip.',
            }),
          ),
          merchantAccount: Schema.String.annotate({
            description: 'The merchant account that is used to process the payment.',
          }),
          merchantRefundReason: Schema.optionalKey(
            Schema.NullOr(
              Schema.Literals(['FRAUD', 'CUSTOMER REQUEST', 'RETURN', 'DUPLICATE', 'OTHER']),
            ).annotate({
              description:
                'The reason for the refund request.\n\nPossible values:\n\n* **FRAUD**\n\n* **CUSTOMER REQUEST**\n\n* **RETURN**\n\n* **DUPLICATE**\n\n* **OTHER**\n\n',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your reference for the refund request. Maximum length: 80 characters.',
            }),
          ),
          splits: Schema.optionalKey(
            Schema.Array(SplitSchema).annotate({
              description:
                'An array of objects specifying how the amount should be split between accounts when using Adyen for Platforms. For more information, see how to process payments for [marketplaces](https://docs.adyen.com/marketplaces/split-payments) or [platforms](https://docs.adyen.com/platforms/online-payments/split-payments/).',
            }),
          ),
          store: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The online store or [physical store](https://docs.adyen.com/point-of-sale/design-your-integration/determine-account-structure/#create-stores) that is processing the refund. This must be the same as the store name configured in your Customer Area.  Otherwise, you get an error and the refund fails.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRefundResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentsPaymentPspReferenceReversals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentPspReference: Schema.String,
          applicationInfo: Schema.optionalKey(
            ApplicationInfoSchema.annotate({
              description:
                'Information about your application. For more details, see [Building Adyen solutions](https://docs.adyen.com/development-resources/building-adyen-solutions).',
            }),
          ),
          merchantAccount: Schema.String.annotate({
            description: 'The merchant account that is used to process the payment.',
          }),
          reference: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your reference for the reversal request. Maximum length: 80 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentReversalResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
