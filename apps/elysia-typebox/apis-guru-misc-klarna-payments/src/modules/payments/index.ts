import { Elysia, t } from 'elysia'
import {
  ErrorV2Schema,
  AddressSchema,
  AssetUrlsSchema,
  AttachmentSchema,
  AuthorizedPaymentMethodSchema,
  CreateOrderRequestSchema,
  CustomerSchema,
  CustomerReadSchema,
  CustomerReadCreateTokenSchema,
  CustomerTokenCreationRequestSchema,
  CustomerTokenCreationResponseSchema,
  MerchantSessionSchema,
  MerchantUrlsSchema,
  OptionsSchema,
  OrderSchema,
  OrderLineSchema,
  PaymentMethodCategorySchema,
  ProductIdentifiersSchema,
  SessionSchema,
  SessionCreateSchema,
  SessionReadSchema,
  SubscriptionSchema,
} from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({
    ErrorV2: ErrorV2Schema,
    Address: AddressSchema,
    AssetUrls: AssetUrlsSchema,
    Attachment: AttachmentSchema,
    AuthorizedPaymentMethod: AuthorizedPaymentMethodSchema,
    CreateOrderRequest: CreateOrderRequestSchema,
    Customer: CustomerSchema,
    CustomerRead: CustomerReadSchema,
    CustomerReadCreateToken: CustomerReadCreateTokenSchema,
    CustomerTokenCreationRequest: CustomerTokenCreationRequestSchema,
    CustomerTokenCreationResponse: CustomerTokenCreationResponseSchema,
    MerchantSession: MerchantSessionSchema,
    MerchantUrls: MerchantUrlsSchema,
    Options: OptionsSchema,
    Order: OrderSchema,
    OrderLine: OrderLineSchema,
    PaymentMethodCategory: PaymentMethodCategorySchema,
    ProductIdentifiers: ProductIdentifiersSchema,
    Session: SessionSchema,
    SessionCreate: SessionCreateSchema,
    SessionRead: SessionReadSchema,
    Subscription: SubscriptionSchema,
  })
  .delete('/payments/v1/authorizations/:authorizationToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.cancelAuthorizationParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['orders'],
      summary: 'Cancel an existing authorization',
      description:
        'Use this API call to cancel/release an authorization. If the `authorization_token` received during a Klarna Payments won’t be used to place an order immediately you could release the authorization.\nRead more on **[Cancel an existing authorization](https://docs.klarna.com/klarna-payments/other-actions/cancel-an-authorization/)**.',
      operationId: 'cancelAuthorization',
    },
  })
  .post(
    '/payments/v1/authorizations/:authorizationToken/customer-token',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PaymentsModel.purchaseTokenParams,
      body: 'CustomerTokenCreationRequest',
      response: {
        200: 'CustomerTokenCreationResponse',
        400: 'ErrorV2',
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
      },
      detail: {
        tags: ['orders'],
        summary: 'Generate a consumer token',
        description:
          'Use this API call to create a Klarna Customer Token.<br/>After having obtained an `authorization_token` for a successful authorization, this can be used to create a purchase token instead of placing the order. Creating a Klarna Customer Token results in Klarna storing customer and payment method details.\nRead more on **[Generate a consumer token](https://docs.klarna.com/klarna-payments/in-depth-knowledge/customer-token/)**.',
        operationId: 'purchaseToken',
      },
    },
  )
  .post('/payments/v1/authorizations/:authorizationToken/order', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.createOrderParams,
    body: 'CreateOrderRequest',
    response: { 200: 'Order', 400: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['orders'],
      summary: 'Create a new order',
      description:
        "Use this API call to create a new order. Placing an order towards Klarna means that the Klarna Payments session will be closed and that an order will be created in Klarna's system.<br/>When you have received the `authorization_token` for a successful authorization you can place the order. Among the other order details in this request, you include a URL to the confirmation page for the customer.<br/>When the Order has been successfully placed at Klarna, you need to handle it either through the Merchant Portal or using [Klarna’s Order Management API](#order-management-api).\nRead more on **[Create a new order](https://docs.klarna.com/klarna-payments/integrate-with-klarna-payments/step-3-create-an-order/)**.",
      operationId: 'createOrder',
    },
  })
  .post('/payments/v1/sessions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SessionCreate',
    response: { 200: 'MerchantSession', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['sessions'],
      summary: 'Create a new payment session',
      description:
        'Use this API call to create a Klarna Payments session.<br/>When a session is created you will receive the available `payment_method_categories` for the session, a `session_id` and a `client_token`. The `session_id` can be used to read or update the session using the REST API. The `client_token` should be passed to the browser.\nRead more on **[Create a new payment session](https://docs.klarna.com/klarna-payments/integrate-with-klarna-payments/step-1-initiate-a-payment/)**.',
      operationId: 'createCreditSession',
    },
  })
  .get('/payments/v1/sessions/:session_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.readCreditSessionParams,
    response: { 200: 'SessionRead', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['sessions'],
      summary: 'Read an existing payment session',
      description:
        'Use this API call to read a Klarna Payments session. You can read the Klarna Payments session at any time after it has been created, to get information about it. This will return all data that has been collected during the session.\nRead more on **[Read an existing payment session](https://docs.klarna.com/klarna-payments/other-actions/check-the-details-of-a-payment-session/)**.',
      operationId: 'readCreditSession',
    },
  })
  .post('/payments/v1/sessions/:session_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentsModel.updateCreditSessionParams,
    body: 'Session',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['sessions'],
      summary: 'Update an existing payment session',
      description:
        'Use this API call to update a Klarna Payments session with new details, in case something in the order has changed and the checkout has been reloaded. Including if the consumer adds a new item to the cart or if consumer details are updated.\nRead more on **[Update an existing payment session](https://docs.klarna.com/klarna-payments/other-actions/update-the-cart/)**.',
      operationId: 'updateCreditSession',
    },
  })
