import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UsagenotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/rnb/pub/notifications',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator('json', UsagenotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/benefits/calculatorConfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/calculatorConfiguration/:idCalculatorConfiguration',
    sValidator('param', type({ idCalculatorConfiguration: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    sValidator('param', type({ couponCode: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    sValidator('param', type({ couponCode: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/taxes/calculatorConfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/benefits/calculatorconfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/calculatorconfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'absoluteShippingDiscountValue?': type('number').describe('Maximum shipping value.'),
        'accumulateWithManualPrice?': type('boolean').describe(
          'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
        ),
        'activateGiftsMultiplier?': type('boolean').describe(
          'If set as `true`, it activates gifts Multiplier.',
        ),
        'activeDaysOfWeek?': type(
          type('string').describe('Day of the week that the Promotion or Tax will be valid.'),
        )
          .array()
          .describe('Defines which days of the week the Promotion or Tax will applied.'),
        'affiliates?': type(
          type({
            'id?': type('string').describe('Affiliate ID.'),
            'name?': type('string').describe('Affiliate Name.'),
          }).describe('Object with information of the affiliate.'),
        )
          .array()
          .describe(
            'Marketplace order identifier. The discount will apply to selected affiliates.',
          ),
        'applyToAllShippings?': type('boolean').describe(
          'Promotion or Tax will be applied to all kind of shipping.',
        ),
        'areSalesChannelIdsExclusive?': type('boolean').describe(
          'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
        ),
        'beginDateUtc?': type('string').describe('Promotion or Tax Begin Date (UTC).'),
        'brands?': type(
          type({
            'id?': type('string').describe('Brand ID.'),
            'name?': type('string').describe('Brand Name.'),
          }).describe('Object with information of the brand.'),
        )
          .array()
          .describe(
            'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
          ),
        'brandsAreInclusive?': type('boolean').describe(
          'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
        ),
        'campaigns?': type('unknown[]').describe(
          'Campaign Audiences that activate this Promotion or Tax.',
        ),
        'cardIssuers?': 'unknown[]',
        'categories?': type(
          type({
            'id?': type('string').describe('Category ID.'),
            'name?': type('string').describe('Category Name.'),
          }).describe('Object with information of the category.'),
        )
          .array()
          .describe(
            'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
          ),
        'categoriesAreInclusive?': type('boolean').describe(
          'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
        ),
        'clusterExpressions?': type(type('string').describe('Cluster expression.'))
          .array()
          .describe('An expression to use with clusters.'),
        'collections?': type(
          type({
            'id?': type('string').describe('Collection ID.'),
            'name?': type('string').describe('Collection Name.'),
          }).describe('Object with information of the collection.'),
        )
          .array()
          .describe(
            'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
          ),
        'collections1BuyTogether?': type(type('string').describe('Collection ID.'))
          .array()
          .describe(
            'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
          ),
        'collections2BuyTogether?': 'unknown[]',
        'collectionsIsInclusive?': type('boolean').describe(
          'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
        ),
        'compareListPriceAndPrice?': type('boolean').describe(
          'If the **List Price** and **Price** are the same.',
        ),
        'conditionsIds?': type(type('string').describe('Condition ID.'))
          .array()
          .describe('Array with conditions IDs.'),
        'coupon?': 'unknown[]',
        'cumulative?': type('boolean').describe(
          'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
        ),
        'daysAgoOfPurchases?': type('number.integer').describe(
          'Number of days that are considered to add the purchase history.',
        ),
        'description?': type('string').describe('Internal description of the Promotion or Tax.'),
        'disableDeal?': 'boolean',
        'discountType?': type('string').describe(
          'The type of discount that will apply to the promotion.',
        ),
        'enableBuyTogetherPerSku?': type('boolean').describe('Enable **Buy Together** per SKU.'),
        'endDateUtc?': type('string').describe('Promotion or Tax End Date (UTC).'),
        'firstBuyIsProfileOptimistic?': type('boolean').describe(
          'Applies the discount even if the user is not logged.',
        ),
        'giftListTypes?': type(type('string').describe('Gift List Type.'))
          .array()
          .describe('Gifts List Type.'),
        'idCalculatorConfiguration?': type('string').describe('Promotion ID or Tax ID.'),
        'idSeller?': type('string').describe('Seller Name.'),
        'idSellerIsInclusive?': type('boolean').describe(
          'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
        ),
        'idsSalesChannel?': type(type('string').describe('Trade Policy ID.'))
          .array()
          .describe('List of Trade Policies that activate this Promotion or Tax.'),
        'installment?': 'number.integer',
        'isActive?': type('boolean').describe(
          'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
        ),
        'isArchived?': type('boolean').describe(
          'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
        ),
        'isDifferentListPriceAndPrice?': type('boolean').describe(
          'Applies the Promotion or Tax only if the list price and price is different.',
        ),
        'isFeatured?': type('boolean').describe(
          "Insert a flag with the promotion name used in the product's window display and page.",
        ),
        'isFirstBuy?': type('boolean').describe("Applies the discount only if it's a first buy."),
        'isMinMaxInstallments?': type('boolean').describe(
          'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
        ),
        'isSlaSelected?': type('boolean').describe(
          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
        ),
        'itemMaxPrice?': type('number').describe('Maximum price of the item.'),
        'itemMinPrice?': type('number').describe('Minimum price of the item.'),
        'lastModified?': type('string').describe(
          'Date when the Promotion or Tax was last modified.',
        ),
        'listSku1BuyTogether?': type('unknown[]').describe(
          'SKU first list for the promotion **Buy Together**.',
        ),
        'listSku2BuyTogether?': type('unknown[]').describe(
          'SKU second list for the promotion **Buy Together**.',
        ),
        'marketingTags?': type(type('string').describe('Promotion or Tax Marketing tag.'))
          .array()
          .describe('Promotion or Tax Marketing tags.'),
        'marketingTagsAreNotInclusive?': type('boolean').describe(
          'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
        ),
        'maxInstallment?': type('number.integer').describe('Maximum value for installment.'),
        'maxNumberOfAffectedItems?': type('number.integer').describe(
          'The maximum number of affected items for a promotion.',
        ),
        'maxNumberOfAffectedItemsGroupKey?': type('string').describe(
          'The maximum number of affected items by group key for a promotion.',
        ),
        'maxPricesPerItems?': 'unknown[]',
        'maxUsage?': type('number.integer').describe(
          'Defines how many times the Promotion or Tax can be used.',
        ),
        'maxUsagePerClient?': type('number.integer').describe(
          'Defines if the promotion can be used multiple times per client.',
        ),
        'maximumUnitPriceDiscount?': type('number').describe(
          'The maximum price for each item of the purchase will be the price set up.',
        ),
        'merchants?': 'unknown[]',
        'minInstallment?': type('number.integer').describe('Minimum value for installment.'),
        'minimumQuantityBuyTogether?': type('number.integer').describe(
          'Minimum quantity for **Buy Together** promotion.',
        ),
        'multipleUsePerClient?': type('boolean').describe(
          'Defines if the promotion can be used multiple times per client.',
        ),
        'name?': type('string').describe('Promotion name or Tax name.'),
        'newOffset?': type('number').describe('New time offset from UTC in seconds.'),
        'nominalDiscountValue?': type('number').describe(
          'Exact discount to be applied for the total purchase value.',
        ),
        'nominalRewardValue?': type('number').describe('Nominal value for rewards program.'),
        'nominalShippingDiscountValue?': type('number').describe(
          'Exact discount to be applied for the shipping value.',
        ),
        'nominalTax?': type('number').describe('Nominal Tax.'),
        'offset?': type('number.integer').describe('Time offset from UTC in seconds.'),
        'orderStatusRewardValue?': type('string').describe('Order status reward value.'),
        'origin?': type('string').describe(
          'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
        ),
        'paymentsMethods?': type(
          type({
            'id?': type('string').describe('Payment Method ID.'),
            'name?': type('string').describe('Payment Method Name.'),
          }).describe('Object with information of the Payment Method.'),
        )
          .array()
          .describe(
            'Array composed by all the Payments Methods that activate this Promotion or Tax.',
          ),
        'paymentsRules?': 'unknown[]',
        'percentualDiscountValue?': type('number').describe(
          'Percentage discount to be applied for total purchase value.',
        ),
        'percentualDiscountValueList?': type(type('number').describe('Percentual discount value.'))
          .array()
          .describe('Percentual discount value list.'),
        'percentualDiscountValueList1?': type('number').describe(
          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
        ),
        'percentualDiscountValueList2?': type('number').describe(
          'Equivalent to `percentualDiscountValueList1`.',
        ),
        'percentualRewardValue?': type('number').describe('Percentage value for rewards program.'),
        'percentualShippingDiscountValue?': type('number').describe(
          'Percentage discount to be applied for shipping value.',
        ),
        'percentualTax?': type('number').describe('Percentual Tax over purchase total value.'),
        'products?': type(
          type({
            'id?': type('string').describe('Product ID.'),
            'name?': type('string').describe('Product Name.'),
          }).describe('Object with information of the product.'),
        )
          .array()
          .describe(
            'Object composed by the products that will activate or deactivate the Promotion or Tax.',
          ),
        'productsAreInclusive?': type('boolean').describe(
          'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
        ),
        'productsSpecifications?': 'unknown[]',
        'quantityToAffectBuyTogether?': type('number.integer').describe(
          'Quantity to affect **Buy Together** promotion.',
        ),
        'rebatePercentualDiscountValue?': type('number').describe(
          'Percentual Shipping Discount Value.',
        ),
        'restrictionsBins?': type(type('string').describe("Card's BIN."))
          .array()
          .describe("The discount will be granted if the card's BIN is given."),
        'shippingPercentualTax?': type('number').describe(
          'Shipping Percentual Tax over purchase total value.',
        ),
        'shouldDistributeDiscountAmongMatchedItems?': type('boolean').describe(
          'Should distribute discount among matched items.',
        ),
        'skus?': type(
          type({
            'id?': type('string').describe('SKU ID.'),
            'name?': type('string').describe('SKU Name.'),
          }).describe('Object with information of the SKU.'),
        )
          .array()
          .describe(
            'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
          ),
        'skusAreInclusive?': type('boolean').describe(
          'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
        ),
        'skusGift?': type({
          'gifts?': type('unknown[]').describe('Array with SKU Gifts IDs.'),
          'quantitySelectable?': type('number.integer').describe('Quantity of SKU Gifts.'),
        }).describe('SKU Gift Object. Total discount on the product value set as a gift.'),
        'slasIds?': type(type('string').describe('Shipping method.'))
          .array()
          .describe(
            'The discount will be granted if the shipping method is the same as the one given.',
          ),
        'stores?': 'unknown[]',
        'storesAreInclusive?': 'boolean',
        'totalValueCeling?': type('number').describe(
          'Maximum chart value to activate the Promotion or Tax.',
        ),
        'totalValueFloor?': type('number').describe(
          'Minimum chart value to activate the Promotion or Tax.',
        ),
        'totalValueIncludeAllItems?': 'boolean',
        'totalValueMode?': type('string').describe(
          'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
        ),
        'totalValuePurchase?': type('number').describe(
          'Total value a client must have in past orders to activate the Promotion or Tax.',
        ),
        'type?': type('string').describe(
          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
        ),
        'useNewProgressiveAlgorithm?': type('boolean').describe('Use new progressive algorithm.'),
        'utmCampaign?': type('string').describe('Coupon utmCampaign code.'),
        'utmSource?': type('string').describe('Coupon utmSource code.'),
        'zipCodeRanges?': type(
          type({
            'inclusive?': type('boolean').describe(
              'Defines if the zip code applies the promotion.',
            ),
          }).describe('Zip code that applies the promotion.'),
        )
          .array()
          .describe('Range of the zip code that applies the promotion.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/calculatorconfiguration/:idCalculatorConfiguration',
    sValidator('param', type({ idCalculatorConfiguration: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/campaignConfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        'beginDateUtc?': type('string').describe(
          'Start date of the campaign audience in UTC format.',
        ),
        'endDateUtc?': type('string').describe('End date of the campaign audience in UTC format.'),
        'id?': type('string').describe('Campaign audience ID.'),
        'isActive?': type('boolean').describe(
          'Defines if the campaign audience is active (`true`) or not (`false`).',
        ),
        'isAndOperator?': type('boolean').describe(
          'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        ),
        'isArchived?': type('boolean').describe(
          'Defines if the campaign audience is archived (`true`) or not (`false`).',
        ),
        'lastModified?': type({
          'dateUtc?': type('string').describe('Date of the last update in UTC format.'),
          'user?': type('string').describe('Email of the user who made the last update.'),
        }).describe('Object with information about the last update of the campaign audience.'),
        'name?': type('string').describe('Campaign audience name.'),
        'targetConfigurations?': type(
          type({
            'affiliates?': type(
              type({
                'id?': type('string').describe('Affiliate ID.'),
                'name?': type('string').describe('Affiliate Name.'),
              }).describe('Object with information of the affiliate.'),
            )
              .array()
              .describe(
                'Marketplace order identifier. The discount will apply to selected affiliates.',
              ),
            'areSalesChannelIdsExclusive?': type('boolean').describe(
              'Shows if the trade policy IDs are exclusive.',
            ),
            'brands?': type(
              type({
                'id?': type('string').describe('Brand ID.'),
                'name?': type('string').describe('Brand Name.'),
              }).describe('Object with information of the brand.'),
            )
              .array()
              .describe(
                'Object composed by the brands that will activate or deactivate the campaign audience.',
              ),
            'brandsAreInclusive?': type('boolean').describe(
              'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
            ),
            'campaigns?': type('unknown[]').describe(
              'Campaign Audiences that activate this promotion.',
            ),
            'cardIssuers?': 'unknown[]',
            'categories?': type(
              type({
                'id?': type('string').describe('Category ID.'),
                'name?': type('string').describe('Category Name.'),
              }).describe('Object with information of the category.'),
            )
              .array()
              .describe(
                'Object composed by the categories that will activate or deactivate the campaign audience.',
              ),
            'categoriesAreInclusive?': type('boolean').describe(
              'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
            ),
            'clusterExpressions?': type(type('string').describe('Cluster expression.'))
              .array()
              .describe('An expression to use with clusters.'),
            'clusterOperator?': 'string',
            'collections?': type(
              type({
                'id?': type('string').describe('Collection ID.'),
                'name?': type('string').describe('Collection Name.'),
              }).describe('Object with information of the collection.'),
            )
              .array()
              .describe(
                'Object composed by the collections that will activate or deactivate the campaign audience.',
              ),
            'collections1BuyTogether?': type(type('string').describe('Collection ID.'))
              .array()
              .describe(
                'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
              ),
            'collections2BuyTogether?': 'unknown[]',
            'collectionsIsInclusive?': type('boolean').describe(
              'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
            ),
            'compareListPriceAndPrice?': type('boolean').describe(
              'If the **List Price** and **Price** are the same.',
            ),
            'coupon?': 'unknown[]',
            'daysAgoOfPurchases?': type('number.integer').describe(
              'Number of days that are considered to add the purchase history.',
            ),
            'enableBuyTogetherPerSku?': type('boolean').describe(
              'Enable **Buy Together** per SKU.',
            ),
            'featured?': type('boolean').describe(
              'Defines if the target audience is featured (`true`) or not (`false`).',
            ),
            'firstBuyIsProfileOptimistic?': type('boolean').describe(
              'Applies the discount even if the user is not logged.',
            ),
            'giftListTypes?': type(type('string').describe('Gift List Type.'))
              .array()
              .describe('Gifts List Type.'),
            'id?': type('string').describe('Target audience ID.'),
            'idSellerIsInclusive?': type('boolean').describe(
              'Shows if at least one of the sellers must be valid to active the campaign audience.',
            ),
            'idsSalesChannel?': type(type('string').describe('Trade policy ID.'))
              .array()
              .describe('Shows the trade policies that active the campaign audience.'),
            'installment?': 'number.integer',
            'isDifferentListPriceAndPrice?': type('boolean').describe(
              'Applies the campaign audience only if the list price and price is different.',
            ),
            'isFirstBuy?': type('boolean').describe(
              "Applies the discount only if it's a first buy.",
            ),
            'isMinMaxInstallments?': type('boolean').describe(
              'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
            ),
            'isSlaSelected?': type('boolean').describe(
              'Applies selected discount only when one of the defined shipping method is selected by the customer.',
            ),
            'itemMaxPrice?': type('number').describe('Maximum price of the item.'),
            'itemMinPrice?': type('number').describe('Minimum price of the item.'),
            'listBrand1BuyTogether?': type('unknown[]').describe(
              'Brand first list for the promotion **Buy Together.',
            ),
            'listCategory1BuyTogether?': type(
              type({
                'id?': type('string').describe('Category ID.'),
                'name?': type('string').describe('Category name.'),
              }),
            )
              .array()
              .describe('Category first list for the promotion **Buy Together**.'),
            'listSku1BuyTogether?': type('unknown[]').describe(
              'SKU first list for the promotion **Buy Together**.',
            ),
            'listSku2BuyTogether?': type('unknown[]').describe(
              'SKU second list for the promotion **Buy Together**.',
            ),
            'marketingTags?': type(type('string').describe('Campaign audience marketing tags.'))
              .array()
              .describe("Array with all campaign audience's marketing tags."),
            'marketingTagsAreNotInclusive?': type('boolean').describe(
              'Shows if marketing tags are not inclusive.',
            ),
            'maxInstallment?': type('number.integer').describe('Maximum value for installment.'),
            'maxUsage?': type('number.integer').describe(
              'Defines how many times the campaign audience can be used.',
            ),
            'maxUsagePerClient?': type('number.integer').describe(
              'Defines if the campaign audience can be used multiple times per client.',
            ),
            'merchants?': 'unknown[]',
            'minInstallment?': type('number.integer').describe('Minimum value for installment.'),
            'minimumQuantityBuyTogether?': type('number.integer').describe(
              'Minimum quantity for **Buy Together** promotion.',
            ),
            'multipleUsePerClient?': type('boolean').describe(
              'Defines if the campaign audience can be used multiple times per client.',
            ),
            'name?': type('string').describe('Target audience name.'),
            'origin?': type('string').describe(
              'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
            ),
            'paymentsMethods?': type(
              type({
                'id?': type('string').describe('Payment Method ID.'),
                'name?': type('string').describe('Payment Method Name.'),
              }).describe('Object with information of the Payment Method.'),
            )
              .array()
              .describe('Array composed by all the Payments Methods.'),
            'paymentsRules?': 'unknown[]',
            'percentualDiscountValueList?': type(
              type('number').describe('Percentual discount value.'),
            )
              .array()
              .describe('Percentual discount value list.'),
            'products?': type(
              type({
                'id?': type('string').describe('Product ID.'),
                'name?': type('string').describe('Product Name.'),
              }).describe('Object with information of the product.'),
            )
              .array()
              .describe(
                'Object composed by the products that will activate or deactivate the campaign audience.',
              ),
            'productsAreInclusive?': type('boolean').describe(
              'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
            ),
            'productsSpecifications?': 'unknown[]',
            'quantityToAffectBuyTogether?': type('number.integer').describe(
              'Quantity to affect **Buy Together** promotion.',
            ),
            'restrictionsBins?': type(type('string').describe("Card's BIN."))
              .array()
              .describe("The discount will be granted if the card's BIN is given."),
            'shouldDistributeDiscountAmongMatchedItems?': type('boolean').describe(
              'Should distribute discount among matched items.',
            ),
            'skus?': type(
              type({
                'id?': type('string').describe('SKU ID.'),
                'name?': type('string').describe('SKU Name.'),
              }).describe('Object with information of the SKU.'),
            )
              .array()
              .describe(
                'Object composed by the SKUs that will activate or deactivate the campaign audience.',
              ),
            'skusAreInclusive?': type('boolean').describe(
              'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
            ),
            'slasIds?': type(type('string').describe('Shipping method.'))
              .array()
              .describe(
                'The discount will be granted if the shipping method is the same as the one given.',
              ),
            'stores?': 'unknown[]',
            'storesAreInclusive?': 'boolean',
            'totalValueCeling?': type('number').describe(
              'Maximum chart value to active the campaign audience.',
            ),
            'totalValueFloor?': type('number').describe(
              'Minimum chart value to active the campaign audience.',
            ),
            'totalValueIncludeAllItems?': 'boolean',
            'totalValueMode?': type('string').describe(
              'Total chart value to active the campaign audience.',
            ),
            'totalValuePurchase?': type('number').describe(
              'Total value a client must have in past orders to active the campaign audience.',
            ),
            'useNewProgressiveAlgorithm?': type('boolean').describe(
              'Use new progressive algorithm.',
            ),
            'zipCodeRanges?': type(
              type({
                'inclusive?': type('boolean').describe(
                  'Defines if the zip code applies the campaign audience.',
                ),
              }).describe('Zip code that applies the campaign audience.'),
            )
              .array()
              .describe('Range of the zip code that applies the campaign audience.'),
          }).describe('Object with information about the target audience.'),
        )
          .array()
          .describe(
            'Array that contains all target audience that the campaign audience will be valid.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration/:campaignId',
    sValidator('param', type({ campaignId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        couponCode: type('string').describe('Coupon code.'),
        expirationIntervalPerUse: type('string').describe('Coupon expiration interval per use.'),
        isArchived: type('boolean').describe(
          'Defines if the coupon is archived (`true`) or not (`false`).',
        ),
        maxItemsPerClient: type('number.integer').describe(
          'Maximum items per client that the coupon can be applied.',
        ),
        utmCampaign: type('string').describe('UTM campaign code.'),
        utmSource: type('string').describe('UTM source code.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon/',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        couponCode: type('string').describe('Coupon code.'),
        expirationIntervalPerUse: type('string').describe('Coupon expiration interval per use.'),
        maxItemsPerClient: type('number.integer').describe(
          'Maximum items per client that the coupon can be applied.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign code.'),
        utmSource: type('string').describe('UTM source code.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/usage/:couponCode',
    sValidator('param', type({ couponCode: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/:couponCode',
    sValidator('param', type({ couponCode: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupons',
    sValidator(
      'query',
      type({
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
        couponCode: type('string').describe('Coupon code.'),
        expirationIntervalPerUse: type('string').describe('Coupon expiration interval per use.'),
        maxItemsPerClient: type('number.integer').describe(
          'Defines if the coupon is archived (`true`) or not (`false`).',
        ),
        utmCampaign: type('string').describe('UTM campaign code.'),
        utmSource: type('string').describe('UTM source code.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/import/calculatorConfiguration',
    sValidator(
      'header',
      type({
        'content-type': 'string',
        accept: 'string',
        'x-vtex-calculator-name': 'string',
        'x-vtex-cumulative?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'x-vtex-cluster-operator?': 'string',
        'x-vtex-cluster-expression?': 'string',
        'x-vtex-start-date': 'string',
        'x-vtex-end-date': 'string',
        'x-vtex-accumulate-with-manual-prices': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/rnb/pvt/import/calculatorConfiguration/:promotionId',
    sValidator('param', type({ promotionId: 'string' })),
    sValidator(
      'header',
      type({
        'content-type': 'string',
        accept: 'string',
        'x-vtex-calculator-name': 'string',
        'x-vtex-cumulative?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'x-vtex-cluster-operator?': 'string',
        'x-vtex-cluster-expression?': 'string',
        'x-vtex-start-date': 'string',
        'x-vtex-end-date': 'string',
        'x-vtex-accumulate-with-manual-prices': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/multiple-coupons',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type(
        type({
          couponConfiguration: type({
            couponCode: type('string').describe('Coupon code.'),
            expirationIntervalPerUse: type('string').describe(
              'Coupon expiration interval per use.',
            ),
            'isArchived?': type('boolean').describe(
              'Defines if the coupon is archived (`true`) or not (`false`).',
            ),
            maxItemsPerClient: type('number.integer').describe(
              'Maximum items per client that the coupon can be applied.',
            ),
            utmCampaign: type('string').describe('utmCampaign code.'),
            utmSource: type('string').describe('utmSource code.'),
          }).describe('Object that contains all coupon configuration.'),
          quantity: type('number.integer').describe(
            'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
          ),
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/taxes/calculatorconfiguration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/calculatorConfiguration/:idCalculatorConfiguration',
    sValidator('param', type({ idCalculatorConfiguration: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/coupon/:couponCode',
    sValidator('param', type({ couponCode: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
