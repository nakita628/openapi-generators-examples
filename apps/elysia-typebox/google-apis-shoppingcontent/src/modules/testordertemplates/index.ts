import { Elysia } from 'elysia'
import {
  OrderLegacyPromotionSchema,
  OrderLegacyPromotionBenefitSchema,
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderLineItemReturnInfoSchema,
  OrderLineItemShippingDetailsSchema,
  OrderLineItemShippingDetailsMethodSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  PriceSchema,
  TestOrderSchema,
  TestOrderCustomerSchema,
  TestOrderCustomerMarketingRightsInfoSchema,
  TestOrderLineItemSchema,
  TestOrderLineItemProductSchema,
  TestOrderPaymentMethodSchema,
} from '../../components/schemas'
import { TestordertemplatesModel } from './model'

export const testordertemplates = new Elysia()
  .model({
    OrderLegacyPromotion: OrderLegacyPromotionSchema,
    OrderLegacyPromotionBenefit: OrderLegacyPromotionBenefitSchema,
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderLineItemReturnInfo: OrderLineItemReturnInfoSchema,
    OrderLineItemShippingDetails: OrderLineItemShippingDetailsSchema,
    OrderLineItemShippingDetailsMethod: OrderLineItemShippingDetailsMethodSchema,
    OrdersGetTestOrderTemplateResponse: OrdersGetTestOrderTemplateResponseSchema,
    Price: PriceSchema,
    TestOrder: TestOrderSchema,
    TestOrderCustomer: TestOrderCustomerSchema,
    TestOrderCustomerMarketingRightsInfo: TestOrderCustomerMarketingRightsInfoSchema,
    TestOrderLineItem: TestOrderLineItemSchema,
    TestOrderLineItemProduct: TestOrderLineItemProductSchema,
    TestOrderPaymentMethod: TestOrderPaymentMethodSchema,
  })
  .get('/:merchantId/testordertemplates/:templateName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TestordertemplatesModel.contentOrdersGettestordertemplateParams,
    query: TestordertemplatesModel.contentOrdersGettestordertemplateQuery,
    response: { 200: 'OrdersGetTestOrderTemplateResponse' },
    detail: {
      tags: ['orders'],
      description:
        'Sandbox only. Retrieves an order template that can be used to quickly create a new order in sandbox.',
      operationId: 'content.orders.gettestordertemplate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
