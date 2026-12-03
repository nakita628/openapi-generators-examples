import { Elysia } from 'elysia'
import {
  OrderLineItemProductFeeSchema,
  OrderLineItemProductVariantAttributeSchema,
  OrderLineItemReturnInfoSchema,
  OrderLineItemShippingDetailsSchema,
  OrderLineItemShippingDetailsMethodSchema,
  OrderPromotionSchema,
  OrderPromotionItemSchema,
  OrdersGetTestOrderTemplateResponseSchema,
  PriceSchema,
  TestOrderSchema,
  TestOrderAddressSchema,
  TestOrderDeliveryDetailsSchema,
  TestOrderLineItemSchema,
  TestOrderLineItemProductSchema,
  TestOrderPickupDetailsSchema,
  TestOrderPickupDetailsPickupPersonSchema,
} from '../../components/schemas'
import { TestordertemplatesModel } from './model'

export const testordertemplates = new Elysia()
  .model({
    OrderLineItemProductFee: OrderLineItemProductFeeSchema,
    OrderLineItemProductVariantAttribute: OrderLineItemProductVariantAttributeSchema,
    OrderLineItemReturnInfo: OrderLineItemReturnInfoSchema,
    OrderLineItemShippingDetails: OrderLineItemShippingDetailsSchema,
    OrderLineItemShippingDetailsMethod: OrderLineItemShippingDetailsMethodSchema,
    OrderPromotion: OrderPromotionSchema,
    OrderPromotionItem: OrderPromotionItemSchema,
    OrdersGetTestOrderTemplateResponse: OrdersGetTestOrderTemplateResponseSchema,
    Price: PriceSchema,
    TestOrder: TestOrderSchema,
    TestOrderAddress: TestOrderAddressSchema,
    TestOrderDeliveryDetails: TestOrderDeliveryDetailsSchema,
    TestOrderLineItem: TestOrderLineItemSchema,
    TestOrderLineItemProduct: TestOrderLineItemProductSchema,
    TestOrderPickupDetails: TestOrderPickupDetailsSchema,
    TestOrderPickupDetailsPickupPerson: TestOrderPickupDetailsPickupPersonSchema,
  })
  .get('/:cssGroupId/testordertemplates/:templateName', ({ params, query }) => { throw new Error('Not implemented') }, {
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
