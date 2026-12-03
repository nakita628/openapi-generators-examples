import { Elysia, t } from 'elysia'
import {
  _4XXErrorSchemaSchema,
  _500ErrorSchemaSchema,
  CreateRestaurantCompensationQuerySchema,
  Fee2Schema,
  LateOrderCompensationRestaurantResolutionSchema,
  LateOrderRestaurantResponseSchema,
  AddressV2Schema,
  BulkDeliveryDetailsSchema,
  BulkDeliveryDetailsListSchema,
  CreateAttemptedDeliverySchema,
  CustomerV2Schema,
  DeliveryDetailsSchema,
  DeliveryDriverAssignedDetailsSchema,
  DeliveryDriverDetailsWithEtaSchema,
  DeliveryDriverLocationSchema,
  DeliveryDriverUnassignedDetailsSchema,
  EtaEstimateSchema,
  ExtensibleObjectSchema,
  FulfilmentV2Schema,
  ItemV2Schema,
  ItemsV2Schema,
  LinesV2Schema,
  LocationSchema,
  LocationV2Schema,
  OnItsWayDetailsSchema,
  OrderAcceptRequestSchema,
  OrderCancelRequestSchema,
  OrderDueDateRequestSchema,
  OrderRejectRequestSchema,
  OrderRequestV2Schema,
  PaymentV2Schema,
  ResolveAttemptedDeliveryRedeliverSchema,
  RestaurantV2Schema,
  TaxV2Schema,
  VehicleDetailsSchema,
} from '../../components/schemas'
import { OrdersModel } from './model'

