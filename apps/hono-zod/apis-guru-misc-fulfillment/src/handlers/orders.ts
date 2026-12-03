import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    sValidator(
      'query',
      z.object({
        fromDate: z.string(),
        toDate: z.string(),
        merchantIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        warehouseIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(80)
          .exactOptional(),
        hydrate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    sValidator(
      'json',
      z.object({
        integrator: z
          .enum([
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
          ])
          .meta({
            description:
              'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
          })
          .exactOptional(),
        items: z.array(
          z.object({
            declaredValue: z
              .string()
              .regex(/^[0-9.]+$/)
              .meta({
                description:
                  'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
                examples: ['129.99'],
              }),
            quantity: z.int().min(1),
            sku: z.string(),
          }),
        ),
        merchantId: z
          .int()
          .meta({
            description:
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
          })
          .exactOptional(),
        merchantOrderId: z.string().meta({ description: 'Unique ID provided by the merchant' }),
        notes: z.string().exactOptional(),
        recipient: z.object({
          address1: z.string().meta({ description: 'Address Line 1' }),
          address2: z.string().meta({ description: 'Address Line 2' }).exactOptional(),
          addressLocality: z.string().meta({ description: 'City' }),
          addressRegion: z.string().meta({ description: 'Province / State' }),
          companyName: z.string().exactOptional(),
          country: z
            .string()
            .meta({
              description: 'Country, for best results please provide the two character ISO code',
            }),
          email: z.string().meta({ description: 'Email, required for international shipments' }),
          firstName: z.string(),
          lastName: z.string(),
          phone: z
            .string()
            .meta({ description: 'Phone number, required for international shipments' }),
          postalCode: z.string().meta({ description: 'Postal Code / Zip' }).exactOptional(),
        }),
        shippingMethod: z
          .string()
          .meta({
            description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
            examples: ['Ground'],
          }),
        warehouse: z
          .object({ id: z.int().exactOptional() })
          .meta({
            description:
              'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        merchantId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        hydrate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['integrator', 'lineItems', 'trackingNumbers.carrier'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orders/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/ship',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        trackingNumber: z.string().meta({ description: 'Tracking number of package' }),
        weightOverride: z
          .float32()
          .meta({ description: 'Override predicted weight of package' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/status',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'json',
      z.object({
        reason: z.string().meta({ description: 'Human-readable description' }),
        status: z.object({ code: z.string().regex(/^\d{6}$/) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
