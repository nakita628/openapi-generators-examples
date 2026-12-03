import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuthHeaderParamsSchema = type('string')
export const ExternalSkuNameParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const FromDateParamParamsSchema = type('string')
export const HydrateParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
  ),
)
export const LimitParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')
export const MerchantParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    ).array(),
  ),
)
export const PageParamParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const ToDateParamParamsSchema = type('string')
export const WarehouseParamParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown').pipe(
    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
    type(
      type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    ).array(),
  ),
)

export const ApiKeySecurityScheme = {
  description: '',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
export const FdcAuthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://api.fulfillment.com/v2/oauth/authorize',
      scopes: { oms: 'read & write access' },
    },
    password: {
      refreshUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
      scopes: { oms: 'read & write access' },
      tokenUrl: 'https://api.fulfillment.com/v2/oauth/access_token',
    },
  },
  type: 'oauth2',
}

export const getAccountingHandler = defineHandler({
  query: {
    '~standard': type({
      fromDate: 'string',
      toDate: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'warehouseIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'orderIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      hydrate: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'items'[]"),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'fees?': type({
            'box?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'envelope?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'fulfillment?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'insert?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'kitting?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'picking?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'postage?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'print?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
            'total?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .describe(''),
          }),
          'itemCount?': type('number.integer').describe('Total number of items accounted for'),
          'items?': type(
            type({
              'id?': 'number.integer >= 1',
              'name?': 'string',
              'quantity?': 'number.integer >= 1',
              'wmsItemId?': 'string',
            }),
          ).array(),
          'merchant?': type({
            'id?': type('number.integer').describe(''),
            'name?': type('string').describe('Name of the merchant'),
          }),
          'order?': type({
            'id?': type('number.integer').describe('FDC order id'),
            'invoiceDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the order when it was recorded by accounting.'),
            'merchantOrderId?': type('number.integer').describe('Merchant order id'),
            'recordedDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe('Date of the order when it was initially received.'),
          }),
          'warehouse?': type({
            'id?': type('number.integer').describe(''),
            'shortName?': type('string').describe('Name of the merchant'),
          }),
        }),
      ).array(),
      'meta?': type({
        'pagination?': type({
          'count?': type('number.integer').describe(
            'Count of records returned in response, this will be equal to or less then the limit parameter',
          ),
          'currentPage?': type('number.integer').describe(
            'Current page of the response, this will match the page parameter',
          ),
          'total?': type('number.integer').describe('Total number of records available to request'),
          'totalPages?': type('number.integer').describe(
            'Total number of pages available to request',
          ),
        }),
      }),
    })['~standard'],
  },
})

export const getInventoryHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'merchantIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'warehouseIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'externalSkuNames?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'item?': type({
            'id?': type('number.integer').describe('FDC ID for this Item'),
            'skuReference?': type('string').describe('Sku reference name for this item'),
          }).describe('Item this inventory data is based on'),
          'merchant?': type({
            'name?': type('string').describe('Merchants name for this item'),
          }).describe('Merchant that owns this item'),
          'quantity?': type({
            'total?': type({
              'availableToPromise?': type('number.integer').describe(
                'Number of items that are available to be used in an order',
              ),
            }),
          }),
        }),
      ).array(),
      'meta?': type({
        'pagination?': type({
          'count?': type('number.integer').describe(
            'Count of records returned in response, this will be equal to or less then the limit parameter',
          ),
          'currentPage?': type('number.integer').describe(
            'Current page of the response, this will match the page parameter',
          ),
          'total?': type('number.integer').describe('Total number of records available to request'),
          'totalPages?': type('number.integer').describe(
            'Total number of pages available to request',
          ),
        }),
      }),
    })['~standard'],
  },
})

export const postOauthAccessTokenHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type({ password: type('string').describe(''), username: type('string').describe('') }),
      ).and(
        type({
          client_id: type('string').describe('Id and secret provided by FDC'),
          client_secret: 'string',
          grant_type: type("'password' | 'refresh_token'").describe(
            "Indicates how you're authenticating your request",
          ),
          scope: type("'oms'").describe('Currently limited to Order Management System'),
        }),
      ),
    ).or(
      type(
        type({
          refresh_token: type('string').describe(
            'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
          ),
        }),
      ).and(Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1),
    )['~standard'],
  },
  response: {
    '~standard': type({
      'access_token?': 'string',
      'expires_in?': 'number.integer',
      'refresh_token?': 'string',
      'token_type?': 'string',
    })['~standard'],
  },
})

