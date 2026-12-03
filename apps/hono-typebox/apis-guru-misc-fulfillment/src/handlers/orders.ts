import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    tbValidator(
      'query',
      Type.Object({
        fromDate: Type.String(),
        toDate: Type.String(),
        merchantIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        warehouseIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '80' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hydrate: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('integrator'),
              Type.Literal('lineItems'),
              Type.Literal('trackingNumbers.carrier'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    tbValidator(
      'json',
      Type.Object({
        integrator: Type.Optional(
          Type.Union(
            [
              Type.Literal('1ShoppingCart'),
              Type.Literal('3dCart'),
              Type.Literal('AdobeBC'),
              Type.Literal('AmazonAU'),
              Type.Literal('AmazonEU'),
              Type.Literal('AmazonNA'),
              Type.Literal('BigCommerce'),
              Type.Literal('BrandBoom'),
              Type.Literal('BrightPearl'),
              Type.Literal('BuyGoods'),
              Type.Literal('Celery'),
              Type.Literal('ChannelAdvisor'),
              Type.Literal('Clickbank'),
              Type.Literal('CommerceHub'),
              Type.Literal('Custom'),
              Type.Literal('Demandware'),
              Type.Literal('Ebay'),
              Type.Literal('Ecwid'),
              Type.Literal('Etsy'),
              Type.Literal('FoxyCart'),
              Type.Literal('Goodsie'),
              Type.Literal('Infusionsoft'),
              Type.Literal('Konnektive'),
              Type.Literal('LimeLight'),
              Type.Literal('Linio'),
              Type.Literal('Linnworks'),
              Type.Literal('Magento'),
              Type.Literal('Netsuite'),
              Type.Literal('NewEgg'),
              Type.Literal('Nexternal'),
              Type.Literal('NuOrder'),
              Type.Literal('Opencart'),
              Type.Literal('OrderWave'),
              Type.Literal('osCommerce1'),
              Type.Literal('Overstock'),
              Type.Literal('PayPal'),
              Type.Literal('PrestaShop'),
              Type.Literal('Pricefalls'),
              Type.Literal('Quickbooks'),
              Type.Literal('Rakuten'),
              Type.Literal('Sears'),
              Type.Literal('Sellbrite'),
              Type.Literal('SellerCloud'),
              Type.Literal('Shipstation'),
              Type.Literal('Shopify'),
              Type.Literal('Skubana'),
              Type.Literal('SolidCommerce'),
              Type.Literal('SparkPay'),
              Type.Literal('SpreeCommerce'),
              Type.Literal('spsCommerce'),
              Type.Literal('StitchLabs'),
              Type.Literal('StoneEdge'),
              Type.Literal('TradeGecko'),
              Type.Literal('UltraCart'),
              Type.Literal('Volusion'),
              Type.Literal('VTEX'),
              Type.Literal('Walmart'),
              Type.Literal('WooCommerce'),
              Type.Literal('Yahoo'),
            ],
            {
              description:
                'Use of this property requires special permission and must be discussed with your account executive; values are restricted while custom values need to be accepted by your AE.',
            },
          ),
        ),
        items: Type.Array(
          Type.Object({
            declaredValue: Type.String({
              pattern: '^[0-9.]+$',
              description:
                'Using USD, a per unit value of a single SKU. If your declaring a kit this is the sum total for a single kit. In both scenarios we will multiply the `declaredValue` against the `quantity` for customs declaration.',
              examples: ['129.99'],
            }),
            quantity: Type.Integer({ minimum: 1 }),
            sku: Type.String(),
          }),
        ),
        merchantId: Type.Optional(
          Type.Integer({
            description:
              'Necessary if you have a multitenancy account, otherwise we will associate the order with your account',
          }),
        ),
        merchantOrderId: Type.String({ description: 'Unique ID provided by the merchant' }),
        notes: Type.Optional(Type.String()),
        recipient: Type.Object({
          address1: Type.String({ description: 'Address Line 1' }),
          address2: Type.Optional(Type.String({ description: 'Address Line 2' })),
          addressLocality: Type.String({ description: 'City' }),
          addressRegion: Type.String({ description: 'Province / State' }),
          companyName: Type.Optional(Type.String()),
          country: Type.String({
            description: 'Country, for best results please provide the two character ISO code',
          }),
          email: Type.String({ description: 'Email, required for international shipments' }),
          firstName: Type.String(),
          lastName: Type.String(),
          phone: Type.String({ description: 'Phone number, required for international shipments' }),
          postalCode: Type.Optional(Type.String({ description: 'Postal Code / Zip' })),
        }),
        shippingMethod: Type.String({
          description: 'Custom for you, it will be mapped to an actual method within the OMS UI',
          examples: ['Ground'],
        }),
        warehouse: Type.Optional(
          Type.Object(
            { id: Type.Optional(Type.Integer()) },
            {
              description:
                'We automatically select a warehouse based on inventory availability, requested carrier and delivery schedule, and carrier cost. You may however override this process. Because this is not recommended please inform your AE prior to using so they may enable this feature.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        merchantId: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hydrate: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('integrator'),
              Type.Literal('lineItems'),
              Type.Literal('trackingNumbers.carrier'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/orders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/ship',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        trackingNumber: Type.String({ description: 'Tracking number of package' }),
        weightOverride: Type.Optional(
          Type.Number({ description: 'Override predicted weight of package' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/status',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reason: Type.String({ description: 'Human-readable description' }),
        status: Type.Object({ code: Type.String({ pattern: '^\\d{6}$' }) }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
