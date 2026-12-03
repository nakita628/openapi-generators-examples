import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  CommititemfeedorderstatusRequestSchema,
  EventSchema,
  ExportCompletedResponseSchema,
  ExportInProgressResponseSchema,
  FeedConfigurationRequestSchema,
  GetConversationSchema,
  GetPaymenttransactionSchema,
  GetfeedorderstatusSchema,
  HookConfigurationRequestSchema,
  HookConfigurationSchema,
  Item1Schema,
  ListOrdersSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  RegisterChangeSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
  TestJSONataExpressionSchema,
  UpdateTrackingStatusSchema,
  UpdatepartialinvoiceSendTrackingNumberSchema,
  UserorderdetailsSchema,
  UserorderslistSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiCheckoutPvtConfigurationWindowToChangeSeller: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiCheckoutPvtConfigurationWindowToChangeSeller: t.procedure
    .input(
      type({
        waitingTime: type('number.integer').describe(
          'Number of days after order cancelation by a seller, during which another seller may be assigned to fulfill the order.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtAdminReportsCompleted: t.procedure
    .output(type(ExportCompletedResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtAdminReportsInprogress: t.procedure
    .output(type(ExportInProgressResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtFeedOrdersStatus: t.procedure.input(type({ maxLot: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOmsPvtOrders: t.procedure
    .input(
      type({
        'orderBy?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        f_creationDate: 'string',
        'f_hasInputInvoice?': 'boolean',
        'q?': 'string',
        'utc?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'f_shippingEstimate?': 'string',
        'f_invoicedDate?': 'string',
        'f_authorizedDate?': 'string',
        'f_UtmSource?': 'string',
        'f_sellerNames?': 'string',
        'f_callCenterOperatorName?': 'string',
        'f_salesChannel?': 'string',
        'salesChannelId?': 'string',
        'f_affiliateId?': 'string',
        'f_status?': 'string',
        'incompleteOrders?': 'boolean',
        'f_paymentNames?': 'string',
        'f_RnB?': 'string',
        'searchField?': 'string',
        'f_isInstore?': 'boolean',
      }),
    )
    .output(ListOrdersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrdersOrderId: t.procedure
    .input(type({ orderId: 'string' }))
    .output(
      type({
        'affiliateId?': type('string').describe(
          'Three letter code identifying the marketplace where the order was placed.',
        ),
        'allowCancellation?': type('boolean').describe(
          'Indicates whether cancelation is allowed for the order.',
        ),
        'allowEdition?': type('boolean').describe(
          'Indicates whether edition is allowed for the order.',
        ),
        'approvedBy?': type('string | null').describe(
          'User that approved the order, in case of manual approval.',
        ),
        'authorizedDate?': type('string').describe(
          'Date in which the order was authorized in UTC.',
        ),
        'callCenterOperatorData?': 'string | null',
        'cancelReason?': type('string | null').describe('Reason for cancelation.'),
        'cancelledBy?': type('string | null').describe('User that canceled the order.'),
        'changesAttachment?': ChangesAttachmentSchema,
        'clientProfileData?': ClientProfileDataSchema,
        'commercialConditionData?': 'string | null',
        'creationDate?': type('string | null').describe('Creation date.'),
        'customData?': 'string | null',
        'emailTracked?': type('string').describe('Email tracked.'),
        'followUpEmail?': 'string',
        'giftRegistryData?': 'string | null',
        'hostname?': 'string',
        'invoiceData?': type(type({}))
          .or('null')
          .describe("Information pertinent to the order's invoice."),
        'invoicedDate?': type('string | null').describe(
          'Date in which the order was invoiced in UTC.',
        ),
        'isCheckedIn?': type('boolean').describe('Indicates whether client is checked in.'),
        'isCompleted?': 'boolean',
        'items?': type(
          type({
            'additionalInfo?': type({
              'brandId?': type('string').describe('Brand ID.'),
              'brandName?': type('string').describe('Brand name.'),
              'dimension?': type({
                'cubicweight?': type('number').describe("The item's cubic weight."),
                'height?': type('number').describe("The item's height."),
                'length?': type('number').describe("The item's length."),
                'weight?': type('number').describe("The item's weight."),
                'width?': type('number').describe("The item's width."),
              }).describe('Dimension of the item.'),
              'offeringInfo?': type('string | null').describe('Offering information.'),
              'offeringType?': type('string | null').describe('Offering type.'),
              'offeringTypeId?': type('string | null').describe('Offering type ID.'),
            }).describe('Additional information.'),
            'attachments?': type('string[]').describe(
              'Array containing information on attachments.',
            ),
            'availability?': type('string').describe('Availability'),
            'bundleItems?': type(
              type({
                'id?': type('number.integer').describe('Service identifier.'),
                'name?': type('string').describe('Name.'),
                'price?': type('number.integer').describe('Price in cents.'),
                'type?': type('string').describe('Type'),
              }),
            )
              .array()
              .describe(
                'Information on services sold along with the SKU. Example: a gift package.',
              ),
            'detailUrl?': type('string').describe('Detail URL.'),
            'ean?': type('string | null').describe('European Article Number.'),
            'id?': type('string').describe('ID.'),
            'imageUrl?': type('string').describe('Image URL.'),
            'isGift?': type('boolean | null').describe('Indicates whether item is a gift.'),
            'listPrice?': type('number.integer | null').describe('List price in cents.'),
            'manualPrice?': type('number.integer | null').describe('Manual price in cents.'),
            'manualPriceAppliedBy?': type('string').describe(
              'User that applied the manual price, if that is the case.',
            ),
            'manufacturerCode?': type('string').describe('Manufacturer code.'),
            'measurementUnit?': type('string').describe('Measurement unit'),
            'modalType?': type('string').describe('Modal type.'),
            'name?': type('string').describe('Name.'),
            'parentAssemblyBinding?': type('string | null').describe('Parent assembly binding.'),
            'parentItemIndex?': type('number.integer | null').describe('Parent item index.'),
            'preSaleDate?': type('string | null').describe('Presale date.'),
            'price?': type('number.integer | null').describe('Price in cents.'),
            'priceDefinition?': type({
              'calculatedSellingPrice?': type('number.integer').describe(
                'Calculated selling price in cents.',
              ),
              'sellingPrices?': type(
                type({
                  'quantity?': type('number.integer').describe('Quantity.'),
                  'value?': type('number.integer').describe('Value in cents.'),
                }),
              )
                .array()
                .describe('Selling prices.'),
              'total?': type('number.integer').describe('Total in cents.'),
            }).describe('Price information.'),
            'priceTags?': type(
              type({
                'identifier?': type('string').describe('Price tag identifier.'),
                'isPercentual?': type('boolean').describe(
                  'Indicates whether price tag value is applied through a percentage.',
                ),
                'name?': type('string').describe('Name.'),
                'rawValue?': type('number.integer').describe('Raw value.'),
                'value?': type('number.integer').describe('Value.'),
              }),
            )
              .array()
              .describe(
                'Array of price tags, each of which, modifies the price in some way, like discounts or rates that apply to the item in the context of the order.',
              ),
            'priceValidUntil?': type('string | null').describe('Price expiration date and time.'),
            'productCategories?': type({
              '{ID}?': type('string').describe(
                'Product category corresponding to the ID in the field key.',
              ),
            }).describe('Object, where each field is an ID from `productCategoryIds.'),
            'productCategoryIds?': type('string').describe('Product category IDs.'),
            'productId?': type('string').describe('Product ID.'),
            'productRefId?': type('string').describe('Product Ref ID.'),
            'quantity?': type('number.integer').describe('Quantity.'),
            'refId?': type('string').describe('Ref ID.'),
            'rewardValue?': type('number.integer | null').describe('Reward value in cents.'),
            'seller?': type('string').describe('Seller.'),
            'sellerChain?': type(type('string').describe('Seller.'))
              .array()
              .describe(
                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              ),
            'sellingPrice?': type('number.integer | null').describe(
              'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
            ),
            'skuName?': type('string').describe('SKU name.'),
            'tax?': type('number.integer | null').describe('Tax value in cents.'),
            'uniqueId?': type('string').describe("Order's item unique ID."),
            'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
          }),
        )
          .array()
          .describe('Information on each item in the order.'),
        'lastChange?': type('string | null').describe('Date of last change.'),
        'lastMessage?': 'string | null',
        'marketingData?': 'string | null',
        'marketplace?': MarketplaceSchema,
        'marketplaceItems?': type('string[]').describe('Marketplace items.'),
        'marketplaceOrderId?': type('string | null').describe(
          'ID of the order in the marketplace.',
        ),
        'marketplaceServicesEndpoint?': type('string | null').describe(
          'Marketplace endpoint for post purchase communication.',
        ),
        'merchantName?': type('string | null').describe('Merchant name.'),
        'openTextField?': 'string | null',
        'orderFormId?': 'string',
        'orderGroup?': type('string | null').describe('Order group.'),
        'orderId?': type('string').describe('Order ID.'),
        'origin?': type('string | null').describe('Origin.'),
        'packageAttachment?': type({
          'packages?': type(
            type({
              'cfop?': type('string').describe('Fiscal operation code.'),
              'courier?': type('string').describe(
                'The name of the carrier responsible for delivering the order.',
              ),
              'courierStatus?': type('string').describe('Courier status.'),
              'embeddedInvoice?': type('string').describe('Embedded voice in XML.'),
              'invoiceKey?': type('string').describe('Invoice key.'),
              'invoiceNumber?': type('string').describe('Number that identifies the invoice.'),
              'invoiceUrl?': type('string | null').describe('Invoice URL.'),
              'invoiceValue?': type('number.integer').describe('Invoice value in cents.'),
              'issuanceDate?': type('string').describe('Issuance date.'),
              'items?': type(
                type({
                  'description?': type('string').describe('Description.'),
                  'itemIndex?': type('number.integer').describe(
                    'Item index in reference to the position of the item in the `items` array.',
                  ),
                  'price?': type('number.integer').describe('Price in cents.'),
                  'quantity?': type('number.integer').describe('Quantity.'),
                  'unitMultiplier?': type('number').describe('Unit multiplier.'),
                }),
              )
                .array()
                .describe('Information on each item in the package.'),
              'restitutions?': type({
                'refund?': type({
                  'items?': type(
                    type({
                      'itemIndex?': type('string').describe(
                        'Item index corresponding to the position of the item in the main `items` array.',
                      ),
                      'quantity?': type('number.integer').describe('Quantity.'),
                    }),
                  )
                    .array()
                    .describe('Information on items.'),
                }).describe('Information on refunds.'),
              }).describe(
                'Information on how restitutions are to be made to the customer, in case of a return (invoice `type` is `input`).',
              ),
              'trackingNumber?': type('string').describe(
                'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
              ),
              'trackingUrl?': type('string').describe('Tracking URL.'),
              'type?': type('string').describe(
                'Invoice type `Output` for sales and `Input` for returns.',
              ),
              'volumes?': type('number.integer').describe(
                'Quantity of packages involved in the order.',
              ),
            }),
          )
            .array()
            .describe('Information on each package.'),
        }).describe('Package attachment.'),
        'paymentData?': PaymentDataSchema,
        'ratesAndBenefitsData?': RatesAndBenefitsDataSchema,
        'roundingError?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'salesChannel?': type('string | null').describe('Sales channel.'),
        'sellerOrderId?': type('string | null').describe('Seller order ID.'),
        'sellers?': type(SellerSchema).array().describe(''),
        'sequence?': type('string | null').describe('Sequence number.'),
        'shippingData?': ShippingDataSchema,
        'status?': type('string').describe('Status in the order workflow.'),
        'statusDescription?': type('string').describe(
          '`Deprecated`. Status description which is displayed on the Admin panel.',
        ),
        'storePreferencesData?': StorePreferencesDataSchema,
        'totals?': type(
          type({
            'id?': type('string').describe("Order's total ID."),
            'name?': type('string').describe("Order's total name."),
            'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              "Order's total value.",
            ),
          }),
        )
          .array()
          .describe("Information on each of the order's totals."),
        'value?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Value in cents.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdCancel: t.procedure
    .input(
      type({
        orderId: 'string',
        'reason?': type('string').describe('Reason for cancelling the order.'),
      }),
    )
    .output(
      type({
        'date?': type('string').describe('Date and time when the notification was received.'),
        'orderId?': type('string').describe('Identification of the order in the seller.'),
        'receipt?': type('string').describe(
          'Protocol code generated by the update. It may be `null`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdChanges: t.procedure
    .input(
      type({
        orderId: 'string',
        discountValue: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'This field can be used to apply a discount to the total value of the order. Value in cents.',
        ),
        incrementValue: type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'This field can be used to increment the total value of the order. Value in cents.',
        ),
        'itemsAdded?': type(
          type({
            id: type('string').describe('Product ID of the item.'),
            price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'Price of the item in cents.',
            ),
            quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'Amount of items to be added.',
            ),
          }),
        )
          .array()
          .describe('List of items that should be added to the order.'),
        'itemsRemoved?': type(
          type({
            id: type('string').describe('Product ID of the item.'),
            price: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'Price of the item in cents.',
            ),
            quantity: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
              'Amount of items to be removed.',
            ),
          }),
        )
          .array()
          .describe('List of items that should be removed from the order.'),
        reason: type('string').describe(
          'Reason for order change. This may be shown to the shopper in the UI or transactional emails.',
        ),
        requestId: type('string').describe(
          'Request identification of the change. Only the first change made with each `requestId` will be effective on a given order. Use different IDs for different changes to the same order.',
        ),
      }),
    )
    .output(RegisterChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrdersOrderIdConversationMessage: t.procedure
    .input(type({ orderId: 'string', 'reason?': 'string' }))
    .output(type(GetConversationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdInteractions: t.procedure
    .input(type({ orderId: 'string', message: 'string', source: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdInvoice: t.procedure
    .input(
      type({
        orderId: 'string',
        'courier?': type('string | null').describe(
          'The name of the carrier responsible for delivering the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        ),
        'dispatchedDate?': type('string | null').describe('Order dispatch date. May be `null`.'),
        'embeddedInvoice?': type('string | null').describe(
          'XML text of the invoice, not the URL. This field is very important for external marketplace integrations such as Mercado Libre.',
        ),
        'invoiceKey?': type('string | null').describe(''),
        invoiceNumber: type('string | null').describe('Number that identifies the invoice.'),
        'invoiceUrl?': type('string | null').describe(
          'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
        ),
        invoiceValue: type('string').describe(
          'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        ),
        issuanceDate: type('string').describe(
          'Issuance date of the invoice. You must add date and time in this field.',
        ),
        items: type(Item1Schema)
          .array()
          .describe('Array containing the SKUs that are being invoiced.'),
        'trackingNumber?': type('string | null').describe(
          'The number code that identifies the order tracking. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        ),
        'trackingUrl?': type('string | null').describe(
          'The URL used to track the order. *This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).*',
        ),
        type: type('string').describe(
          'The type of invoice. There are two possible values: **Output** and **Input**. The Output type should be used when the invoice you are sending is a selling invoice. The Input type should be used when you send a return invoice.',
        ),
      }),
    )
    .output(
      type({
        'date?': type('string').describe('Date and time when the notification was received.'),
        'orderId?': type('string').describe('Identification of the order in the seller.'),
        'receipt?': type('string').describe(
          'Protocol code generated by the update. It may be `null`.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOmsPvtOrdersOrderIdInvoiceInvoiceNumber: t.procedure
    .input(
      type({
        orderId: 'string',
        invoiceNumber: 'string',
        courier: type('string | null').describe(
          'The name of the carrier responsible for delivering the order.',
        ),
        dispatchedDate: type('string | null').describe(
          'Date when the package was dispatched. For example, 2023-01-08T13:16:13.4617653+00:00.',
        ),
        trackingNumber: type('string').describe(
          'The number code that identifies the order tracking.',
        ),
        trackingUrl: type('string | null').describe('Package tracking URL.'),
      }),
    )
    .output(UpdatepartialinvoiceSendTrackingNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOmsPvtOrdersOrderIdInvoiceInvoiceNumberTracking: t.procedure
    .input(
      type({
        orderId: 'string',
        invoiceNumber: 'string',
        deliveredDate: type('string | null').describe(
          'Date and time of when the package was delivered. Note that it is different from the tracking date parameter. The `deliveredDate` format is `yyyy-mm-dd hh:mm`.',
        ),
        events: type(EventSchema).array().describe(''),
        isDelivered: 'boolean',
      }),
    )
    .output(UpdateTrackingStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsPvtOrdersOrderIdPaymentTransaction: t.procedure
    .input(type({ orderId: 'string' }))
    .output(GetPaymenttransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdPaymentsPaymentIdPaymentNotification: t.procedure
    .input(type({ orderId: 'string', paymentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOmsPvtOrdersOrderIdStartHandling: t.procedure
    .input(type({ orderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsUserOrders: t.procedure
    .input(type({ clientEmail: 'string', page: 'string', per_page: 'string' }))
    .output(UserorderslistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOmsUserOrdersOrderId: t.procedure
    .input(type({ clientEmail: 'string', orderId: 'string' }))
    .output(UserorderdetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersExpressionsJsonata: t.procedure.input(TestJSONataExpressionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrdersFeed: t.procedure
    .input(type({ maxlot: 'string' }))
    .output(type(GetfeedorderstatusSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersFeed: t.procedure.input(CommititemfeedorderstatusRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrdersFeedConfig: t.procedure
    .output(
      type({
        'approximateAgeOfOldestMessageInSeconds?': type('number').describe(
          'Aproximate age of the oldest message in the feed, measured in seconds.',
        ),
        'filter?': type({
          'disableSingleFire?': type('boolean').describe(
            'Sets a limit to how many times a specific order shows on the feed, after it first meets filtering conditions. Using the `FromOrders` type configuration with JSONata filtering expressions might cause orders to appear more than once on a feed, whenever changes are made to that order. If this field is `false` orders will appear in the feed only once.',
          ),
          'expression?': type('string').describe(
            'JSONata query expression that defines what conditions must be met for an order to be included in the feed. This should only be used in case `type` is `FromOrders`.',
          ),
          'status?': type(type('string').describe('Order status to be filtered in the feed.'))
            .array()
            .describe(
              'List of order statuses that should be included in the feed. This should only be used in case `type` is `FromWorkflow`.',
            ),
          'type?': type('string').describe(
            'Determines what orders appear in the feed and how they are filtered. If a feed has the `FromWorkflow` type configuration, it will receive order updates only when order’s statuses change and orders can be filtered by status, using the `status` field. A feed with the `FromOrders` type configuration gets updates whenever any change is made to an order. in this case, orders can be filtered by any property, according to JSONata expressions set in the `expression` field.',
          ),
        }).describe('Information on how orders are filtered to show on the feed.'),
        'quantity?': type('number.integer').describe(
          'Current number of messages in the feed, including messages that may not be visible due to time out after retrieval.',
        ),
        'queue?': type({
          'MessageRetentionPeriodInSeconds?': type('number.integer').describe(
            'Maximum life span of an order update after it gets to the feed. When a feed item is on the feed for this period of time, it is removed from the feed. Measured in seconds.',
          ),
          'visibilityTimeoutInSeconds?': type('number.integer').describe(
            'Period of time for which an item is not visible in the feed after it has been retrieved with the Get feed items request. Measured in seconds.',
          ),
        }).describe('Information that define the functioning of the queue.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersFeedConfig: t.procedure.input(FeedConfigurationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiOrdersFeedConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiOrdersHookConfig: t.procedure
    .input(type({ 'clientEmail?': 'string', 'page?': 'string', 'per_page?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersHookConfig: t.procedure
    .input(HookConfigurationRequestSchema)
    .output(HookConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiOrdersHookConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