export const getOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      fromDate: 'string',
      toDate: 'string',
      'merchantIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'warehouseIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'hydrate?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(Paths1ordersPostResponses201ContentApplication1jsonSchema)
      .or(
        type(Paths1ordersPostResponses201ContentApplication1jsonSchema)
          .and(
            type({
              'integrator?': type('string').describe(''),
              'lineItems?': type(
                type({
                  'id?': 'number.integer',
                  'inventoryDetails?': type(
                    type({
                      'expirationDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                      'lotNum?': 'string',
                      'quantity?': 'number.integer',
                      'serialNum?': 'string',
                    }),
                  ).array(),
                  'lineDetails?': type({
                    'description?': 'string',
                    'externalSku?': 'string',
                    'id?': 'number.integer',
                    'name?': 'string',
                    'totalQuantity?': 'number.integer',
                  }),
                  'requestedSkuData?': type({
                    'declaredValue?': type('string').and(/^[0-9.]+$/),
                    'id?': 'number.integer',
                    'quantity?': 'number.integer',
                    'sku?': 'string',
                  }),
                }).describe(''),
              ).array(),
              'trackingNumbers?': type(
                type({
                  'carrier?': type({
                    'canReprintPostage?': 'boolean',
                    'enabled?': 'boolean',
                    id: 'number.integer',
                    'includePeripherals?': 'boolean',
                    'internalRatesOnly?': 'boolean',
                    name: 'string',
                    'requiresDimensions?': 'boolean',
                    symbol: 'string',
                  }),
                }),
              ).array(),
            }),
          )
          .describe(
            'Requires hydrate to be set in the request and the corresponding node will be filled.',
          ),
      )
      .describe('Standard Order Response or a Hydrated Response')['~standard'],
  },
})

export const postOrdersHandler = defineHandler({
  json: {
    '~standard': type({
      'integrator?': type
        .enumerated(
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
        )
        .describe(
          'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
        ),
      items: type(
        type({
          declaredValue: type('string')
            .and(/^[0-9.]+$/)
            .describe(
              'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
            ),
          quantity: 'number.integer >= 1',
          sku: 'string',
        }),
      ).array(),
      'merchantId?': type('number.integer').describe(
        'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
      ),
      merchantOrderId: type('string').describe('Unique ID provided by the merchant'),
      'notes?': 'string',
      recipient: type({
        address1: type('string').describe('Address Line 1'),
        'address2?': type('string').describe('Address Line 2'),
        addressLocality: type('string').describe('City'),
        addressRegion: type('string').describe('Province / State'),
        'companyName?': 'string',
        country: type('string').describe(
          'Country, for best results please provide the two character ISO code',
        ),
        email: type('string').describe('Email, required for international shipments'),
        firstName: 'string',
        lastName: 'string',
        phone: type('string').describe('Phone number, required for international shipments'),
        'postalCode?': type('string').describe('Postal Code / Zip'),
      }),
      shippingMethod: type('string').describe(
        'Custom for you, it will be mapped to an actual method within the OMS UI',
      ),
      'warehouse?': type({ 'id?': 'number.integer' }).describe(
        'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      currentStatus: type({
        'createdBy?':
          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('DateTime of Status Event'),
        id: 'number.integer',
        'reason?': type('string').describe('Explanation for status'),
        'status?': type({
          'actionRequiredBy?': type({
            'id?': 'number.integer',
            'name?': type('string').describe(
              'Human readable description of responsible party to resolve the issue',
            ),
          }).describe('Responsibility for resolving this issue'),
          code: type('string')
            .and(/^\d{6}$/)
            .describe('Code, see [status codes](#section/Getting-Started/Status-Codes)'),
          'detail?': 'string',
          detailCode: type('string').and(/^\d{2}$/),
          'id?': type('number.integer').describe('Depricated, use code instead'),
          'isClosed?': type('boolean').describe(
            'Depricated, does this status event close the order',
          ),
          'name?': type('string').describe('Depricated, use stage/state instead'),
          'reason?': type('string').describe('Depricated'),
          stage: type({ 'code?': 'string', 'name?': 'string' }),
          state: type({ 'code?': 'string', 'name?': 'string' }),
        }),
      }),
      'departDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime order departed an FDC warehouse'),
      'dispatchDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime order was dispatched for fulfillment by FDC'),
      id: type('number.integer').describe('FDC ID for this order'),
      merchant: type({
        id: 'number.integer',
        name: type('string').describe('Merchant Company Name'),
      }),
      merchantOrderId: type('string').describe('Merchant provided ID'),
      merchantShippingMethod: type('string').describe('Requested ship method'),
      originalConsignee: type({
        address1: 'string',
        'address2?': 'string',
        addressLocality: type('string').describe('City'),
        addressRegion: type('string').describe('Province / State'),
        'companyName?': 'string',
        country: type('string').describe('Ideally provide the two character ISO code'),
        'email?': 'string',
        firstName: 'string',
        id: 'number.integer',
        'iso?': type({
          'id?': 'number.integer',
          'iso2?': type('string')
            .and(/[A-Z]{2}/)
            .describe('Two character ISO code'),
          'name?': type('string').describe('Country Name'),
        }),
        lastName: 'string',
        'phone?': 'string',
        postalCode: type('string').describe('Postal Code / Zip'),
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBy?':
          Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
      }).describe(''),
      'parentOrder?': type({
        'id?': type('number.integer').describe('Reference to parent `id` if order was grouped'),
      }),
      'purchaseOrderNum?': type('string').describe('Merchant provided PO#'),
      recordedOn: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('DateTime order was recorded by FDC'),
      'trackingNumbers?': type(
        type({
          'barcodeScanValue?': type('string').describe(
            'The computer readable alternative to the human readable',
          ),
          'carrier?': type({ id: 'number.integer' }),
          'value?': type('string').describe(
            'The human readable tracking number recipients (consignee) expect',
          ),
        }),
      ).array(),
      validatedConsignee:
        Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
      'warehouse?': type({ id: 'number.integer' }).describe(''),
    })['~standard'],
  },
})

