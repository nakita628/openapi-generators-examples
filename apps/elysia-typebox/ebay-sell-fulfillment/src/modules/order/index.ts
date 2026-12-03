import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  AmountSchema,
  AppliedPromotionSchema,
  BuyerSchema,
  CancelRequestSchema,
  CancelStatusSchema,
  DeliveryCostSchema,
  EbayCollectAndRemitTaxSchema,
  EbayCollectedChargesSchema,
  EbayFulfillmentProgramSchema,
  EbayInternationalShippingSchema,
  EbayShippingSchema,
  EbayTaxReferenceSchema,
  EbayVaultProgramSchema,
  ErrorSchema,
  ErrorParameterSchema,
  ExtendedContactSchema,
  FulfillmentStartInstructionSchema,
  GiftDetailsSchema,
  IssueRefundRequestSchema,
  ItemLocationSchema,
  LegacyReferenceSchema,
  LineItemSchema,
  LineItemFulfillmentInstructionsSchema,
  LineItemPropertiesSchema,
  LineItemReferenceSchema,
  LineItemRefundSchema,
  LinkedOrderLineItemSchema,
  NameValuePairSchema,
  OrderSchema,
  OrderRefundSchema,
  OrderSearchPagedCollectionSchema,
  PaymentSchema,
  PaymentHoldSchema,
  PaymentSummarySchema,
  PhoneNumberSchema,
  PickupStepSchema,
  PostSaleAuthenticationProgramSchema,
  PricingSummarySchema,
  ProgramSchema,
  RefundSchema,
  RefundItemSchema,
  SellerActionsToReleaseSchema,
  ShippingFulfillmentSchema,
  ShippingFulfillmentDetailsSchema,
  ShippingFulfillmentPagedCollectionSchema,
  ShippingStepSchema,
  SimpleAmountSchema,
  TaxSchema,
  TaxAddressSchema,
  TaxIdentifierSchema,
  TrackingInfoSchema,
} from '../../components/schemas'
import { OrderModel } from './model'

