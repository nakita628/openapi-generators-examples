import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetPromotionsSchema, GetTaxesSchema, UsagenotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/rnb/pub/notifications',
    describeRoute({
      deprecated: false,
      description: 'Usage notification',
      operationId: 'Usagenotification',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br/api/rnb',
          variables: { environment: { default: 'exampleParameterValue' } },
        },
      ],
      summary: 'Usage notification',
      tags: ['Notifications'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', UsagenotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/benefits/calculatorConfiguration',
    describeRoute({
      deprecated: false,
      description: 'Lists all archived promotions.',
      operationId: 'GetArchivedPromotions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  {
                    Campaigns: [],
                    activateGiftsMultiplier: false,
                    areSalesChannelIdsExclusive: false,
                    beginDate: '2021-04-15T03:00:00Z',
                    description: '',
                    endDate: '2021-04-16T02:30:00Z',
                    hasMaxPricePerItem: false,
                    idCalculatorConfiguration: '05558233-b415-4f2e-9822-ebdb3918623b',
                    idsSalesChannel: [],
                    isActive: false,
                    isArchived: true,
                    isTax: false,
                    lastModifiedUtc: '2021-04-30T17:56:29.7157634Z',
                    maxUsage: 0,
                    name: 'Promoção Progressiva',
                    percentualTax: 0,
                    scope: {
                      allCatalog: true,
                      brands: 0,
                      brandsAreInclusive: true,
                      categories: 0,
                      categoriesAreInclusive: true,
                      collections: 0,
                      collectionsAreInclusive: true,
                      products: 0,
                      productsAreInclusive: true,
                      sellers: 0,
                      sellersAreInclusive: true,
                      skus: 0,
                      skusAreInclusive: true,
                    },
                    status: 'inactive',
                    type: 'progressive',
                    utmCampain: '',
                    utmSource: '',
                    utmiCampaign: '',
                  },
                ],
              },
              schema: resolver(
                type({ 'items?': GetPromotionsSchema }).describe('Response object.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Archived Promotions',
      tags: ['Promotions and Taxes'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/calculatorConfiguration/:idCalculatorConfiguration',
    describeRoute({
      description: 'Archives a Promotion or Tax by its ID.',
      operationId: 'ArchivePromotion',
      responses: { '204': { description: 'No Content' } },
      summary: 'Archive Promotion or Tax',
      tags: ['Promotions and Taxes'],
    }),
    validator('param', type({ idCalculatorConfiguration: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    describeRoute({
      description: 'Retrieves a specific archived coupon by its coupon code.',
      operationId: 'Getarchivedbycouponcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                couponCode: 'test',
                expirationIntervalPerUse: '00:00:00',
                isArchived: true,
                lastModifiedUtc: '2021-11-10T14:24:39.3683694Z',
                maxItemsPerClient: 10,
                utmSource: 'coupon3',
              },
              schema: resolver(
                type({
                  'couponCode?': type('string').describe('Coupon code.'),
                  'expirationIntervalPerUse?': type('string').describe(
                    'Coupon expiration interval per use.',
                  ),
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
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get archived coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator('param', type({ couponCode: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/archive/coupon/:couponCode',
    describeRoute({
      description: 'Archives a specifc coupon by its coupon code.',
      operationId: 'Archivebycouponcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 'promo10',
              schema: resolver(type('string').describe('Coupon code of the archived coupon.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator('param', type({ couponCode: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/taxes/calculatorConfiguration',
    describeRoute({
      deprecated: false,
      description: 'Lists all archived taxes.',
      operationId: 'GetArchivedTaxes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  {
                    Campaigns: [],
                    activateGiftsMultiplier: false,
                    areSalesChannelIdsExclusive: false,
                    beginDate: '2022-05-09T03:00:00Z',
                    description: 'My description',
                    endDate: '2022-06-01T02:30:00Z',
                    hasMaxPricePerItem: false,
                    idCalculatorConfiguration: '90f4affc-fea0-424c-a7a7-c69aec7bbdc8',
                    idsSalesChannel: ['1'],
                    isActive: false,
                    isArchived: true,
                    isTax: true,
                    lastModifiedUtc: '2022-05-16T19:43:06.1801742Z',
                    maxUsage: 0,
                    name: 'Test Tax',
                    percentualTax: 10,
                    scope: {
                      allCatalog: false,
                      brands: 1,
                      brandsAreInclusive: true,
                      categories: 1,
                      categoriesAreInclusive: true,
                      collections: 1,
                      collectionsAreInclusive: true,
                      products: 1,
                      productsAreInclusive: true,
                      sellers: 0,
                      sellersAreInclusive: false,
                      skus: 1,
                      skusAreInclusive: true,
                    },
                    status: 'inactive',
                    type: 'tax',
                    utmCampain: '',
                    utmSource: '',
                    utmiCampaign: '',
                  },
                ],
              },
              schema: resolver(type({ 'items?': GetTaxesSchema }).describe('Response object.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Archived Taxes',
      tags: ['Promotions and Taxes'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/benefits/calculatorconfiguration',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves all promotions from an account. \r\n\r\n> 📘 Onboarding guide \r\n>\r\n> Check the new [Promotions onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/promotions-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about the Promotions and is organized by focusing on the developer's journey.\r\n\r\n",
      operationId: 'GetAllBenefits',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                archivedItems: [],
                disabledItems: [],
                items: [
                  {
                    Campaigns: [],
                    activateGiftsMultiplier: false,
                    areSalesChannelIdsExclusive: false,
                    beginDate: '2020-05-01T18:47:15.89Z',
                    conditionsIds: ['372e1868-2c0e-4437-be45-1ef8c9cab735'],
                    description: 'Promotion for Social Seller',
                    hasMaxPricePerItem: false,
                    idCalculatorConfiguration: 'd8a1cd2e-b667-4054-b3ae-b79124c7218e',
                    idsSalesChannel: [],
                    isActive: true,
                    isArchived: false,
                    isTax: false,
                    lastModifiedUtc: '2021-09-17T18:13:16.2896414Z',
                    maxUsage: 0,
                    name: 'Promoção Social Seller',
                    percentualTax: 0,
                    scope: {
                      allCatalog: true,
                      brands: 0,
                      brandsAreInclusive: false,
                      categories: 0,
                      categoriesAreInclusive: false,
                      collections: 0,
                      collectionsAreInclusive: false,
                      products: 0,
                      productsAreInclusive: false,
                      sellers: 0,
                      sellersAreInclusive: false,
                      skus: 0,
                      skusAreInclusive: true,
                    },
                    status: 'active',
                    type: 'regular',
                    utmCampain: 'georgeTest',
                    utmSource: 'georgeSource',
                    utmiCampaign: '',
                  },
                  {
                    Campaigns: [],
                    activateGiftsMultiplier: false,
                    areSalesChannelIdsExclusive: false,
                    beginDate: '2009-12-31T02:00:00Z',
                    description: '',
                    hasMaxPricePerItem: false,
                    idCalculatorConfiguration: '7c946926-7815-4446-9428-83bd577a9135',
                    idsSalesChannel: [],
                    isActive: true,
                    isArchived: false,
                    isTax: false,
                    lastModifiedUtc: '2021-11-12T16:58:30.2553053Z',
                    maxUsage: 0,
                    name: 'Progressive Discount',
                    percentualTax: 0,
                    scope: {
                      allCatalog: true,
                      brands: 0,
                      brandsAreInclusive: true,
                      categories: 0,
                      categoriesAreInclusive: true,
                      collections: 0,
                      collectionsAreInclusive: true,
                      products: 0,
                      productsAreInclusive: true,
                      sellers: 0,
                      sellersAreInclusive: true,
                      skus: 0,
                      skusAreInclusive: true,
                    },
                    status: 'active',
                    type: 'progressive',
                    utmCampain: '',
                    utmSource: '',
                    utmiCampaign: '',
                  },
                ],
                limitConfiguration: { activesCount: 4, limit: 100 },
                limitConfigurationMaxPrice: { activesCount: 0, limit: 10 },
              },
              schema: resolver(
                type({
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
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get All Promotions',
      tags: ['Promotions and Taxes'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/calculatorconfiguration',
    describeRoute({
      deprecated: false,
      description:
        'Creates or updates a specific Promotion by its Promotion ID or a specific Tax by its Tax ID.',
      operationId: 'CreateOrUpdateCalculatorConfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                absoluteShippingDiscountValue: 0,
                accumulateWithManualPrice: false,
                activateGiftsMultiplier: false,
                activeDaysOfWeek: [],
                affiliates: [],
                applyToAllShippings: false,
                areSalesChannelIdsExclusive: false,
                beginDateUtc: '2020-05-01T18:47:15.89Z',
                brands: [],
                brandsAreInclusive: false,
                campaigns: [],
                cardIssuers: [],
                categories: [],
                categoriesAreInclusive: false,
                clusterExpressions: [],
                collections: [],
                collections1BuyTogether: [],
                collections2BuyTogether: [],
                collectionsIsInclusive: false,
                compareListPriceAndPrice: false,
                conditionsIds: ['372e1868-2c0e-4437-be45-1ef8c9cab735'],
                coupon: [],
                cumulative: false,
                daysAgoOfPurchases: 0,
                disableDeal: false,
                discountType: 'percentual',
                enableBuyTogetherPerSku: false,
                firstBuyIsProfileOptimistic: false,
                giftListTypes: [],
                idCalculatorConfiguration: 'd8a1cd2e-b667-4054-b3ae-b79124c7218e',
                idSellerIsInclusive: false,
                idsSalesChannel: [],
                installment: 0,
                isActive: true,
                isArchived: false,
                isDifferentListPriceAndPrice: false,
                isFeatured: false,
                isFirstBuy: false,
                isMinMaxInstallments: false,
                isSlaSelected: false,
                itemMaxPrice: 0,
                itemMinPrice: 0,
                lastModified: '2021-02-23T20:58:38.7963862Z',
                listSku1BuyTogether: [],
                listSku2BuyTogether: [],
                marketingTags: [],
                marketingTagsAreNotInclusive: false,
                maxInstallment: 0,
                maxNumberOfAffectedItems: 0,
                maxNumberOfAffectedItemsGroupKey: 'perCart',
                maxPricesPerItems: [],
                maxUsage: 0,
                maxUsagePerClient: 0,
                maximumUnitPriceDiscount: 0,
                merchants: [],
                minInstallment: 0,
                minimumQuantityBuyTogether: 0,
                multipleUsePerClient: false,
                name: 'Promoção Social Seller',
                newOffset: -3,
                nominalDiscountValue: 0,
                nominalRewardValue: 0,
                nominalShippingDiscountValue: 0,
                nominalTax: 0,
                offset: -3,
                orderStatusRewardValue: 'invoiced',
                origin: 'marketplace',
                paymentsMethods: [
                  { id: '202', name: 'Dinheiro (202)' },
                  { id: '2', name: 'Visa (2)' },
                ],
                paymentsRules: [],
                percentualDiscountValue: 10,
                percentualDiscountValueList: [],
                percentualDiscountValueList1: 0,
                percentualDiscountValueList2: 0,
                percentualRewardValue: 0,
                percentualShippingDiscountValue: 0,
                percentualTax: 0,
                products: [],
                productsAreInclusive: false,
                productsSpecifications: [],
                quantityToAffectBuyTogether: 0,
                rebatePercentualDiscountValue: 0,
                restrictionsBins: [],
                shippingPercentualTax: 0,
                shouldDistributeDiscountAmongMatchedItems: false,
                skus: [],
                skusAreInclusive: true,
                skusGift: { quantitySelectable: 0 },
                slasIds: [],
                stores: [],
                storesAreInclusive: false,
                totalValueCeling: 0,
                totalValueFloor: 0,
                totalValueIncludeAllItems: false,
                totalValueMode: 'IncludeMatchedItems',
                totalValuePurchase: 0,
                type: 'regular',
                useNewProgressiveAlgorithm: false,
                utmCampaign: 'georgeTest',
                utmSource: 'georgeSource',
                zipCodeRanges: [],
              },
              schema: resolver(
                type({
                  'absoluteShippingDiscountValue?':
                    type('number').describe('Maximum shipping value.'),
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
                    .describe(
                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                    ),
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
                    .describe(
                      'Object composed by the brands that will activate or deactivate the promotion.',
                    ),
                  'brandsAreInclusive?': type('boolean').describe(
                    'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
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
                  'enableBuyTogetherPerSku?': type('boolean').describe(
                    'Enable **Buy Together** per SKU.',
                  ),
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
                  'isFirstBuy?': type('boolean').describe(
                    "Applies the discount only if it's a first buy.",
                  ),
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
                  'maxInstallment?': type('number.integer').describe(
                    'Maximum value for installment.',
                  ),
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
                  'minInstallment?': type('number.integer').describe(
                    'Minimum value for installment.',
                  ),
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
                  'nominalRewardValue?': type('number').describe(
                    'Nominal value for rewards program.',
                  ),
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
                  'percentualDiscountValueList?': type(
                    type('number').describe('Percentual discount value.'),
                  )
                    .array()
                    .describe('Percentual discount value list.'),
                  'percentualDiscountValueList1?': type('number').describe(
                    'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                  ),
                  'percentualDiscountValueList2?': type('number').describe(
                    'Equivalent to `percentualDiscountValueList1`.',
                  ),
                  'percentualRewardValue?': type('number').describe(
                    'Percentage value for rewards program.',
                  ),
                  'percentualShippingDiscountValue?': type('number').describe(
                    'Percentage discount to be applied for shipping value.',
                  ),
                  'percentualTax?': type('number').describe(
                    'Percentual Tax over purchase total value.',
                  ),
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
                    .describe(
                      'Object composed by the SKUs that will activate or deactivate the promotion.',
                    ),
                  'skusAreInclusive?': type('boolean').describe(
                    'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                  ),
                  'skusGift?': type({
                    'gifts?': type('number.integer').describe('Array with SKU Gifts IDs.'),
                    'quantitySelectable?':
                      type('number.integer').describe('Quantity of SKU Gifts.'),
                  }).describe(
                    'SKU Gift Object. Total discount on the product value set as a gift.',
                  ),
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
                  'totalValueFloor?': type('number').describe(
                    'Minimum chart value to activate the promotion.',
                  ),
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
                  'useNewProgressiveAlgorithm?': type('boolean').describe(
                    'Use new progressive algorithm.',
                  ),
                  'utmCampaign?': type('string').describe('Coupon utmCampaign code.'),
                  'utmSource?': type('string').describe('Coupon utmSource code.'),
                  'zipCodeRanges?': type('unknown[]').describe(
                    'Range of the zip code that applies the promotion.',
                  ),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create or Update Promotion or Tax',
      tags: ['Promotions and Taxes'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Retrieves a specific promotion by its Promotion ID or a specific tax by its Tax ID.',
      operationId: 'GetCalculatorConfigurationById',
      responses: {
        '200': {
          content: {
            Promotion: {
              example: {
                absoluteShippingDiscountValue: 0,
                accumulateWithManualPrice: false,
                activateGiftsMultiplier: false,
                activeDaysOfWeek: [],
                affiliates: [],
                applyToAllShippings: false,
                areSalesChannelIdsExclusive: false,
                beginDateUtc: '2020-05-01T18:47:15.89Z',
                brands: [],
                brandsAreInclusive: false,
                campaigns: [],
                cardIssuers: [],
                categories: [],
                categoriesAreInclusive: false,
                clusterExpressions: [],
                collections: [],
                collections1BuyTogether: [],
                collections2BuyTogether: [],
                collectionsIsInclusive: false,
                compareListPriceAndPrice: false,
                conditionsIds: ['372e1868-2c0e-4437-be45-1ef8c9cab735'],
                coupon: [],
                cumulative: false,
                daysAgoOfPurchases: 0,
                disableDeal: false,
                discountType: 'percentual',
                enableBuyTogetherPerSku: false,
                firstBuyIsProfileOptimistic: false,
                giftListTypes: [],
                idCalculatorConfiguration: 'd8a1cd2e-b667-4054-b3ae-b79124c7218e',
                idSellerIsInclusive: false,
                idsSalesChannel: [],
                installment: 0,
                isActive: true,
                isArchived: false,
                isDifferentListPriceAndPrice: false,
                isFeatured: false,
                isFirstBuy: false,
                isMinMaxInstallments: false,
                isSlaSelected: false,
                itemMaxPrice: 0,
                itemMinPrice: 0,
                lastModified: '2021-02-23T20:58:38.7963862Z',
                listSku1BuyTogether: [],
                listSku2BuyTogether: [],
                marketingTags: [],
                marketingTagsAreNotInclusive: false,
                maxInstallment: 0,
                maxNumberOfAffectedItems: 0,
                maxNumberOfAffectedItemsGroupKey: 'perCart',
                maxPricesPerItems: [],
                maxUsage: 0,
                maxUsagePerClient: 0,
                maximumUnitPriceDiscount: 0,
                merchants: [],
                minInstallment: 0,
                minimumQuantityBuyTogether: 0,
                multipleUsePerClient: false,
                name: 'Promoção Social Seller',
                newOffset: -3,
                nominalDiscountValue: 0,
                nominalRewardValue: 0,
                nominalShippingDiscountValue: 0,
                nominalTax: 0,
                offset: -3,
                orderStatusRewardValue: 'invoiced',
                origin: 'marketplace',
                paymentsMethods: [
                  { id: '202', name: 'Dinheiro (202)' },
                  { id: '2', name: 'Visa (2)' },
                ],
                paymentsRules: [],
                percentualDiscountValue: 10,
                percentualDiscountValueList: [],
                percentualDiscountValueList1: 0,
                percentualDiscountValueList2: 0,
                percentualRewardValue: 0,
                percentualShippingDiscountValue: 0,
                percentualTax: 0,
                products: [],
                productsAreInclusive: false,
                productsSpecifications: [],
                quantityToAffectBuyTogether: 0,
                rebatePercentualDiscountValue: 0,
                restrictionsBins: [],
                shippingPercentualTax: 0,
                shouldDistributeDiscountAmongMatchedItems: false,
                skus: [],
                skusAreInclusive: true,
                skusGift: { quantitySelectable: 0 },
                slasIds: [],
                stores: [],
                storesAreInclusive: false,
                totalValueCeling: 0,
                totalValueFloor: 0,
                totalValueIncludeAllItems: false,
                totalValueMode: 'IncludeMatchedItems',
                totalValuePurchase: 0,
                type: 'regular',
                useNewProgressiveAlgorithm: false,
                utmCampaign: 'georgeTest',
                utmSource: 'georgeSource',
                zipCodeRanges: [],
              },
              schema: resolver(
                type({
                  'absoluteShippingDiscountValue?': type('number').describe(
                    'Maximum value for the shipping.',
                  ),
                  'accumulateWithManualPrice?': type('boolean').describe(
                    'Allows the promotion to apply to products whose prices have been manually added by a call center operator.',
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
                    .describe(
                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                    ),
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
                    .describe(
                      'Object composed by the brands that will activate or deactivate the promotion.',
                    ),
                  'brandsAreInclusive?': type('boolean').describe(
                    'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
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
                      'Array composed by the collections that will be activated or deactivated the promotion.',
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
                  'enableBuyTogetherPerSku?': type('boolean').describe(
                    'Enable **Buy Together** per SKU.',
                  ),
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
                    'If set to `true`, this promotion will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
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
                  'isFirstBuy?': type('boolean').describe(
                    "Applies the discount only if it's a first buy.",
                  ),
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
                  'maxInstallment?': type('number.integer').describe(
                    'Maximum value for installment.',
                  ),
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
                  'minInstallment?': type('number.integer').describe(
                    'Minimum value for installment.',
                  ),
                  'minimumQuantityBuyTogether?': type('number.integer').describe(
                    'Minimum quantity for **Buy Together** promotion.',
                  ),
                  'multipleSkusCause?': type({
                    '[string]': type('string').describe('SKU ID.'),
                  }).describe(
                    'Object composed by a list of SKUs on a Multiple Effects promotion. Structure: `"{SkuId}": {PercentageDiscount}`. There is a limit of 400 SKUs for this type of promotion.',
                  ),
                  'multipleUsePerClient?': type('boolean').describe(
                    'Defines if the promotion can be used multiple times per client.',
                  ),
                  'name?': type('string').describe('Promotion Name.'),
                  'newOffset?': type('number').describe('New time offset from UTC in seconds.'),
                  'nominalDiscountValue?': type('number').describe(
                    'Exact discount to be applied for the total purchase value.',
                  ),
                  'nominalRewardValue?': type('number').describe(
                    'Nominal value for rewards program.',
                  ),
                  'nominalShippingDiscountValue?': type('number').describe(
                    'Exact discount to be applied for the shipping value.',
                  ),
                  'nominalTax?': type('number').describe('Nominal Tax.'),
                  'offset?': type('number.integer').describe('Time offset from UTC in seconds.'),
                  'orderStatusRewardValue?': type('string').describe('Order status reward value.'),
                  'origin?': type('string').describe(
                    'Origin of the promotion, `marketplace` or `Fulfillment`. Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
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
                  'percentualDiscountValueList?': type(
                    type('number').describe('Percentual discount value.'),
                  )
                    .array()
                    .describe('Percentual discount value list.'),
                  'percentualDiscountValueList1?': type('number').describe(
                    'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                  ),
                  'percentualDiscountValueList2?': type('number').describe(
                    'Equivalent to `percentualDiscountValueList1`.',
                  ),
                  'percentualRewardValue?': type('number').describe(
                    'Percentage value for rewards program.',
                  ),
                  'percentualShippingDiscountValue?': type('number').describe(
                    'Percentage discount to be applied for shipping value.',
                  ),
                  'percentualTax?': type('number').describe(
                    'Percentual Tax over purchase total value.',
                  ),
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
                    .describe(
                      'Object composed by the SKUs that will activate or deactivate the promotion.',
                    ),
                  'skusAreInclusive?': type('boolean').describe(
                    'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                  ),
                  'skusGift?': type({
                    'gifts?': type('number.integer').describe('Array with SKU Gifts IDs.'),
                    'quantitySelectable?':
                      type('number.integer').describe('Quantity of SKU Gifts.'),
                  }).describe(
                    'SKU Gift Object. Total discount on the product value set as a gift.',
                  ),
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
                  'totalValueFloor?': type('number').describe(
                    'Minimum chart value to activate the promotion.',
                  ),
                  'totalValueIncludeAllItems?': 'boolean',
                  'totalValueMode?': type('string').describe(
                    'If products that already are receiving a promotion, will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                  ),
                  'totalValuePurchase?': type('number').describe(
                    'Total value a client must have in past orders to active the promotion.',
                  ),
                  'type?': type('string').describe(
                    'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                  ),
                  'useNewProgressiveAlgorithm?': type('boolean').describe(
                    'Use new progressive algorithm.',
                  ),
                  'utmCampaign?': type('string').describe('Coupon utmCampaign code.'),
                  'utmSource?': type('string').describe('Coupon utmSource code.'),
                  'zipCodeRanges?': type(
                    type({
                      'inclusive?': type('boolean').describe(
                        'Defines if the zip code range is included in the promotion.',
                      ),
                      'zipCodeFrom?': type('string').describe('Initial Zip Code.'),
                      'zipCodeTo?': type('string').describe('Final Zip Code.'),
                    }),
                  )
                    .array()
                    .describe('Range of the zip code that applies the promotion.'),
                }),
              ),
            },
            Tax: {
              example: {
                absoluteShippingDiscountValue: 0,
                activateGiftsMultiplier: false,
                activeDaysOfWeek: [],
                affiliates: [],
                applyToAllShippings: false,
                areSalesChannelIdsExclusive: false,
                beginDateUtc: '2022-05-09T03:00:00Z',
                brands: [{ id: '2000000', name: 'VALDIE&CO (2000000)' }],
                brandsAreInclusive: true,
                campaigns: [],
                cardIssuers: [],
                categories: [{ id: '2', name: 'Computers (2)' }],
                categoriesAreInclusive: true,
                clusterExpressions: [],
                collections: [{ id: '137', name: 'Best Sellers (137)' }],
                collections1BuyTogether: [],
                collections2BuyTogether: [],
                collectionsIsInclusive: true,
                compareListPriceAndPrice: false,
                coupon: [],
                cumulative: false,
                daysAgoOfPurchases: 0,
                description: 'Tax applied by the government',
                disableDeal: false,
                enableBuyTogetherPerSku: false,
                endDateUtc: '2022-06-01T02:30:00Z',
                firstBuyIsProfileOptimistic: false,
                giftListTypes: [],
                idCalculatorConfiguration: '90f4affc-fea0-424c-a7a7-c69aec7bbdc8',
                idSellerIsInclusive: false,
                idsSalesChannel: [],
                installment: 0,
                isActive: true,
                isArchived: false,
                isDifferentListPriceAndPrice: false,
                isFeatured: false,
                isFirstBuy: false,
                isMinMaxInstallments: false,
                isSlaSelected: false,
                itemMaxPrice: 0,
                itemMinPrice: 0,
                lastModified: '2022-05-12T20:09:03.6623908Z',
                listSku1BuyTogether: [],
                listSku2BuyTogether: [],
                marketingTags: ['hello-world'],
                marketingTagsAreNotInclusive: false,
                maxInstallment: 0,
                maxNumberOfAffectedItems: 0,
                maxNumberOfAffectedItemsGroupKey: 'perCart',
                maxPricesPerItems: [],
                maxUsage: 0,
                maxUsagePerClient: 0,
                maximumUnitPriceDiscount: 0,
                merchants: [],
                minInstallment: 0,
                minimumQuantityBuyTogether: 0,
                multipleUsePerClient: false,
                name: 'Government Tax',
                newOffset: 0,
                nominalDiscountValue: 0,
                nominalRewardValue: 0,
                nominalShippingDiscountValue: 0,
                nominalTax: 0,
                offset: 0,
                orderStatusRewardValue: 'invoiced',
                origin: 'Fulfillment',
                paymentsMethods: [{ id: '45', name: 'Venda Direta Credito (45)' }],
                paymentsRules: [],
                percentualDiscountValue: 0,
                percentualDiscountValueList: [],
                percentualDiscountValueList1: 0,
                percentualDiscountValueList2: 0,
                percentualRewardValue: 0,
                percentualShippingDiscountValue: 0,
                percentualTax: 10,
                products: [
                  { id: '1', name: 'Seaweed Strengthening Masks - Pre Order! (Produto 1)' },
                ],
                productsAreInclusive: true,
                productsSpecifications: [],
                quantityToAffectBuyTogether: 0,
                rebatePercentualDiscountValue: 0,
                restrictionsBins: [],
                shippingPercentualTax: 0,
                shouldDistributeDiscountAmongMatchedItems: false,
                skus: [{ id: '1', name: '50 ml (SKU 1)' }],
                skusAreInclusive: true,
                skusGift: { quantitySelectable: 0 },
                slasIds: [],
                stores: [],
                storesAreInclusive: false,
                totalValueCeling: 0,
                totalValueFloor: 0,
                totalValueIncludeAllItems: false,
                totalValueMode: 'IncludeMatchedItems',
                totalValuePurchase: 123,
                type: 'tax',
                useNewProgressiveAlgorithm: false,
                zipCodeRanges: [],
              },
              schema: resolver(
                type({
                  'absoluteShippingDiscountValue?': type('number').describe(
                    'Maximum value for the shipping.',
                  ),
                  'activateGiftsMultiplier?': type('boolean').describe(
                    'If set as `true`, it activates gifts Multiplier.',
                  ),
                  'activeDaysOfWeek?': type(
                    type('string').describe('Day of the week that the Tax will be valid.'),
                  )
                    .array()
                    .describe('Defines days of the week in which the Tax will applied.'),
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
                    'Tax will be applied to all kind of shipping.',
                  ),
                  'areSalesChannelIdsExclusive?': type('boolean').describe(
                    'If set to `false`, this Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Tax not to be applied.',
                  ),
                  'beginDateUtc?': type('string').describe('Tax Begin Date (UTC).'),
                  'brands?': type(
                    type({
                      'id?': type('string').describe('Brand ID.'),
                      'name?': type('string').describe('Brand Name.'),
                    }).describe('Object with information of the brand.'),
                  )
                    .array()
                    .describe(
                      'Object composed by the brands that will activate or deactivate the Tax.',
                    ),
                  'brandsAreInclusive?': type('boolean').describe(
                    'If set to `true`, this Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Tax not to be applied.',
                  ),
                  'campaigns?': type(type('string').describe('Campaign Audience.'))
                    .array()
                    .describe('Campaign Audiences that activate this Tax.'),
                  'cardIssuers?': 'unknown[]',
                  'categories?': type(
                    type({
                      'id?': type('string').describe('Category ID.'),
                      'name?': type('string').describe('Category Name.'),
                    }).describe('Object with information of the category.'),
                  )
                    .array()
                    .describe(
                      'Object composed by the categories that will activate or deactivate the Tax.',
                    ),
                  'categoriesAreInclusive?': type('boolean').describe(
                    'If set to `true`, this Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Tax not to be applied.',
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
                      'Array composed by the collections that will be activated or deactivated the Tax.',
                    ),
                  'collections1BuyTogether?': type(type('string').describe('Collection ID.'))
                    .array()
                    .describe(
                      'Collections that will generate the Tax, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                    ),
                  'collections2BuyTogether?': 'unknown[]',
                  'collectionsIsInclusive?': type('boolean').describe(
                    'If set to `true`, this Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Tax not be applied.',
                  ),
                  'compareListPriceAndPrice?': type('boolean').describe(
                    'If the **List Price** and **Price** are the same.',
                  ),
                  'coupon?': 'unknown[]',
                  'cumulative?': type('boolean').describe(
                    'Defines if a Tax can accumulate with another one. (`true`) or not (`false`).',
                  ),
                  'daysAgoOfPurchases?': type('number.integer').describe(
                    'Number of days that are considered to add the purchase history.',
                  ),
                  'description?': type('string').describe('Tax internal description.'),
                  'disableDeal?': 'boolean',
                  'enableBuyTogetherPerSku?': type('boolean').describe(
                    'Enable **Buy Together** per SKU.',
                  ),
                  'endDateUtc?': type('string').describe('Tax End Date (UTC).'),
                  'firstBuyIsProfileOptimistic?': type('boolean').describe(
                    'Applies the Tax even if the user is not logged.',
                  ),
                  'giftListTypes?': type(type('string').describe('Gift List Type.'))
                    .array()
                    .describe('Gifts List Type.'),
                  'idCalculatorConfiguration?': type('string').describe('Tax ID.'),
                  'idSeller?': type('string').describe('Seller Name.'),
                  'idSellerIsInclusive?': type('boolean').describe(
                    'If set to `true`, this Tax will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this Tax not to be applied.',
                  ),
                  'idsSalesChannel?': type(type('string').describe('Trade Policy ID.'))
                    .array()
                    .describe('List of Trade Policies that activate this Tax.'),
                  'installment?': 'number.integer',
                  'isActive?': type('boolean').describe(
                    'If set as `true` the Tax is activated. If set as `false` the Tax is deactivated.',
                  ),
                  'isArchived?': type('boolean').describe(
                    'If set as `true` the Tax is archived. If set as `false` the Tax is not archived.',
                  ),
                  'isDifferentListPriceAndPrice?': type('boolean').describe(
                    'Applies the Tax only if the list price and price is different.',
                  ),
                  'isFeatured?': type('boolean').describe(
                    "Insert a flag with the Tax name used in the product's window display and page.",
                  ),
                  'isFirstBuy?': type('boolean').describe(
                    "Applies the Tax only if it's a first buy.",
                  ),
                  'isMinMaxInstallments?': type('boolean').describe(
                    'Set if the Tax will be applied considering a minimum and maximum values for installments.',
                  ),
                  'isSlaSelected?': type('boolean').describe(
                    'Applies the Tax only when one of the defined shipping method is selected by the customer.',
                  ),
                  'itemMaxPrice?': type('number').describe('Maximum price of the item.'),
                  'itemMinPrice?': type('number').describe('Minimum price of the item.'),
                  'lastModified?': type('string').describe('When the Tax was last modified.'),
                  'listSku1BuyTogether?': type(type('number.integer').describe('SKU ID.'))
                    .array()
                    .describe('SKU first list for the promotion **Buy Together**.'),
                  'listSku2BuyTogether?': type(type('number.integer').describe('SKU ID.'))
                    .array()
                    .describe('SKU second list for the promotion **Buy Together**.'),
                  'marketingTags?': type(type('string').describe('Promotion Marketing tag.'))
                    .array()
                    .describe('Tax Marketing tags.'),
                  'marketingTagsAreNotInclusive?': type('boolean').describe(
                    'If set to `false`, this Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Tax not to be applied.',
                  ),
                  'maxInstallment?': type('number.integer').describe(
                    'Maximum value for installment.',
                  ),
                  'maxNumberOfAffectedItems?': type('number.integer').describe(
                    'The maximum number of affected items for a promotion.',
                  ),
                  'maxNumberOfAffectedItemsGroupKey?': type('string').describe(
                    'The maximum number of affected items by group key for a promotion.',
                  ),
                  'maxPricesPerItems?': 'unknown[]',
                  'maxUsage?': type('number.integer').describe(
                    'Defines how many times the Tax can be applied.',
                  ),
                  'maxUsagePerClient?': type('number.integer').describe(
                    'Defines the maximum amount of times the Tax can be applied per client.',
                  ),
                  'maximumUnitPriceDiscount?': type('number').describe(
                    'The maximum price for each item of the purchase will be the price set up.',
                  ),
                  'merchants?': 'unknown[]',
                  'minInstallment?': type('number.integer').describe(
                    'Minimum value for installment.',
                  ),
                  'minimumQuantityBuyTogether?': type('number.integer').describe(
                    'Minimum quantity for **Buy Together** promotion.',
                  ),
                  'multipleUsePerClient?': type('boolean').describe(
                    'Defines if the Tax can be applied multiple times per client.',
                  ),
                  'name?': type('string').describe('Tax Name.'),
                  'newOffset?': type('number').describe('New time offset from UTC in seconds.'),
                  'nominalDiscountValue?': type('number').describe(
                    'Exact discount to be applied for the total purchase value.',
                  ),
                  'nominalRewardValue?': type('number').describe(
                    'Nominal value for rewards program.',
                  ),
                  'nominalShippingDiscountValue?': type('number').describe(
                    'Exact discount to be applied for the shipping value.',
                  ),
                  'nominalTax?': type('number').describe('Nominal Tax.'),
                  'offset?': type('number.integer').describe('Time offset from UTC in seconds.'),
                  'orderStatusRewardValue?': type('string').describe('Order status reward value.'),
                  'origin?': type('string').describe(
                    'Origin of the Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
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
                  'percentualDiscountValueList?': type(
                    type('number').describe('Percentual discount value.'),
                  )
                    .array()
                    .describe('Percentual discount value list.'),
                  'percentualDiscountValueList1?': type('number').describe(
                    'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                  ),
                  'percentualDiscountValueList2?': type('number').describe(
                    'Equivalent to `percentualDiscountValueList1`.',
                  ),
                  'percentualRewardValue?': type('number').describe(
                    'Percentage value for rewards program.',
                  ),
                  'percentualShippingDiscountValue?': type('number').describe(
                    'Percentage discount to be applied for shipping value.',
                  ),
                  'percentualTax?': type('number').describe(
                    'Percentual Tax over purchase total value.',
                  ),
                  'products?': type(
                    type({
                      'id?': type('string').describe('Product ID.'),
                      'name?': type('string').describe('Product Name.'),
                    }).describe('Object with information of the product.'),
                  )
                    .array()
                    .describe(
                      'Array composed by the products that will activate or deactivate the Tax.',
                    ),
                  'productsAreInclusive?': type('boolean').describe(
                    'If set to `true`, this Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Tax not to be applied.',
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
                    .describe("The Tax will be applied if the card's BIN is given."),
                  'shippingPercentualTax?': type('number').describe(
                    'Shipping Percentual Tax over purchase total value.',
                  ),
                  'shouldDistributeDiscountAmongMatchedItems?': type('boolean').describe(
                    'Should distribute the Tax among matched items.',
                  ),
                  'skus?': type(
                    type({
                      'id?': type('string').describe('SKU ID.'),
                      'name?': type('string').describe('SKU Name.'),
                    }).describe('Object with information of the SKU.'),
                  )
                    .array()
                    .describe(
                      'Array composed by the SKUs that will activate or deactivate the Tax.',
                    ),
                  'skusAreInclusive?': type('boolean').describe(
                    'If set to `true`, this Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Tax not to be applied.',
                  ),
                  'skusGift?': type({
                    'gifts?': type('number.integer').describe('Array with SKU Gifts IDs.'),
                    'quantitySelectable?':
                      type('number.integer').describe('Quantity of SKU Gifts.'),
                  }).describe(
                    'SKU Gift Object. Total discount on the product value set as a gift.',
                  ),
                  'slasIds?': type(type('string').describe('Shipping method.'))
                    .array()
                    .describe(
                      'The Tax will be applied if the shipping method is the same as the one given.',
                    ),
                  'stores?': 'unknown[]',
                  'storesAreInclusive?': 'boolean',
                  'totalValueCeling?': type('number').describe(
                    'Maximum chart value to activate the Tax.',
                  ),
                  'totalValueFloor?': type('number').describe(
                    'Minimum chart value to activate the Tax.',
                  ),
                  'totalValueIncludeAllItems?': 'boolean',
                  'totalValueMode?': type('string').describe(
                    "If products that are already receiving a Tax will be considered on the cart's total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.",
                  ),
                  'totalValuePurchase?': type('number').describe(
                    'Total value a client must have in past orders to activate the Tax.',
                  ),
                  'type?': type('string').describe(
                    'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                  ),
                  'useNewProgressiveAlgorithm?': type('boolean').describe(
                    'Use new progressive algorithm.',
                  ),
                  'zipCodeRanges?': type(
                    type({
                      'inclusive?': type('boolean').describe(
                        'Defines if the zip code range is included in the Tax.',
                      ),
                      'zipCodeFrom?': type('string').describe('Initial Zip Code.'),
                      'zipCodeTo?': type('string').describe('Final Zip Code.'),
                    }),
                  )
                    .array()
                    .describe('Range of the zip code that activate the Tax.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Promotion or Tax by ID',
      tags: ['Promotions and Taxes'],
    }),
    validator('param', type({ idCalculatorConfiguration: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/campaignConfiguration',
    describeRoute({
      description:
        'Retrieves a list of all campaign audiences and their respective configurations.',
      operationId: 'Getcampaignaudiences',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  beginDateUtc: '2020-05-01T21:30:00Z',
                  endDateUtc: '2020-05-02T01:30:00Z',
                  id: 'dd270d06-1ed1-47fc-b04e-a2431121b5a4',
                  isActive: true,
                  isAndOperator: false,
                  isArchived: false,
                  lastModified: { dateUtc: '2020-05-01T21:22:01.807398Z', user: 'email@email.com' },
                  name: 'Interna',
                  targetConfigurations: [
                    {
                      affiliates: [],
                      areSalesChannelIdsExclusive: false,
                      brands: [],
                      brandsAreInclusive: true,
                      campaigns: [],
                      cardIssuers: [],
                      categories: [],
                      categoriesAreInclusive: true,
                      clusterExpressions: [],
                      clusterOperator: 'all',
                      collections: [],
                      collections1BuyTogether: [],
                      collections2BuyTogether: [],
                      collectionsIsInclusive: true,
                      compareListPriceAndPrice: false,
                      coupon: [],
                      daysAgoOfPurchases: 0,
                      enableBuyTogetherPerSku: false,
                      featured: false,
                      firstBuyIsProfileOptimistic: false,
                      giftListTypes: [],
                      id: '77ae1e4c-a216-4b15-a4a3-ae64ec298988',
                      idSellerIsInclusive: false,
                      idsSalesChannel: [],
                      installment: 0,
                      isDifferentListPriceAndPrice: false,
                      isFirstBuy: false,
                      isMinMaxInstallments: false,
                      isSlaSelected: false,
                      itemMaxPrice: 0,
                      itemMinPrice: 0,
                      listBrand1BuyTogether: [],
                      listCategory1BuyTogether: [],
                      listSku1BuyTogether: [],
                      listSku2BuyTogether: [],
                      marketingTags: ['MKT1'],
                      marketingTagsAreNotInclusive: false,
                      maxInstallment: 0,
                      maxUsage: 0,
                      maxUsagePerClient: 0,
                      merchants: [],
                      minInstallment: 0,
                      minimumQuantityBuyTogether: 1,
                      multipleUsePerClient: false,
                      name: 'Social Sellers',
                      origin: 'Marketplace',
                      paymentsMethods: [],
                      paymentsRules: [],
                      percentualDiscountValueList: [],
                      products: [],
                      productsAreInclusive: false,
                      productsSpecifications: [],
                      quantityToAffectBuyTogether: 0,
                      restrictionsBins: [],
                      shouldDistributeDiscountAmongMatchedItems: false,
                      skus: [],
                      skusAreInclusive: true,
                      slasIds: [],
                      stores: [],
                      storesAreInclusive: false,
                      totalValueCeling: 0,
                      totalValueFloor: 0,
                      totalValueIncludeAllItems: false,
                      totalValueMode: 'IncludeMatchedItems',
                      totalValuePurchase: 0,
                      useNewProgressiveAlgorithm: false,
                      zipCodeRanges: [{ inclusive: true }],
                    },
                  ],
                },
              ],
              schema: resolver(
                type(
                  type({
                    'beginDateUtc?': type('string').describe(
                      'Start date of the campaign audience in UTC format.',
                    ),
                    'endDateUtc?': type('string').describe(
                      'End date of the campaign audience in UTC format.',
                    ),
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
                      'dateUtc?': type('string').describe(
                        'Date of the most recent update in UTC format.',
                      ),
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
                          .describe(
                            'Array with all the trade policies that activate the campaign audience.',
                          ),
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
                        'marketingTags?': type(
                          type('string').describe('Campaign audience marketing tags.'),
                        )
                          .array()
                          .describe("Array with all the campaign audience's marketing tags."),
                        'marketingTagsAreNotInclusive?': type('boolean').describe(
                          'Defines if marketing tags are not inclusive.',
                        ),
                        'maxInstallment?': type('number.integer').describe(
                          'Maximum value for installment.',
                        ),
                        'maxUsage?': type('number.integer').describe(
                          'Defines how many times the campaign audience can be used.',
                        ),
                        'maxUsagePerClient?': type('number.integer').describe(
                          'Defines if the campaign audience can be used multiple times per client.',
                        ),
                        'merchants?': 'unknown[]',
                        'minInstallment?': type('number.integer').describe(
                          'Minimum value for installment.',
                        ),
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
                  .describe('Array of campaign audiences.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all campaign audiences',
      tags: ['Campaign Audiences'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/campaignConfiguration',
    describeRoute({
      description: 'Creates a new campaign audience.',
      operationId: 'Setcampaignconfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                beginDateUtc: '2020-05-01T21:30:00Z',
                endDateUtc: '2020-05-02T01:30:00Z',
                id: 'dd270d06-1ed1-47fc-b04e-a2431121b5a4',
                isActive: true,
                isAndOperator: false,
                isArchived: false,
                lastModified: { dateUtc: '2020-05-01T21:22:01.807398Z', user: 'email@email.com' },
                name: 'Interna',
                targetConfigurations: [
                  {
                    affiliates: [],
                    areSalesChannelIdsExclusive: false,
                    brands: [],
                    brandsAreInclusive: true,
                    campaigns: [],
                    cardIssuers: [],
                    categories: [],
                    categoriesAreInclusive: true,
                    clusterExpressions: [],
                    collections: [],
                    collections1BuyTogether: [],
                    collections2BuyTogether: [],
                    collectionsIsInclusive: true,
                    compareListPriceAndPrice: false,
                    coupon: [],
                    daysAgoOfPurchases: 0,
                    enableBuyTogetherPerSku: false,
                    featured: false,
                    firstBuyIsProfileOptimistic: false,
                    giftListTypes: [],
                    id: '77ae1e4c-a216-4b15-a4a3-ae64ec298988',
                    idSellerIsInclusive: false,
                    idsSalesChannel: [],
                    installment: 0,
                    isDifferentListPriceAndPrice: false,
                    isFirstBuy: false,
                    isMinMaxInstallments: false,
                    isSlaSelected: false,
                    itemMaxPrice: 0,
                    itemMinPrice: 0,
                    listBrand1BuyTogether: [],
                    listCategory1BuyTogether: [],
                    listSku1BuyTogether: [],
                    listSku2BuyTogether: [],
                    marketingTags: ['MKT1'],
                    marketingTagsAreNotInclusive: false,
                    maxInstallment: 0,
                    maxUsage: 0,
                    maxUsagePerClient: 0,
                    merchants: [],
                    minInstallment: 0,
                    minimumQuantityBuyTogether: 1,
                    multipleUsePerClient: false,
                    name: 'Social Sellers',
                    origin: 'Marketplace',
                    paymentsMethods: [],
                    paymentsRules: [],
                    percentualDiscountValueList: [],
                    products: [],
                    productsAreInclusive: false,
                    productsSpecifications: [],
                    quantityToAffectBuyTogether: 0,
                    restrictionsBins: [],
                    shouldDistributeDiscountAmongMatchedItems: false,
                    skus: [],
                    skusAreInclusive: true,
                    slasIds: [],
                    stores: [],
                    storesAreInclusive: false,
                    totalValueCeling: 0,
                    totalValueFloor: 0,
                    totalValueIncludeAllItems: false,
                    totalValueMode: 'IncludeMatchedItems',
                    totalValuePurchase: 0,
                    useNewProgressiveAlgorithm: false,
                    zipCodeRanges: [{ inclusive: true }],
                  },
                ],
              },
              schema: resolver(
                type({
                  'beginDateUtc?': type('string').describe(
                    'Start date of the campaign audience in UTC format.',
                  ),
                  'endDateUtc?': type('string').describe(
                    'End date of the campaign audience in UTC format.',
                  ),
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
                    'dateUtc?': type('string').describe(
                      'Date of the most recent update in UTC format.',
                    ),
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
                        .describe(
                          'Array with all the trade policies that activate the campaign audience.',
                        ),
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
                      'marketingTags?': type(
                        type('string').describe('Campaign audience marketing tags.'),
                      )
                        .array()
                        .describe("Array with all the campaign audience's marketing tags."),
                      'marketingTagsAreNotInclusive?': type('boolean').describe(
                        'Defines if marketing tags are not inclusive.',
                      ),
                      'maxInstallment?': type('number.integer').describe(
                        'Maximum value for installment.',
                      ),
                      'maxUsage?': type('number.integer').describe(
                        'Defines how many times the campaign audience can be used.',
                      ),
                      'maxUsagePerClient?': type('number.integer').describe(
                        'Defines if the campaign audience can be used multiple times per client.',
                      ),
                      'merchants?': 'unknown[]',
                      'minInstallment?': type('number.integer').describe(
                        'Minimum value for installment.',
                      ),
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create campaign audience',
      tags: ['Campaign Audiences'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    describeRoute({
      description:
        'Retrieves a specific campaign audience configuration by its ID. This API uses the campaign ID, not the campaign name.',
      operationId: 'Getcampaignconfiguration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                beginDateUtc: '2020-05-01T21:30:00Z',
                endDateUtc: '2020-05-02T01:30:00Z',
                id: 'dd270d06-1ed1-47fc-b04e-a2431121b5a4',
                isActive: true,
                isAndOperator: false,
                isArchived: false,
                lastModified: { dateUtc: '2020-05-01T21:22:01.807398Z', user: 'email@email.com' },
                name: 'Interna',
                targetConfigurations: [
                  {
                    affiliates: [],
                    areSalesChannelIdsExclusive: false,
                    brands: [],
                    brandsAreInclusive: true,
                    campaigns: [],
                    cardIssuers: [],
                    categories: [],
                    categoriesAreInclusive: true,
                    clusterExpressions: [],
                    clusterOperator: 'all',
                    collections: [],
                    collections1BuyTogether: [],
                    collections2BuyTogether: [],
                    collectionsIsInclusive: true,
                    compareListPriceAndPrice: false,
                    coupon: [],
                    daysAgoOfPurchases: 0,
                    enableBuyTogetherPerSku: false,
                    featured: false,
                    firstBuyIsProfileOptimistic: false,
                    giftListTypes: [],
                    id: '77ae1e4c-a216-4b15-a4a3-ae64ec298988',
                    idSellerIsInclusive: false,
                    idsSalesChannel: [],
                    installment: 0,
                    isDifferentListPriceAndPrice: false,
                    isFirstBuy: false,
                    isMinMaxInstallments: false,
                    isSlaSelected: false,
                    itemMaxPrice: 0,
                    itemMinPrice: 0,
                    listBrand1BuyTogether: [],
                    listCategory1BuyTogether: [],
                    listSku1BuyTogether: [],
                    listSku2BuyTogether: [],
                    marketingTags: ['MKT1'],
                    marketingTagsAreNotInclusive: false,
                    maxInstallment: 0,
                    maxUsage: 0,
                    maxUsagePerClient: 0,
                    merchants: [],
                    minInstallment: 0,
                    minimumQuantityBuyTogether: 1,
                    multipleUsePerClient: false,
                    name: 'Social Sellers',
                    origin: 'Marketplace',
                    paymentsMethods: [],
                    paymentsRules: [],
                    percentualDiscountValueList: [],
                    products: [],
                    productsAreInclusive: false,
                    productsSpecifications: [],
                    quantityToAffectBuyTogether: 0,
                    restrictionsBins: [],
                    shouldDistributeDiscountAmongMatchedItems: false,
                    skus: [],
                    skusAreInclusive: true,
                    slasIds: [],
                    stores: [],
                    storesAreInclusive: false,
                    totalValueCeling: 0,
                    totalValueFloor: 0,
                    totalValueIncludeAllItems: false,
                    totalValueMode: 'IncludeMatchedItems',
                    totalValuePurchase: 0,
                    useNewProgressiveAlgorithm: false,
                    zipCodeRanges: [{ inclusive: true }],
                  },
                ],
              },
              schema: resolver(
                type({
                  'beginDateUtc?': type('string').describe(
                    'Start date of the campaign audience in UTC format.',
                  ),
                  'endDateUtc?': type('string').describe(
                    'End date of the campaign audience in UTC format.',
                  ),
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
                    'dateUtc?': type('string').describe(
                      'Date of the most recent update in UTC format.',
                    ),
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
                        .describe(
                          'Array with all the trade policies that activate the campaign audience.',
                        ),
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
                      'marketingTags?': type(
                        type('string').describe('Campaign audience marketing tags.'),
                      )
                        .array()
                        .describe("Array with all the campaign audience's marketing tags."),
                      'marketingTagsAreNotInclusive?': type('boolean').describe(
                        'Defines if marketing tags are not inclusive.',
                      ),
                      'maxInstallment?': type('number.integer').describe(
                        'Maximum value for installment.',
                      ),
                      'maxUsage?': type('number.integer').describe(
                        'Defines how many times the campaign audience can be used.',
                      ),
                      'maxUsagePerClient?': type('number.integer').describe(
                        'Defines if the campaign audience can be used multiple times per client.',
                      ),
                      'merchants?': 'unknown[]',
                      'minInstallment?': type('number.integer').describe(
                        'Minimum value for installment.',
                      ),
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get campaign audience configuration',
      tags: ['Campaign Audiences'],
    }),
    validator('param', type({ campaignId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon',
    describeRoute({
      description:
        "\r\n> Check the new [Promotions onboarding guide](https://developers.vtex.com/vtex-rest-api/docs/promotions-overview). We created this guide to improve the onboarding experience for developers at VTEX. It assembles all documentation on our Developer Portal about Promotions and is organized by focusing on the developer's journey.\r\n\r\n Retrieves all coupons from an account.",
      operationId: 'Getall',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  couponCode: 'test',
                  expirationIntervalPerUse: '00:00:00',
                  isArchived: false,
                  lastModifiedUtc: '2021-11-10T14:24:39.3683694Z',
                  maxItemsPerClient: 10,
                  utmCampaign: 'coupon3',
                  utmSource: 'coupon3',
                },
                {
                  couponCode: 'test-lucian2',
                  expirationIntervalPerUse: '00:00:00',
                  isArchived: false,
                  lastModifiedUtc: '2020-06-22T18:25:24.4583474Z',
                  maxItemsPerClient: 10,
                  utmSource: 'cupom3',
                },
              ],
              schema: resolver(
                type(
                  type({
                    'couponCode?': type('string').describe('Coupon code.'),
                    'expirationIntervalPerUse?': type('string').describe(
                      'Coupon expiration interval per use.',
                    ),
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
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all coupons',
      tags: ['Coupons'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupon',
    describeRoute({
      description: 'Updates information of a specific coupon.',
      operationId: 'Update',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                couponCode: 'test',
                expirationIntervalPerUse: '00:00:00',
                isArchived: false,
                lastModifiedUtc: '2021-11-10T14:24:39.3683694Z',
                maxItemsPerClient: 10,
                utmCampaign: 'coupon3',
                utmSource: 'coupon3',
              },
              schema: resolver(
                type({
                  'couponCode?': type('string').describe('Coupon code.'),
                  'expirationIntervalPerUse?': type('string').describe(
                    'Coupon expiration interval per use.',
                  ),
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
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update coupon',
      tags: ['Coupons'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    describeRoute({
      description: 'Creates a single new coupon.',
      responses: {
        '201': {
          content: {
            'application/json': {
              example: {
                couponCode: 'summersale10',
                expirationIntervalPerUse: '00:00:00',
                isArchived: false,
                lastModifiedUtc: '2021-11-10T14:24:39.3683694Z',
                maxItemsPerClient: 10,
                utmCampaign: 'summer',
                utmSource: 'email',
              },
              schema: resolver(
                type({
                  'couponCode?': type('string').describe('Coupon code.'),
                  'expirationIntervalPerUse?': type('string').describe(
                    'Coupon expiration interval per use.',
                  ),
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
                }),
              ),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create coupon',
      tags: ['Coupons'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    describeRoute({
      description: 'Retrieves information about the coupon usage.',
      operationId: 'Getusage',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                couponCode: 'test',
                hostName: 'account',
                profileUsages: {
                  '23fa76cd-14e1-43ee-93af-0c04c9f6cfd7': {
                    orderUsage: [
                      {
                        orderId: '11636716780563-01',
                        usageDateUtc: '2021-11-03T23:27:54.8305115Z',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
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
                        }).describe(
                          'Object with information about the order that the coupon was used.',
                        ),
                      )
                        .array()
                        .describe('Array with all the orders that the coupon was used.'),
                    }).describe('Profile ID.'),
                  }).describe('Object with information where and when the coupon was used.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get coupon usage',
      tags: ['Coupons'],
    }),
    validator('param', type({ couponCode: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/coupon/:couponCode',
    describeRoute({
      description: 'Retrieves a specific coupon by its coupon code.',
      operationId: 'Getbycouponcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                couponCode: 'test',
                expirationIntervalPerUse: '00:00:00',
                isArchived: false,
                lastModifiedUtc: '2021-11-10T14:24:39.3683694Z',
                maxItemsPerClient: 10,
                utmSource: 'coupon3',
              },
              schema: resolver(
                type({
                  'couponCode?': type('string').describe('Coupon code.'),
                  'expirationIntervalPerUse?': type('string').describe(
                    'Coupon expiration interval per use.',
                  ),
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
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator('param', type({ couponCode: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/coupons',
    describeRoute({
      description: 'Generates a massive amount of coupons',
      operationId: 'MassiveGeneration',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                'ctest-7DLKU492HR4MANV',
                'ctest-QUM3U4HUGJ54301',
                'ctest-0KYBWQUKR3WXV4C',
                'ctest-971CX1N55WZSEBY',
                'ctest-9FCQ0UX80F6K4A7',
                'ctest-HWZEJ7D0D9MP3O7',
                'ctest-7PI34QVEERM8A70',
                'ctest-RT47PC2A116O9QO',
                'ctest-F4T3IQBAGQWRVW7',
                'ctest-8C3MS3U594EPQB8',
              ],
              schema: resolver(
                type(type('string').describe('Coupon code.'))
                  .array()
                  .describe('Array with the generated coupon codes.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Coupon Massive Generation',
      tags: ['Coupons'],
    }),
    validator(
      'query',
      type({
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    describeRoute({
      description:
        'Creates a Multiple SKU Promotion. This scenario allows to create a single promotion for multiples SKUs with the Percentage Effect. \r\n> ⚠️ \r\n>\r\n> The limit of SKUs on a Multiple Effects promotion is 400.',
      responses: { '200': { description: 'OK' } },
      summary: 'Create Multiple SKU Promotion',
      tags: ['Promotions and Taxes'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates information from a Multiple SKU Promotion. This scenario allows to create a single promotion for multiples SKUs with the Percentage Effect.  \r\n> ⚠️ \r\n>\r\n> The limit of SKUs on a Multiple Effects promotion is 400.',
      responses: { '202': { description: 'Accepted' } },
      summary: 'Update Multiple SKU Promotion',
      tags: ['Promotions and Taxes'],
    }),
    validator('param', type({ promotionId: 'string' })),
    validator(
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
    describeRoute({
      description:
        'Creates multiple coupons with different coupon codes. This endpoint has a throttling of 60 requests per minute.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['promobf'],
              schema: resolver(
                type(type('string').describe('Coupon code.'))
                  .array()
                  .describe('Array with the coupon codes that were created.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create multiple coupons',
      tags: ['Coupons'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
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
    describeRoute({
      deprecated: false,
      description: 'Retrieves all taxes from an account.',
      operationId: 'GetAllTaxes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                archivedItems: [],
                disabledItems: [],
                items: [
                  {
                    Campaigns: [],
                    activateGiftsMultiplier: false,
                    areSalesChannelIdsExclusive: false,
                    beginDate: '2022-05-09T03:00:00Z',
                    description: 'Tax applied by the government',
                    endDate: '2022-06-01T02:30:00Z',
                    hasMaxPricePerItem: false,
                    idCalculatorConfiguration: '90f4affc-fea0-424c-a7a7-c69aec7bbdc8',
                    idsSalesChannel: ['1'],
                    isActive: true,
                    isArchived: false,
                    isTax: true,
                    lastModifiedUtc: '2022-05-10T02:42:52.4493897Z',
                    maxUsage: 0,
                    name: 'Government Tax',
                    percentualTax: 10,
                    scope: {
                      allCatalog: false,
                      brands: 1,
                      brandsAreInclusive: true,
                      categories: 1,
                      categoriesAreInclusive: true,
                      collections: 1,
                      collectionsAreInclusive: true,
                      products: 1,
                      productsAreInclusive: true,
                      sellers: 0,
                      sellersAreInclusive: false,
                      skus: 1,
                      skusAreInclusive: true,
                    },
                    status: 'active',
                    type: 'tax',
                    utmCampain: '',
                    utmSource: '',
                    utmiCampaign: '',
                  },
                ],
                limitConfiguration: { activesCount: 1, limit: 100 },
              },
              schema: resolver(
                type({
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
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get All Taxes',
      tags: ['Promotions and Taxes'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/calculatorConfiguration/:idCalculatorConfiguration',
    describeRoute({
      description: 'Unarchives a Promotion or Tax by its ID.',
      operationId: 'UnarchivePromotion',
      responses: { '204': { description: 'No Content' } },
      summary: 'Unarchive Promotion or Tax',
      tags: ['Promotions and Taxes'],
    }),
    validator('param', type({ idCalculatorConfiguration: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rnb/pvt/unarchive/coupon/:couponCode',
    describeRoute({
      description: 'Unarchives a specifc coupon by its coupon code.',
      operationId: 'Unarchivebycouponcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 'test',
              schema: resolver(type('string').describe('Coupon code.')),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator('param', type({ couponCode: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