export const getOrdersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'merchantId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hydrate?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': Paths1ordersGetResponses200ContentApplication1jsonSchema['~standard'] },
})

export const deleteOrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': Paths1ordersPostResponses201ContentApplication1jsonSchema['~standard'] },
})

export const putOrdersIdShipHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      trackingNumber: type('string').describe('Tracking number of package'),
      'weightOverride?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Override predicted weight of package'),
    })['~standard'],
  },
  response: { '~standard': Paths1ordersPostResponses201ContentApplication1jsonSchema['~standard'] },
})

export const putOrdersIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      reason: type('string').describe('Human-readable description'),
      status: type({ code: type('string').and(/^\d{6}$/) }),
    })['~standard'],
  },
  response: { '~standard': Paths1ordersPostResponses201ContentApplication1jsonSchema['~standard'] },
})

export const getReturnsHandler = defineHandler({
  query: {
    '~standard': type({
      fromDate: 'string',
      toDate: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({
          'comments?': 'string | null',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          createdBy:
            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
          id: 'number.integer',
          'order?': type(
            type({
              'id?': 'number.integer',
              'merchantId?': 'number.integer',
              'merchantOrderId?': 'string',
            }),
          ).or('null'),
          reason: type({ id: 'number.integer', title: 'string' }),
          'returnedBy?': 'string',
          'rmaItems?': type(
            type({
              'comments?': 'string | null',
              'id?': 'number.integer',
              'item?': type({ 'id?': 'number.integer', 'sku?': 'string' }),
              'nonRestockedReason?': type(type({ 'id?': 'number.integer', 'title?': 'string' })).or(
                'null',
              ),
              'quantityExpected?': 'number.integer | null',
              'quantityRestocked?': 'number.integer',
              'quantityReturned?': 'number.integer',
              'quantityShipped?': 'number.integer',
            }),
          ).array(),
          'rmaNumber?': 'string | null',
          status: type({ id: 'number.integer', title: 'string' }),
          updatedAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          updatedBy: type({ id: 'number.integer' }),
        }),
      ).array(),
      'meta?': type({
        'pagination?': type({
          'count?': type('number.integer').describe(
            'Count of records returned in response, this will be equal to or less then the limit parameter',
          ),
          'currentPage?': type('number.integer').describe(
            'Current page of the response, this will match the page parameter',
          ),
          'total?': type('number.integer').describe('Total number of records available to request'),
          'totalPages?': type('number.integer').describe(
            'Total number of pages available to request',
          ),
        }),
      }),
    })['~standard'],
  },
})

