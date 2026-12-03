import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  postOrdersHeaders: t.Object({ 'x-je-api-version': t.Optional(t.Number({ default: 1 })) }),
  postOrdersResponse201: t.Object({ OrderId: t.Optional(t.String()) }),
  postOrdersResponse409: t.Object({ OrderId: t.Optional(t.String()) }),
  putOrdersByOrderIdAcceptParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdCancelParams: t.Object({ orderId: t.String() }),
  postOrdersByOrderIdCompleteParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateAtdeliveryaddressParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateAtrestaurantParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateAtrestaurantetaParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateDeliveredParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateDriverassignedParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateDriverlocationParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateDriverunassignedParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDeliverystateOnitswayParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdDuedateParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdIgnoreParams: t.Object({ orderId: t.String() }),
  postOrdersByOrderIdReadyforcollectionParams: t.Object({ orderId: t.String() }),
  putOrdersByOrderIdRejectParams: t.Object({ orderId: t.String() }),
  postOrdersByOrderIdByOrderIdConsumerqueriesLateorderRestaurantresponseParams: t.Object({
    orderId: t.String(),
  }),
  postOrdersByOrderIdByOrderIdConsumerqueriesLateorderRestaurantresponseHeaders: t.Object({
    authorization: t.String(),
  }),
  postOrdersByOrderIdByOrderIdConsumerqueriesLateordercompensationRestaurantresponseParams:
    t.Object({ orderId: t.String() }),
  postOrdersByOrderIdByOrderIdConsumerqueriesLateordercompensationRestaurantresponseHeaders:
    t.Object({ authorization: t.String() }),
  postOrdersByOrderIdByOrderIdRestaurantqueriesCompensationParams: t.Object({
    orderId: t.String(),
  }),
  postOrdersByOrderIdByOrderIdRestaurantqueriesCompensationHeaders: t.Object({
    authorization: t.String(),
  }),
  postByTenantOrdersByOrderIdQueriesAttempteddeliveryParams: t.Object({
    tenant: t.String(),
    orderId: t.String(),
  }),
  postByTenantOrdersByOrderIdQueriesAttempteddeliveryHeaders: t.Object({
    authorization: t.String(),
  }),
  postByTenantOrdersByOrderIdQueriesAttempteddeliveryResolutionRedeliverorderParams: t.Object({
    tenant: t.String(),
    orderId: t.String(),
  }),
  postByTenantOrdersByOrderIdQueriesAttempteddeliveryResolutionRedeliverorderHeaders: t.Object({
    authorization: t.String(),
  }),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
