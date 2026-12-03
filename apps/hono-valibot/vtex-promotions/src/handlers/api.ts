import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UsagenotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/rnb/pub/notifications',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator('json', UsagenotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/benefits/calculatorConfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/calculatorConfiguration/:idCalculatorConfiguration',
    sValidator(
      'param',
      v.object({
        idCalculatorConfiguration: v.pipe(
          v.string(),
          v.metadata({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    sValidator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['promo10'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    sValidator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['test'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/taxes/calculatorConfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/benefits/calculatorconfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/calculatorconfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          absoluteShippingDiscountValue: v.pipe(
            v.number(),
            v.description('Maximum shipping value.'),
            v.metadata({ examples: [0] }),
          ),
          accumulateWithManualPrice: v.pipe(
            v.boolean(),
            v.description(
              'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
            ),
            v.metadata({ examples: [false] }),
          ),
          activateGiftsMultiplier: v.pipe(
            v.boolean(),
            v.description('If set as `true`, it activates gifts Multiplier.'),
            v.metadata({ examples: [false] }),
          ),
          activeDaysOfWeek: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Day of the week that the Promotion or Tax will be valid.'),
                v.metadata({ examples: ['Monday'] }),
              ),
            ),
            v.description('Defines which days of the week the Promotion or Tax will applied.'),
          ),
          affiliates: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Affiliate ID.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Affiliate Name.'),
                      v.metadata({ examples: ['Amazon'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the affiliate.'),
              ),
            ),
            v.description(
              'Marketplace order identifier. The discount will apply to selected affiliates.',
            ),
          ),
          applyToAllShippings: v.pipe(
            v.boolean(),
            v.description('Promotion or Tax will be applied to all kind of shipping.'),
            v.metadata({ examples: [false] }),
          ),
          areSalesChannelIdsExclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [false] }),
          ),
          beginDateUtc: v.pipe(
            v.string(),
            v.description('Promotion or Tax Begin Date (UTC).'),
            v.metadata({ examples: ['2020-05-01T18:47:15.89Z'] }),
          ),
          brands: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Brand ID.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Brand Name.'),
                      v.metadata({ examples: ['Brand (1)'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the brand.'),
              ),
            ),
            v.description(
              'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
            ),
          ),
          brandsAreInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [true] }),
          ),
          campaigns: v.pipe(
            v.array(v.any()),
            v.description('Campaign Audiences that activate this Promotion or Tax.'),
            v.metadata({ examples: [['Campaign Audience test']] }),
          ),
          cardIssuers: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          categories: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Category ID.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Category Name.'),
                      v.metadata({ examples: ['Vinhos Tintos (1)'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the category.'),
              ),
            ),
            v.description(
              'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
            ),
          ),
          categoriesAreInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [true] }),
          ),
          clusterExpressions: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Cluster expression.'),
                v.metadata({ examples: ['birthday=true'] }),
              ),
            ),
            v.description('An expression to use with clusters.'),
          ),
          collections: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Collection ID.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Collection Name.'),
                      v.metadata({ examples: ['Collection (1)'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the collection.'),
              ),
            ),
            v.description(
              'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
            ),
          ),
          collections1BuyTogether: v.pipe(
            v.array(
              v.pipe(v.string(), v.description('Collection ID.'), v.metadata({ examples: ['1'] })),
            ),
            v.description(
              'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
            ),
          ),
          collections2BuyTogether: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          collectionsIsInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [false] }),
          ),
          compareListPriceAndPrice: v.pipe(
            v.boolean(),
            v.description('If the **List Price** and **Price** are the same.'),
            v.metadata({ examples: [false] }),
          ),
          conditionsIds: v.pipe(
            v.array(
              v.pipe(v.string(), v.description('Condition ID.'), v.metadata({ examples: ['1'] })),
            ),
            v.description('Array with conditions IDs.'),
          ),
          coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          cumulative: v.pipe(
            v.boolean(),
            v.description(
              'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
            ),
            v.metadata({ examples: [false] }),
          ),
          daysAgoOfPurchases: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of days that are considered to add the purchase history.'),
            v.metadata({ examples: [0] }),
          ),
          description: v.pipe(
            v.string(),
            v.description('Internal description of the Promotion or Tax.'),
            v.metadata({ examples: ['Description of the promotion.'] }),
          ),
          disableDeal: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
          discountType: v.pipe(
            v.string(),
            v.description('The type of discount that will apply to the promotion.'),
            v.metadata({ examples: ['percentual'] }),
          ),
          enableBuyTogetherPerSku: v.pipe(
            v.boolean(),
            v.description('Enable **Buy Together** per SKU.'),
            v.metadata({ examples: [false] }),
          ),
          endDateUtc: v.pipe(
            v.string(),
            v.description('Promotion or Tax End Date (UTC).'),
            v.metadata({ examples: ['2020-05-01T18:47:15.89Z'] }),
          ),
          firstBuyIsProfileOptimistic: v.pipe(
            v.boolean(),
            v.description('Applies the discount even if the user is not logged.'),
            v.metadata({ examples: [false] }),
          ),
          giftListTypes: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Gift List Type.'),
                v.metadata({ examples: ['Gift SKU'] }),
              ),
            ),
            v.description('Gifts List Type.'),
          ),
          idCalculatorConfiguration: v.pipe(
            v.string(),
            v.description('Promotion ID or Tax ID.'),
            v.metadata({ examples: ['ba087fa9-8587-44b3-8ef1-ade8d053e9e9'] }),
          ),
          idSeller: v.pipe(
            v.string(),
            v.description('Seller Name.'),
            v.metadata({ examples: ['1'] }),
          ),
          idSellerIsInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [false] }),
          ),
          idsSalesChannel: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Trade Policy ID.'),
                v.metadata({ examples: ['Principal'] }),
              ),
            ),
            v.description('List of Trade Policies that activate this Promotion or Tax.'),
          ),
          installment: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true })),
          isActive: v.pipe(
            v.boolean(),
            v.description(
              'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
            ),
            v.metadata({ examples: [true] }),
          ),
          isArchived: v.pipe(
            v.boolean(),
            v.description(
              'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
            ),
            v.metadata({ examples: [false] }),
          ),
          isDifferentListPriceAndPrice: v.pipe(
            v.boolean(),
            v.description(
              'Applies the Promotion or Tax only if the list price and price is different.',
            ),
            v.metadata({ examples: [false] }),
          ),
          isFeatured: v.pipe(
            v.boolean(),
            v.description(
              "Insert a flag with the promotion name used in the product's window display and page.",
            ),
            v.metadata({ examples: [true] }),
          ),
          isFirstBuy: v.pipe(
            v.boolean(),
            v.description("Applies the discount only if it's a first buy."),
            v.metadata({ examples: [false] }),
          ),
          isMinMaxInstallments: v.pipe(
            v.boolean(),
            v.description(
              'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
            ),
            v.metadata({ examples: [false] }),
          ),
          isSlaSelected: v.pipe(
            v.boolean(),
            v.description(
              'Applies selected discount only when one of the defined shipping method is selected by the customer.',
            ),
            v.metadata({ examples: [false] }),
          ),
          itemMaxPrice: v.pipe(
            v.number(),
            v.description('Maximum price of the item.'),
            v.metadata({ examples: [0] }),
          ),
          itemMinPrice: v.pipe(
            v.number(),
            v.description('Minimum price of the item.'),
            v.metadata({ examples: [0] }),
          ),
          lastModified: v.pipe(
            v.string(),
            v.description('Date when the Promotion or Tax was last modified.'),
            v.metadata({ examples: ['2021-02-23T20:58:38.7963862Z'] }),
          ),
          listSku1BuyTogether: v.pipe(
            v.array(v.any()),
            v.description('SKU first list for the promotion **Buy Together**.'),
            v.metadata({ examples: [['SKU']] }),
          ),
          listSku2BuyTogether: v.pipe(
            v.array(v.any()),
            v.description('SKU second list for the promotion **Buy Together**.'),
            v.metadata({ examples: [['SKU']] }),
          ),
          marketingTags: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Promotion or Tax Marketing tag.'),
                v.metadata({ examples: ['MKT1'] }),
              ),
            ),
            v.description('Promotion or Tax Marketing tags.'),
          ),
          marketingTagsAreNotInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [false] }),
          ),
          maxInstallment: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum value for installment.'),
            v.metadata({ examples: [0] }),
          ),
          maxNumberOfAffectedItems: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The maximum number of affected items for a promotion.'),
            v.metadata({ examples: [0] }),
          ),
          maxNumberOfAffectedItemsGroupKey: v.pipe(
            v.string(),
            v.description('The maximum number of affected items by group key for a promotion.'),
            v.metadata({ examples: ['perCart'] }),
          ),
          maxPricesPerItems: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          maxUsage: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Defines how many times the Promotion or Tax can be used.'),
            v.metadata({ examples: [0] }),
          ),
          maxUsagePerClient: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Defines if the promotion can be used multiple times per client.'),
            v.metadata({ examples: [0] }),
          ),
          maximumUnitPriceDiscount: v.pipe(
            v.number(),
            v.description(
              'The maximum price for each item of the purchase will be the price set up.',
            ),
            v.metadata({ examples: [0] }),
          ),
          merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          minInstallment: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum value for installment.'),
            v.metadata({ examples: [0] }),
          ),
          minimumQuantityBuyTogether: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum quantity for **Buy Together** promotion.'),
            v.metadata({ examples: [0] }),
          ),
          multipleUsePerClient: v.pipe(
            v.boolean(),
            v.description('Defines if the promotion can be used multiple times per client.'),
            v.metadata({ examples: [false] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Promotion name or Tax name.'),
            v.metadata({ examples: ['Promoção Social Seller'] }),
          ),
          newOffset: v.pipe(
            v.number(),
            v.description('New time offset from UTC in seconds.'),
            v.metadata({ examples: [-3] }),
          ),
          nominalDiscountValue: v.pipe(
            v.number(),
            v.description('Exact discount to be applied for the total purchase value.'),
            v.metadata({ examples: [0] }),
          ),
          nominalRewardValue: v.pipe(
            v.number(),
            v.description('Nominal value for rewards program.'),
            v.metadata({ examples: [0] }),
          ),
          nominalShippingDiscountValue: v.pipe(
            v.number(),
            v.description('Exact discount to be applied for the shipping value.'),
            v.metadata({ examples: [0] }),
          ),
          nominalTax: v.pipe(
            v.number(),
            v.description('Nominal Tax.'),
            v.metadata({ examples: [0] }),
          ),
          offset: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Time offset from UTC in seconds.'),
            v.metadata({ examples: [-3] }),
          ),
          orderStatusRewardValue: v.pipe(
            v.string(),
            v.description('Order status reward value.'),
            v.metadata({ examples: ['invoiced'] }),
          ),
          origin: v.pipe(
            v.string(),
            v.description(
              'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
            ),
            v.metadata({ examples: ['marketplace'] }),
          ),
          paymentsMethods: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Payment Method ID.'),
                      v.metadata({ examples: ['2'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Payment Method Name.'),
                      v.metadata({ examples: ['Visa (2)'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the Payment Method.'),
              ),
            ),
            v.description(
              'Array composed by all the Payments Methods that activate this Promotion or Tax.',
            ),
          ),
          paymentsRules: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          percentualDiscountValue: v.pipe(
            v.number(),
            v.description('Percentage discount to be applied for total purchase value.'),
            v.metadata({ examples: [10] }),
          ),
          percentualDiscountValueList: v.pipe(
            v.array(
              v.pipe(
                v.number(),
                v.description('Percentual discount value.'),
                v.metadata({ examples: [10] }),
              ),
            ),
            v.description('Percentual discount value list.'),
          ),
          percentualDiscountValueList1: v.pipe(
            v.number(),
            v.description(
              'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
            ),
            v.metadata({ examples: [0] }),
          ),
          percentualDiscountValueList2: v.pipe(
            v.number(),
            v.description('Equivalent to `percentualDiscountValueList1`.'),
            v.metadata({ examples: [0] }),
          ),
          percentualRewardValue: v.pipe(
            v.number(),
            v.description('Percentage value for rewards program.'),
            v.metadata({ examples: [0] }),
          ),
          percentualShippingDiscountValue: v.pipe(
            v.number(),
            v.description('Percentage discount to be applied for shipping value.'),
            v.metadata({ examples: [0] }),
          ),
          percentualTax: v.pipe(
            v.number(),
            v.description('Percentual Tax over purchase total value.'),
            v.metadata({ examples: [0] }),
          ),
          products: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Product ID.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Product Name.'),
                      v.metadata({ examples: ['Vinho (1)'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the product.'),
              ),
            ),
            v.description(
              'Object composed by the products that will activate or deactivate the Promotion or Tax.',
            ),
          ),
          productsAreInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [true] }),
          ),
          productsSpecifications: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          quantityToAffectBuyTogether: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Quantity to affect **Buy Together** promotion.'),
            v.metadata({ examples: [0] }),
          ),
          rebatePercentualDiscountValue: v.pipe(
            v.number(),
            v.description('Percentual Shipping Discount Value.'),
            v.metadata({ examples: [0] }),
          ),
          restrictionsBins: v.pipe(
            v.array(
              v.pipe(v.string(), v.description("Card's BIN."), v.metadata({ examples: ['1234'] })),
            ),
            v.description("The discount will be granted if the card's BIN is given."),
          ),
          shippingPercentualTax: v.pipe(
            v.number(),
            v.description('Shipping Percentual Tax over purchase total value.'),
            v.metadata({ examples: [0] }),
          ),
          shouldDistributeDiscountAmongMatchedItems: v.pipe(
            v.boolean(),
            v.description('Should distribute discount among matched items.'),
            v.metadata({ examples: [false] }),
          ),
          skus: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('SKU ID.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('SKU Name.'),
                      v.metadata({ examples: ['Vinho tinto (1)'] }),
                    ),
                  }),
                ),
                v.description('Object with information of the SKU.'),
              ),
            ),
            v.description(
              'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
            ),
          ),
          skusAreInclusive: v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
            ),
            v.metadata({ examples: [true] }),
          ),
          skusGift: v.pipe(
            v.partial(
              v.object({
                gifts: v.pipe(
                  v.array(v.any()),
                  v.description('Array with SKU Gifts IDs.'),
                  v.metadata({ examples: [['SKU']] }),
                ),
                quantitySelectable: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Quantity of SKU Gifts.'),
                  v.metadata({ examples: [0] }),
                ),
              }),
            ),
            v.description('SKU Gift Object. Total discount on the product value set as a gift.'),
          ),
          slasIds: v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('Shipping method.'),
                v.metadata({ examples: ['Express'] }),
              ),
            ),
            v.description(
              'The discount will be granted if the shipping method is the same as the one given.',
            ),
          ),
          stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
          storesAreInclusive: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
          totalValueCeling: v.pipe(
            v.number(),
            v.description('Maximum chart value to activate the Promotion or Tax.'),
            v.metadata({ examples: [0] }),
          ),
          totalValueFloor: v.pipe(
            v.number(),
            v.description('Minimum chart value to activate the Promotion or Tax.'),
            v.metadata({ examples: [0] }),
          ),
          totalValueIncludeAllItems: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
          totalValueMode: v.pipe(
            v.string(),
            v.description(
              'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
            ),
            v.metadata({ examples: ['IncludeMatchedItems'] }),
          ),
          totalValuePurchase: v.pipe(
            v.number(),
            v.description(
              'Total value a client must have in past orders to activate the Promotion or Tax.',
            ),
            v.metadata({ examples: [0] }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
            ),
            v.metadata({ examples: ['regular'] }),
          ),
          useNewProgressiveAlgorithm: v.pipe(
            v.boolean(),
            v.description('Use new progressive algorithm.'),
            v.metadata({ examples: [false] }),
          ),
          utmCampaign: v.pipe(
            v.string(),
            v.description('Coupon utmCampaign code.'),
            v.metadata({ examples: ['testSource'] }),
          ),
          utmSource: v.pipe(
            v.string(),
            v.description('Coupon utmSource code.'),
            v.metadata({ examples: ['testSource'] }),
          ),
          zipCodeRanges: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    inclusive: v.pipe(
                      v.boolean(),
                      v.description('Defines if the zip code applies the promotion.'),
                      v.metadata({ examples: [false] }),
                    ),
                  }),
                ),
                v.description('Zip code that applies the promotion.'),
              ),
            ),
            v.description('Range of the zip code that applies the promotion.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/calculatorconfiguration/:idCalculatorConfiguration',
    sValidator(
      'param',
      v.object({
        idCalculatorConfiguration: v.pipe(
          v.string(),
          v.metadata({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/campaignConfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          beginDateUtc: v.pipe(
            v.string(),
            v.description('Start date of the campaign audience in UTC format.'),
            v.metadata({ examples: ['2020-05-01T21:30:00Z'] }),
          ),
          endDateUtc: v.pipe(
            v.string(),
            v.description('End date of the campaign audience in UTC format.'),
            v.metadata({ examples: ['2020-05-02T01:30:00Z'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('Campaign audience ID.'),
            v.metadata({ examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'] }),
          ),
          isActive: v.pipe(
            v.boolean(),
            v.description('Defines if the campaign audience is active (`true`) or not (`false`).'),
            v.metadata({ examples: [true] }),
          ),
          isAndOperator: v.pipe(
            v.boolean(),
            v.description(
              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
            ),
            v.metadata({ examples: [true] }),
          ),
          isArchived: v.pipe(
            v.boolean(),
            v.description(
              'Defines if the campaign audience is archived (`true`) or not (`false`).',
            ),
            v.metadata({ examples: [false] }),
          ),
          lastModified: v.pipe(
            v.partial(
              v.object({
                dateUtc: v.pipe(
                  v.string(),
                  v.description('Date of the last update in UTC format.'),
                  v.metadata({ examples: ['2020-05-01T21:22:01.807398Z'] }),
                ),
                user: v.pipe(
                  v.string(),
                  v.description('Email of the user who made the last update.'),
                  v.metadata({ examples: ['email@email.com'] }),
                ),
              }),
            ),
            v.description(
              'Object with information about the last update of the campaign audience.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('Campaign audience name.'),
            v.metadata({ examples: ['Interna'] }),
          ),
          targetConfigurations: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    affiliates: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Affiliate ID.'),
                                v.metadata({ examples: ['1'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Affiliate Name.'),
                                v.metadata({ examples: ['Amazon'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the affiliate.'),
                        ),
                      ),
                      v.description(
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                      ),
                    ),
                    areSalesChannelIdsExclusive: v.pipe(
                      v.boolean(),
                      v.description('Shows if the trade policy IDs are exclusive.'),
                      v.metadata({ examples: [false] }),
                    ),
                    brands: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Brand ID.'),
                                v.metadata({ examples: ['1'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Brand Name.'),
                                v.metadata({ examples: ['Brand (1)'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the brand.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the brands that will activate or deactivate the campaign audience.',
                      ),
                    ),
                    brandsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    campaigns: v.pipe(
                      v.array(v.any()),
                      v.description('Campaign Audiences that activate this promotion.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    cardIssuers: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    categories: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Category ID.'),
                                v.metadata({ examples: ['1'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Category Name.'),
                                v.metadata({ examples: ['Vinhos Tintos (1)'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the category.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the categories that will activate or deactivate the campaign audience.',
                      ),
                    ),
                    categoriesAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    clusterExpressions: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Cluster expression.'),
                          v.metadata({ examples: ['birthday=true'] }),
                        ),
                      ),
                      v.description('An expression to use with clusters.'),
                    ),
                    clusterOperator: v.pipe(v.string(), v.metadata({ deprecated: true })),
                    collections: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Collection ID.'),
                                v.metadata({ examples: ['1'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Collection Name.'),
                                v.metadata({ examples: ['Collection (1)'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the collection.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the collections that will activate or deactivate the campaign audience.',
                      ),
                    ),
                    collections1BuyTogether: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Collection ID.'),
                          v.metadata({ examples: ['1'] }),
                        ),
                      ),
                      v.description(
                        'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                      ),
                    ),
                    collections2BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.metadata({ deprecated: true }),
                    ),
                    collectionsIsInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    compareListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description('If the **List Price** and **Price** are the same.'),
                      v.metadata({ examples: [false] }),
                    ),
                    coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    daysAgoOfPurchases: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Number of days that are considered to add the purchase history.',
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                    enableBuyTogetherPerSku: v.pipe(
                      v.boolean(),
                      v.description('Enable **Buy Together** per SKU.'),
                      v.metadata({ examples: [false] }),
                    ),
                    featured: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the target audience is featured (`true`) or not (`false`).',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    firstBuyIsProfileOptimistic: v.pipe(
                      v.boolean(),
                      v.description('Applies the discount even if the user is not logged.'),
                      v.metadata({ examples: [false] }),
                    ),
                    giftListTypes: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Gift List Type.'),
                          v.metadata({ examples: ['Wishlist'] }),
                        ),
                      ),
                      v.description('Gifts List Type.'),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Target audience ID.'),
                      v.metadata({ examples: ['77ae1e4c-a216-4b15-a4a3-ae64ec298988'] }),
                    ),
                    idSellerIsInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'Shows if at least one of the sellers must be valid to active the campaign audience.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    idsSalesChannel: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Trade policy ID.'),
                          v.metadata({ examples: ['Principal'] }),
                        ),
                      ),
                      v.description('Shows the trade policies that active the campaign audience.'),
                    ),
                    installment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ deprecated: true }),
                    ),
                    isDifferentListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies the campaign audience only if the list price and price is different.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    isFirstBuy: v.pipe(
                      v.boolean(),
                      v.description("Applies the discount only if it's a first buy."),
                      v.metadata({ examples: [false] }),
                    ),
                    isMinMaxInstallments: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    isSlaSelected: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    itemMaxPrice: v.pipe(
                      v.number(),
                      v.description('Maximum price of the item.'),
                      v.metadata({ examples: [0] }),
                    ),
                    itemMinPrice: v.pipe(
                      v.number(),
                      v.description('Minimum price of the item.'),
                      v.metadata({ examples: [0] }),
                    ),
                    listBrand1BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('Brand first list for the promotion **Buy Together.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    listCategory1BuyTogether: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('Category ID.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Category name.'),
                              v.metadata({ examples: ['Vinhos Tintos (1)'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description('Category first list for the promotion **Buy Together**.'),
                    ),
                    listSku1BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('SKU first list for the promotion **Buy Together**.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    listSku2BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('SKU second list for the promotion **Buy Together**.'),
                      v.metadata({ examples: [[]] }),
                    ),
                    marketingTags: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Campaign audience marketing tags.'),
                          v.metadata({ examples: ['MKT1'] }),
                        ),
                      ),
                      v.description("Array with all campaign audience's marketing tags."),
                    ),
                    marketingTagsAreNotInclusive: v.pipe(
                      v.boolean(),
                      v.description('Shows if marketing tags are not inclusive.'),
                      v.metadata({ examples: [false] }),
                    ),
                    maxInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum value for installment.'),
                      v.metadata({ examples: [0] }),
                    ),
                    maxUsage: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Defines how many times the campaign audience can be used.'),
                      v.metadata({ examples: [0] }),
                    ),
                    maxUsagePerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Defines if the campaign audience can be used multiple times per client.',
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                    merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    minInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum value for installment.'),
                      v.metadata({ examples: [0] }),
                    ),
                    minimumQuantityBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum quantity for **Buy Together** promotion.'),
                      v.metadata({ examples: [1] }),
                    ),
                    multipleUsePerClient: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the campaign audience can be used multiple times per client.',
                      ),
                      v.metadata({ examples: [false] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Target audience name.'),
                      v.metadata({ examples: ['Social Sellers'] }),
                    ),
                    origin: v.pipe(
                      v.string(),
                      v.description(
                        'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      ),
                      v.metadata({ examples: ['Marketplace'] }),
                    ),
                    paymentsMethods: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Payment Method ID.'),
                                v.metadata({ examples: ['2'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Payment Method Name.'),
                                v.metadata({ examples: ['Visa (2)'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the Payment Method.'),
                        ),
                      ),
                      v.description('Array composed by all the Payments Methods.'),
                    ),
                    paymentsRules: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    percentualDiscountValueList: v.pipe(
                      v.array(
                        v.pipe(
                          v.number(),
                          v.description('Percentual discount value.'),
                          v.metadata({ examples: [0] }),
                        ),
                      ),
                      v.description('Percentual discount value list.'),
                    ),
                    products: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Product ID.'),
                                v.metadata({ examples: ['1'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Product Name.'),
                                v.metadata({ examples: ['Vinho (1)'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the product.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the products that will activate or deactivate the campaign audience.',
                      ),
                    ),
                    productsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    productsSpecifications: v.pipe(
                      v.array(v.any()),
                      v.metadata({ deprecated: true }),
                    ),
                    quantityToAffectBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Quantity to affect **Buy Together** promotion.'),
                      v.metadata({ examples: [0] }),
                    ),
                    restrictionsBins: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description("Card's BIN."),
                          v.metadata({ examples: ['1234'] }),
                        ),
                      ),
                      v.description("The discount will be granted if the card's BIN is given."),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: v.pipe(
                      v.boolean(),
                      v.description('Should distribute discount among matched items.'),
                      v.metadata({ examples: [false] }),
                    ),
                    skus: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('SKU ID.'),
                                v.metadata({ examples: ['1'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('SKU Name.'),
                                v.metadata({ examples: ['Vinho tinto (1)'] }),
                              ),
                            }),
                          ),
                          v.description('Object with information of the SKU.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                      ),
                    ),
                    skusAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    slasIds: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Shipping method.'),
                          v.metadata({ examples: ['Express'] }),
                        ),
                      ),
                      v.description(
                        'The discount will be granted if the shipping method is the same as the one given.',
                      ),
                    ),
                    stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    storesAreInclusive: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    totalValueCeling: v.pipe(
                      v.number(),
                      v.description('Maximum chart value to active the campaign audience.'),
                      v.metadata({ examples: [0] }),
                    ),
                    totalValueFloor: v.pipe(
                      v.number(),
                      v.description('Minimum chart value to active the campaign audience.'),
                      v.metadata({ examples: [40] }),
                    ),
                    totalValueIncludeAllItems: v.pipe(
                      v.boolean(),
                      v.metadata({ deprecated: true }),
                    ),
                    totalValueMode: v.pipe(
                      v.string(),
                      v.description('Total chart value to active the campaign audience.'),
                      v.metadata({ examples: ['IncludeMatchedItems'] }),
                    ),
                    totalValuePurchase: v.pipe(
                      v.number(),
                      v.description(
                        'Total value a client must have in past orders to active the campaign audience.',
                      ),
                      v.metadata({ examples: [0] }),
                    ),
                    useNewProgressiveAlgorithm: v.pipe(
                      v.boolean(),
                      v.description('Use new progressive algorithm.'),
                      v.metadata({ examples: [false] }),
                    ),
                    zipCodeRanges: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              inclusive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if the zip code applies the campaign audience.',
                                ),
                                v.metadata({ examples: [false] }),
                              ),
                            }),
                          ),
                          v.description('Zip code that applies the campaign audience.'),
                        ),
                      ),
                      v.description('Range of the zip code that applies the campaign audience.'),
                    ),
                  }),
                ),
                v.description('Object with information about the target audience.'),
              ),
            ),
            v.description(
              'Array that contains all target audience that the campaign audience will be valid.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration/:campaignId',
    sValidator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.metadata({ examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        couponCode: v.pipe(
          v.string(),
          v.description('Coupon code.'),
          v.metadata({ examples: ['test'] }),
        ),
        expirationIntervalPerUse: v.pipe(
          v.string(),
          v.description('Coupon expiration interval per use.'),
          v.metadata({ examples: ['00:00:00'] }),
        ),
        isArchived: v.pipe(
          v.boolean(),
          v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
          v.metadata({ examples: [false] }),
        ),
        maxItemsPerClient: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum items per client that the coupon can be applied.'),
          v.metadata({ examples: [10] }),
        ),
        utmCampaign: v.pipe(
          v.string(),
          v.description('UTM campaign code.'),
          v.metadata({ examples: ['coupon3'] }),
        ),
        utmSource: v.pipe(
          v.string(),
          v.description('UTM source code.'),
          v.metadata({ examples: ['coupon3'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon/',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        couponCode: v.pipe(
          v.string(),
          v.description('Coupon code.'),
          v.metadata({ examples: ['summersale10'] }),
        ),
        expirationIntervalPerUse: v.pipe(
          v.string(),
          v.description('Coupon expiration interval per use.'),
          v.metadata({ examples: ['00:00:00'] }),
        ),
        maxItemsPerClient: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum items per client that the coupon can be applied.'),
          v.metadata({ examples: [10] }),
        ),
        utmCampaign: v.optional(
          v.pipe(
            v.string(),
            v.description('UTM campaign code.'),
            v.metadata({ examples: ['summer'] }),
          ),
        ),
        utmSource: v.pipe(
          v.string(),
          v.description('UTM source code.'),
          v.metadata({ examples: ['email'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/usage/:couponCode',
    sValidator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['test'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/:couponCode',
    sValidator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['promo10'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupons',
    sValidator(
      'query',
      v.object({
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [10] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        couponCode: v.pipe(
          v.string(),
          v.description('Coupon code.'),
          v.metadata({ examples: ['ctest'] }),
        ),
        expirationIntervalPerUse: v.pipe(
          v.string(),
          v.description('Coupon expiration interval per use.'),
          v.metadata({ examples: ['00:00:00'] }),
        ),
        maxItemsPerClient: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
          v.metadata({ examples: [1] }),
        ),
        utmCampaign: v.pipe(
          v.string(),
          v.description('UTM campaign code.'),
          v.metadata({ examples: ['cupom3'] }),
        ),
        utmSource: v.pipe(
          v.string(),
          v.description('UTM source code.'),
          v.metadata({ examples: ['cupom3'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/import/calculatorConfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['text/csv'] })),
        accept: v.optional(v.string(), 'application/json'),
        'x-vtex-calculator-name': v.pipe(v.string(), v.metadata({ examples: ['Test'] })),
        'x-vtex-cumulative': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        'x-vtex-cluster-operator': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['any'] })),
        ),
        'x-vtex-cluster-expression': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['cluster_name=true'] })),
        ),
        'x-vtex-start-date': v.pipe(
          v.string(),
          v.metadata({ examples: ['2020-08-18T16:00:00+3:00'] }),
        ),
        'x-vtex-end-date': v.pipe(
          v.string(),
          v.metadata({ examples: ['2020-08-18T16:30:00+3:00'] }),
        ),
        'x-vtex-accumulate-with-manual-prices': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rnb/pvt/import/calculatorConfiguration/:promotionId',
    sValidator(
      'param',
      v.object({
        promotionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['text/csv'] })),
        accept: v.optional(v.string(), 'application/json'),
        'x-vtex-calculator-name': v.pipe(v.string(), v.metadata({ examples: ['Test'] })),
        'x-vtex-cumulative': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        'x-vtex-cluster-operator': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['any'] })),
        ),
        'x-vtex-cluster-expression': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['cluster_name=true'] })),
        ),
        'x-vtex-start-date': v.pipe(
          v.string(),
          v.metadata({ examples: ['2020-08-18T16:00:00+3:00'] }),
        ),
        'x-vtex-end-date': v.pipe(
          v.string(),
          v.metadata({ examples: ['2020-08-18T16:30:00+3:00'] }),
        ),
        'x-vtex-accumulate-with-manual-prices': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/multiple-coupons',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.array(
        v.object({
          couponConfiguration: v.pipe(
            v.object({
              couponCode: v.pipe(
                v.string(),
                v.description('Coupon code.'),
                v.metadata({ examples: ['test'] }),
              ),
              expirationIntervalPerUse: v.pipe(
                v.string(),
                v.description('Coupon expiration interval per use.'),
                v.metadata({ examples: ['00:00:00'] }),
              ),
              isArchived: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              maxItemsPerClient: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Maximum items per client that the coupon can be applied.'),
                v.metadata({ examples: [10] }),
              ),
              utmCampaign: v.pipe(
                v.string(),
                v.description('utmCampaign code.'),
                v.metadata({ examples: [''] }),
              ),
              utmSource: v.pipe(
                v.string(),
                v.description('utmSource code.'),
                v.metadata({ examples: ['coupon3'] }),
              ),
            }),
            v.description('Object that contains all coupon configuration.'),
            v.metadata({
              examples: [
                {
                  couponCode: 'test',
                  expirationIntervalPerUse: '00:00:00',
                  maxItemsPerClient: 10,
                  utmCampaign: '',
                  utmSource: 'coupon3',
                },
              ],
            }),
          ),
          quantity: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
            ),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/taxes/calculatorconfiguration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/calculatorConfiguration/:idCalculatorConfiguration',
    sValidator(
      'param',
      v.object({
        idCalculatorConfiguration: v.pipe(
          v.string(),
          v.metadata({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/coupon/:couponCode',
    sValidator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['test'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