export const putReturnsHandler = defineHandler({
  json: {
    '~standard': type({
      items: type(type({ quantityExpected: 'number.integer >= 1', sku: 'string' })).array(),
      'merchantOrderId?': 'string',
      recipient: Paths1ordersPostRequestBodyContentApplication1jsonSchemaPropertiesRecipient,
      rmaNumber: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        items: type(type({ quantityExpected: 'number.integer >= 1', sku: 'string' })).array(),
        'merchantOrderId?': 'string',
        recipient: type({
          address1: 'string',
          'address2?': 'string',
          addressLocality: type('string').describe('City'),
          addressRegion: type('string').describe('Province / State'),
          'companyName?': 'string',
          country: type('string').describe('Ideally provide the two character ISO code'),
          'email?': 'string',
          firstName: 'string',
          id: 'number.integer',
          'iso?': type({
            'id?': 'number.integer',
            'iso2?': type('string')
              .and(/[A-Z]{2}/)
              .describe('Two character ISO code'),
            'name?': type('string').describe('Country Name'),
          }),
          lastName: 'string',
          'phone?': 'string',
          postalCode: type('string').describe('Postal Code / Zip'),
          'updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'updatedBy?':
            Paths1returnsGetResponses200ContentApplication1jsonSchemaPropertiesDataItemsPropertiesUpdatedBy,
        }).describe(''),
        rmaNumber: 'string',
      }),
    ).or(Paths1returnsPutResponses201ContentApplication1jsonSchema)['~standard'],
  },
})

export const getTrackHandler = defineHandler({
  query: { '~standard': type({ 'trackingNumber?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'destination?': Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
      'fdcOrderId?': 'number.integer',
      'firstCheckedDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'firstTransitEvent?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastCheckedDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'lastUpdatedDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'origin?': type({
        'bbox?': 'unknown[]',
        'centerline?':
          Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometry,
        geometry: type({
          coordinates: type(
            type(
              Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOriginPropertiesGeometryPropertiesCoordinatesOneOf1,
            ).array(),
          ).or('number[]'),
          type: type(
            "'Point' | 'LineString' | 'Polygon' | 'MultiPoint' | 'MultiLineString' | 'MultiPolygon'",
          ).describe('the geometry type'),
        }).describe('GeoJSon geometry'),
        'id?': 'number.integer',
        properties: type({ 'name?': 'string' }),
        'title?': 'string',
        type: "'Feature'",
      }).describe('GeoJSon Feature'),
      'status?': 'string',
      'statusCategoryCode?': 'number.integer',
      'statusDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'statusMessage?': 'string',
      'trackedEvents?': type(
        type({
          'eventCategory?': 'string',
          'eventCategoryCode?': 'number.integer',
          'eventDateTime?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'eventLocation?': Paths1trackGetResponses200ContentApplication1jsonSchemaPropertiesOrigin,
          'eventSource?': "'carrier' | 'internal'",
          'eventStatus?': 'string',
        }),
      ).array(),
      'trackingNumber?': type({
        'barcodeScanValue?': type('string').describe(
          'The computer readable alternative to the human readable',
        ),
        'carrier?': type({ id: 'number.integer' }),
        'value?': type('string').describe(
          'The human readable tracking number recipients (consignee) expect',
        ),
      }),
    }).describe('')['~standard'],
  },
})

export const getUsersMeHandler = defineHandler({
  response: {
    '~standard': type({
      'apiKey?': type('string').describe('Depricated'),
      'contactInfo?': type({
        'apiKey?': type('string').describe('Depricated'),
        'contactInfo?':
          Paths1ordersPostResponses201ContentApplication1jsonSchemaPropertiesOriginalConsignee,
        'createDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deptLeader?': 'boolean',
        id: 'number.integer',
        'merchant?': type({ 'id?': 'number.integer' }),
        'name?': 'string',
        'status?': 'boolean',
        'updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBy?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'username?': 'string',
      }).describe(''),
      'createDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'deptLeader?': 'boolean',
      id: 'number.integer',
      'merchant?': type({ 'id?': 'number.integer' }),
      'name?': 'string',
      'status?': 'boolean',
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBy?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'username?': 'string',
    }).describe('')['~standard'],
  },
})
