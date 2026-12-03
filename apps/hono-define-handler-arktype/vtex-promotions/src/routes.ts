import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ParamSchema = type({ name: 'string', value: 'string' })

export type Param = typeof ParamSchema.infer

export const ItemSchema = type({
  id: 'string',
  index: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isGift: 'boolean',
  logisticsInfos: type('string[]').describe(''),
  measurementUnit: 'string',
  params: type(ParamSchema).array().describe(''),
  priceSheet: type('string[]').describe(''),
  priceTags: type('string[]').describe(''),
  productSpecifications: type('string[]').describe(''),
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellerId: 'string',
  unitMultiplier: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Item = typeof ItemSchema.infer

export const CalculatediscountsandtaxesBundlesRequestSchema = type({
  isShoppingCart: 'boolean',
  items: type(ItemSchema).array().describe(''),
  origin: 'string',
  params: type(ParamSchema).array().describe(''),
  profileId: 'string',
  salesChannel: 'string',
})

export type CalculatediscountsandtaxesBundlesRequest =
  typeof CalculatediscountsandtaxesBundlesRequestSchema.infer

export const GetPromotionsSchema = type(
  type({
    'Campaigns?': type(type('string').describe('Campaign Audience.'))
      .array()
      .describe('Array with campaign audiences that activate this promotion.'),
    'activateGiftsMultiplier?': type('boolean').describe(
      'If set as `true`, it activates gifts Multiplier.',
    ),
    'areSalesChannelIdsExclusive?': type('boolean').describe(
      'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
    ),
    'beginDate?': type('string').describe('Promotion Begin Date (UTC).'),
    'description?': type('string').describe('Promotion internal description.'),
    'endDate?': type('string').describe('Promotion End Date (UTC).'),
    'hasMaxPricePerItem?': type('boolean').describe(
      'Defines if there is a maximum price per item.',
    ),
    'idCalculatorConfiguration?': type('string').describe('Promotion ID.'),
    'idsSalesChannel?': type(type('string').describe('Trade Policy ID.'))
      .array()
      .describe('List of Trade Policies that activate this promotion.'),
    'isActive?': type('boolean').describe(
      'If set as `true` the promotion is activated. If set as `false` the promotion is deactivated.',
    ),
    'isArchived?': type('boolean').describe(
      'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
    ),
    'isTax?': type('boolean').describe('Defines if it is a tax.'),
    'lastModifiedUtc?': type('string').describe(
      'Date and time when the promotion was last modified (UTC).',
    ),
    'maxUsage?': type('number').describe('Defines how many times the promotion can be used.'),
    'name?': type('string').describe('Promotion Name.'),
    'percentualTax?': type('number').describe('Percentual tax applied.'),
    'scope?': type({
      'allCatalog?': type('boolean').describe(
        'Determines if the promotion applies to all products in the Catalog (`true`) or not (`false`).',
      ),
      'brands?': type('number').describe(
        'Quantity of brands which activate or deactivate the promotion.',
      ),
      'brandsAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
      ),
      'categories?': type('number').describe(
        'Quantity of categories which activate or deactivate the promotion.',
      ),
      'categoriesAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
      ),
      'collections?': type('number').describe(
        'Quantity of collections which activate or deactivate the promotion.',
      ),
      'collectionsAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
      ),
      'products?': type('number').describe(
        'Quantity of products which activate or deactivate the promotion.',
      ),
      'productsAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
      ),
      'sellers?': type('number').describe(
        'Quantity of sellers which activate or deactivate the promotion.',
      ),
      'sellersAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
      ),
      'skus?': type('number').describe(
        'Quantity of SKUs which activate or deactivate the promotion.',
      ),
      'skusAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
      ),
    }).describe('Scope of the promotion.'),
    'status?': type('string').describe('Status of the promotion.'),
    'type?': type('string').describe('Defines the type of promotion.'),
    'utmCampain?': type('string').describe('utmCampaign code.'),
    'utmSource?': type('string').describe('utmSource code.'),
    'utmiCampaign?': type('string').describe('utmiCampaign code.'),
  }).describe('Object with information about a promotion.'),
)
  .array()
  .describe('Array with promotions.')

