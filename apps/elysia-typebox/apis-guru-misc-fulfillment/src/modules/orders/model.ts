import { t, type UnwrapSchema } from 'elysia'

export const OrdersModel = {
  getOrdersQuery: t.Object({
    fromDate: t.String(),
    toDate: t.String(),
    merchantIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    warehouseIds: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 80 })),
    hydrate: t.Optional(
      t.Array(
        t.UnionEnum(['integrator', 'lineItems', 'trackingNumbers.carrier'], { default: undefined }),
      ),
    ),
  }),
  getOrdersResponse200: t.Union(
    [
      t.Unknown(),
      t.Intersect(
        [
          t.Unknown(),
          t.Object({
            integrator: t.Optional(t.String({ description: '' })),
            lineItems: t.Optional(
              t.Array(
                t.Object(
                  {
                    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    inventoryDetails: t.Optional(
                      t.Array(
                        t.Object({
                          expirationDate: t.Optional(t.Date()),
                          lotNum: t.Optional(t.String()),
                          quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          serialNum: t.Optional(t.String()),
                        }),
                      ),
                    ),
                    lineDetails: t.Optional(
                      t.Object({
                        description: t.Optional(t.String()),
                        externalSku: t.Optional(t.String()),
                        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        name: t.Optional(t.String()),
                        totalQuantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      }),
                    ),
                    requestedSkuData: t.Optional(
                      t.Object({
                        declaredValue: t.Optional(t.String({ pattern: '^[0-9.]+$' })),
                        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                        sku: t.Optional(t.String()),
                      }),
                    ),
                  },
                  { title: 'LineItemsResponse.v2', description: '' },
                ),
              ),
            ),
            trackingNumbers: t.Optional(
              t.Array(
                t.Object({
                  carrier: t.Optional(
                    t.Object(
                      {
                        canReprintPostage: t.Optional(t.Boolean()),
                        enabled: t.Optional(t.Boolean()),
                        id: t.Integer({ maximum: 9007199254740991 }),
                        includePeripherals: t.Optional(t.Boolean()),
                        internalRatesOnly: t.Optional(t.Boolean()),
                        name: t.String(),
                        requiresDimensions: t.Optional(t.Boolean()),
                        symbol: t.String(),
                      },
                      { title: 'CarrierHydrated.v2' },
                    ),
                  ),
                }),
              ),
            ),
          }),
        ],
        {
          title: 'OrderResponseHydrate.v2',
          description:
            'Requires hydrate to be set in the request and the corresponding node will be filled.',
        },
      ),
    ],
    {
      title: 'OrderResponseOneOf.v2',
      description: 'Standard Order Response or a Hydrated Response',
    },
  ),
  getOrdersResponse404: t.Object(
    { message: t.Optional(t.String()) },
    { title: 'ErrorStandard.v2' },
  ),
  postOrdersBody: t.Object(
    {
      integrator: t.Optional(
        t.UnionEnum(
          [
            '1ShoppingCart',
            '3dCart',
            'AdobeBC',
            'AmazonAU',
            'AmazonEU',
            'AmazonNA',
            'BigCommerce',
            'BrandBoom',
            'BrightPearl',
            'BuyGoods',
            'Celery',
            'ChannelAdvisor',
            'Clickbank',
            'CommerceHub',
            'Custom',
            'Demandware',
            'Ebay',
            'Ecwid',
            'Etsy',
            'FoxyCart',
            'Goodsie',
            'Infusionsoft',
            'Konnektive',
            'LimeLight',
            'Linio',
            'Linnworks',
            'Magento',
            'Netsuite',
            'NewEgg',
            'Nexternal',
            'NuOrder',
            'Opencart',
            'OrderWave',
            'osCommerce1',
            'Overstock',
            'PayPal',
            'PrestaShop',
            'Pricefalls',
            'Quickbooks',
            'Rakuten',
            'Sears',
            'Sellbrite',
            'SellerCloud',
            'Shipstation',
            'Shopify',
            'Skubana',
            'SolidCommerce',
            'SparkPay',
            'SpreeCommerce',
            'spsCommerce',
            'StitchLabs',
            'StoneEdge',
            'TradeGecko',
            'UltraCart',
            'Volusion',
            'VTEX',
            'Walmart',
            'WooCommerce',
            'Yahoo',
          ],
          {
            description:
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
            default: undefined,
          },
        ),
      ),
      items: t.Array(
        t.Object({
          declaredValue: t.String({
            pattern: '^[0-9.]+$',
            example: '129.99',
            description:
              'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
          }),
          quantity: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
          sku: t.String(),
        }),
      ),
      merchantId: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
        }),
      ),
      merchantOrderId: t.String({ description: 'Unique ID provided by the merchant' }),
      notes: t.Optional(t.String()),
      recipient: t.Object(
        {
          address1: t.String({ description: 'Address Line 1' }),
          address2: t.Optional(t.String({ description: 'Address Line 2' })),
          addressLocality: t.String({ description: 'City' }),
          addressRegion: t.String({ description: 'Province / State' }),
          companyName: t.Optional(t.String()),
          country: t.String({
            description: 'Country, for best results please provide the two character ISO code',
          }),
          email: t.String({ description: 'Email, required for international shipments' }),
          firstName: t.String(),
          lastName: t.String(),
          phone: t.String({ description: 'Phone number, required for international shipments' }),
          postalCode: t.Optional(t.String({ description: 'Postal Code / Zip' })),
        },
        { title: 'ConsigneeNew.v2' },
      ),
      shippingMethod: t.String({
        example: 'Ground',
        description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
      }),
      warehouse: t.Optional(
        t.Object(
          { id: t.Optional(t.Integer({ maximum: 9007199254740991 })) },
          {
            description:
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
          },
        ),
      ),
    },
    { title: 'OrderRequest.v2' },
  ),
  postOrdersResponse201: t.Object(
    {
      currentStatus: t.Object(
        {
          createdBy: t.Optional(t.Unknown()),
          date: t.Optional(t.Date({ description: 'DateTime of Status Event' })),
          id: t.Integer({ maximum: 9007199254740991 }),
          reason: t.Optional(t.String({ description: 'Explanation for status' })),
          status: t.Optional(
            t.Object(
              {
                actionRequiredBy: t.Optional(
                  t.Object(
                    {
                      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      name: t.Optional(
                        t.String({
                          description:
                            'Human readable description of responsible party to resolve the issue',
                        }),
                      ),
                    },
                    { description: 'Responsibility for resolving this issue' },
                  ),
                ),
                code: t.String({
                  pattern: '^\\d{6}$',
                  description: 'Code, see [status codes](#section/Getting-Started/Status-Codes)',
                }),
                detail: t.Optional(t.String()),
                detailCode: t.String({ pattern: '^\\d{2}$' }),
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Depricated, use code instead',
                  }),
                ),
                isClosed: t.Optional(
                  t.Boolean({ description: 'Depricated, does this status event close the order' }),
                ),
                name: t.Optional(t.String({ description: 'Depricated, use stage/state instead' })),
                reason: t.Optional(t.String({ description: 'Depricated' })),
                stage: t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
                state: t.Object({ code: t.Optional(t.String()), name: t.Optional(t.String()) }),
              },
              { title: 'StatusType.v2' },
            ),
          ),
        },
        { title: 'StatusEvent.v2' },
      ),
      departDate: t.Optional(t.Date({ description: 'DateTime order departed an FDC warehouse' })),
      dispatchDate: t.Optional(
        t.Date({ description: 'DateTime order was dispatched for fulfillment by FDC' }),
      ),
      id: t.Integer({ maximum: 9007199254740991, description: 'FDC ID for this order' }),
      merchant: t.Object(
        {
          id: t.Integer({ maximum: 9007199254740991 }),
          name: t.String({ description: 'Merchant Company Name' }),
        },
        { title: 'Merchant.v2' },
      ),
      merchantOrderId: t.String({ description: 'Merchant provided ID' }),
      merchantShippingMethod: t.String({ description: 'Requested ship method' }),
      originalConsignee: t.Object(
        {
          address1: t.String(),
          address2: t.Optional(t.String()),
          addressLocality: t.String({ description: 'City' }),
          addressRegion: t.String({ description: 'Province / State' }),
          companyName: t.Optional(t.String()),
          country: t.String({ description: 'Ideally provide the two character ISO code' }),
          email: t.Optional(t.String()),
          firstName: t.String(),
          id: t.Integer({ maximum: 9007199254740991 }),
          iso: t.Optional(
            t.Object(
              {
                id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                iso2: t.Optional(
                  t.String({ pattern: '[A-Z]{2}', description: 'Two character ISO code' }),
                ),
                name: t.Optional(t.String({ description: 'Country Name' })),
              },
              { title: 'IsoCountry.v2' },
            ),
          ),
          lastName: t.String(),
          phone: t.Optional(t.String()),
          postalCode: t.String({ description: 'Postal Code / Zip' }),
          updatedAt: t.Optional(t.Date()),
          updatedBy: t.Optional(t.Unknown()),
        },
        { title: 'Consignee.v2', description: '' },
      ),
      parentOrder: t.Optional(
        t.Object({
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Reference to parent `id` if order was grouped',
            }),
          ),
        }),
      ),
      purchaseOrderNum: t.Optional(t.String({ description: 'Merchant provided PO#' })),
      recordedOn: t.Date({ description: 'DateTime order was recorded by FDC' }),
      trackingNumbers: t.Optional(
        t.Array(
          t.Object(
            {
              barcodeScanValue: t.Optional(
                t.String({
                  description: 'The computer readable alternative to the human readable',
                  deprecated: true,
                }),
              ),
              carrier: t.Optional(
                t.Object(
                  { id: t.Integer({ maximum: 9007199254740991 }) },
                  { title: 'CarrierSimple.v2' },
                ),
              ),
              value: t.Optional(
                t.String({
                  description: 'The human readable tracking number recipients (consignee) expect',
                }),
              ),
            },
            { title: 'TrackingNumber.v2' },
          ),
        ),
      ),
      validatedConsignee: t.Unknown(),
      warehouse: t.Optional(
        t.Object(
          { id: t.Integer({ maximum: 9007199254740991 }) },
          { title: 'Warehouse.v2', description: '' },
        ),
      ),
    },
    { title: 'OrderResponse.v2' },
  ),
  postOrdersResponse400: t.Unknown(),
  postOrdersResponse403: t.Unknown(),
  postOrdersResponse409: t.Object(
    { context: t.Optional(t.Array(t.Object({}))), message: t.Optional(t.String()) },
    { title: 'ErrorStandardWithContext.v2' },
  ),
  postOrdersResponse422: t.Object(
    { context: t.Optional(t.Array(t.Object({}))), message: t.Optional(t.String()) },
    { title: 'ErrorStandardWithContext.v2' },
  ),
  getOrderParams: t.Object({ id: t.String() }),
  getOrderQuery: t.Object({
    merchantId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    hydrate: t.Optional(
      t.Array(
        t.UnionEnum(['integrator', 'lineItems', 'trackingNumbers.carrier'], { default: undefined }),
      ),
    ),
  }),
  getOrderResponse200: t.Unknown(),
  deleteOrdersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteOrdersIdResponse200: t.Unknown(),
  deleteOrdersIdResponse405: t.Unknown(),
  putOrdersIdShipParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putOrdersIdShipBody: t.Object(
    {
      trackingNumber: t.String({ description: 'Tracking number of package' }),
      weightOverride: t.Optional(
        t.Number({ format: 'float', description: 'Override predicted weight of package' }),
      ),
    },
    { title: 'OrderShip.v2' },
  ),
  putOrdersIdShipResponse200: t.Unknown(),
  putOrdersIdStatusParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  putOrdersIdStatusBody: t.Object(
    {
      reason: t.String({ description: 'Human-readable description' }),
      status: t.Object({ code: t.String({ pattern: '^\\d{6}$' }) }),
    },
    { title: 'StatusTypeSimple.v2' },
  ),
  putOrdersIdStatusResponse200: t.Unknown(),
} as const

export type OrdersModel = { [k in keyof typeof OrdersModel]: UnwrapSchema<(typeof OrdersModel)[k]> }
