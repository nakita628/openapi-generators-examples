import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { UsagenotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/rnb/pub/notifications',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator('json', UsagenotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/benefits/calculatorConfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/calculatorConfiguration/:idCalculatorConfiguration',
    tbValidator(
      'param',
      Type.Object({
        idCalculatorConfiguration: Type.String({
          examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    tbValidator('param', Type.Object({ couponCode: Type.String({ examples: ['promo10'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    tbValidator('param', Type.Object({ couponCode: Type.String({ examples: ['test'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/taxes/calculatorConfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/benefits/calculatorconfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/calculatorconfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        absoluteShippingDiscountValue: Type.Optional(
          Type.Number({ description: 'Maximum shipping value.', examples: [0] }),
        ),
        accumulateWithManualPrice: Type.Optional(
          Type.Boolean({
            description:
              'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
            examples: [false],
          }),
        ),
        activateGiftsMultiplier: Type.Optional(
          Type.Boolean({
            description: 'If set as `true`, it activates gifts Multiplier.',
            examples: [false],
          }),
        ),
        activeDaysOfWeek: Type.Optional(
          Type.Array(
            Type.String({
              description: 'Day of the week that the Promotion or Tax will be valid.',
              examples: ['Monday'],
            }),
            { description: 'Defines which days of the week the Promotion or Tax will applied.' },
          ),
        ),
        affiliates: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(Type.String({ description: 'Affiliate ID.', examples: ['1'] })),
                name: Type.Optional(
                  Type.String({ description: 'Affiliate Name.', examples: ['Amazon'] }),
                ),
              },
              { description: 'Object with information of the affiliate.' },
            ),
            {
              description:
                'Marketplace order identifier. The discount will apply to selected affiliates.',
            },
          ),
        ),
        applyToAllShippings: Type.Optional(
          Type.Boolean({
            description: 'Promotion or Tax will be applied to all kind of shipping.',
            examples: [false],
          }),
        ),
        areSalesChannelIdsExclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          }),
        ),
        beginDateUtc: Type.Optional(
          Type.String({
            description: 'Promotion or Tax Begin Date (UTC).',
            examples: ['2020-05-01T18:47:15.89Z'],
          }),
        ),
        brands: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(Type.String({ description: 'Brand ID.', examples: ['1'] })),
                name: Type.Optional(
                  Type.String({ description: 'Brand Name.', examples: ['Brand (1)'] }),
                ),
              },
              { description: 'Object with information of the brand.' },
            ),
            {
              description:
                'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
            },
          ),
        ),
        brandsAreInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          }),
        ),
        campaigns: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'Campaign Audiences that activate this Promotion or Tax.',
            examples: [['Campaign Audience test']],
          }),
        ),
        cardIssuers: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        categories: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(Type.String({ description: 'Category ID.', examples: ['1'] })),
                name: Type.Optional(
                  Type.String({ description: 'Category Name.', examples: ['Vinhos Tintos (1)'] }),
                ),
              },
              { description: 'Object with information of the category.' },
            ),
            {
              description:
                'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
            },
          ),
        ),
        categoriesAreInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          }),
        ),
        clusterExpressions: Type.Optional(
          Type.Array(
            Type.String({ description: 'Cluster expression.', examples: ['birthday=true'] }),
            { description: 'An expression to use with clusters.' },
          ),
        ),
        collections: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(Type.String({ description: 'Collection ID.', examples: ['1'] })),
                name: Type.Optional(
                  Type.String({ description: 'Collection Name.', examples: ['Collection (1)'] }),
                ),
              },
              { description: 'Object with information of the collection.' },
            ),
            {
              description:
                'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
            },
          ),
        ),
        collections1BuyTogether: Type.Optional(
          Type.Array(Type.String({ description: 'Collection ID.', examples: ['1'] }), {
            description:
              'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
          }),
        ),
        collections2BuyTogether: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        collectionsIsInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          }),
        ),
        compareListPriceAndPrice: Type.Optional(
          Type.Boolean({
            description: 'If the **List Price** and **Price** are the same.',
            examples: [false],
          }),
        ),
        conditionsIds: Type.Optional(
          Type.Array(Type.String({ description: 'Condition ID.', examples: ['1'] }), {
            description: 'Array with conditions IDs.',
          }),
        ),
        coupon: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        cumulative: Type.Optional(
          Type.Boolean({
            description:
              'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
            examples: [false],
          }),
        ),
        daysAgoOfPurchases: Type.Optional(
          Type.Integer({
            description: 'Number of days that are considered to add the purchase history.',
            examples: [0],
          }),
        ),
        description: Type.Optional(
          Type.String({
            description: 'Internal description of the Promotion or Tax.',
            examples: ['Description of the promotion.'],
          }),
        ),
        disableDeal: Type.Optional(Type.Boolean({ deprecated: true })),
        discountType: Type.Optional(
          Type.String({
            description: 'The type of discount that will apply to the promotion.',
            examples: ['percentual'],
          }),
        ),
        enableBuyTogetherPerSku: Type.Optional(
          Type.Boolean({ description: 'Enable **Buy Together** per SKU.', examples: [false] }),
        ),
        endDateUtc: Type.Optional(
          Type.String({
            description: 'Promotion or Tax End Date (UTC).',
            examples: ['2020-05-01T18:47:15.89Z'],
          }),
        ),
        firstBuyIsProfileOptimistic: Type.Optional(
          Type.Boolean({
            description: 'Applies the discount even if the user is not logged.',
            examples: [false],
          }),
        ),
        giftListTypes: Type.Optional(
          Type.Array(Type.String({ description: 'Gift List Type.', examples: ['Gift SKU'] }), {
            description: 'Gifts List Type.',
          }),
        ),
        idCalculatorConfiguration: Type.Optional(
          Type.String({
            description: 'Promotion ID or Tax ID.',
            examples: ['ba087fa9-8587-44b3-8ef1-ade8d053e9e9'],
          }),
        ),
        idSeller: Type.Optional(Type.String({ description: 'Seller Name.', examples: ['1'] })),
        idSellerIsInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          }),
        ),
        idsSalesChannel: Type.Optional(
          Type.Array(Type.String({ description: 'Trade Policy ID.', examples: ['Principal'] }), {
            description: 'List of Trade Policies that activate this Promotion or Tax.',
          }),
        ),
        installment: Type.Optional(Type.Integer({ deprecated: true })),
        isActive: Type.Optional(
          Type.Boolean({
            description:
              'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
            examples: [true],
          }),
        ),
        isArchived: Type.Optional(
          Type.Boolean({
            description:
              'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
            examples: [false],
          }),
        ),
        isDifferentListPriceAndPrice: Type.Optional(
          Type.Boolean({
            description:
              'Applies the Promotion or Tax only if the list price and price is different.',
            examples: [false],
          }),
        ),
        isFeatured: Type.Optional(
          Type.Boolean({
            description:
              "Insert a flag with the promotion name used in the product's window display and page.",
            examples: [true],
          }),
        ),
        isFirstBuy: Type.Optional(
          Type.Boolean({
            description: "Applies the discount only if it's a first buy.",
            examples: [false],
          }),
        ),
        isMinMaxInstallments: Type.Optional(
          Type.Boolean({
            description:
              'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
            examples: [false],
          }),
        ),
        isSlaSelected: Type.Optional(
          Type.Boolean({
            description:
              'Applies selected discount only when one of the defined shipping method is selected by the customer.',
            examples: [false],
          }),
        ),
        itemMaxPrice: Type.Optional(
          Type.Number({ description: 'Maximum price of the item.', examples: [0] }),
        ),
        itemMinPrice: Type.Optional(
          Type.Number({ description: 'Minimum price of the item.', examples: [0] }),
        ),
        lastModified: Type.Optional(
          Type.String({
            description: 'Date when the Promotion or Tax was last modified.',
            examples: ['2021-02-23T20:58:38.7963862Z'],
          }),
        ),
        listSku1BuyTogether: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'SKU first list for the promotion **Buy Together**.',
            examples: [['SKU']],
          }),
        ),
        listSku2BuyTogether: Type.Optional(
          Type.Array(Type.Any(), {
            description: 'SKU second list for the promotion **Buy Together**.',
            examples: [['SKU']],
          }),
        ),
        marketingTags: Type.Optional(
          Type.Array(
            Type.String({ description: 'Promotion or Tax Marketing tag.', examples: ['MKT1'] }),
            { description: 'Promotion or Tax Marketing tags.' },
          ),
        ),
        marketingTagsAreNotInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          }),
        ),
        maxInstallment: Type.Optional(
          Type.Integer({ description: 'Maximum value for installment.', examples: [0] }),
        ),
        maxNumberOfAffectedItems: Type.Optional(
          Type.Integer({
            description: 'The maximum number of affected items for a promotion.',
            examples: [0],
          }),
        ),
        maxNumberOfAffectedItemsGroupKey: Type.Optional(
          Type.String({
            description: 'The maximum number of affected items by group key for a promotion.',
            examples: ['perCart'],
          }),
        ),
        maxPricesPerItems: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        maxUsage: Type.Optional(
          Type.Integer({
            description: 'Defines how many times the Promotion or Tax can be used.',
            examples: [0],
          }),
        ),
        maxUsagePerClient: Type.Optional(
          Type.Integer({
            description: 'Defines if the promotion can be used multiple times per client.',
            examples: [0],
          }),
        ),
        maximumUnitPriceDiscount: Type.Optional(
          Type.Number({
            description:
              'The maximum price for each item of the purchase will be the price set up.',
            examples: [0],
          }),
        ),
        merchants: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        minInstallment: Type.Optional(
          Type.Integer({ description: 'Minimum value for installment.', examples: [0] }),
        ),
        minimumQuantityBuyTogether: Type.Optional(
          Type.Integer({
            description: 'Minimum quantity for **Buy Together** promotion.',
            examples: [0],
          }),
        ),
        multipleUsePerClient: Type.Optional(
          Type.Boolean({
            description: 'Defines if the promotion can be used multiple times per client.',
            examples: [false],
          }),
        ),
        name: Type.Optional(
          Type.String({
            description: 'Promotion name or Tax name.',
            examples: ['Promoção Social Seller'],
          }),
        ),
        newOffset: Type.Optional(
          Type.Number({ description: 'New time offset from UTC in seconds.', examples: [-3] }),
        ),
        nominalDiscountValue: Type.Optional(
          Type.Number({
            description: 'Exact discount to be applied for the total purchase value.',
            examples: [0],
          }),
        ),
        nominalRewardValue: Type.Optional(
          Type.Number({ description: 'Nominal value for rewards program.', examples: [0] }),
        ),
        nominalShippingDiscountValue: Type.Optional(
          Type.Number({
            description: 'Exact discount to be applied for the shipping value.',
            examples: [0],
          }),
        ),
        nominalTax: Type.Optional(Type.Number({ description: 'Nominal Tax.', examples: [0] })),
        offset: Type.Optional(
          Type.Integer({ description: 'Time offset from UTC in seconds.', examples: [-3] }),
        ),
        orderStatusRewardValue: Type.Optional(
          Type.String({ description: 'Order status reward value.', examples: ['invoiced'] }),
        ),
        origin: Type.Optional(
          Type.String({
            description:
              'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
            examples: ['marketplace'],
          }),
        ),
        paymentsMethods: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'Payment Method ID.', examples: ['2'] }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'Payment Method Name.', examples: ['Visa (2)'] }),
                ),
              },
              { description: 'Object with information of the Payment Method.' },
            ),
            {
              description:
                'Array composed by all the Payments Methods that activate this Promotion or Tax.',
            },
          ),
        ),
        paymentsRules: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        percentualDiscountValue: Type.Optional(
          Type.Number({
            description: 'Percentage discount to be applied for total purchase value.',
            examples: [10],
          }),
        ),
        percentualDiscountValueList: Type.Optional(
          Type.Array(Type.Number({ description: 'Percentual discount value.', examples: [10] }), {
            description: 'Percentual discount value list.',
          }),
        ),
        percentualDiscountValueList1: Type.Optional(
          Type.Number({
            description:
              'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
            examples: [0],
          }),
        ),
        percentualDiscountValueList2: Type.Optional(
          Type.Number({
            description: 'Equivalent to `percentualDiscountValueList1`.',
            examples: [0],
          }),
        ),
        percentualRewardValue: Type.Optional(
          Type.Number({ description: 'Percentage value for rewards program.', examples: [0] }),
        ),
        percentualShippingDiscountValue: Type.Optional(
          Type.Number({
            description: 'Percentage discount to be applied for shipping value.',
            examples: [0],
          }),
        ),
        percentualTax: Type.Optional(
          Type.Number({ description: 'Percentual Tax over purchase total value.', examples: [0] }),
        ),
        products: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(Type.String({ description: 'Product ID.', examples: ['1'] })),
                name: Type.Optional(
                  Type.String({ description: 'Product Name.', examples: ['Vinho (1)'] }),
                ),
              },
              { description: 'Object with information of the product.' },
            ),
            {
              description:
                'Object composed by the products that will activate or deactivate the Promotion or Tax.',
            },
          ),
        ),
        productsAreInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          }),
        ),
        productsSpecifications: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        quantityToAffectBuyTogether: Type.Optional(
          Type.Integer({
            description: 'Quantity to affect **Buy Together** promotion.',
            examples: [0],
          }),
        ),
        rebatePercentualDiscountValue: Type.Optional(
          Type.Number({ description: 'Percentual Shipping Discount Value.', examples: [0] }),
        ),
        restrictionsBins: Type.Optional(
          Type.Array(Type.String({ description: "Card's BIN.", examples: ['1234'] }), {
            description: "The discount will be granted if the card's BIN is given.",
          }),
        ),
        shippingPercentualTax: Type.Optional(
          Type.Number({
            description: 'Shipping Percentual Tax over purchase total value.',
            examples: [0],
          }),
        ),
        shouldDistributeDiscountAmongMatchedItems: Type.Optional(
          Type.Boolean({
            description: 'Should distribute discount among matched items.',
            examples: [false],
          }),
        ),
        skus: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(Type.String({ description: 'SKU ID.', examples: ['1'] })),
                name: Type.Optional(
                  Type.String({ description: 'SKU Name.', examples: ['Vinho tinto (1)'] }),
                ),
              },
              { description: 'Object with information of the SKU.' },
            ),
            {
              description:
                'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
            },
          ),
        ),
        skusAreInclusive: Type.Optional(
          Type.Boolean({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          }),
        ),
        skusGift: Type.Optional(
          Type.Object(
            {
              gifts: Type.Optional(
                Type.Array(Type.Any(), {
                  description: 'Array with SKU Gifts IDs.',
                  examples: [['SKU']],
                }),
              ),
              quantitySelectable: Type.Optional(
                Type.Integer({ description: 'Quantity of SKU Gifts.', examples: [0] }),
              ),
            },
            { description: 'SKU Gift Object. Total discount on the product value set as a gift.' },
          ),
        ),
        slasIds: Type.Optional(
          Type.Array(Type.String({ description: 'Shipping method.', examples: ['Express'] }), {
            description:
              'The discount will be granted if the shipping method is the same as the one given.',
          }),
        ),
        stores: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
        storesAreInclusive: Type.Optional(Type.Boolean({ deprecated: true })),
        totalValueCeling: Type.Optional(
          Type.Number({
            description: 'Maximum chart value to activate the Promotion or Tax.',
            examples: [0],
          }),
        ),
        totalValueFloor: Type.Optional(
          Type.Number({
            description: 'Minimum chart value to activate the Promotion or Tax.',
            examples: [0],
          }),
        ),
        totalValueIncludeAllItems: Type.Optional(Type.Boolean({ deprecated: true })),
        totalValueMode: Type.Optional(
          Type.String({
            description:
              'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
            examples: ['IncludeMatchedItems'],
          }),
        ),
        totalValuePurchase: Type.Optional(
          Type.Number({
            description:
              'Total value a client must have in past orders to activate the Promotion or Tax.',
            examples: [0],
          }),
        ),
        type: Type.Optional(
          Type.String({
            description:
              'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
            examples: ['regular'],
          }),
        ),
        useNewProgressiveAlgorithm: Type.Optional(
          Type.Boolean({ description: 'Use new progressive algorithm.', examples: [false] }),
        ),
        utmCampaign: Type.Optional(
          Type.String({ description: 'Coupon utmCampaign code.', examples: ['testSource'] }),
        ),
        utmSource: Type.Optional(
          Type.String({ description: 'Coupon utmSource code.', examples: ['testSource'] }),
        ),
        zipCodeRanges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                inclusive: Type.Optional(
                  Type.Boolean({
                    description: 'Defines if the zip code applies the promotion.',
                    examples: [false],
                  }),
                ),
              },
              { description: 'Zip code that applies the promotion.' },
            ),
            { description: 'Range of the zip code that applies the promotion.' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/calculatorconfiguration/:idCalculatorConfiguration',
    tbValidator(
      'param',
      Type.Object({
        idCalculatorConfiguration: Type.String({
          examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/campaignConfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        beginDateUtc: Type.Optional(
          Type.String({
            description: 'Start date of the campaign audience in UTC format.',
            examples: ['2020-05-01T21:30:00Z'],
          }),
        ),
        endDateUtc: Type.Optional(
          Type.String({
            description: 'End date of the campaign audience in UTC format.',
            examples: ['2020-05-02T01:30:00Z'],
          }),
        ),
        id: Type.Optional(
          Type.String({
            description: 'Campaign audience ID.',
            examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
          }),
        ),
        isActive: Type.Optional(
          Type.Boolean({
            description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
            examples: [true],
          }),
        ),
        isAndOperator: Type.Optional(
          Type.Boolean({
            description:
              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
            examples: [true],
          }),
        ),
        isArchived: Type.Optional(
          Type.Boolean({
            description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
            examples: [false],
          }),
        ),
        lastModified: Type.Optional(
          Type.Object(
            {
              dateUtc: Type.Optional(
                Type.String({
                  description: 'Date of the last update in UTC format.',
                  examples: ['2020-05-01T21:22:01.807398Z'],
                }),
              ),
              user: Type.Optional(
                Type.String({
                  description: 'Email of the user who made the last update.',
                  examples: ['email@email.com'],
                }),
              ),
            },
            {
              description:
                'Object with information about the last update of the campaign audience.',
            },
          ),
        ),
        name: Type.Optional(
          Type.String({ description: 'Campaign audience name.', examples: ['Interna'] }),
        ),
        targetConfigurations: Type.Optional(
          Type.Array(
            Type.Object(
              {
                affiliates: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({ description: 'Affiliate ID.', examples: ['1'] }),
                        ),
                        name: Type.Optional(
                          Type.String({ description: 'Affiliate Name.', examples: ['Amazon'] }),
                        ),
                      },
                      { description: 'Object with information of the affiliate.' },
                    ),
                    {
                      description:
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                    },
                  ),
                ),
                areSalesChannelIdsExclusive: Type.Optional(
                  Type.Boolean({
                    description: 'Shows if the trade policy IDs are exclusive.',
                    examples: [false],
                  }),
                ),
                brands: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({ description: 'Brand ID.', examples: ['1'] }),
                        ),
                        name: Type.Optional(
                          Type.String({ description: 'Brand Name.', examples: ['Brand (1)'] }),
                        ),
                      },
                      { description: 'Object with information of the brand.' },
                    ),
                    {
                      description:
                        'Object composed by the brands that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                brandsAreInclusive: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  }),
                ),
                campaigns: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Campaign Audiences that activate this promotion.',
                    examples: [[]],
                  }),
                ),
                cardIssuers: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
                categories: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({ description: 'Category ID.', examples: ['1'] }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Category Name.',
                            examples: ['Vinhos Tintos (1)'],
                          }),
                        ),
                      },
                      { description: 'Object with information of the category.' },
                    ),
                    {
                      description:
                        'Object composed by the categories that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                categoriesAreInclusive: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  }),
                ),
                clusterExpressions: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Cluster expression.',
                      examples: ['birthday=true'],
                    }),
                    { description: 'An expression to use with clusters.' },
                  ),
                ),
                clusterOperator: Type.Optional(Type.String({ deprecated: true })),
                collections: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({ description: 'Collection ID.', examples: ['1'] }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Collection Name.',
                            examples: ['Collection (1)'],
                          }),
                        ),
                      },
                      { description: 'Object with information of the collection.' },
                    ),
                    {
                      description:
                        'Object composed by the collections that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                collections1BuyTogether: Type.Optional(
                  Type.Array(Type.String({ description: 'Collection ID.', examples: ['1'] }), {
                    description:
                      'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                  }),
                ),
                collections2BuyTogether: Type.Optional(
                  Type.Array(Type.Any(), { deprecated: true }),
                ),
                collectionsIsInclusive: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  }),
                ),
                compareListPriceAndPrice: Type.Optional(
                  Type.Boolean({
                    description: 'If the **List Price** and **Price** are the same.',
                    examples: [false],
                  }),
                ),
                coupon: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
                daysAgoOfPurchases: Type.Optional(
                  Type.Integer({
                    description: 'Number of days that are considered to add the purchase history.',
                    examples: [0],
                  }),
                ),
                enableBuyTogetherPerSku: Type.Optional(
                  Type.Boolean({
                    description: 'Enable **Buy Together** per SKU.',
                    examples: [false],
                  }),
                ),
                featured: Type.Optional(
                  Type.Boolean({
                    description:
                      'Defines if the target audience is featured (`true`) or not (`false`).',
                    examples: [false],
                  }),
                ),
                firstBuyIsProfileOptimistic: Type.Optional(
                  Type.Boolean({
                    description: 'Applies the discount even if the user is not logged.',
                    examples: [false],
                  }),
                ),
                giftListTypes: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Gift List Type.', examples: ['Wishlist'] }),
                    { description: 'Gifts List Type.' },
                  ),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'Target audience ID.',
                    examples: ['77ae1e4c-a216-4b15-a4a3-ae64ec298988'],
                  }),
                ),
                idSellerIsInclusive: Type.Optional(
                  Type.Boolean({
                    description:
                      'Shows if at least one of the sellers must be valid to active the campaign audience.',
                    examples: [false],
                  }),
                ),
                idsSalesChannel: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Trade policy ID.', examples: ['Principal'] }),
                    { description: 'Shows the trade policies that active the campaign audience.' },
                  ),
                ),
                installment: Type.Optional(Type.Integer({ deprecated: true })),
                isDifferentListPriceAndPrice: Type.Optional(
                  Type.Boolean({
                    description:
                      'Applies the campaign audience only if the list price and price is different.',
                    examples: [false],
                  }),
                ),
                isFirstBuy: Type.Optional(
                  Type.Boolean({
                    description: "Applies the discount only if it's a first buy.",
                    examples: [false],
                  }),
                ),
                isMinMaxInstallments: Type.Optional(
                  Type.Boolean({
                    description:
                      'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                    examples: [false],
                  }),
                ),
                isSlaSelected: Type.Optional(
                  Type.Boolean({
                    description:
                      'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                    examples: [false],
                  }),
                ),
                itemMaxPrice: Type.Optional(
                  Type.Number({ description: 'Maximum price of the item.', examples: [0] }),
                ),
                itemMinPrice: Type.Optional(
                  Type.Number({ description: 'Minimum price of the item.', examples: [0] }),
                ),
                listBrand1BuyTogether: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Brand first list for the promotion **Buy Together.',
                    examples: [[]],
                  }),
                ),
                listCategory1BuyTogether: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Category ID.', examples: ['1'] }),
                      ),
                      name: Type.Optional(
                        Type.String({
                          description: 'Category name.',
                          examples: ['Vinhos Tintos (1)'],
                        }),
                      ),
                    }),
                    { description: 'Category first list for the promotion **Buy Together**.' },
                  ),
                ),
                listSku1BuyTogether: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'SKU first list for the promotion **Buy Together**.',
                    examples: [[]],
                  }),
                ),
                listSku2BuyTogether: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'SKU second list for the promotion **Buy Together**.',
                    examples: [[]],
                  }),
                ),
                marketingTags: Type.Optional(
                  Type.Array(
                    Type.String({
                      description: 'Campaign audience marketing tags.',
                      examples: ['MKT1'],
                    }),
                    { description: "Array with all campaign audience's marketing tags." },
                  ),
                ),
                marketingTagsAreNotInclusive: Type.Optional(
                  Type.Boolean({
                    description: 'Shows if marketing tags are not inclusive.',
                    examples: [false],
                  }),
                ),
                maxInstallment: Type.Optional(
                  Type.Integer({ description: 'Maximum value for installment.', examples: [0] }),
                ),
                maxUsage: Type.Optional(
                  Type.Integer({
                    description: 'Defines how many times the campaign audience can be used.',
                    examples: [0],
                  }),
                ),
                maxUsagePerClient: Type.Optional(
                  Type.Integer({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                    examples: [0],
                  }),
                ),
                merchants: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
                minInstallment: Type.Optional(
                  Type.Integer({ description: 'Minimum value for installment.', examples: [0] }),
                ),
                minimumQuantityBuyTogether: Type.Optional(
                  Type.Integer({
                    description: 'Minimum quantity for **Buy Together** promotion.',
                    examples: [1],
                  }),
                ),
                multipleUsePerClient: Type.Optional(
                  Type.Boolean({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                    examples: [false],
                  }),
                ),
                name: Type.Optional(
                  Type.String({
                    description: 'Target audience name.',
                    examples: ['Social Sellers'],
                  }),
                ),
                origin: Type.Optional(
                  Type.String({
                    description:
                      'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    examples: ['Marketplace'],
                  }),
                ),
                paymentsMethods: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({ description: 'Payment Method ID.', examples: ['2'] }),
                        ),
                        name: Type.Optional(
                          Type.String({
                            description: 'Payment Method Name.',
                            examples: ['Visa (2)'],
                          }),
                        ),
                      },
                      { description: 'Object with information of the Payment Method.' },
                    ),
                    { description: 'Array composed by all the Payments Methods.' },
                  ),
                ),
                paymentsRules: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
                percentualDiscountValueList: Type.Optional(
                  Type.Array(
                    Type.Number({ description: 'Percentual discount value.', examples: [0] }),
                    { description: 'Percentual discount value list.' },
                  ),
                ),
                products: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(
                          Type.String({ description: 'Product ID.', examples: ['1'] }),
                        ),
                        name: Type.Optional(
                          Type.String({ description: 'Product Name.', examples: ['Vinho (1)'] }),
                        ),
                      },
                      { description: 'Object with information of the product.' },
                    ),
                    {
                      description:
                        'Object composed by the products that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                productsAreInclusive: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  }),
                ),
                productsSpecifications: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
                quantityToAffectBuyTogether: Type.Optional(
                  Type.Integer({
                    description: 'Quantity to affect **Buy Together** promotion.',
                    examples: [0],
                  }),
                ),
                restrictionsBins: Type.Optional(
                  Type.Array(Type.String({ description: "Card's BIN.", examples: ['1234'] }), {
                    description: "The discount will be granted if the card's BIN is given.",
                  }),
                ),
                shouldDistributeDiscountAmongMatchedItems: Type.Optional(
                  Type.Boolean({
                    description: 'Should distribute discount among matched items.',
                    examples: [false],
                  }),
                ),
                skus: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.Optional(Type.String({ description: 'SKU ID.', examples: ['1'] })),
                        name: Type.Optional(
                          Type.String({ description: 'SKU Name.', examples: ['Vinho tinto (1)'] }),
                        ),
                      },
                      { description: 'Object with information of the SKU.' },
                    ),
                    {
                      description:
                        'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                skusAreInclusive: Type.Optional(
                  Type.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  }),
                ),
                slasIds: Type.Optional(
                  Type.Array(
                    Type.String({ description: 'Shipping method.', examples: ['Express'] }),
                    {
                      description:
                        'The discount will be granted if the shipping method is the same as the one given.',
                    },
                  ),
                ),
                stores: Type.Optional(Type.Array(Type.Any(), { deprecated: true })),
                storesAreInclusive: Type.Optional(Type.Boolean({ deprecated: true })),
                totalValueCeling: Type.Optional(
                  Type.Number({
                    description: 'Maximum chart value to active the campaign audience.',
                    examples: [0],
                  }),
                ),
                totalValueFloor: Type.Optional(
                  Type.Number({
                    description: 'Minimum chart value to active the campaign audience.',
                    examples: [40],
                  }),
                ),
                totalValueIncludeAllItems: Type.Optional(Type.Boolean({ deprecated: true })),
                totalValueMode: Type.Optional(
                  Type.String({
                    description: 'Total chart value to active the campaign audience.',
                    examples: ['IncludeMatchedItems'],
                  }),
                ),
                totalValuePurchase: Type.Optional(
                  Type.Number({
                    description:
                      'Total value a client must have in past orders to active the campaign audience.',
                    examples: [0],
                  }),
                ),
                useNewProgressiveAlgorithm: Type.Optional(
                  Type.Boolean({
                    description: 'Use new progressive algorithm.',
                    examples: [false],
                  }),
                ),
                zipCodeRanges: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        inclusive: Type.Optional(
                          Type.Boolean({
                            description: 'Defines if the zip code applies the campaign audience.',
                            examples: [false],
                          }),
                        ),
                      },
                      { description: 'Zip code that applies the campaign audience.' },
                    ),
                    { description: 'Range of the zip code that applies the campaign audience.' },
                  ),
                ),
              },
              { description: 'Object with information about the target audience.' },
            ),
            {
              description:
                'Array that contains all target audience that the campaign audience will be valid.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration/:campaignId',
    tbValidator(
      'param',
      Type.Object({
        campaignId: Type.String({ examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        couponCode: Type.String({ description: 'Coupon code.', examples: ['test'] }),
        expirationIntervalPerUse: Type.String({
          description: 'Coupon expiration interval per use.',
          examples: ['00:00:00'],
        }),
        isArchived: Type.Boolean({
          description: 'Defines if the coupon is archived (`true`) or not (`false`).',
          examples: [false],
        }),
        maxItemsPerClient: Type.Integer({
          description: 'Maximum items per client that the coupon can be applied.',
          examples: [10],
        }),
        utmCampaign: Type.String({ description: 'UTM campaign code.', examples: ['coupon3'] }),
        utmSource: Type.String({ description: 'UTM source code.', examples: ['coupon3'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon/',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        couponCode: Type.String({ description: 'Coupon code.', examples: ['summersale10'] }),
        expirationIntervalPerUse: Type.String({
          description: 'Coupon expiration interval per use.',
          examples: ['00:00:00'],
        }),
        maxItemsPerClient: Type.Integer({
          description: 'Maximum items per client that the coupon can be applied.',
          examples: [10],
        }),
        utmCampaign: Type.Optional(
          Type.String({ description: 'UTM campaign code.', examples: ['summer'] }),
        ),
        utmSource: Type.String({ description: 'UTM source code.', examples: ['email'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/usage/:couponCode',
    tbValidator('param', Type.Object({ couponCode: Type.String({ examples: ['test'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/:couponCode',
    tbValidator('param', Type.Object({ couponCode: Type.String({ examples: ['promo10'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupons',
    tbValidator(
      'query',
      Type.Object({
        quantity: Codec(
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
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        couponCode: Type.String({ description: 'Coupon code.', examples: ['ctest'] }),
        expirationIntervalPerUse: Type.String({
          description: 'Coupon expiration interval per use.',
          examples: ['00:00:00'],
        }),
        maxItemsPerClient: Type.Integer({
          description: 'Defines if the coupon is archived (`true`) or not (`false`).',
          examples: [1],
        }),
        utmCampaign: Type.String({ description: 'UTM campaign code.', examples: ['cupom3'] }),
        utmSource: Type.String({ description: 'UTM source code.', examples: ['cupom3'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/import/calculatorConfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['text/csv'] }),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'x-vtex-calculator-name': Type.String({ examples: ['Test'] }),
        'x-vtex-cumulative': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-vtex-cluster-operator': Type.Optional(Type.String({ examples: ['any'] })),
        'x-vtex-cluster-expression': Type.Optional(
          Type.String({ examples: ['cluster_name=true'] }),
        ),
        'x-vtex-start-date': Type.String({ examples: ['2020-08-18T16:00:00+3:00'] }),
        'x-vtex-end-date': Type.String({ examples: ['2020-08-18T16:30:00+3:00'] }),
        'x-vtex-accumulate-with-manual-prices': Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rnb/pvt/import/calculatorConfiguration/:promotionId',
    tbValidator(
      'param',
      Type.Object({
        promotionId: Type.String({ examples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.String({ examples: ['text/csv'] }),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'x-vtex-calculator-name': Type.String({ examples: ['Test'] }),
        'x-vtex-cumulative': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'x-vtex-cluster-operator': Type.Optional(Type.String({ examples: ['any'] })),
        'x-vtex-cluster-expression': Type.Optional(
          Type.String({ examples: ['cluster_name=true'] }),
        ),
        'x-vtex-start-date': Type.String({ examples: ['2020-08-18T16:00:00+3:00'] }),
        'x-vtex-end-date': Type.String({ examples: ['2020-08-18T16:30:00+3:00'] }),
        'x-vtex-accumulate-with-manual-prices': Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/multiple-coupons',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          couponConfiguration: Type.Object(
            {
              couponCode: Type.String({ description: 'Coupon code.', examples: ['test'] }),
              expirationIntervalPerUse: Type.String({
                description: 'Coupon expiration interval per use.',
                examples: ['00:00:00'],
              }),
              isArchived: Type.Optional(
                Type.Boolean({
                  description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                  examples: [false],
                }),
              ),
              maxItemsPerClient: Type.Integer({
                description: 'Maximum items per client that the coupon can be applied.',
                examples: [10],
              }),
              utmCampaign: Type.String({ description: 'utmCampaign code.', examples: [''] }),
              utmSource: Type.String({ description: 'utmSource code.', examples: ['coupon3'] }),
            },
            {
              description: 'Object that contains all coupon configuration.',
              examples: [
                {
                  couponCode: 'test',
                  expirationIntervalPerUse: '00:00:00',
                  maxItemsPerClient: 10,
                  utmCampaign: '',
                  utmSource: 'coupon3',
                },
              ],
            },
          ),
          quantity: Type.Integer({
            description:
              'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
            examples: [1],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/taxes/calculatorconfiguration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/calculatorConfiguration/:idCalculatorConfiguration',
    tbValidator(
      'param',
      Type.Object({
        idCalculatorConfiguration: Type.String({
          examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/coupon/:couponCode',
    tbValidator('param', Type.Object({ couponCode: Type.String({ examples: ['test'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