export type GetPromotions = typeof GetPromotionsSchema.infer

export const GetTaxesSchema = type(
  type({
    'Campaigns?': type(type('string').describe('Campaign Audience.'))
      .array()
      .describe('Array with campaign audiences that activate this tax.'),
    'activateGiftsMultiplier?': type('boolean').describe(
      'If set as `true`, it activates gifts Multiplier.',
    ),
    'areSalesChannelIdsExclusive?': type('boolean').describe(
      'If set to `false`, this tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this tax not to be applied.',
    ),
    'beginDate?': type('string').describe('Tax start date (UTC).'),
    'description?': type('string').describe('Tax internal description.'),
    'endDate?': type('string').describe('Tax end date (UTC).'),
    'hasMaxPricePerItem?': type('boolean').describe(
      'Defines if there is a maximum price per item.',
    ),
    'idCalculatorConfiguration?': type('string').describe('Tax ID.'),
    'idsSalesChannel?': type(type('string').describe('Trade Policy ID.'))
      .array()
      .describe('List of Trade Policies that activate this tax.'),
    'isActive?': type('boolean').describe(
      'If set as `true` the tax is activated. If set as `false` the tax is deactivated.',
    ),
    'isArchived?': type('boolean').describe(
      'If set as `true` the tax is archived. If set as `false` the tax is not archived.',
    ),
    'isTax?': type('boolean').describe('Defines if it is a tax.'),
    'lastModifiedUtc?': type('string').describe(
      'Date and time when the tax was last modified (UTC).',
    ),
    'maxUsage?': type('number').describe('Defines how many times the tax can be used.'),
    'name?': type('string').describe('Tax name.'),
    'percentualTax?': type('number').describe('Percentual tax applied.'),
    'scope?': type({
      'allCatalog?': type('boolean').describe(
        'Determines if the tax applies to all products in the Catalog (`true`) or not (`false`).',
      ),
      'brands?': type('number').describe(
        'Quantity of brands which activate or deactivate the tax.',
      ),
      'brandsAreInclusive?': type('boolean').describe(
        'If set to `true`, this tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this tax not to be applied.',
      ),
      'categories?': type('number').describe(
        'Quantity of categories which activate or deactivate the tax.',
      ),
      'categoriesAreInclusive?': type('boolean').describe(
        'If set to `true`, this tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this tax not to be applied.',
      ),
      'collections?': type('number').describe(
        'Quantity of collections which activate or deactivate the tax.',
      ),
      'collectionsAreInclusive?': type('boolean').describe(
        'If set to `true`, this tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this tax not to be applied.',
      ),
      'products?': type('number').describe(
        'Quantity of products which activate or deactivate the tax.',
      ),
      'productsAreInclusive?': type('boolean').describe(
        'If set to `true`, this tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this tax not to be applied.',
      ),
      'sellers?': type('number').describe(
        'Quantity of sellers which activate or deactivate the tax.',
      ),
      'sellersAreInclusive?': type('boolean').describe(
        'If set to `true`, this tax will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this tax not to be applied.',
      ),
      'skus?': type('number').describe('Quantity of SKUs which activate or deactivate the tax.'),
      'skusAreInclusive?': type('boolean').describe(
        'If set to `true`, this tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this tax not to be applied.',
      ),
    }).describe('Scope of the tax.'),
    'status?': type('string').describe('Status of the tax.'),
    'type?': type('string').describe('Defines the type of tax.'),
    'utmCampain?': type('string').describe('utmCampaign code.'),
    'utmSource?': type('string').describe('utmSource code.'),
    'utmiCampaign?': type('string').describe('utmiCampaign code.'),
  }).describe('Object with information about a tax.'),
)
  .array()
  .describe('Array with taxes.')

export type GetTaxes = typeof GetTaxesSchema.infer

