import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'merchantId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'hydrate?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'integrator' | 'lineItems' | 'trackingNumbers.carrier'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orders/:id',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/ship',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'json',
      type({
        trackingNumber: type('string').describe('Tracking number of package'),
        'weightOverride?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Override predicted weight of package'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/status',
    sValidator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    sValidator(
      'json',
      type({
        reason: type('string').describe('Human-readable description'),
        status: type({ code: type('string').and(/^\d{6}$/) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
