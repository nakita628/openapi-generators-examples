import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      v.object({
        fromDate: v.string(),
        toDate: v.string(),
        merchantIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        warehouseIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '80',
          ),
          v.metadata({ default: 80 }),
        ),
        hydrate: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    sValidator(
      'json',
      v.object({
        integrator: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
            ),
          ),
        ),
        items: v.array(
          v.object({
            declaredValue: v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9.]+$/)),
              v.description(
                'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
              ),
              v.metadata({ examples: ['129.99'] }),
            ),
            quantity: v.pipe(v.number(), v.integer(), v.minValue(1)),
            sku: v.string(),
          }),
        ),
        merchantId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
            ),
          ),
        ),
        merchantOrderId: v.pipe(v.string(), v.description('Unique ID provided by the merchant')),
        notes: v.optional(v.string()),
        recipient: v.object({
          address1: v.pipe(v.string(), v.description('Address Line 1')),
          address2: v.optional(v.pipe(v.string(), v.description('Address Line 2'))),
          addressLocality: v.pipe(v.string(), v.description('City')),
          addressRegion: v.pipe(v.string(), v.description('Province / State')),
          companyName: v.optional(v.string()),
          country: v.pipe(
            v.string(),
            v.description('Country, for best results please provide the two character ISO code'),
          ),
          email: v.pipe(v.string(), v.description('Email, required for international shipments')),
          firstName: v.string(),
          lastName: v.string(),
          phone: v.pipe(
            v.string(),
            v.description('Phone number, required for international shipments'),
          ),
          postalCode: v.optional(v.pipe(v.string(), v.description('Postal Code / Zip'))),
        }),
        shippingMethod: v.pipe(
          v.string(),
          v.description('Custom for you, it will be mapped to an actual method within the OMS UI'),
          v.metadata({ examples: ['Ground'] }),
        ),
        warehouse: v.optional(
          v.pipe(
            v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
            v.description(
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          merchantId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          hydrate: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orders/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/ship',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        trackingNumber: v.pipe(v.string(), v.description('Tracking number of package')),
        weightOverride: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Override predicted weight of package'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/status',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        reason: v.pipe(v.string(), v.description('Human-readable description')),
        status: v.object({ code: v.pipe(v.string(), v.regex(/^\d{6}$/)) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