export const PricebycontextRequestSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  itemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellerId: 'string',
  validFrom: 'string',
  validTo: 'string',
})

export type PricebycontextRequest = typeof PricebycontextRequestSchema.infer

export const SavepriceRequestSchema = type({
  itemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  listPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellerId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  validFrom: 'string',
  validTo: 'string',
})

export type SavepriceRequest = typeof SavepriceRequestSchema.infer

export const UsagenotificationRequestSchema = type({
  accountId: 'string',
  calculatorIds: type('string[]').describe(''),
  coupon: 'string',
  itemsCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  orderId: 'string',
  profileId: 'string',
  used: 'boolean',
})

export type UsagenotificationRequest = typeof UsagenotificationRequestSchema.infer

export const ZipCodeRangeSchema = type({ inclusive: 'boolean' })

export type ZipCodeRange = typeof ZipCodeRangeSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiRnbPubNotificationsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': UsagenotificationRequestSchema['~standard'] },
})

export const getApiRnbPvtArchiveBenefitsCalculatorConfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'items?': GetPromotionsSchema }).describe('Response object.')['~standard'],
  },
})

export const postApiRnbPvtArchiveCalculatorConfigurationIdCalculatorConfigurationHandler =
  defineHandler({
    param: { '~standard': type({ idCalculatorConfiguration: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiRnbPvtArchiveCouponCouponCodeHandler = defineHandler({
  param: { '~standard': type({ couponCode: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'couponCode?': type('string').describe('Coupon code.'),
      'expirationIntervalPerUse?': type('string').describe('Coupon expiration interval per use.'),
      'isArchived?': type('boolean').describe(
        'Defines if the coupon is archived (`true`) or not (`false`).',
      ),
      'lastModifiedUtc?': type('string').describe(
        'Date and time of the last update of the coupon in UTC format.',
      ),
      'maxItemsPerClient?': type('number.integer').describe(
        'Maximum items per client that the coupon can be applied.',
      ),
      'utmCampaign?': type('string').describe('UTM campaign code.'),
      'utmSource?': type('string').describe('UTM source code.'),
    })['~standard'],
  },
})

export const postApiRnbPvtArchiveCouponCouponCodeHandler = defineHandler({
  param: { '~standard': type({ couponCode: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type('string').describe('Coupon code of the archived coupon.')['~standard'],
  },
})

export const getApiRnbPvtArchiveTaxesCalculatorConfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'items?': GetTaxesSchema }).describe('Response object.')['~standard'],
  },
})

export const getApiRnbPvtBenefitsCalculatorconfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'archivedItems?': type(type('string').describe('Archived item.'))
        .array()
        .describe('Archived items.'),
      'disabledItems?': type('unknown[]').describe('Disabled items.'),
      'items?': GetPromotionsSchema,
      'limitConfiguration?': type({
        'activesCount?': type('number.integer').describe('Actives count.'),
        'limit?': type('number.integer').describe('Limit.'),
      }).describe('Limit configuration.'),
      'limitConfigurationMaxPrice?': type({
        'activesCount?': type('number.integer').describe('Actives count.'),
        'limit?': type('number.integer').describe('Limit.'),
      }).describe('Limit configuration max price.'),
    })['~standard'],
  },
})

export const postApiRnbPvtCalculatorconfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
        .describe('Marketplace order identifier. The discount will apply to selected affiliates.'),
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
      'lastModified?': type('string').describe('Date when the Promotion or Tax was last modified.'),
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
          'inclusive?': type('boolean').describe('Defines if the zip code applies the promotion.'),
        }).describe('Zip code that applies the promotion.'),
      )
        .array()
        .describe('Range of the zip code that applies the promotion.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'absoluteShippingDiscountValue?': type('number').describe('Maximum shipping value.'),
      'accumulateWithManualPrice?': type('boolean').describe(
        'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
      ),
      'activateGiftsMultiplier?': type('boolean').describe(
        'If set as `true`, it activates gifts Multiplier.',
      ),
      'activeDaysOfWeek?': type(
        type('string').describe('Day of the week that the promotion will be valid.'),
      )
        .array()
        .describe('Defines which days of the week the promotion will applied.'),
      'affiliates?': type(
        type({
          'id?': type('string').describe('Affiliate ID.'),
          'name?': type('string').describe('Affiliate Name.'),
        }).describe('Object with information of the affiliate.'),
      )
        .array()
        .describe('Marketplace order identifier. The discount will apply to selected affiliates.'),
      'applyToAllShippings?': type('boolean').describe(
        'Promotion will be applied to all kind of shipping.',
      ),
      'areSalesChannelIdsExclusive?': type('boolean').describe(
        'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
      ),
      'beginDateUtc?': type('string').describe('Promotion Begin Date (UTC).'),
      'brands?': type(
        type({
          'id?': type('string').describe('Brand ID.'),
          'name?': type('string').describe('Brand Name.'),
        }).describe('Object with information of the brand.'),
      )
        .array()
        .describe('Object composed by the brands that will activate or deactivate the promotion.'),
      'brandsAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
      ),
      'campaigns?': type('unknown[]').describe('Campaign Audiences that activate this promotion.'),
      'cardIssuers?': 'unknown[]',
      'categories?': type(
        type({
          'id?': type('string').describe('Category ID.'),
          'name?': type('string').describe('Category Name.'),
        }).describe('Object with information of the category.'),
      )
        .array()
        .describe(
          'Object composed by the categories that will activate or deactivate the promotion.',
        ),
      'categoriesAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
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
          'Object composed by the collections that will activate or deactivate the promotion.',
        ),
      'collections1BuyTogether?': type(type('string').describe('Collection ID.'))
        .array()
        .describe(
          'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
        ),
      'collections2BuyTogether?': 'unknown[]',
      'collectionsIsInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
      ),
      'compareListPriceAndPrice?': type('boolean').describe(
        'If the **List Price** and **Price** are the same.',
      ),
      'conditionsIds?': type(type('string').describe('Condition ID.'))
        .array()
        .describe('Array with conditions IDs.'),
      'coupon?': 'unknown[]',
      'cumulative?': type('boolean').describe(
        'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
      ),
      'daysAgoOfPurchases?': type('number.integer').describe(
        'Number of days that are considered to add the purchase history.',
      ),
      'description?': type('string').describe('Promotion internal description.'),
      'disableDeal?': 'boolean',
      'discountType?': type('string').describe(
        'The type of discount that will apply to the promotion.',
      ),
      'enableBuyTogetherPerSku?': type('boolean').describe('Enable **Buy Together** per SKU.'),
      'endDateUtc?': type('string').describe('Promotion End Date (UTC).'),
      'firstBuyIsProfileOptimistic?': type('boolean').describe(
        'Applies the discount even if the user is not logged.',
      ),
      'giftListTypes?': type(type('string').describe('Gift List Type.'))
        .array()
        .describe('Gifts List Type.'),
      'idCalculatorConfiguration?': type('string').describe('Promotion ID.'),
      'idSeller?': type('string').describe('Seller Name.'),
      'idSellerIsInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
      ),
      'idsSalesChannel?': type(type('string').describe('Trade Policy ID.'))
        .array()
        .describe('List of Trade Policies that activate this promotion.'),
      'installment?': 'number.integer',
      'isActive?': type('boolean').describe(
        'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
      ),
      'isArchived?': type('boolean').describe(
        'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
      ),
      'isDifferentListPriceAndPrice?': type('boolean').describe(
        'Applies the promotion only if the list price and price is different.',
      ),
      'isFeatured?': type('boolean').describe(
        "Insert a flag with the promotion name used in the product's window display and page.",
      ),
      'isFirstBuy?': type('boolean').describe("Applies the discount only if it's a first buy."),
      'isMinMaxInstallments?': type('boolean').describe(
        'Set if the promotion will be applied considering a minimum and maximum values for installments.',
      ),
      'isSlaSelected?': type('boolean').describe(
        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
      ),
      'itemMaxPrice?': type('number').describe('Maximum price of the item.'),
      'itemMinPrice?': type('number').describe('Minimum price of the item.'),
      'lastModified?': type('string').describe('When the Promotion was last modified.'),
      'listSku1BuyTogether?': type('unknown[]').describe(
        'SKU first list for the promotion **Buy Together**.',
      ),
      'listSku2BuyTogether?': type('unknown[]').describe(
        'SKU second list for the promotion **Buy Together**.',
      ),
      'marketingTags?': type(type('string').describe('Promotion Marketing tag.'))
        .array()
        .describe('Promotion Marketing tags.'),
      'marketingTagsAreNotInclusive?': type('boolean').describe(
        'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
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
        'Defines how many times the promotion can be used.',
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
      'name?': type('string').describe('Promotion Name.'),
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
        'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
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
          'Object composed by the products that will activate or deactivate the promotion.',
        ),
      'productsAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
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
        .describe('Object composed by the SKUs that will activate or deactivate the promotion.'),
      'skusAreInclusive?': type('boolean').describe(
        'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
      ),
      'skusGift?': type({
        'gifts?': type('number.integer').describe('Array with SKU Gifts IDs.'),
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
        'Maximum chart value to activate the promotion.',
      ),
      'totalValueFloor?': type('number').describe('Minimum chart value to activate the promotion.'),
      'totalValueIncludeAllItems?': 'boolean',
      'totalValueMode?': type('string').describe(
        'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
      ),
      'totalValuePurchase?': type('number').describe(
        'Total value a client must have in past orders to active the promotion.',
      ),
      'type?': type('string').describe(
        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
      ),
      'useNewProgressiveAlgorithm?': type('boolean').describe('Use new progressive algorithm.'),
      'utmCampaign?': type('string').describe('Coupon utmCampaign code.'),
      'utmSource?': type('string').describe('Coupon utmSource code.'),
      'zipCodeRanges?': type('unknown[]').describe(
        'Range of the zip code that applies the promotion.',
      ),
    })['~standard'],
  },
})

