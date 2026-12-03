import { Elysia } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  ApplicationInfoSchema,
  CardDetailsSchema,
  CheckoutSessionThreeDS2RequestDataSchema,
  CommonFieldSchema,
  ExternalPlatformSchema,
  FundOriginSchema,
  FundRecipientSchema,
  InstallmentOptionSchema,
  LineItemSchema,
  MerchantDeviceSchema,
  NameSchema,
  PaymentLinkRequestSchema,
  PaymentLinkResponseSchema,
  PhoneSchema,
  PlatformChargebackLogicSchema,
  RiskDataSchema,
  ServiceErrorSchema,
  ShopperInteractionDeviceSchema,
  SplitSchema,
  SplitAmountSchema,
  SubMerchantSchema,
  UpdatePaymentLinkRequestSchema,
} from '../../components/schemas'
import { PaymentlinksModel } from './model'

export const paymentlinks = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    ApplicationInfo: ApplicationInfoSchema,
    CardDetails: CardDetailsSchema,
    CheckoutSessionThreeDS2RequestData: CheckoutSessionThreeDS2RequestDataSchema,
    CommonField: CommonFieldSchema,
    ExternalPlatform: ExternalPlatformSchema,
    FundOrigin: FundOriginSchema,
    FundRecipient: FundRecipientSchema,
    InstallmentOption: InstallmentOptionSchema,
    LineItem: LineItemSchema,
    MerchantDevice: MerchantDeviceSchema,
    Name: NameSchema,
    PaymentLinkRequest: PaymentLinkRequestSchema,
    PaymentLinkResponse: PaymentLinkResponseSchema,
    Phone: PhoneSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    RiskData: RiskDataSchema,
    ServiceError: ServiceErrorSchema,
    ShopperInteractionDevice: ShopperInteractionDeviceSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    SubMerchant: SubMerchantSchema,
    UpdatePaymentLinkRequest: UpdatePaymentLinkRequestSchema,
  })
  .post('/paymentLinks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentlinksModel.postPaymentLinksHeaders,
    body: 'PaymentLinkRequest',
    response: {
      201: 'PaymentLinkResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Payment links'],
      summary: 'Create a payment link',
      description:
        'Creates a payment link to a [Pay by Link](https://docs.adyen.com/unified-commerce/pay-by-link/) page where the shopper can pay. The list of payment methods presented to the shopper depends on the `currency` and `country` parameters sent in the request.\n\nFor more information, refer to [Pay by Link documentation](https://docs.adyen.com/online-payments/pay-by-link#create-payment-links-through-api).',
      operationId: 'post-paymentLinks',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .get('/paymentLinks/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentlinksModel.getPaymentLinksLinkIdParams,
    response: {
      200: 'PaymentLinkResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Payment links'],
      summary: 'Get a payment link',
      description: 'Retrieves the payment link details using the payment link `id`.',
      operationId: 'get-paymentLinks-linkId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
  .patch('/paymentLinks/:linkId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentlinksModel.patchPaymentLinksLinkIdParams,
    body: 'UpdatePaymentLinkRequest',
    response: {
      200: 'PaymentLinkResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Payment links'],
      summary: 'Update the status of a payment link',
      description:
        'Updates the status of a payment link. Use this endpoint to [force the expiry of a payment link](https://docs.adyen.com/online-payments/pay-by-link#update-payment-link-status).',
      operationId: 'patch-paymentLinks-linkId',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