export const order = new Elysia()
  .model({
    Address: AddressSchema,
    Amount: AmountSchema,
    AppliedPromotion: AppliedPromotionSchema,
    Buyer: BuyerSchema,
    CancelRequest: CancelRequestSchema,
    CancelStatus: CancelStatusSchema,
    DeliveryCost: DeliveryCostSchema,
    EbayCollectAndRemitTax: EbayCollectAndRemitTaxSchema,
    EbayCollectedCharges: EbayCollectedChargesSchema,
    EbayFulfillmentProgram: EbayFulfillmentProgramSchema,
    EbayInternationalShipping: EbayInternationalShippingSchema,
    EbayShipping: EbayShippingSchema,
    EbayTaxReference: EbayTaxReferenceSchema,
    EbayVaultProgram: EbayVaultProgramSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    ExtendedContact: ExtendedContactSchema,
    FulfillmentStartInstruction: FulfillmentStartInstructionSchema,
    GiftDetails: GiftDetailsSchema,
    IssueRefundRequest: IssueRefundRequestSchema,
    ItemLocation: ItemLocationSchema,
    LegacyReference: LegacyReferenceSchema,
    LineItem: LineItemSchema,
    LineItemFulfillmentInstructions: LineItemFulfillmentInstructionsSchema,
    LineItemProperties: LineItemPropertiesSchema,
    LineItemReference: LineItemReferenceSchema,
    LineItemRefund: LineItemRefundSchema,
    LinkedOrderLineItem: LinkedOrderLineItemSchema,
    NameValuePair: NameValuePairSchema,
    Order: OrderSchema,
    OrderRefund: OrderRefundSchema,
    OrderSearchPagedCollection: OrderSearchPagedCollectionSchema,
    Payment: PaymentSchema,
    PaymentHold: PaymentHoldSchema,
    PaymentSummary: PaymentSummarySchema,
    PhoneNumber: PhoneNumberSchema,
    PickupStep: PickupStepSchema,
    PostSaleAuthenticationProgram: PostSaleAuthenticationProgramSchema,
    PricingSummary: PricingSummarySchema,
    Program: ProgramSchema,
    Refund: RefundSchema,
    RefundItem: RefundItemSchema,
    SellerActionsToRelease: SellerActionsToReleaseSchema,
    ShippingFulfillment: ShippingFulfillmentSchema,
    ShippingFulfillmentDetails: ShippingFulfillmentDetailsSchema,
    ShippingFulfillmentPagedCollection: ShippingFulfillmentPagedCollectionSchema,
    ShippingStep: ShippingStepSchema,
    SimpleAmount: SimpleAmountSchema,
    Tax: TaxSchema,
    TaxAddress: TaxAddressSchema,
    TaxIdentifier: TaxIdentifierSchema,
    TrackingInfo: TrackingInfoSchema,
  })
  .get('/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderModel.getOrdersQuery,
    response: { 200: 'OrderSearchPagedCollection', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['order'],
      description:
        'Use this call to search for and retrieve one or more orders based on their creation date, last modification date, or fulfillment status using the <b>filter</b> parameter. You can alternatively specify a list of orders using the <b>orderIds</b> parameter. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> objects contain information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order\'s line items</li> <li>The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul> <br><br> <span class="tablenote"><strong>Important:</strong> In this call, the <b>cancelStatus.cancelRequests</b> array is returned but is always empty. Use the <b>getOrder</b> call instead, which returns this array fully populated with information about any cancellation requests.</span>',
      operationId: 'getOrders',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
    },
  })
  .get('/order/:order_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrderModel.getOrderParams,
    query: OrderModel.getOrderQuery,
    response: { 200: 'Order', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['order'],
      description:
        "Use this call to retrieve the contents of an order based on its unique identifier, <i>orderId</i>. This value was returned in the <b> getOrders</b> call's <b>orders.orderId</b> field when you searched for orders by creation date, modification date, or fulfillment status. Include the optional <b>fieldGroups</b> query parameter set to <code>TAX_BREAKDOWN</code> to return a breakdown of the taxes and fees. <br><br> The returned <b>Order</b> object contains information you can use to create and process fulfillments, including: <ul> <li>Information about the buyer and seller</li> <li>Information about the order's line items</li> <li> The plans for packaging, addressing and shipping the order</li> <li>The status of payment, packaging, addressing, and shipping the order</li> <li>A summary of monetary amounts specific to the order such as pricing, payments, and shipping costs</li> <li>A summary of applied taxes and fees, and optionally a breakdown of each </li></ul>",
      operationId: 'getOrder',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
    },
  })
  .get('/order/:order_id/shipping_fulfillment', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrderModel.getShippingFulfillmentsParams,
    response: { 200: 'ShippingFulfillmentPagedCollection', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['shipping_fulfillment'],
      description:
        "Use this call to retrieve the contents of all fulfillments currently defined for a specified order based on the order's unique identifier, <b>orderId</b>. This value is returned in the <b>getOrders</b> call's <b>members.orderId</b> field when you search for orders by creation date or shipment status.",
      operationId: 'getShippingFulfillments',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
    },
  })
  .post('/order/:order_id/shipping_fulfillment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrderModel.createShippingFulfillmentParams,
    body: 'ShippingFulfillmentDetails',
    response: {
      201: OrderModel.createShippingFulfillmentResponse201,
      400: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['shipping_fulfillment'],
      description:
        'When you group an order\'s line items into one or more packages, each package requires a corresponding plan for handling, addressing, and shipping; this is a <i>shipping fulfillment</i>. For each package, execute this call once to generate a shipping fulfillment associated with that package. <br><br> <span class="tablenote"><strong>Note:</strong> A single line item in an order can consist of multiple units of a purchased item, and one unit can consist of multiple parts or components. Although these components might be provided by the manufacturer in separate packaging, the seller must include all components of a given line item in the same package.</span> <br><br>Before using this call for a given package, you must determine which line items are in the package. If the package has been shipped, you should provide the date of shipment in the request. If not provided, it will default to the current date and time.',
      operationId: 'createShippingFulfillment',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.fulfillment'] }],
    },
  })
  .get('/order/:order_id/shipping_fulfillment/:fulfillmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrderModel.getShippingFulfillmentParams,
    response: { 200: 'ShippingFulfillment', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['shipping_fulfillment'],
      description:
        "Use this call to retrieve the contents of a fulfillment based on its unique identifier, <b>fulfillmentId</b> (combined with the associated order's <b>orderId</b>). The <b>fulfillmentId</b> value was originally generated by the <b>createShippingFulfillment</b> call, and is returned by the <b>getShippingFulfillments</b> call in the <b>members.fulfillmentId</b> field.",
      operationId: 'getShippingFulfillment',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
            'https://api.ebay.com/oauth/api_scope/sell.fulfillment.readonly',
          ],
        },
      ],
    },
  })
  .post('/order/:order_id/issue_refund', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrderModel.issueRefundParams,
    body: 'IssueRefundRequest',
    response: {
      200: 'Refund',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['order'],
      summary: 'Issue Refund',
      description:
        '<div class="msgbox_important"><p class="msgbox_importantInDiv" data-mc-autonum="&lt;b&gt;&lt;span style=&quot;color: #dd1e31;&quot; class=&quot;mcFormatColor&quot;&gt;Important! &lt;/span&gt;&lt;/b&gt;"><span class="autonumber"><span><b><span style="color: #dd1e31;" class="mcFormatColor">Important!</span></b></span></span> Due to EU &amp; UK Payments regulatory requirements, an additional security verification via Digital Signatures is required for certain API calls that are made on behalf of EU/UK sellers, including <b>issueRefund</b>. Please refer to <a href="/develop/guides/digital-signatures-for-apis " target="_blank">Digital Signatures for APIs</a> to learn more on the impacted APIs and the process to create signatures to be included in the HTTP payload.</p></div><br> This method allows a seller to issue a full or partial refund to a buyer for an order. Full or partial refunds can be issued at the order level or line item level.<br><br>The refunds issued through this method are processed asynchronously, so the refund will not show as \'Refunded\' right away. A seller will have to make a subsequent <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> call to check the status of the refund.  The status of an order refund can be found in the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder#response.paymentSummary.refunds.refundStatus" target="_blank">paymentSummary.refunds.refundStatus</a> field of the <a href="/api-docs/sell/fulfillment/resources/order/methods/getOrder" target="_blank">getOrder</a> response.',
      operationId: 'issueRefund',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.finances'] }],
    },
  })