export const getApiRnbPvtCalculatorconfigurationIdCalculatorConfigurationHandler = defineHandler({
  param: { '~standard': type({ idCalculatorConfiguration: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiRnbPvtCampaignConfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
          'dateUtc?': type('string').describe('Date of the most recent update in UTC format.'),
          'user?': type('string').describe(
            'Email of the user who updated the campaign audience for the latest time.',
          ),
        }).describe(
          'Object with information about the most recent update of the campaign audience.',
        ),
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
              'Defines if the trade policy IDs are exclusive.',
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
              'Defines if at least one of the sellers must be valid to active the campaign audience.',
            ),
            'idsSalesChannel?': type(type('string').describe('Trade policy ID.'))
              .array()
              .describe('Array with all the trade policies that activate the campaign audience.'),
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
            'listCategory1BuyTogether?': type('unknown[]').describe(
              'Category first list for the promotion **Buy Together**.',
            ),
            'listSku1BuyTogether?': type('unknown[]').describe(
              'SKU first list for the promotion **Buy Together**.',
            ),
            'listSku2BuyTogether?': type('unknown[]').describe(
              'SKU second list for the promotion **Buy Together**.',
            ),
            'marketingTags?': type(type('string').describe('Campaign audience marketing tags.'))
              .array()
              .describe("Array with all the campaign audience's marketing tags."),
            'marketingTagsAreNotInclusive?': type('boolean').describe(
              'Defines if marketing tags are not inclusive.',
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
      }).describe('Object containing information about the campaign audience.'),
    )
      .array()
      .describe('Array of campaign audiences.')['~standard'],
  },
})

export const postApiRnbPvtCampaignConfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
          'enableBuyTogetherPerSku?': type('boolean').describe('Enable **Buy Together** per SKU.'),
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
          'isFirstBuy?': type('boolean').describe("Applies the discount only if it's a first buy."),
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
          'useNewProgressiveAlgorithm?': type('boolean').describe('Use new progressive algorithm.'),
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
    })['~standard'],
  },
  response: {
    '~standard': type({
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
        'dateUtc?': type('string').describe('Date of the most recent update in UTC format.'),
        'user?': type('string').describe(
          'Email of the user who updated the campaign audience for the latest time.',
        ),
      }).describe('Object with information about the most recent update of the campaign audience.'),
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
            'Defines if the trade policy IDs are exclusive.',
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
          'enableBuyTogetherPerSku?': type('boolean').describe('Enable **Buy Together** per SKU.'),
          'featured?': type('boolean').describe(
            'Defines if the target audience is feature (`true`) or not (`false`).',
          ),
          'firstBuyIsProfileOptimistic?': type('boolean').describe(
            'Applies the discount even if the user is not logged.',
          ),
          'giftListTypes?': type(type('string').describe('Gift List Type.'))
            .array()
            .describe('Gifts List Type.'),
          'id?': type('string').describe('Target audience ID.'),
          'idSellerIsInclusive?': type('boolean').describe(
            'Defines if at least one of the sellers must be valid to active the campaign audience.',
          ),
          'idsSalesChannel?': type(type('string').describe('Trade policy ID.'))
            .array()
            .describe('Array with all the trade policies that activate the campaign audience.'),
          'installment?': 'number.integer',
          'isDifferentListPriceAndPrice?': type('boolean').describe(
            'Applies the campaign audience only if the list price and price is different.',
          ),
          'isFirstBuy?': type('boolean').describe("Applies the discount only if it's a first buy."),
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
          'listCategory1BuyTogether?': type('unknown[]').describe(
            'Category first list for the promotion **Buy Together**.',
          ),
          'listSku1BuyTogether?': type('unknown[]').describe(
            'SKU first list for the promotion **Buy Together**.',
          ),
          'listSku2BuyTogether?': type('unknown[]').describe(
            'SKU second list for the promotion **Buy Together**.',
          ),
          'marketingTags?': type(type('string').describe('Campaign audience marketing tags.'))
            .array()
            .describe("Array with all the campaign audience's marketing tags."),
          'marketingTagsAreNotInclusive?': type('boolean').describe(
            'Defines if marketing tags are not inclusive.',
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
          'useNewProgressiveAlgorithm?': type('boolean').describe('Use new progressive algorithm.'),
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
    })['~standard'],
  },
})

export const getApiRnbPvtCampaignConfigurationCampaignIdHandler = defineHandler({
  param: { '~standard': type({ campaignId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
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
        'dateUtc?': type('string').describe('Date of the most recent update in UTC format.'),
        'user?': type('string').describe(
          'Email of the user who updated the campaign audience for the latest time.',
        ),
      }).describe('Object with information about the most recent update of the campaign audience.'),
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
            'Defines if the trade policy IDs are exclusive.',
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
          'enableBuyTogetherPerSku?': type('boolean').describe('Enable **Buy Together** per SKU.'),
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
            'Defines if at least one of the sellers must be valid to active the campaign audience.',
          ),
          'idsSalesChannel?': type(type('string').describe('Trade policy ID.'))
            .array()
            .describe('Array with all the trade policies that activate the campaign audience.'),
          'installment?': 'number.integer',
          'isDifferentListPriceAndPrice?': type('boolean').describe(
            'Applies the campaign audience only if the list price and price is different.',
          ),
          'isFirstBuy?': type('boolean').describe("Applies the discount only if it's a first buy."),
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
          'listCategory1BuyTogether?': type('unknown[]').describe(
            'Category first list for the promotion **Buy Together**.',
          ),
          'listSku1BuyTogether?': type('unknown[]').describe(
            'SKU first list for the promotion **Buy Together**.',
          ),
          'listSku2BuyTogether?': type('unknown[]').describe(
            'SKU second list for the promotion **Buy Together**.',
          ),
          'marketingTags?': type(type('string').describe('Campaign audience marketing tags.'))
            .array()
            .describe("Array with all the campaign audience's marketing tags."),
          'marketingTagsAreNotInclusive?': type('boolean').describe(
            'Defines if marketing tags are not inclusive.',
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
          'useNewProgressiveAlgorithm?': type('boolean').describe('Use new progressive algorithm.'),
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
    })['~standard'],
  },
})

export const getApiRnbPvtCouponHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'couponCode?': type('string').describe('Coupon code.'),
        'expirationIntervalPerUse?': type('string').describe('Coupon expiration interval per use.'),
        'isArchived?': type('boolean').describe(
          'Defines if the coupon is archived (`true`) or not (`false`).',
        ),
        'lastModifiedUtc?': type('string').describe(
          'Date and time of the last update of the coupon in UTC format.',
        ),
        'maxItemsPerClient?': type('number.integer').describe(
          'Maximum items per client that the coupon can be applied.',
        ),
        'utmCampaign?': type('string').describe('UTM campaign code.'),
        'utmSource?': type('string').describe('UTM source code.'),
      }).describe('Object with information about the coupon.'),
    ).array()['~standard'],
  },
})

export const postApiRnbPvtCouponHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'couponCode?': type('string').describe('Coupon code.'),
      'expirationIntervalPerUse?': type('string').describe('Coupon expiration interval per use.'),
      'isArchived?': type('boolean').describe(
        'Defines if the coupon is archived (`true`) or not (`false`).',
      ),
      'lastModifiedUtc?': type('string').describe(
        'Date and time of the last update of the coupon in UTC format.',
      ),
      'maxItemsPerClient?': type('number.integer').describe(
        'Maximum items per client that the coupon can be applied.',
      ),
      'utmCampaign?': type('string').describe('UTM campaign code.'),
      'utmSource?': type('string').describe('UTM source code.'),
    })['~standard'],
  },
})

export const postApiRnbPvtCouponIndexHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      couponCode: type('string').describe('Coupon code.'),
      expirationIntervalPerUse: type('string').describe('Coupon expiration interval per use.'),
      maxItemsPerClient: type('number.integer').describe(
        'Maximum items per client that the coupon can be applied.',
      ),
      'utmCampaign?': type('string').describe('UTM campaign code.'),
      utmSource: type('string').describe('UTM source code.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'couponCode?': type('string').describe('Coupon code.'),
      'expirationIntervalPerUse?': type('string').describe('Coupon expiration interval per use.'),
      'isArchived?': type('boolean').describe(
        'Defines if the coupon is archived (`true`) or not (`false`).',
      ),
      'lastModifiedUtc?': type('string').describe(
        'Date and time of the last update of the coupon in UTC format.',
      ),
      'maxItemsPerClient?': type('number.integer').describe(
        'Maximum items per client that the coupon can be applied.',
      ),
      'utmCampaign?': type('string').describe('UTM campaign code.'),
      'utmSource?': type('string').describe('UTM source code.'),
    })['~standard'],
  },
})

export const getApiRnbPvtCouponUsageCouponCodeHandler = defineHandler({
  param: { '~standard': type({ couponCode: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'couponCode?': type('string').describe('Coupon code.'),
      'hostName?': type('string').describe('Name of the store.'),
      'profileUsages?': type({
        'profileId?': type({
          'orderUsage?': type(
            type({
              'orderId?': type('string').describe('Order ID.'),
              'usageDateUtc?': type('string').describe(
                'Date and time when the coupon was used in the order in UTC format.',
              ),
            }).describe('Object with information about the order that the coupon was used.'),
          )
            .array()
            .describe('Array with all the orders that the coupon was used.'),
        }).describe('Profile ID.'),
      }).describe('Object with information where and when the coupon was used.'),
    })['~standard'],
  },
})

