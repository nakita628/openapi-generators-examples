import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ParamSchema = type({ name: 'string', value: 'string' }).configure({ ref: 'Param' })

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
}).configure({ ref: 'Item' })

export type Item = typeof ItemSchema.infer

export const CalculatediscountsandtaxesBundlesRequestSchema = type({
  isShoppingCart: 'boolean',
  items: type(ItemSchema).array().describe(''),
  origin: 'string',
  params: type(ParamSchema).array().describe(''),
  profileId: 'string',
  salesChannel: 'string',
}).configure({ ref: 'Calculatediscountsandtaxes_Bundles_Request' })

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
  .configure({ ref: 'GetPromotions' })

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
  .configure({ ref: 'GetTaxes' })

export type GetTaxes = typeof GetTaxesSchema.infer

export const PricebycontextRequestSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  itemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellerId: 'string',
  validFrom: 'string',
  validTo: 'string',
}).configure({ ref: 'PricebycontextRequest' })

export type PricebycontextRequest = typeof PricebycontextRequestSchema.infer

export const SavepriceRequestSchema = type({
  itemId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  listPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  sellerId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  validFrom: 'string',
  validTo: 'string',
}).configure({ ref: 'SavepriceRequest' })

export type SavepriceRequest = typeof SavepriceRequestSchema.infer

export const UsagenotificationRequestSchema = type({
  accountId: 'string',
  calculatorIds: type('string[]').describe(''),
  coupon: 'string',
  itemsCount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  orderId: 'string',
  profileId: 'string',
  used: 'boolean',
}).configure({ ref: 'UsagenotificationRequest' })

export type UsagenotificationRequest = typeof UsagenotificationRequestSchema.infer

export const ZipCodeRangeSchema = type({ inclusive: 'boolean' }).configure({ ref: 'ZipCodeRange' })

export type ZipCodeRange = typeof ZipCodeRangeSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