export const orders = new Elysia()
  .model({
    _4XXErrorSchema: _4XXErrorSchemaSchema,
    _500ErrorSchema: _500ErrorSchemaSchema,
    CreateRestaurantCompensationQuery: CreateRestaurantCompensationQuerySchema,
    Fee2: Fee2Schema,
    LateOrderCompensationRestaurantResolution: LateOrderCompensationRestaurantResolutionSchema,
    LateOrderRestaurantResponse: LateOrderRestaurantResponseSchema,
    AddressV2: AddressV2Schema,
    BulkDeliveryDetails: BulkDeliveryDetailsSchema,
    BulkDeliveryDetailsList: BulkDeliveryDetailsListSchema,
    CreateAttemptedDelivery: CreateAttemptedDeliverySchema,
    CustomerV2: CustomerV2Schema,
    DeliveryDetails: DeliveryDetailsSchema,
    DeliveryDriverAssignedDetails: DeliveryDriverAssignedDetailsSchema,
    DeliveryDriverDetailsWithEta: DeliveryDriverDetailsWithEtaSchema,
    DeliveryDriverLocation: DeliveryDriverLocationSchema,
    DeliveryDriverUnassignedDetails: DeliveryDriverUnassignedDetailsSchema,
    EtaEstimate: EtaEstimateSchema,
    ExtensibleObject: ExtensibleObjectSchema,
    FulfilmentV2: FulfilmentV2Schema,
    ItemV2: ItemV2Schema,
    ItemsV2: ItemsV2Schema,
    LinesV2: LinesV2Schema,
    Location: LocationSchema,
    LocationV2: LocationV2Schema,
    OnItsWayDetails: OnItsWayDetailsSchema,
    OrderAcceptRequest: OrderAcceptRequestSchema,
    OrderCancelRequest: OrderCancelRequestSchema,
    OrderDueDateRequest: OrderDueDateRequestSchema,
    OrderRejectRequest: OrderRejectRequestSchema,
    OrderRequestV2: OrderRequestV2Schema,
    PaymentV2: PaymentV2Schema,
    ResolveAttemptedDeliveryRedeliver: ResolveAttemptedDeliveryRedeliverSchema,
    RestaurantV2: RestaurantV2Schema,
    TaxV2: TaxV2Schema,
    VehicleDetails: VehicleDetailsSchema,
  })
  .post('/orders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrdersModel.postOrdersHeaders,
    body: 'OrderRequestV2',
    response: {
      201: OrdersModel.postOrdersResponse201,
      400: t.Void(),
      409: OrdersModel.postOrdersResponse409,
    },
    detail: {
      tags: ['Order API', 'publicly-accessible'],
      summary: 'Create order',
      description: 'Create order',
      operationId: 'postOrders',
    },
  })
  .put('/orders/deliverystate/driverlocation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkDeliveryDetailsList',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update current driver locations (bulk upload)',
      description: 'Current driver location (bulk upload)',
      operationId: 'putOrdersDeliverystateDriverlocation',
    },
  })
  .put('/orders/:orderId/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdAcceptParams,
    body: 'OrderAcceptRequest',
    response: { 200: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Accept order',
      description:
        "Call when an order has been accepted. An order can only be accepted if it hasn't previously been accepted, rejected, cancelled or ignored",
      operationId: 'putOrdersByOrderIdAccept',
    },
  })
  .put('/orders/:orderId/cancel', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdCancelParams,
    body: 'OrderCancelRequest',
    response: { 200: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Cancel order',
      description:
        'Call when an order has been cancelled by Ops. Cancelling an order overrides any previous accept/reject calls. This should not be used for restaurant rejection but only from Ops involvement',
      operationId: 'putOrdersByOrderIdCancel',
    },
  })
  .post('/orders/:orderId/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.postOrdersByOrderIdCompleteParams,
    response: {
      204: t.Void(),
      404: '_4XXErrorSchema',
      409: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Complete order',
      description:
        "Call when an order is complete. An order can only be marked as complete if it hasn't already been marked as cancelled or complete.",
      operationId: 'postOrdersByOrderIdComplete',
    },
  })
  .put('/orders/:orderId/deliverystate/atdeliveryaddress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateAtdeliveryaddressParams,
    body: 'DeliveryDetails',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver at delivery address details',
      description:
        "<p>The _at delivery address_ callback should be sent when the driver thinks that they have arrived at the specified delivery address.</p><p>NB&semi; This callback should be distinct from the delivered callback, as Just Eat use this callback to understand how much time is spent locating the customer's address.</p>",
      operationId: 'putOrdersByOrderIdDeliverystateAtdeliveryaddress',
    },
  })
  .put('/orders/:orderId/deliverystate/atrestaurant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateAtrestaurantParams,
    body: 'DeliveryDriverDetailsWithEta',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver at restaurant details',
      description:
        'The _at restaurant_ callback should be sent when the driver arrives at the restaurant and is ready to collect the order.',
      operationId: 'putOrdersByOrderIdDeliverystateAtrestaurant',
    },
  })
  .put('/orders/:orderId/deliverystate/atrestauranteta', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateAtrestaurantetaParams,
    body: 'EtaEstimate',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: "Update the driver's estimated time to arrive at the Restaurant",
      description:
        '<p>In the UK, this endpoint updates the estimated arrival time at the restaurant. This value can be overridden from other endpoints like <a href="https://uk.api.just-eat.io/docs#tag/Order-Delivery-API/paths/~1orders~1{orderId}~1deliverystate~1driverlocation/put">Driver Locations</a> </p> <p> This endpoint should be used to set initial at restaurant ETAs prior to driver assignment where available. The earlier a delivery partner is able to provide an estimate of when the driver will arrive at the restaurant the more likely it is that driver arrival and order preparation will be aligned. </p> <p> In other tenants (Not UK):Note that if set for a given order, this Eta will NOT be overridden by any other at restaurant ETAs provided in `DriverAssigned` or `DriverLocation` requests</p> <p>This value is significant since it informs when a restaurant is instructed to start preparing food. When the time remaining between current time and the estimated time of arrival becomes less than the restaurant\'s configured preparation time, food preparation is initiated</p>',
      operationId: 'putOrdersByOrderIdDeliverystateAtrestauranteta',
    },
  })
  .put('/orders/:orderId/deliverystate/delivered', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateDeliveredParams,
    body: 'DeliveryDetails',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with delivered details',
      description:
        'The _delivered_ callback should be sent when the driver has handed the food to the customer and completed the order.',
      operationId: 'putOrdersByOrderIdDeliverystateDelivered',
    },
  })
  .put('/orders/:orderId/deliverystate/driverassigned', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateDriverassignedParams,
    body: 'DeliveryDriverAssignedDetails',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver assigned details',
      description:
        'The _driver assigned_ callback should be sent when a driver is assigned to the order. It should communicate important details about the driver - and also an estimated time for the driver to arrive at the restaurant and delivery address.',
      operationId: 'putOrdersByOrderIdDeliverystateDriverassigned',
    },
  })
  .put('/orders/:orderId/deliverystate/driverlocation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateDriverlocationParams,
    body: 'DeliveryDriverLocation',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: "Update the driver's current location",
      description:
        "<p>Just Eat requires all delivery partners to send regular driver location callbacks, that record the GPS location of the drivers assigned to each order</p><p>Partners should aim to supply this callback approximately every 10 seconds.</p><p>Please provide an up-to-date ETA for when the driver will reach the restaurant in this request - this value is significant since it informs when a restaurant is instructed to start preparing food - when the time remaining between current time and the estimated time of arrival becomes less than the restaurant's configured preparation time, food preparation is initiated</p><p>Note that at restaurant Eta provided in this request will NOT override any ETA set in the Driver At Restaurant Eta request</p>",
      operationId: 'putOrdersByOrderIdDeliverystateDriverlocation',
    },
  })
  .put('/orders/:orderId/deliverystate/driverunassigned', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateDriverunassignedParams,
    body: 'DeliveryDriverUnassignedDetails',
    response: { 200: t.Void(), 400: 'ExtensibleObject' },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver unassigned details',
      description:
        'The _driver unassigned_ callback should be sent when a driver is unassigned from the order. It may details about the reason for cancelling the assignment, the driver details, and any newer at restaurant and customer estimations.',
      operationId: 'putOrdersByOrderIdDeliverystateDriverunassigned',
    },
  })
  .put('/orders/:orderId/deliverystate/onitsway', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDeliverystateOnitswayParams,
    body: 'OnItsWayDetails',
    response: { 200: t.Void() },
    detail: {
      tags: ['Order Delivery API', 'publicly-accessible'],
      summary: 'Update order with driver on its way details',
      description:
        "The _on its way_ callback should be sent when the driver departs the restaurant with the customer's order. It should contain an ETA that records when the driver expects to arrive at the customer's address.",
      operationId: 'putOrdersByOrderIdDeliverystateOnitsway',
    },
  })
  .put('/orders/:orderId/duedate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdDuedateParams,
    body: 'OrderDueDateRequest',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Update order ETA',
      description:
        'Use this to update the estimated time of arrival for an order (i.e. when you expect the customer to receive the food). NOTE: An initial estimate is given [upon acceptance](#/paths/~1orders~1{orderId}~1accept/put). This endpoint can be used to update that estimate.\n',
      operationId: 'putOrdersByOrderIdDuedate',
    },
  })
  .put('/orders/:orderId/ignore', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdIgnoreParams,
    response: { 200: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Ignore order',
      description:
        "Call when an order has been ignored by restaurant. An order can only be ignored if it hasn't previously been accepted, rejected, cancelled or ignored",
      operationId: 'putOrdersByOrderIdIgnore',
    },
  })
  .post('/orders/:orderId/readyforcollection', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.postOrdersByOrderIdReadyforcollectionParams,
    response: {
      204: t.Void(),
      400: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      409: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Mark order as ready for collection',
      description:
        'Call when a collection order is ready to be collected by the customer. An order can only be marked as ready for collection if it is a collection order in the accepted state.',
      operationId: 'postOrdersByOrderIdReadyforcollection',
    },
  })
  .put('/orders/:orderId/reject', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.putOrdersByOrderIdRejectParams,
    body: 'OrderRejectRequest',
    response: { 200: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Order Acceptance API', 'publicly-accessible'],
      summary: 'Reject order',
      description:
        "Call when an order has been rejected. An order can only be rejected if it hasn't previously been accepted, rejected, cancelled or ignored",
      operationId: 'putOrdersByOrderIdReject',
    },
  })
  .post(
    '/orders/:orderId/:orderId/consumerqueries/lateorder/restaurantresponse',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrdersModel.postOrdersByOrderIdByOrderIdConsumerqueriesLateorderRestaurantresponseParams,
      headers:
        OrdersModel.postOrdersByOrderIdByOrderIdConsumerqueriesLateorderRestaurantresponseHeaders,
      body: 'LateOrderRestaurantResponse',
      response: {
        202: t.Void(),
        400: '_4XXErrorSchema',
        401: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        409: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['ConsumerQueries', 'publicly-accessible'],
        summary: 'Response to Late Order Update Request',
        description:
          'If a customer has requested an update on the status of a late order, a response can be given by calling this endpoint.',
        operationId: 'postOrdersByOrderIdByOrderIdConsumerqueriesLateorderRestaurantresponse',
      },
    },
  )
  .post(
    '/orders/:orderId/:orderId/consumerqueries/lateordercompensation/restaurantresponse',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrdersModel.postOrdersByOrderIdByOrderIdConsumerqueriesLateordercompensationRestaurantresponseParams,
      headers:
        OrdersModel.postOrdersByOrderIdByOrderIdConsumerqueriesLateordercompensationRestaurantresponseHeaders,
      body: 'LateOrderCompensationRestaurantResolution',
      response: {
        202: t.Void(),
        400: '_4XXErrorSchema',
        401: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        409: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['ConsumerQueries', 'publicly-accessible'],
        summary: 'Update late order compensation request with Restaurant response',
        description:
          'If a customer has requested compensation for a late order, a restaurant response is given by calling this endpoint.',
        operationId:
          'postOrdersByOrderIdByOrderIdConsumerqueriesLateordercompensationRestaurantresponse',
      },
    },
  )
  .post(
    '/orders/:orderId/:orderId/restaurantqueries/compensation',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OrdersModel.postOrdersByOrderIdByOrderIdRestaurantqueriesCompensationParams,
      headers: OrdersModel.postOrdersByOrderIdByOrderIdRestaurantqueriesCompensationHeaders,
      body: 'CreateRestaurantCompensationQuery',
      response: {
        201: t.Void(),
        400: '_4XXErrorSchema',
        401: '_4XXErrorSchema',
        403: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        409: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['RestaurantQueries', 'publicly-accessible'],
        summary: 'Create Compensation requests',
        description:
          'When an order is cancelled the restaurant might be eligible for compensation, this endpoint allows a request for compensation to be created.',
        operationId: 'postOrdersByOrderIdByOrderIdRestaurantqueriesCompensation',
      },
    },
  )
  .post('/:tenant/orders/:orderId/queries/attempteddelivery', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OrdersModel.postByTenantOrdersByOrderIdQueriesAttempteddeliveryParams,
    headers: OrdersModel.postByTenantOrdersByOrderIdQueriesAttempteddeliveryHeaders,
    body: 'CreateAttemptedDelivery',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Attempted Delivery API', 'publicly-accessible'],
      summary: 'Delivery Attempt Failed',
      description:
        "If the customer hasn't answered the door to collect the order, then an attempted delivery event can be created using this endpoint.",
      operationId: 'postByTenantOrdersByOrderIdQueriesAttempteddelivery',
    },
  })
  .post(
    '/:tenant/orders/:orderId/queries/attempteddelivery/resolution/redeliverorder',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params:
        OrdersModel.postByTenantOrdersByOrderIdQueriesAttempteddeliveryResolutionRedeliverorderParams,
      headers:
        OrdersModel.postByTenantOrdersByOrderIdQueriesAttempteddeliveryResolutionRedeliverorderHeaders,
      body: 'ResolveAttemptedDeliveryRedeliver',
      response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 500: t.Void() },
      detail: {
        tags: ['Attempted Delivery API', 'publicly-accessible'],
        summary: 'Request Redelivery of the Order',
        description:
          'If the customer responds, then you can trigger the redelivery of an order through this endpoint',
        operationId: 'postByTenantOrdersByOrderIdQueriesAttempteddeliveryResolutionRedeliverorder',
      },
    },
  )