export const getApiRnbPvtCouponCouponCodeHandler = defineHandler({
  param: { '~standard': type({ couponCode: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'couponCode?': type('string').describe('Coupon code.'),
      'expirationIntervalPerUse?': type('string').describe('Coupon expiration interval per use.'),
      'isArchived?': type('boolean').describe(
        'Defines if the coupon is archived (`true`) or not (`false`).',
      ),
      'lastModifiedUtc?': type('string').describe(
        'Date and time of the last update of the coupon in UTC format.',
      ),
      'maxItemsPerClient?': type('number.integer').describe(
        'Maximum items per client that the coupon can be applied.',
      ),
      'utmCampaign?': type('string').describe('UTM campaign code.'),
      'utmSource?': type('string').describe('UTM source code.'),
    })['~standard'],
  },
})

export const postApiRnbPvtCouponsHandler = defineHandler({
  query: {
    '~standard': type({
      quantity: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type({
      couponCode: type('string').describe('Coupon code.'),
      expirationIntervalPerUse: type('string').describe('Coupon expiration interval per use.'),
      maxItemsPerClient: type('number.integer').describe(
        'Defines if the coupon is archived (`true`) or not (`false`).',
      ),
      utmCampaign: type('string').describe('UTM campaign code.'),
      utmSource: type('string').describe('UTM source code.'),
    })['~standard'],
  },
  response: {
    '~standard': type(type('string').describe('Coupon code.'))
      .array()
      .describe('Array with the generated coupon codes.')['~standard'],
  },
})

export const postApiRnbPvtImportCalculatorConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const putApiRnbPvtImportCalculatorConfigurationPromotionIdHandler = defineHandler({
  param: { '~standard': type({ promotionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postApiRnbPvtMultipleCouponsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        couponConfiguration: type({
          couponCode: type('string').describe('Coupon code.'),
          expirationIntervalPerUse: type('string').describe('Coupon expiration interval per use.'),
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
    ).array()['~standard'],
  },
  response: {
    '~standard': type(type('string').describe('Coupon code.'))
      .array()
      .describe('Array with the coupon codes that were created.')['~standard'],
  },
})

export const getApiRnbPvtTaxesCalculatorconfigurationHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'archivedItems?': type(type('string').describe('Archived item.'))
        .array()
        .describe('Archived items.'),
      'disabledItems?': type(type('string').describe('Disabled item.'))
        .array()
        .describe('Disabled items.'),
      'items?': GetTaxesSchema,
      'limitConfiguration?': type({
        'activesCount?': type('number.integer').describe('Actives count.'),
        'limit?': type('number.integer').describe('Limit.'),
      }).describe('Limit configuration.'),
    })['~standard'],
  },
})

export const postApiRnbPvtUnarchiveCalculatorConfigurationIdCalculatorConfigurationHandler =
  defineHandler({
    param: { '~standard': type({ idCalculatorConfiguration: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiRnbPvtUnarchiveCouponCouponCodeHandler = defineHandler({
  param: { '~standard': type({ couponCode: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: { '~standard': type('string').describe('Coupon code.')['~standard'] },
})

export const postPriceSheetHandler = defineHandler({
  query: { '~standard': type({ an: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': type(SavepriceRequestSchema).array().describe('')['~standard'] },
})

export const getPriceSheetAllPagePageSizeHandler = defineHandler({
  param: { '~standard': type({ page: 'string', pageSize: 'string' })['~standard'] },
  query: { '~standard': type({ an: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postPriceSheetContextHandler = defineHandler({
  query: { '~standard': type({ an: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': PricebycontextRequestSchema['~standard'] },
})

export const getPriceSheetSkuIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string' })['~standard'] },
  query: { '~standard': type({ an: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deletePriceSheetSkuIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string' })['~standard'] },
  query: { '~standard': type({ an: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getPriceSheetSkuIdTradePolicyHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string', tradePolicy: 'string' })['~standard'] },
  query: { '~standard': type({ an: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const postPubBundlesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  json: { '~standard': CalculatediscountsandtaxesBundlesRequestSchema['~standard'] },
})
