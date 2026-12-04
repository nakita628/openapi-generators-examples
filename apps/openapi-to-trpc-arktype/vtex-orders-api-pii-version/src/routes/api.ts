import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChangesAttachmentSchema,
  ClientProfileDataSchema,
  Item1Schema,
  ListOrdersSchema,
  MarketplaceSchema,
  PaymentDataSchema,
  RatesAndBenefitsDataSchema,
  SellerSchema,
  ShippingDataSchema,
  StorePreferencesDataSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiOrdersExtendsearchOrders: t.procedure
    .input(
      type({
        'f_hasInputInvoice?': 'boolean',
        f_creationDate: type('string').describe(
          'Concatened value sufix {{creationDate}} and range date in Timestamp format.',
        ),
        page: type('number.integer').describe('Number of the page to be retrieved.'),
        per_page: type('number.integer').describe('Number of orders per page.'),
        'q?': type('string').describe('Full-text search for the orders.'),
      }),
    )
    .output(ListOrdersSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOrdersPvtDocumentOrderId: t.procedure
    .input(type({ orderId: 'string', 'reason?': 'string' }))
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
        'approvedBy?': type('string').describe(
          'User that approved the order, in case of manual approval.',
        ),
        'authorizedDate?': type('string').describe(
          'Date in which the order was authorized in UTC.',
        ),
        'callCenterOperatorData?': type('string | null').describe('Call center operator data.'),
        'cancelReason?': type('string').describe('Reason for cancelation.'),
        'cancelledBy?': type('string').describe('User that canceled the order.'),
        'changesAttachment?': ChangesAttachmentSchema,
        'clientProfileData?': ClientProfileDataSchema,
        'commercialConditionData?': type('string | null').describe('Commercial condition data.'),
        'creationDate?': type('string').describe('Creation date.'),
        'customData?': type('string | null').describe('Custom data.'),
        'emailTracked?': type('string').describe('Email tracked.'),
        'followUpEmail?': type('string').describe('Follow up email.'),
        'giftRegistryData?': type('string | null').describe('Gift registry data.'),
        'hostname?': type('string').describe('Host name.'),
        'invoiceData?': type(type({}))
          .or('null')
          .describe("Information pertinent to the order's invoice."),
        'invoicedDate?': type('string').describe('Date in which the order was invoiced in UTC.'),
        'isCheckedIn?': type('boolean').describe('Indicates whether client is checked in.'),
        'isCompleted?': type('boolean').describe('Indicates whether order is completed.'),
        'items?': type(
          type({
            'additionalInfo?': type({
              'brandId?': type('string').describe('Brand ID.'),
              'brandName?': type('string').describe('Brand name.'),
              'dimension?': type('string').describe('Dimension.'),
              'offeringInfo?': type('string').describe('Offering information.'),
              'offeringType?': type('string').describe('Offering type.'),
              'offeringTypeId?': type('string').describe('Offering type ID.'),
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
            'ean?': type('string').describe('European Article Number.'),
            'id?': type('string').describe('ID.'),
            'imageUrl?': type('string').describe('Image URL.'),
            'isGift?': type('boolean').describe('Indicates whether item is a gift.'),
            'listPrice?': type('number.integer').describe('List price in cents.'),
            'manualPrice?': type('number.integer').describe('Manual price in cents.'),
            'manualPriceAppliedBy?': type('string').describe(
              'User that applied the manual price, if that is the case.',
            ),
            'manufacturerCode?': type('string').describe('Manufacturer code.'),
            'measurementUnit?': type('string').describe('Measurement unit'),
            'modalType?': type('string').describe('Modal type.'),
            'name?': type('string').describe('Name.'),
            'parentAssemblyBinding?': type('string').describe('Parent assembly binding.'),
            'parentItemIndex?': type('number.integer').describe('Parent item index.'),
            'preSaleDate?': type('string').describe('Presale date.'),
            'price?': type('number.integer').describe('Price in cents.'),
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
            'priceValidUntil?': type('string').describe('Price expiration date and time.'),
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
            'rewardValue?': type('number.integer').describe('Reward value in cents.'),
            'seller?': type('string').describe('Seller.'),
            'sellerChain?': type(type('string').describe('Seller.'))
              .array()
              .describe(
                'Sellers involved in the chain. The list should contain only one seller, unless it is a [Multilevel Omnichannel Inventory](https://help.vtex.com/pt/tutorial/multilevel-omnichannel-inventory--7M1xyCZWUyCB7PcjNtOyw4) order.',
              ),
            'sellingPrice?': type('number.integer').describe(
              'Selling price in cents. Note that this field may be subject to rounding discrepancies. We recommend retrieving data from the `priceDefinition` data structure instead.',
            ),
            'skuName?': type('string').describe('SKU name.'),
            'tax?': type('number.integer').describe('Tax value in cents.'),
            'uniqueId?': type('string').describe("Order's item unique ID."),
            'unitMultiplier?': type('number.integer').describe('Unit multiplier'),
          }),
        )
          .array()
          .describe('Information on each item in the order.'),
        'lastChange?': type('string').describe('Date of last change.'),
        'lastMessage?': type('string | null').describe('Last message.'),
        'marketingData?': type('string | null').describe('Marketing data.'),
        'marketplace?': MarketplaceSchema,
        'marketplaceItems?': type('string[]').describe('Marketplace items.'),
        'marketplaceOrderId?': type('string').describe('ID of the order in the marketplace.'),
        'marketplaceServicesEndpoint?': type('string').describe(
          'Marketplace endpoint for post purchase communication.',
        ),
        'merchantName?': type('string').describe('Merchant name.'),
        'openTextField?': type('string | null').describe('Open text field.'),
        'orderFormId?': type('string').describe(
          'ID of the shopping cart from which the order was created.',
        ),
        'orderGroup?': type('string').describe('Order group.'),
        'orderId?': type('string').describe('Order ID.'),
        'origin?': type('string').describe('Origin.'),
        'packageAttachment?': type({
          'packages?': type(
            type({
              'cfop?': type('string').describe('Fiscal operation code.'),
              'courier?': type('string').describe('Courier.'),
              'courierStatus?': type('string').describe('Courier status.'),
              'embeddedInvoice?': type('string').describe('Embedded voice in XML.'),
              'invoiceKey?': type('string').describe('Invoice key.'),
              'invoiceNumber?': type('string').describe('Invoice number.'),
              'invoiceUrl?': type('string').describe('Invoice URL.'),
              'invoiceValue?': type('number.integer').describe('Invoice value in cents.'),
              'issuanceDate?': type('string').describe('Issuance date.'),
              'items?': type(
                type({
                  'description?': type('string').describe('Item description.'),
                  'itemIndex?': type('number.integer').describe(
                    'Item index in reference to the position of the item in the `items` array.',
                  ),
                  'price?': type('number.integer').describe('Item price in cents.'),
                  'quantity?': type('number.integer').describe('Item quantity.'),
                  'unitMultiplier?': type('number').describe('Item unit multiplier.'),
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
              'trackingNumber?': type('string').describe('Tracking number.'),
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
        'roundingError?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('Rounding error in cents.'),
        'salesChannel?': type('string').describe('Sales channel.'),
        'sellerOrderId?': type('string').describe('Seller order ID.'),
        'sellers?': type(SellerSchema).array().describe('Array with sellers information.'),
        'sequence?': type('string').describe('Sequence number.'),
        'shippingData?': ShippingDataSchema,
        'status?': type('string').describe('Status in the order workflow.'),
        'statusDescription?': type('string').describe(
          'Status description which is displayed on the Admin panel.',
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
        'value?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Value in cents.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdActionsStartHandling: t.procedure
    .input(type({ orderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOrdersPvtDocumentOrderIdCancel: t.procedure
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
  postApiOrdersPvtDocumentOrderIdInvoices: t.procedure
    .input(
      type({
        orderId: 'string',
        'cfop?': type('string').describe('Fiscal code used in Brazil.'),
        'courier?': type('string | null').describe(
          'The name of the carrier responsible for delivering the order.\n\r> This field should only be used when sending **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        ),
        'extraValue?': type('number.integer').describe(
          'Extra value in the invoice in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        ),
        'invoiceKey?': type('string | null').describe('Invoice key.'),
        invoiceNumber: type('string').describe('Number that identifies the invoice.'),
        'invoiceUrl?': type('string').describe(
          'URL of the invoice. Can be used to send the URL of an XML file, for example, which is useful for some integrations.',
        ),
        invoiceValue: type('string').describe(
          'Total amount being invoiced in cents. Do not use any decimal separator. For instance, `$24.99` should be represented as `2499`.',
        ),
        issuedDate: type('string').describe('Issuance date of the invoice in ISO format.'),
        items: type(Item1Schema)
          .array()
          .describe('Array containing the SKUs that are being invoiced.'),
        'trackingNumber?': type('string | null').describe(
          'Code that identifies the order tracking.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        ),
        'trackingUrl?': type('string | null').describe(
          'URL used to track the order.\n\r> This field should only be used when sending the **tracking** information. When the request is used for sending the invoice, this field should be left empty (`""`).',
        ),
        type: type('string').describe(
          'The type of invoice. There are two possible values: `"Output"` and `"Input"`. The `"Output"` type should be used when the invoice you are sending is a selling invoice. The `"Input"` type should be used when you send a return invoice.',
        ),
        'volumes?': type('number.integer').describe('Number of volumes in the invoice.'),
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
  postApiOrdersPvtDocumentOrderIdPaymentPaymentIdNotifyPayment: t.procedure
    .input(type({ orderId: 'string', paymentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
