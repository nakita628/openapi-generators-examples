import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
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
                v.pipe(
                  v.partial(v.object({ items: GetPromotionsSchema })),
                  v.description('Response object.'),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Archived Promotions',
      tags: ['Promotions and Taxes'],
    }),
    validator(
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
    describeRoute({
      description: 'Archives a Promotion or Tax by its ID.',
      operationId: 'ArchivePromotion',
      responses: { '204': { description: 'No Content' } },
      summary: 'Archive Promotion or Tax',
      tags: ['Promotions and Taxes'],
    }),
    validator(
      'param',
      v.object({
        idCalculatorConfiguration: v.pipe(
          v.string(),
          v.metadata({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
        ),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    couponCode: v.pipe(v.string(), v.description('Coupon code.')),
                    expirationIntervalPerUse: v.pipe(
                      v.string(),
                      v.description('Coupon expiration interval per use.'),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
                    ),
                    lastModifiedUtc: v.pipe(
                      v.string(),
                      v.description(
                        'Date and time of the last update of the coupon in UTC format.',
                      ),
                    ),
                    maxItemsPerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum items per client that the coupon can be applied.'),
                    ),
                    utmCampaign: v.pipe(v.string(), v.description('UTM campaign code.')),
                    utmSource: v.pipe(v.string(), v.description('UTM source code.')),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get archived coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['promo10'] })) }),
    ),
    validator(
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
    describeRoute({
      description: 'Archives a specifc coupon by its coupon code.',
      operationId: 'Archivebycouponcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 'promo10',
              schema: resolver(
                v.pipe(v.string(), v.description('Coupon code of the archived coupon.')),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['test'] })) }),
    ),
    validator(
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
              schema: resolver(
                v.pipe(
                  v.partial(v.object({ items: GetTaxesSchema })),
                  v.description('Response object.'),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Archived Taxes',
      tags: ['Promotions and Taxes'],
    }),
    validator(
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
                v.partial(
                  v.object({
                    archivedItems: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Archived item.'))),
                      v.description('Archived items.'),
                    ),
                    disabledItems: v.pipe(v.array(v.any()), v.description('Disabled items.')),
                    items: GetPromotionsSchema,
                    limitConfiguration: v.pipe(
                      v.partial(
                        v.object({
                          activesCount: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Actives count.'),
                          ),
                          limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('Limit.')),
                        }),
                      ),
                      v.description('Limit configuration.'),
                    ),
                    limitConfigurationMaxPrice: v.pipe(
                      v.partial(
                        v.object({
                          activesCount: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Actives count.'),
                          ),
                          limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('Limit.')),
                        }),
                      ),
                      v.description('Limit configuration max price.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get All Promotions',
      tags: ['Promotions and Taxes'],
    }),
    validator(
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
                v.partial(
                  v.object({
                    absoluteShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Maximum shipping value.'),
                    ),
                    accumulateWithManualPrice: v.pipe(
                      v.boolean(),
                      v.description(
                        'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
                      ),
                    ),
                    activateGiftsMultiplier: v.pipe(
                      v.boolean(),
                      v.description('If set as `true`, it activates gifts Multiplier.'),
                    ),
                    activeDaysOfWeek: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Day of the week that the promotion will be valid.'),
                        ),
                      ),
                      v.description('Defines which days of the week the promotion will applied.'),
                    ),
                    affiliates: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Affiliate ID.')),
                              name: v.pipe(v.string(), v.description('Affiliate Name.')),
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
                      v.description('Promotion will be applied to all kind of shipping.'),
                    ),
                    areSalesChannelIdsExclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    beginDateUtc: v.pipe(v.string(), v.description('Promotion Begin Date (UTC).')),
                    brands: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Brand ID.')),
                              name: v.pipe(v.string(), v.description('Brand Name.')),
                            }),
                          ),
                          v.description('Object with information of the brand.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the brands that will activate or deactivate the promotion.',
                      ),
                    ),
                    brandsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    campaigns: v.pipe(
                      v.array(v.any()),
                      v.description('Campaign Audiences that activate this promotion.'),
                    ),
                    cardIssuers: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    categories: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Category ID.')),
                              name: v.pipe(v.string(), v.description('Category Name.')),
                            }),
                          ),
                          v.description('Object with information of the category.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the categories that will activate or deactivate the promotion.',
                      ),
                    ),
                    categoriesAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    clusterExpressions: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Cluster expression.'))),
                      v.description('An expression to use with clusters.'),
                    ),
                    collections: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Collection ID.')),
                              name: v.pipe(v.string(), v.description('Collection Name.')),
                            }),
                          ),
                          v.description('Object with information of the collection.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the collections that will activate or deactivate the promotion.',
                      ),
                    ),
                    collections1BuyTogether: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Collection ID.'))),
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
                        'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    compareListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description('If the **List Price** and **Price** are the same.'),
                    ),
                    conditionsIds: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Condition ID.'))),
                      v.description('Array with conditions IDs.'),
                    ),
                    coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    cumulative: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
                      ),
                    ),
                    daysAgoOfPurchases: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Number of days that are considered to add the purchase history.',
                      ),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('Promotion internal description.'),
                    ),
                    disableDeal: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    discountType: v.pipe(
                      v.string(),
                      v.description('The type of discount that will apply to the promotion.'),
                    ),
                    enableBuyTogetherPerSku: v.pipe(
                      v.boolean(),
                      v.description('Enable **Buy Together** per SKU.'),
                    ),
                    endDateUtc: v.pipe(v.string(), v.description('Promotion End Date (UTC).')),
                    firstBuyIsProfileOptimistic: v.pipe(
                      v.boolean(),
                      v.description('Applies the discount even if the user is not logged.'),
                    ),
                    giftListTypes: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Gift List Type.'))),
                      v.description('Gifts List Type.'),
                    ),
                    idCalculatorConfiguration: v.pipe(v.string(), v.description('Promotion ID.')),
                    idSeller: v.pipe(v.string(), v.description('Seller Name.')),
                    idSellerIsInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    idsSalesChannel: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Trade Policy ID.'))),
                      v.description('List of Trade Policies that activate this promotion.'),
                    ),
                    installment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ deprecated: true }),
                    ),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
                      ),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
                      ),
                    ),
                    isDifferentListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies the promotion only if the list price and price is different.',
                      ),
                    ),
                    isFeatured: v.pipe(
                      v.boolean(),
                      v.description(
                        "Insert a flag with the promotion name used in the product's window display and page.",
                      ),
                    ),
                    isFirstBuy: v.pipe(
                      v.boolean(),
                      v.description("Applies the discount only if it's a first buy."),
                    ),
                    isMinMaxInstallments: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set if the promotion will be applied considering a minimum and maximum values for installments.',
                      ),
                    ),
                    isSlaSelected: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                      ),
                    ),
                    itemMaxPrice: v.pipe(v.number(), v.description('Maximum price of the item.')),
                    itemMinPrice: v.pipe(v.number(), v.description('Minimum price of the item.')),
                    lastModified: v.pipe(
                      v.string(),
                      v.description('When the Promotion was last modified.'),
                    ),
                    listSku1BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('SKU first list for the promotion **Buy Together**.'),
                    ),
                    listSku2BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('SKU second list for the promotion **Buy Together**.'),
                    ),
                    marketingTags: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Promotion Marketing tag.'))),
                      v.description('Promotion Marketing tags.'),
                    ),
                    marketingTagsAreNotInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    maxInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum value for installment.'),
                    ),
                    maxNumberOfAffectedItems: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The maximum number of affected items for a promotion.'),
                    ),
                    maxNumberOfAffectedItemsGroupKey: v.pipe(
                      v.string(),
                      v.description(
                        'The maximum number of affected items by group key for a promotion.',
                      ),
                    ),
                    maxPricesPerItems: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    maxUsage: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Defines how many times the promotion can be used.'),
                    ),
                    maxUsagePerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Defines if the promotion can be used multiple times per client.',
                      ),
                    ),
                    maximumUnitPriceDiscount: v.pipe(
                      v.number(),
                      v.description(
                        'The maximum price for each item of the purchase will be the price set up.',
                      ),
                    ),
                    merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    minInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum value for installment.'),
                    ),
                    minimumQuantityBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum quantity for **Buy Together** promotion.'),
                    ),
                    multipleUsePerClient: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the promotion can be used multiple times per client.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('Promotion Name.')),
                    newOffset: v.pipe(
                      v.number(),
                      v.description('New time offset from UTC in seconds.'),
                    ),
                    nominalDiscountValue: v.pipe(
                      v.number(),
                      v.description('Exact discount to be applied for the total purchase value.'),
                    ),
                    nominalRewardValue: v.pipe(
                      v.number(),
                      v.description('Nominal value for rewards program.'),
                    ),
                    nominalShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Exact discount to be applied for the shipping value.'),
                    ),
                    nominalTax: v.pipe(v.number(), v.description('Nominal Tax.')),
                    offset: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Time offset from UTC in seconds.'),
                    ),
                    orderStatusRewardValue: v.pipe(
                      v.string(),
                      v.description('Order status reward value.'),
                    ),
                    origin: v.pipe(
                      v.string(),
                      v.description(
                        'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      ),
                    ),
                    paymentsMethods: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Payment Method ID.')),
                              name: v.pipe(v.string(), v.description('Payment Method Name.')),
                            }),
                          ),
                          v.description('Object with information of the Payment Method.'),
                        ),
                      ),
                      v.description('Array composed by all the Payments Methods.'),
                    ),
                    paymentsRules: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    percentualDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentage discount to be applied for total purchase value.'),
                    ),
                    percentualDiscountValueList: v.pipe(
                      v.array(v.pipe(v.number(), v.description('Percentual discount value.'))),
                      v.description('Percentual discount value list.'),
                    ),
                    percentualDiscountValueList1: v.pipe(
                      v.number(),
                      v.description(
                        'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                      ),
                    ),
                    percentualDiscountValueList2: v.pipe(
                      v.number(),
                      v.description('Equivalent to `percentualDiscountValueList1`.'),
                    ),
                    percentualRewardValue: v.pipe(
                      v.number(),
                      v.description('Percentage value for rewards program.'),
                    ),
                    percentualShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentage discount to be applied for shipping value.'),
                    ),
                    percentualTax: v.pipe(
                      v.number(),
                      v.description('Percentual Tax over purchase total value.'),
                    ),
                    products: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Product ID.')),
                              name: v.pipe(v.string(), v.description('Product Name.')),
                            }),
                          ),
                          v.description('Object with information of the product.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the products that will activate or deactivate the promotion.',
                      ),
                    ),
                    productsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    productsSpecifications: v.pipe(
                      v.array(v.any()),
                      v.metadata({ deprecated: true }),
                    ),
                    quantityToAffectBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Quantity to affect **Buy Together** promotion.'),
                    ),
                    rebatePercentualDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentual Shipping Discount Value.'),
                    ),
                    restrictionsBins: v.pipe(
                      v.array(v.pipe(v.string(), v.description("Card's BIN."))),
                      v.description("The discount will be granted if the card's BIN is given."),
                    ),
                    shippingPercentualTax: v.pipe(
                      v.number(),
                      v.description('Shipping Percentual Tax over purchase total value.'),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: v.pipe(
                      v.boolean(),
                      v.description('Should distribute discount among matched items.'),
                    ),
                    skus: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('SKU ID.')),
                              name: v.pipe(v.string(), v.description('SKU Name.')),
                            }),
                          ),
                          v.description('Object with information of the SKU.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the SKUs that will activate or deactivate the promotion.',
                      ),
                    ),
                    skusAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    skusGift: v.pipe(
                      v.partial(
                        v.object({
                          gifts: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Array with SKU Gifts IDs.'),
                          ),
                          quantitySelectable: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Quantity of SKU Gifts.'),
                          ),
                        }),
                      ),
                      v.description(
                        'SKU Gift Object. Total discount on the product value set as a gift.',
                      ),
                    ),
                    slasIds: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Shipping method.'))),
                      v.description(
                        'The discount will be granted if the shipping method is the same as the one given.',
                      ),
                    ),
                    stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    storesAreInclusive: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    totalValueCeling: v.pipe(
                      v.number(),
                      v.description('Maximum chart value to activate the promotion.'),
                    ),
                    totalValueFloor: v.pipe(
                      v.number(),
                      v.description('Minimum chart value to activate the promotion.'),
                    ),
                    totalValueIncludeAllItems: v.pipe(
                      v.boolean(),
                      v.metadata({ deprecated: true }),
                    ),
                    totalValueMode: v.pipe(
                      v.string(),
                      v.description(
                        'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                      ),
                    ),
                    totalValuePurchase: v.pipe(
                      v.number(),
                      v.description(
                        'Total value a client must have in past orders to active the promotion.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                      ),
                    ),
                    useNewProgressiveAlgorithm: v.pipe(
                      v.boolean(),
                      v.description('Use new progressive algorithm.'),
                    ),
                    utmCampaign: v.pipe(v.string(), v.description('Coupon utmCampaign code.')),
                    utmSource: v.pipe(v.string(), v.description('Coupon utmSource code.')),
                    zipCodeRanges: v.pipe(
                      v.array(v.any()),
                      v.description('Range of the zip code that applies the promotion.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create or Update Promotion or Tax',
      tags: ['Promotions and Taxes'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    absoluteShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Maximum value for the shipping.'),
                    ),
                    accumulateWithManualPrice: v.pipe(
                      v.boolean(),
                      v.description(
                        'Allows the promotion to apply to products whose prices have been manually added by a call center operator.',
                      ),
                    ),
                    activateGiftsMultiplier: v.pipe(
                      v.boolean(),
                      v.description('If set as `true`, it activates gifts Multiplier.'),
                    ),
                    activeDaysOfWeek: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Day of the week that the promotion will be valid.'),
                        ),
                      ),
                      v.description('Defines which days of the week the promotion will applied.'),
                    ),
                    affiliates: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Affiliate ID.')),
                              name: v.pipe(v.string(), v.description('Affiliate Name.')),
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
                      v.description('Promotion will be applied to all kind of shipping.'),
                    ),
                    areSalesChannelIdsExclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    beginDateUtc: v.pipe(v.string(), v.description('Promotion Begin Date (UTC).')),
                    brands: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Brand ID.')),
                              name: v.pipe(v.string(), v.description('Brand Name.')),
                            }),
                          ),
                          v.description('Object with information of the brand.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the brands that will activate or deactivate the promotion.',
                      ),
                    ),
                    brandsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    campaigns: v.pipe(
                      v.array(v.any()),
                      v.description('Campaign Audiences that activate this promotion.'),
                    ),
                    cardIssuers: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    categories: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Category ID.')),
                              name: v.pipe(v.string(), v.description('Category Name.')),
                            }),
                          ),
                          v.description('Object with information of the category.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the categories that will activate or deactivate the promotion.',
                      ),
                    ),
                    categoriesAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    clusterExpressions: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Cluster expression.'))),
                      v.description('An expression to use with clusters.'),
                    ),
                    collections: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Collection ID.')),
                              name: v.pipe(v.string(), v.description('Collection Name.')),
                            }),
                          ),
                          v.description('Object with information of the collection.'),
                        ),
                      ),
                      v.description(
                        'Array composed by the collections that will be activated or deactivated the promotion.',
                      ),
                    ),
                    collections1BuyTogether: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Collection ID.'))),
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
                        'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    compareListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description('If the **List Price** and **Price** are the same.'),
                    ),
                    conditionsIds: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Condition ID.'))),
                      v.description('Array with conditions IDs.'),
                    ),
                    coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    cumulative: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
                      ),
                    ),
                    daysAgoOfPurchases: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Number of days that are considered to add the purchase history.',
                      ),
                    ),
                    description: v.pipe(
                      v.string(),
                      v.description('Promotion internal description.'),
                    ),
                    disableDeal: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    discountType: v.pipe(
                      v.string(),
                      v.description('The type of discount that will apply to the promotion.'),
                    ),
                    enableBuyTogetherPerSku: v.pipe(
                      v.boolean(),
                      v.description('Enable **Buy Together** per SKU.'),
                    ),
                    endDateUtc: v.pipe(v.string(), v.description('Promotion End Date (UTC).')),
                    firstBuyIsProfileOptimistic: v.pipe(
                      v.boolean(),
                      v.description('Applies the discount even if the user is not logged.'),
                    ),
                    giftListTypes: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Gift List Type.'))),
                      v.description('Gifts List Type.'),
                    ),
                    idCalculatorConfiguration: v.pipe(v.string(), v.description('Promotion ID.')),
                    idSeller: v.pipe(v.string(), v.description('Seller Name.')),
                    idSellerIsInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    idsSalesChannel: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Trade Policy ID.'))),
                      v.description('List of Trade Policies that activate this promotion.'),
                    ),
                    installment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ deprecated: true }),
                    ),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
                      ),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
                      ),
                    ),
                    isDifferentListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies the promotion only if the list price and price is different.',
                      ),
                    ),
                    isFeatured: v.pipe(
                      v.boolean(),
                      v.description(
                        "Insert a flag with the promotion name used in the product's window display and page.",
                      ),
                    ),
                    isFirstBuy: v.pipe(
                      v.boolean(),
                      v.description("Applies the discount only if it's a first buy."),
                    ),
                    isMinMaxInstallments: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set if the promotion will be applied considering a minimum and maximum values for installments.',
                      ),
                    ),
                    isSlaSelected: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                      ),
                    ),
                    itemMaxPrice: v.pipe(v.number(), v.description('Maximum price of the item.')),
                    itemMinPrice: v.pipe(v.number(), v.description('Minimum price of the item.')),
                    lastModified: v.pipe(
                      v.string(),
                      v.description('When the Promotion was last modified.'),
                    ),
                    listSku1BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('SKU first list for the promotion **Buy Together**.'),
                    ),
                    listSku2BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.description('SKU second list for the promotion **Buy Together**.'),
                    ),
                    marketingTags: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Promotion Marketing tag.'))),
                      v.description('Promotion Marketing tags.'),
                    ),
                    marketingTagsAreNotInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    maxInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum value for installment.'),
                    ),
                    maxNumberOfAffectedItems: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The maximum number of affected items for a promotion.'),
                    ),
                    maxNumberOfAffectedItemsGroupKey: v.pipe(
                      v.string(),
                      v.description(
                        'The maximum number of affected items by group key for a promotion.',
                      ),
                    ),
                    maxPricesPerItems: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    maxUsage: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Defines how many times the promotion can be used.'),
                    ),
                    maxUsagePerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Defines if the promotion can be used multiple times per client.',
                      ),
                    ),
                    maximumUnitPriceDiscount: v.pipe(
                      v.number(),
                      v.description(
                        'The maximum price for each item of the purchase will be the price set up.',
                      ),
                    ),
                    merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    minInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum value for installment.'),
                    ),
                    minimumQuantityBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum quantity for **Buy Together** promotion.'),
                    ),
                    multipleSkusCause: v.pipe(
                      v.record(v.string(), v.pipe(v.string(), v.description('SKU ID.'))),
                      v.description(
                        'Object composed by a list of SKUs on a Multiple Effects promotion. Structure: `"{SkuId}": {PercentageDiscount}`. There is a limit of 400 SKUs for this type of promotion.',
                      ),
                    ),
                    multipleUsePerClient: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the promotion can be used multiple times per client.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('Promotion Name.')),
                    newOffset: v.pipe(
                      v.number(),
                      v.description('New time offset from UTC in seconds.'),
                    ),
                    nominalDiscountValue: v.pipe(
                      v.number(),
                      v.description('Exact discount to be applied for the total purchase value.'),
                    ),
                    nominalRewardValue: v.pipe(
                      v.number(),
                      v.description('Nominal value for rewards program.'),
                    ),
                    nominalShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Exact discount to be applied for the shipping value.'),
                    ),
                    nominalTax: v.pipe(v.number(), v.description('Nominal Tax.')),
                    offset: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Time offset from UTC in seconds.'),
                    ),
                    orderStatusRewardValue: v.pipe(
                      v.string(),
                      v.description('Order status reward value.'),
                    ),
                    origin: v.pipe(
                      v.string(),
                      v.description(
                        'Origin of the promotion, `marketplace` or `Fulfillment`. Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      ),
                    ),
                    paymentsMethods: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Payment Method ID.')),
                              name: v.pipe(v.string(), v.description('Payment Method Name.')),
                            }),
                          ),
                          v.description('Object with information of the Payment Method.'),
                        ),
                      ),
                      v.description('Array composed by all the Payments Methods.'),
                    ),
                    paymentsRules: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    percentualDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentage discount to be applied for total purchase value.'),
                    ),
                    percentualDiscountValueList: v.pipe(
                      v.array(v.pipe(v.number(), v.description('Percentual discount value.'))),
                      v.description('Percentual discount value list.'),
                    ),
                    percentualDiscountValueList1: v.pipe(
                      v.number(),
                      v.description(
                        'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                      ),
                    ),
                    percentualDiscountValueList2: v.pipe(
                      v.number(),
                      v.description('Equivalent to `percentualDiscountValueList1`.'),
                    ),
                    percentualRewardValue: v.pipe(
                      v.number(),
                      v.description('Percentage value for rewards program.'),
                    ),
                    percentualShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentage discount to be applied for shipping value.'),
                    ),
                    percentualTax: v.pipe(
                      v.number(),
                      v.description('Percentual Tax over purchase total value.'),
                    ),
                    products: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Product ID.')),
                              name: v.pipe(v.string(), v.description('Product Name.')),
                            }),
                          ),
                          v.description('Object with information of the product.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the products that will activate or deactivate the promotion.',
                      ),
                    ),
                    productsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    productsSpecifications: v.pipe(
                      v.array(v.any()),
                      v.metadata({ deprecated: true }),
                    ),
                    quantityToAffectBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Quantity to affect **Buy Together** promotion.'),
                    ),
                    rebatePercentualDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentual Shipping Discount Value.'),
                    ),
                    restrictionsBins: v.pipe(
                      v.array(v.pipe(v.string(), v.description("Card's BIN."))),
                      v.description("The discount will be granted if the card's BIN is given."),
                    ),
                    shippingPercentualTax: v.pipe(
                      v.number(),
                      v.description('Shipping Percentual Tax over purchase total value.'),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: v.pipe(
                      v.boolean(),
                      v.description('Should distribute discount among matched items.'),
                    ),
                    skus: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('SKU ID.')),
                              name: v.pipe(v.string(), v.description('SKU Name.')),
                            }),
                          ),
                          v.description('Object with information of the SKU.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the SKUs that will activate or deactivate the promotion.',
                      ),
                    ),
                    skusAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                      ),
                    ),
                    skusGift: v.pipe(
                      v.partial(
                        v.object({
                          gifts: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Array with SKU Gifts IDs.'),
                          ),
                          quantitySelectable: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Quantity of SKU Gifts.'),
                          ),
                        }),
                      ),
                      v.description(
                        'SKU Gift Object. Total discount on the product value set as a gift.',
                      ),
                    ),
                    slasIds: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Shipping method.'))),
                      v.description(
                        'The discount will be granted if the shipping method is the same as the one given.',
                      ),
                    ),
                    stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    storesAreInclusive: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    totalValueCeling: v.pipe(
                      v.number(),
                      v.description('Maximum chart value to activate the promotion.'),
                    ),
                    totalValueFloor: v.pipe(
                      v.number(),
                      v.description('Minimum chart value to activate the promotion.'),
                    ),
                    totalValueIncludeAllItems: v.pipe(
                      v.boolean(),
                      v.metadata({ deprecated: true }),
                    ),
                    totalValueMode: v.pipe(
                      v.string(),
                      v.description(
                        'If products that already are receiving a promotion, will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                      ),
                    ),
                    totalValuePurchase: v.pipe(
                      v.number(),
                      v.description(
                        'Total value a client must have in past orders to active the promotion.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                      ),
                    ),
                    useNewProgressiveAlgorithm: v.pipe(
                      v.boolean(),
                      v.description('Use new progressive algorithm.'),
                    ),
                    utmCampaign: v.pipe(v.string(), v.description('Coupon utmCampaign code.')),
                    utmSource: v.pipe(v.string(), v.description('Coupon utmSource code.')),
                    zipCodeRanges: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            inclusive: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines if the zip code range is included in the promotion.',
                              ),
                            ),
                            zipCodeFrom: v.pipe(v.string(), v.description('Initial Zip Code.')),
                            zipCodeTo: v.pipe(v.string(), v.description('Final Zip Code.')),
                          }),
                        ),
                      ),
                      v.description('Range of the zip code that applies the promotion.'),
                    ),
                  }),
                ),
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
                v.partial(
                  v.object({
                    absoluteShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Maximum value for the shipping.'),
                    ),
                    activateGiftsMultiplier: v.pipe(
                      v.boolean(),
                      v.description('If set as `true`, it activates gifts Multiplier.'),
                    ),
                    activeDaysOfWeek: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Day of the week that the Tax will be valid.'),
                        ),
                      ),
                      v.description('Defines days of the week in which the Tax will applied.'),
                    ),
                    affiliates: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Affiliate ID.')),
                              name: v.pipe(v.string(), v.description('Affiliate Name.')),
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
                      v.description('Tax will be applied to all kind of shipping.'),
                    ),
                    areSalesChannelIdsExclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `false`, this Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    beginDateUtc: v.pipe(v.string(), v.description('Tax Begin Date (UTC).')),
                    brands: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Brand ID.')),
                              name: v.pipe(v.string(), v.description('Brand Name.')),
                            }),
                          ),
                          v.description('Object with information of the brand.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the brands that will activate or deactivate the Tax.',
                      ),
                    ),
                    brandsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    campaigns: v.pipe(
                      v.array(
                        v.pipe(
                          v.string(),
                          v.description('Campaign Audience.'),
                          v.metadata({ examples: ['Campaign Audience example'] }),
                        ),
                      ),
                      v.description('Campaign Audiences that activate this Tax.'),
                    ),
                    cardIssuers: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    categories: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Category ID.')),
                              name: v.pipe(v.string(), v.description('Category Name.')),
                            }),
                          ),
                          v.description('Object with information of the category.'),
                        ),
                      ),
                      v.description(
                        'Object composed by the categories that will activate or deactivate the Tax.',
                      ),
                    ),
                    categoriesAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    clusterExpressions: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Cluster expression.'))),
                      v.description('An expression to use with clusters.'),
                    ),
                    collections: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Collection ID.')),
                              name: v.pipe(v.string(), v.description('Collection Name.')),
                            }),
                          ),
                          v.description('Object with information of the collection.'),
                        ),
                      ),
                      v.description(
                        'Array composed by the collections that will be activated or deactivated the Tax.',
                      ),
                    ),
                    collections1BuyTogether: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Collection ID.'))),
                      v.description(
                        'Collections that will generate the Tax, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                      ),
                    ),
                    collections2BuyTogether: v.pipe(
                      v.array(v.any()),
                      v.metadata({ deprecated: true }),
                    ),
                    collectionsIsInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Tax not be applied.',
                      ),
                    ),
                    compareListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description('If the **List Price** and **Price** are the same.'),
                    ),
                    coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    cumulative: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if a Tax can accumulate with another one. (`true`) or not (`false`).',
                      ),
                    ),
                    daysAgoOfPurchases: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Number of days that are considered to add the purchase history.',
                      ),
                    ),
                    description: v.pipe(v.string(), v.description('Tax internal description.')),
                    disableDeal: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    enableBuyTogetherPerSku: v.pipe(
                      v.boolean(),
                      v.description('Enable **Buy Together** per SKU.'),
                    ),
                    endDateUtc: v.pipe(v.string(), v.description('Tax End Date (UTC).')),
                    firstBuyIsProfileOptimistic: v.pipe(
                      v.boolean(),
                      v.description('Applies the Tax even if the user is not logged.'),
                    ),
                    giftListTypes: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Gift List Type.'))),
                      v.description('Gifts List Type.'),
                    ),
                    idCalculatorConfiguration: v.pipe(v.string(), v.description('Tax ID.')),
                    idSeller: v.pipe(v.string(), v.description('Seller Name.')),
                    idSellerIsInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this Tax will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    idsSalesChannel: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Trade Policy ID.'))),
                      v.description('List of Trade Policies that activate this Tax.'),
                    ),
                    installment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ deprecated: true }),
                    ),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set as `true` the Tax is activated. If set as `false` the Tax is deactivated.',
                      ),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set as `true` the Tax is archived. If set as `false` the Tax is not archived.',
                      ),
                    ),
                    isDifferentListPriceAndPrice: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies the Tax only if the list price and price is different.',
                      ),
                    ),
                    isFeatured: v.pipe(
                      v.boolean(),
                      v.description(
                        "Insert a flag with the Tax name used in the product's window display and page.",
                      ),
                    ),
                    isFirstBuy: v.pipe(
                      v.boolean(),
                      v.description("Applies the Tax only if it's a first buy."),
                    ),
                    isMinMaxInstallments: v.pipe(
                      v.boolean(),
                      v.description(
                        'Set if the Tax will be applied considering a minimum and maximum values for installments.',
                      ),
                    ),
                    isSlaSelected: v.pipe(
                      v.boolean(),
                      v.description(
                        'Applies the Tax only when one of the defined shipping method is selected by the customer.',
                      ),
                    ),
                    itemMaxPrice: v.pipe(v.number(), v.description('Maximum price of the item.')),
                    itemMinPrice: v.pipe(v.number(), v.description('Minimum price of the item.')),
                    lastModified: v.pipe(
                      v.string(),
                      v.description('When the Tax was last modified.'),
                    ),
                    listSku1BuyTogether: v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('SKU ID.'),
                          v.metadata({ examples: [1] }),
                        ),
                      ),
                      v.description('SKU first list for the promotion **Buy Together**.'),
                    ),
                    listSku2BuyTogether: v.pipe(
                      v.array(
                        v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('SKU ID.'),
                          v.metadata({ examples: [1] }),
                        ),
                      ),
                      v.description('SKU second list for the promotion **Buy Together**.'),
                    ),
                    marketingTags: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Promotion Marketing tag.'))),
                      v.description('Tax Marketing tags.'),
                    ),
                    marketingTagsAreNotInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `false`, this Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    maxInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum value for installment.'),
                    ),
                    maxNumberOfAffectedItems: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('The maximum number of affected items for a promotion.'),
                    ),
                    maxNumberOfAffectedItemsGroupKey: v.pipe(
                      v.string(),
                      v.description(
                        'The maximum number of affected items by group key for a promotion.',
                      ),
                    ),
                    maxPricesPerItems: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    maxUsage: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Defines how many times the Tax can be applied.'),
                    ),
                    maxUsagePerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Defines the maximum amount of times the Tax can be applied per client.',
                      ),
                    ),
                    maximumUnitPriceDiscount: v.pipe(
                      v.number(),
                      v.description(
                        'The maximum price for each item of the purchase will be the price set up.',
                      ),
                    ),
                    merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    minInstallment: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum value for installment.'),
                    ),
                    minimumQuantityBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Minimum quantity for **Buy Together** promotion.'),
                    ),
                    multipleUsePerClient: v.pipe(
                      v.boolean(),
                      v.description('Defines if the Tax can be applied multiple times per client.'),
                    ),
                    name: v.pipe(v.string(), v.description('Tax Name.')),
                    newOffset: v.pipe(
                      v.number(),
                      v.description('New time offset from UTC in seconds.'),
                    ),
                    nominalDiscountValue: v.pipe(
                      v.number(),
                      v.description('Exact discount to be applied for the total purchase value.'),
                    ),
                    nominalRewardValue: v.pipe(
                      v.number(),
                      v.description('Nominal value for rewards program.'),
                    ),
                    nominalShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Exact discount to be applied for the shipping value.'),
                    ),
                    nominalTax: v.pipe(v.number(), v.description('Nominal Tax.')),
                    offset: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Time offset from UTC in seconds.'),
                    ),
                    orderStatusRewardValue: v.pipe(
                      v.string(),
                      v.description('Order status reward value.'),
                    ),
                    origin: v.pipe(
                      v.string(),
                      v.description(
                        'Origin of the Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      ),
                    ),
                    paymentsMethods: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Payment Method ID.')),
                              name: v.pipe(v.string(), v.description('Payment Method Name.')),
                            }),
                          ),
                          v.description('Object with information of the Payment Method.'),
                        ),
                      ),
                      v.description('Array composed by all the Payments Methods.'),
                    ),
                    paymentsRules: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    percentualDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentage discount to be applied for total purchase value.'),
                    ),
                    percentualDiscountValueList: v.pipe(
                      v.array(v.pipe(v.number(), v.description('Percentual discount value.'))),
                      v.description('Percentual discount value list.'),
                    ),
                    percentualDiscountValueList1: v.pipe(
                      v.number(),
                      v.description(
                        'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                      ),
                    ),
                    percentualDiscountValueList2: v.pipe(
                      v.number(),
                      v.description('Equivalent to `percentualDiscountValueList1`.'),
                    ),
                    percentualRewardValue: v.pipe(
                      v.number(),
                      v.description('Percentage value for rewards program.'),
                    ),
                    percentualShippingDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentage discount to be applied for shipping value.'),
                    ),
                    percentualTax: v.pipe(
                      v.number(),
                      v.description('Percentual Tax over purchase total value.'),
                    ),
                    products: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('Product ID.')),
                              name: v.pipe(v.string(), v.description('Product Name.')),
                            }),
                          ),
                          v.description('Object with information of the product.'),
                        ),
                      ),
                      v.description(
                        'Array composed by the products that will activate or deactivate the Tax.',
                      ),
                    ),
                    productsAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    productsSpecifications: v.pipe(
                      v.array(v.any()),
                      v.metadata({ deprecated: true }),
                    ),
                    quantityToAffectBuyTogether: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Quantity to affect **Buy Together** promotion.'),
                    ),
                    rebatePercentualDiscountValue: v.pipe(
                      v.number(),
                      v.description('Percentual Shipping Discount Value.'),
                    ),
                    restrictionsBins: v.pipe(
                      v.array(v.pipe(v.string(), v.description("Card's BIN."))),
                      v.description("The Tax will be applied if the card's BIN is given."),
                    ),
                    shippingPercentualTax: v.pipe(
                      v.number(),
                      v.description('Shipping Percentual Tax over purchase total value.'),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: v.pipe(
                      v.boolean(),
                      v.description('Should distribute the Tax among matched items.'),
                    ),
                    skus: v.pipe(
                      v.array(
                        v.pipe(
                          v.partial(
                            v.object({
                              id: v.pipe(v.string(), v.description('SKU ID.')),
                              name: v.pipe(v.string(), v.description('SKU Name.')),
                            }),
                          ),
                          v.description('Object with information of the SKU.'),
                        ),
                      ),
                      v.description(
                        'Array composed by the SKUs that will activate or deactivate the Tax.',
                      ),
                    ),
                    skusAreInclusive: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, this Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Tax not to be applied.',
                      ),
                    ),
                    skusGift: v.pipe(
                      v.partial(
                        v.object({
                          gifts: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Array with SKU Gifts IDs.'),
                          ),
                          quantitySelectable: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Quantity of SKU Gifts.'),
                          ),
                        }),
                      ),
                      v.description(
                        'SKU Gift Object. Total discount on the product value set as a gift.',
                      ),
                    ),
                    slasIds: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Shipping method.'))),
                      v.description(
                        'The Tax will be applied if the shipping method is the same as the one given.',
                      ),
                    ),
                    stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                    storesAreInclusive: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
                    totalValueCeling: v.pipe(
                      v.number(),
                      v.description('Maximum chart value to activate the Tax.'),
                    ),
                    totalValueFloor: v.pipe(
                      v.number(),
                      v.description('Minimum chart value to activate the Tax.'),
                    ),
                    totalValueIncludeAllItems: v.pipe(
                      v.boolean(),
                      v.metadata({ deprecated: true }),
                    ),
                    totalValueMode: v.pipe(
                      v.string(),
                      v.description(
                        "If products that are already receiving a Tax will be considered on the cart's total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.",
                      ),
                    ),
                    totalValuePurchase: v.pipe(
                      v.number(),
                      v.description(
                        'Total value a client must have in past orders to activate the Tax.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                      ),
                    ),
                    useNewProgressiveAlgorithm: v.pipe(
                      v.boolean(),
                      v.description('Use new progressive algorithm.'),
                    ),
                    zipCodeRanges: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            inclusive: v.pipe(
                              v.boolean(),
                              v.description(
                                'Defines if the zip code range is included in the Tax.',
                              ),
                            ),
                            zipCodeFrom: v.pipe(v.string(), v.description('Initial Zip Code.')),
                            zipCodeTo: v.pipe(v.string(), v.description('Final Zip Code.')),
                          }),
                        ),
                      ),
                      v.description('Range of the zip code that activate the Tax.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Promotion or Tax by ID',
      tags: ['Promotions and Taxes'],
    }),
    validator(
      'param',
      v.object({
        idCalculatorConfiguration: v.pipe(
          v.string(),
          v.metadata({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
        ),
      }),
    ),
    validator(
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
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          beginDateUtc: v.pipe(
                            v.string(),
                            v.description('Start date of the campaign audience in UTC format.'),
                          ),
                          endDateUtc: v.pipe(
                            v.string(),
                            v.description('End date of the campaign audience in UTC format.'),
                          ),
                          id: v.pipe(v.string(), v.description('Campaign audience ID.')),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the campaign audience is active (`true`) or not (`false`).',
                            ),
                          ),
                          isAndOperator: v.pipe(
                            v.boolean(),
                            v.description(
                              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                            ),
                          ),
                          isArchived: v.pipe(
                            v.boolean(),
                            v.description(
                              'Defines if the campaign audience is archived (`true`) or not (`false`).',
                            ),
                          ),
                          lastModified: v.pipe(
                            v.partial(
                              v.object({
                                dateUtc: v.pipe(
                                  v.string(),
                                  v.description('Date of the most recent update in UTC format.'),
                                ),
                                user: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Email of the user who updated the campaign audience for the latest time.',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Object with information about the most recent update of the campaign audience.',
                            ),
                          ),
                          name: v.pipe(v.string(), v.description('Campaign audience name.')),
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
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Affiliate Name.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Object with information of the affiliate.',
                                          ),
                                        ),
                                      ),
                                      v.description(
                                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                                      ),
                                    ),
                                    areSalesChannelIdsExclusive: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Defines if the trade policy IDs are exclusive.',
                                      ),
                                    ),
                                    brands: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              id: v.pipe(v.string(), v.description('Brand ID.')),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Brand Name.'),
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
                                    ),
                                    campaigns: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'Campaign Audiences that activate this promotion.',
                                      ),
                                    ),
                                    cardIssuers: v.pipe(
                                      v.array(v.any()),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    categories: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              id: v.pipe(v.string(), v.description('Category ID.')),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Category Name.'),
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
                                    ),
                                    clusterExpressions: v.pipe(
                                      v.array(
                                        v.pipe(v.string(), v.description('Cluster expression.')),
                                      ),
                                      v.description('An expression to use with clusters.'),
                                    ),
                                    clusterOperator: v.pipe(
                                      v.string(),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    collections: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              id: v.pipe(
                                                v.string(),
                                                v.description('Collection ID.'),
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Collection Name.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Object with information of the collection.',
                                          ),
                                        ),
                                      ),
                                      v.description(
                                        'Object composed by the collections that will activate or deactivate the campaign audience.',
                                      ),
                                    ),
                                    collections1BuyTogether: v.pipe(
                                      v.array(v.pipe(v.string(), v.description('Collection ID.'))),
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
                                    ),
                                    compareListPriceAndPrice: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'If the **List Price** and **Price** are the same.',
                                      ),
                                    ),
                                    coupon: v.pipe(
                                      v.array(v.any()),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    daysAgoOfPurchases: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Number of days that are considered to add the purchase history.',
                                      ),
                                    ),
                                    enableBuyTogetherPerSku: v.pipe(
                                      v.boolean(),
                                      v.description('Enable **Buy Together** per SKU.'),
                                    ),
                                    featured: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Defines if the target audience is featured (`true`) or not (`false`).',
                                      ),
                                    ),
                                    firstBuyIsProfileOptimistic: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Applies the discount even if the user is not logged.',
                                      ),
                                    ),
                                    giftListTypes: v.pipe(
                                      v.array(v.pipe(v.string(), v.description('Gift List Type.'))),
                                      v.description('Gifts List Type.'),
                                    ),
                                    id: v.pipe(v.string(), v.description('Target audience ID.')),
                                    idSellerIsInclusive: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Defines if at least one of the sellers must be valid to active the campaign audience.',
                                      ),
                                    ),
                                    idsSalesChannel: v.pipe(
                                      v.array(
                                        v.pipe(v.string(), v.description('Trade policy ID.')),
                                      ),
                                      v.description(
                                        'Array with all the trade policies that activate the campaign audience.',
                                      ),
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
                                    ),
                                    isFirstBuy: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        "Applies the discount only if it's a first buy.",
                                      ),
                                    ),
                                    isMinMaxInstallments: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                                      ),
                                    ),
                                    isSlaSelected: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                                      ),
                                    ),
                                    itemMaxPrice: v.pipe(
                                      v.number(),
                                      v.description('Maximum price of the item.'),
                                    ),
                                    itemMinPrice: v.pipe(
                                      v.number(),
                                      v.description('Minimum price of the item.'),
                                    ),
                                    listBrand1BuyTogether: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'Brand first list for the promotion **Buy Together.',
                                      ),
                                    ),
                                    listCategory1BuyTogether: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'Category first list for the promotion **Buy Together**.',
                                      ),
                                    ),
                                    listSku1BuyTogether: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'SKU first list for the promotion **Buy Together**.',
                                      ),
                                    ),
                                    listSku2BuyTogether: v.pipe(
                                      v.array(v.any()),
                                      v.description(
                                        'SKU second list for the promotion **Buy Together**.',
                                      ),
                                    ),
                                    marketingTags: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.string(),
                                          v.description('Campaign audience marketing tags.'),
                                        ),
                                      ),
                                      v.description(
                                        "Array with all the campaign audience's marketing tags.",
                                      ),
                                    ),
                                    marketingTagsAreNotInclusive: v.pipe(
                                      v.boolean(),
                                      v.description('Defines if marketing tags are not inclusive.'),
                                    ),
                                    maxInstallment: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Maximum value for installment.'),
                                    ),
                                    maxUsage: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Defines how many times the campaign audience can be used.',
                                      ),
                                    ),
                                    maxUsagePerClient: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Defines if the campaign audience can be used multiple times per client.',
                                      ),
                                    ),
                                    merchants: v.pipe(
                                      v.array(v.any()),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    minInstallment: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Minimum value for installment.'),
                                    ),
                                    minimumQuantityBuyTogether: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Minimum quantity for **Buy Together** promotion.',
                                      ),
                                    ),
                                    multipleUsePerClient: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Defines if the campaign audience can be used multiple times per client.',
                                      ),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('Target audience name.'),
                                    ),
                                    origin: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                                      ),
                                    ),
                                    paymentsMethods: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              id: v.pipe(
                                                v.string(),
                                                v.description('Payment Method ID.'),
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Payment Method Name.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Object with information of the Payment Method.',
                                          ),
                                        ),
                                      ),
                                      v.description('Array composed by all the Payments Methods.'),
                                    ),
                                    paymentsRules: v.pipe(
                                      v.array(v.any()),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    percentualDiscountValueList: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.number(),
                                          v.description('Percentual discount value.'),
                                        ),
                                      ),
                                      v.description('Percentual discount value list.'),
                                    ),
                                    products: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              id: v.pipe(v.string(), v.description('Product ID.')),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Product Name.'),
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
                                    ),
                                    productsSpecifications: v.pipe(
                                      v.array(v.any()),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    quantityToAffectBuyTogether: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Quantity to affect **Buy Together** promotion.',
                                      ),
                                    ),
                                    restrictionsBins: v.pipe(
                                      v.array(v.pipe(v.string(), v.description("Card's BIN."))),
                                      v.description(
                                        "The discount will be granted if the card's BIN is given.",
                                      ),
                                    ),
                                    shouldDistributeDiscountAmongMatchedItems: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Should distribute discount among matched items.',
                                      ),
                                    ),
                                    skus: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.partial(
                                            v.object({
                                              id: v.pipe(v.string(), v.description('SKU ID.')),
                                              name: v.pipe(v.string(), v.description('SKU Name.')),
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
                                    ),
                                    slasIds: v.pipe(
                                      v.array(
                                        v.pipe(v.string(), v.description('Shipping method.')),
                                      ),
                                      v.description(
                                        'The discount will be granted if the shipping method is the same as the one given.',
                                      ),
                                    ),
                                    stores: v.pipe(
                                      v.array(v.any()),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    storesAreInclusive: v.pipe(
                                      v.boolean(),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    totalValueCeling: v.pipe(
                                      v.number(),
                                      v.description(
                                        'Maximum chart value to active the campaign audience.',
                                      ),
                                    ),
                                    totalValueFloor: v.pipe(
                                      v.number(),
                                      v.description(
                                        'Minimum chart value to active the campaign audience.',
                                      ),
                                    ),
                                    totalValueIncludeAllItems: v.pipe(
                                      v.boolean(),
                                      v.metadata({ deprecated: true }),
                                    ),
                                    totalValueMode: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Total chart value to active the campaign audience.',
                                      ),
                                    ),
                                    totalValuePurchase: v.pipe(
                                      v.number(),
                                      v.description(
                                        'Total value a client must have in past orders to active the campaign audience.',
                                      ),
                                    ),
                                    useNewProgressiveAlgorithm: v.pipe(
                                      v.boolean(),
                                      v.description('Use new progressive algorithm.'),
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
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Zip code that applies the campaign audience.',
                                          ),
                                        ),
                                      ),
                                      v.description(
                                        'Range of the zip code that applies the campaign audience.',
                                      ),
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
                      v.description('Object containing information about the campaign audience.'),
                    ),
                  ),
                  v.description('Array of campaign audiences.'),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all campaign audiences',
      tags: ['Campaign Audiences'],
    }),
    validator(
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
                v.partial(
                  v.object({
                    beginDateUtc: v.pipe(
                      v.string(),
                      v.description('Start date of the campaign audience in UTC format.'),
                    ),
                    endDateUtc: v.pipe(
                      v.string(),
                      v.description('End date of the campaign audience in UTC format.'),
                    ),
                    id: v.pipe(v.string(), v.description('Campaign audience ID.')),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the campaign audience is active (`true`) or not (`false`).',
                      ),
                    ),
                    isAndOperator: v.pipe(
                      v.boolean(),
                      v.description(
                        'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                      ),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the campaign audience is archived (`true`) or not (`false`).',
                      ),
                    ),
                    lastModified: v.pipe(
                      v.partial(
                        v.object({
                          dateUtc: v.pipe(
                            v.string(),
                            v.description('Date of the most recent update in UTC format.'),
                          ),
                          user: v.pipe(
                            v.string(),
                            v.description(
                              'Email of the user who updated the campaign audience for the latest time.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Object with information about the most recent update of the campaign audience.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('Campaign audience name.')),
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
                                        id: v.pipe(v.string(), v.description('Affiliate ID.')),
                                        name: v.pipe(v.string(), v.description('Affiliate Name.')),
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
                                v.description('Defines if the trade policy IDs are exclusive.'),
                              ),
                              brands: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Brand ID.')),
                                        name: v.pipe(v.string(), v.description('Brand Name.')),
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
                              ),
                              campaigns: v.pipe(
                                v.array(v.any()),
                                v.description('Campaign Audiences that activate this promotion.'),
                              ),
                              cardIssuers: v.pipe(
                                v.array(v.any()),
                                v.metadata({ deprecated: true }),
                              ),
                              categories: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Category ID.')),
                                        name: v.pipe(v.string(), v.description('Category Name.')),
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
                              ),
                              clusterExpressions: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Cluster expression.'))),
                                v.description('An expression to use with clusters.'),
                              ),
                              clusterOperator: v.pipe(v.string(), v.metadata({ deprecated: true })),
                              collections: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Collection ID.')),
                                        name: v.pipe(v.string(), v.description('Collection Name.')),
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
                                v.array(v.pipe(v.string(), v.description('Collection ID.'))),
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
                              ),
                              compareListPriceAndPrice: v.pipe(
                                v.boolean(),
                                v.description('If the **List Price** and **Price** are the same.'),
                              ),
                              coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                              daysAgoOfPurchases: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of days that are considered to add the purchase history.',
                                ),
                              ),
                              enableBuyTogetherPerSku: v.pipe(
                                v.boolean(),
                                v.description('Enable **Buy Together** per SKU.'),
                              ),
                              featured: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if the target audience is feature (`true`) or not (`false`).',
                                ),
                              ),
                              firstBuyIsProfileOptimistic: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Applies the discount even if the user is not logged.',
                                ),
                              ),
                              giftListTypes: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Gift List Type.'))),
                                v.description('Gifts List Type.'),
                              ),
                              id: v.pipe(v.string(), v.description('Target audience ID.')),
                              idSellerIsInclusive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
                                ),
                              ),
                              idsSalesChannel: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Trade policy ID.'))),
                                v.description(
                                  'Array with all the trade policies that activate the campaign audience.',
                                ),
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
                              ),
                              isFirstBuy: v.pipe(
                                v.boolean(),
                                v.description("Applies the discount only if it's a first buy."),
                              ),
                              isMinMaxInstallments: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                                ),
                              ),
                              isSlaSelected: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                                ),
                              ),
                              itemMaxPrice: v.pipe(
                                v.number(),
                                v.description('Maximum price of the item.'),
                              ),
                              itemMinPrice: v.pipe(
                                v.number(),
                                v.description('Minimum price of the item.'),
                              ),
                              listBrand1BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description('Brand first list for the promotion **Buy Together.'),
                              ),
                              listCategory1BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'Category first list for the promotion **Buy Together**.',
                                ),
                              ),
                              listSku1BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description('SKU first list for the promotion **Buy Together**.'),
                              ),
                              listSku2BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'SKU second list for the promotion **Buy Together**.',
                                ),
                              ),
                              marketingTags: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.description('Campaign audience marketing tags.'),
                                  ),
                                ),
                                v.description(
                                  "Array with all the campaign audience's marketing tags.",
                                ),
                              ),
                              marketingTagsAreNotInclusive: v.pipe(
                                v.boolean(),
                                v.description('Defines if marketing tags are not inclusive.'),
                              ),
                              maxInstallment: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Maximum value for installment.'),
                              ),
                              maxUsage: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Defines how many times the campaign audience can be used.',
                                ),
                              ),
                              maxUsagePerClient: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Defines if the campaign audience can be used multiple times per client.',
                                ),
                              ),
                              merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                              minInstallment: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Minimum value for installment.'),
                              ),
                              minimumQuantityBuyTogether: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Minimum quantity for **Buy Together** promotion.'),
                              ),
                              multipleUsePerClient: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if the campaign audience can be used multiple times per client.',
                                ),
                              ),
                              name: v.pipe(v.string(), v.description('Target audience name.')),
                              origin: v.pipe(
                                v.string(),
                                v.description(
                                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                                ),
                              ),
                              paymentsMethods: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Payment Method ID.')),
                                        name: v.pipe(
                                          v.string(),
                                          v.description('Payment Method Name.'),
                                        ),
                                      }),
                                    ),
                                    v.description('Object with information of the Payment Method.'),
                                  ),
                                ),
                                v.description('Array composed by all the Payments Methods.'),
                              ),
                              paymentsRules: v.pipe(
                                v.array(v.any()),
                                v.metadata({ deprecated: true }),
                              ),
                              percentualDiscountValueList: v.pipe(
                                v.array(
                                  v.pipe(v.number(), v.description('Percentual discount value.')),
                                ),
                                v.description('Percentual discount value list.'),
                              ),
                              products: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Product ID.')),
                                        name: v.pipe(v.string(), v.description('Product Name.')),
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
                              ),
                              productsSpecifications: v.pipe(
                                v.array(v.any()),
                                v.metadata({ deprecated: true }),
                              ),
                              quantityToAffectBuyTogether: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Quantity to affect **Buy Together** promotion.'),
                              ),
                              restrictionsBins: v.pipe(
                                v.array(v.pipe(v.string(), v.description("Card's BIN."))),
                                v.description(
                                  "The discount will be granted if the card's BIN is given.",
                                ),
                              ),
                              shouldDistributeDiscountAmongMatchedItems: v.pipe(
                                v.boolean(),
                                v.description('Should distribute discount among matched items.'),
                              ),
                              skus: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('SKU ID.')),
                                        name: v.pipe(v.string(), v.description('SKU Name.')),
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
                              ),
                              slasIds: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Shipping method.'))),
                                v.description(
                                  'The discount will be granted if the shipping method is the same as the one given.',
                                ),
                              ),
                              stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                              storesAreInclusive: v.pipe(
                                v.boolean(),
                                v.metadata({ deprecated: true }),
                              ),
                              totalValueCeling: v.pipe(
                                v.number(),
                                v.description(
                                  'Maximum chart value to active the campaign audience.',
                                ),
                              ),
                              totalValueFloor: v.pipe(
                                v.number(),
                                v.description(
                                  'Minimum chart value to active the campaign audience.',
                                ),
                              ),
                              totalValueIncludeAllItems: v.pipe(
                                v.boolean(),
                                v.metadata({ deprecated: true }),
                              ),
                              totalValueMode: v.pipe(
                                v.string(),
                                v.description('Total chart value to active the campaign audience.'),
                              ),
                              totalValuePurchase: v.pipe(
                                v.number(),
                                v.description(
                                  'Total value a client must have in past orders to active the campaign audience.',
                                ),
                              ),
                              useNewProgressiveAlgorithm: v.pipe(
                                v.boolean(),
                                v.description('Use new progressive algorithm.'),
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
                                        ),
                                      }),
                                    ),
                                    v.description('Zip code that applies the campaign audience.'),
                                  ),
                                ),
                                v.description(
                                  'Range of the zip code that applies the campaign audience.',
                                ),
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create campaign audience',
      tags: ['Campaign Audiences'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    beginDateUtc: v.pipe(
                      v.string(),
                      v.description('Start date of the campaign audience in UTC format.'),
                    ),
                    endDateUtc: v.pipe(
                      v.string(),
                      v.description('End date of the campaign audience in UTC format.'),
                    ),
                    id: v.pipe(v.string(), v.description('Campaign audience ID.')),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the campaign audience is active (`true`) or not (`false`).',
                      ),
                    ),
                    isAndOperator: v.pipe(
                      v.boolean(),
                      v.description(
                        'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                      ),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description(
                        'Defines if the campaign audience is archived (`true`) or not (`false`).',
                      ),
                    ),
                    lastModified: v.pipe(
                      v.partial(
                        v.object({
                          dateUtc: v.pipe(
                            v.string(),
                            v.description('Date of the most recent update in UTC format.'),
                          ),
                          user: v.pipe(
                            v.string(),
                            v.description(
                              'Email of the user who updated the campaign audience for the latest time.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Object with information about the most recent update of the campaign audience.',
                      ),
                    ),
                    name: v.pipe(v.string(), v.description('Campaign audience name.')),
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
                                        id: v.pipe(v.string(), v.description('Affiliate ID.')),
                                        name: v.pipe(v.string(), v.description('Affiliate Name.')),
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
                                v.description('Defines if the trade policy IDs are exclusive.'),
                              ),
                              brands: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Brand ID.')),
                                        name: v.pipe(v.string(), v.description('Brand Name.')),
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
                              ),
                              campaigns: v.pipe(
                                v.array(v.any()),
                                v.description('Campaign Audiences that activate this promotion.'),
                              ),
                              cardIssuers: v.pipe(
                                v.array(v.any()),
                                v.metadata({ deprecated: true }),
                              ),
                              categories: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Category ID.')),
                                        name: v.pipe(v.string(), v.description('Category Name.')),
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
                              ),
                              clusterExpressions: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Cluster expression.'))),
                                v.description('An expression to use with clusters.'),
                              ),
                              collections: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Collection ID.')),
                                        name: v.pipe(v.string(), v.description('Collection Name.')),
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
                                v.array(v.pipe(v.string(), v.description('Collection ID.'))),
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
                              ),
                              compareListPriceAndPrice: v.pipe(
                                v.boolean(),
                                v.description('If the **List Price** and **Price** are the same.'),
                              ),
                              coupon: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                              daysAgoOfPurchases: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of days that are considered to add the purchase history.',
                                ),
                              ),
                              enableBuyTogetherPerSku: v.pipe(
                                v.boolean(),
                                v.description('Enable **Buy Together** per SKU.'),
                              ),
                              featured: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if the target audience is featured (`true`) or not (`false`).',
                                ),
                              ),
                              firstBuyIsProfileOptimistic: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Applies the discount even if the user is not logged.',
                                ),
                              ),
                              giftListTypes: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Gift List Type.'))),
                                v.description('Gifts List Type.'),
                              ),
                              id: v.pipe(v.string(), v.description('Target audience ID.')),
                              idSellerIsInclusive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
                                ),
                              ),
                              idsSalesChannel: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Trade policy ID.'))),
                                v.description(
                                  'Array with all the trade policies that activate the campaign audience.',
                                ),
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
                              ),
                              isFirstBuy: v.pipe(
                                v.boolean(),
                                v.description("Applies the discount only if it's a first buy."),
                              ),
                              isMinMaxInstallments: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                                ),
                              ),
                              isSlaSelected: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                                ),
                              ),
                              itemMaxPrice: v.pipe(
                                v.number(),
                                v.description('Maximum price of the item.'),
                              ),
                              itemMinPrice: v.pipe(
                                v.number(),
                                v.description('Minimum price of the item.'),
                              ),
                              listBrand1BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description('Brand first list for the promotion **Buy Together.'),
                              ),
                              listCategory1BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'Category first list for the promotion **Buy Together**.',
                                ),
                              ),
                              listSku1BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description('SKU first list for the promotion **Buy Together**.'),
                              ),
                              listSku2BuyTogether: v.pipe(
                                v.array(v.any()),
                                v.description(
                                  'SKU second list for the promotion **Buy Together**.',
                                ),
                              ),
                              marketingTags: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.string(),
                                    v.description('Campaign audience marketing tags.'),
                                  ),
                                ),
                                v.description(
                                  "Array with all the campaign audience's marketing tags.",
                                ),
                              ),
                              marketingTagsAreNotInclusive: v.pipe(
                                v.boolean(),
                                v.description('Defines if marketing tags are not inclusive.'),
                              ),
                              maxInstallment: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Maximum value for installment.'),
                              ),
                              maxUsage: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Defines how many times the campaign audience can be used.',
                                ),
                              ),
                              maxUsagePerClient: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Defines if the campaign audience can be used multiple times per client.',
                                ),
                              ),
                              merchants: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                              minInstallment: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Minimum value for installment.'),
                              ),
                              minimumQuantityBuyTogether: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Minimum quantity for **Buy Together** promotion.'),
                              ),
                              multipleUsePerClient: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Defines if the campaign audience can be used multiple times per client.',
                                ),
                              ),
                              name: v.pipe(v.string(), v.description('Target audience name.')),
                              origin: v.pipe(
                                v.string(),
                                v.description(
                                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                                ),
                              ),
                              paymentsMethods: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Payment Method ID.')),
                                        name: v.pipe(
                                          v.string(),
                                          v.description('Payment Method Name.'),
                                        ),
                                      }),
                                    ),
                                    v.description('Object with information of the Payment Method.'),
                                  ),
                                ),
                                v.description('Array composed by all the Payments Methods.'),
                              ),
                              paymentsRules: v.pipe(
                                v.array(v.any()),
                                v.metadata({ deprecated: true }),
                              ),
                              percentualDiscountValueList: v.pipe(
                                v.array(
                                  v.pipe(v.number(), v.description('Percentual discount value.')),
                                ),
                                v.description('Percentual discount value list.'),
                              ),
                              products: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Product ID.')),
                                        name: v.pipe(v.string(), v.description('Product Name.')),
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
                              ),
                              productsSpecifications: v.pipe(
                                v.array(v.any()),
                                v.metadata({ deprecated: true }),
                              ),
                              quantityToAffectBuyTogether: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Quantity to affect **Buy Together** promotion.'),
                              ),
                              restrictionsBins: v.pipe(
                                v.array(v.pipe(v.string(), v.description("Card's BIN."))),
                                v.description(
                                  "The discount will be granted if the card's BIN is given.",
                                ),
                              ),
                              shouldDistributeDiscountAmongMatchedItems: v.pipe(
                                v.boolean(),
                                v.description('Should distribute discount among matched items.'),
                              ),
                              skus: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('SKU ID.')),
                                        name: v.pipe(v.string(), v.description('SKU Name.')),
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
                              ),
                              slasIds: v.pipe(
                                v.array(v.pipe(v.string(), v.description('Shipping method.'))),
                                v.description(
                                  'The discount will be granted if the shipping method is the same as the one given.',
                                ),
                              ),
                              stores: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
                              storesAreInclusive: v.pipe(
                                v.boolean(),
                                v.metadata({ deprecated: true }),
                              ),
                              totalValueCeling: v.pipe(
                                v.number(),
                                v.description(
                                  'Maximum chart value to active the campaign audience.',
                                ),
                              ),
                              totalValueFloor: v.pipe(
                                v.number(),
                                v.description(
                                  'Minimum chart value to active the campaign audience.',
                                ),
                              ),
                              totalValueIncludeAllItems: v.pipe(
                                v.boolean(),
                                v.metadata({ deprecated: true }),
                              ),
                              totalValueMode: v.pipe(
                                v.string(),
                                v.description('Total chart value to active the campaign audience.'),
                              ),
                              totalValuePurchase: v.pipe(
                                v.number(),
                                v.description(
                                  'Total value a client must have in past orders to active the campaign audience.',
                                ),
                              ),
                              useNewProgressiveAlgorithm: v.pipe(
                                v.boolean(),
                                v.description('Use new progressive algorithm.'),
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
                                        ),
                                      }),
                                    ),
                                    v.description('Zip code that applies the campaign audience.'),
                                  ),
                                ),
                                v.description(
                                  'Range of the zip code that applies the campaign audience.',
                                ),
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
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get campaign audience configuration',
      tags: ['Campaign Audiences'],
    }),
    validator(
      'param',
      v.object({
        campaignId: v.pipe(
          v.string(),
          v.metadata({ examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'] }),
        ),
      }),
    ),
    validator(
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
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        couponCode: v.pipe(v.string(), v.description('Coupon code.')),
                        expirationIntervalPerUse: v.pipe(
                          v.string(),
                          v.description('Coupon expiration interval per use.'),
                        ),
                        isArchived: v.pipe(
                          v.boolean(),
                          v.description(
                            'Defines if the coupon is archived (`true`) or not (`false`).',
                          ),
                        ),
                        lastModifiedUtc: v.pipe(
                          v.string(),
                          v.description(
                            'Date and time of the last update of the coupon in UTC format.',
                          ),
                        ),
                        maxItemsPerClient: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Maximum items per client that the coupon can be applied.'),
                        ),
                        utmCampaign: v.pipe(v.string(), v.description('UTM campaign code.')),
                        utmSource: v.pipe(v.string(), v.description('UTM source code.')),
                      }),
                    ),
                    v.description('Object with information about the coupon.'),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all coupons',
      tags: ['Coupons'],
    }),
    validator(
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
                v.partial(
                  v.object({
                    couponCode: v.pipe(v.string(), v.description('Coupon code.')),
                    expirationIntervalPerUse: v.pipe(
                      v.string(),
                      v.description('Coupon expiration interval per use.'),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
                    ),
                    lastModifiedUtc: v.pipe(
                      v.string(),
                      v.description(
                        'Date and time of the last update of the coupon in UTC format.',
                      ),
                    ),
                    maxItemsPerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum items per client that the coupon can be applied.'),
                    ),
                    utmCampaign: v.pipe(v.string(), v.description('UTM campaign code.')),
                    utmSource: v.pipe(v.string(), v.description('UTM source code.')),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update coupon',
      tags: ['Coupons'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    couponCode: v.pipe(v.string(), v.description('Coupon code.')),
                    expirationIntervalPerUse: v.pipe(
                      v.string(),
                      v.description('Coupon expiration interval per use.'),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
                    ),
                    lastModifiedUtc: v.pipe(
                      v.string(),
                      v.description(
                        'Date and time of the last update of the coupon in UTC format.',
                      ),
                    ),
                    maxItemsPerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum items per client that the coupon can be applied.'),
                    ),
                    utmCampaign: v.pipe(v.string(), v.description('UTM campaign code.')),
                    utmSource: v.pipe(v.string(), v.description('UTM source code.')),
                  }),
                ),
              ),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Create coupon',
      tags: ['Coupons'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    couponCode: v.pipe(v.string(), v.description('Coupon code.')),
                    hostName: v.pipe(v.string(), v.description('Name of the store.')),
                    profileUsages: v.pipe(
                      v.partial(
                        v.object({
                          profileId: v.pipe(
                            v.partial(
                              v.object({
                                orderUsage: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          orderId: v.pipe(v.string(), v.description('Order ID.')),
                                          usageDateUtc: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Date and time when the coupon was used in the order in UTC format.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Object with information about the order that the coupon was used.',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Array with all the orders that the coupon was used.',
                                  ),
                                ),
                              }),
                            ),
                            v.description('Profile ID.'),
                          ),
                        }),
                      ),
                      v.description('Object with information where and when the coupon was used.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get coupon usage',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['test'] })) }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    couponCode: v.pipe(v.string(), v.description('Coupon code.')),
                    expirationIntervalPerUse: v.pipe(
                      v.string(),
                      v.description('Coupon expiration interval per use.'),
                    ),
                    isArchived: v.pipe(
                      v.boolean(),
                      v.description('Defines if the coupon is archived (`true`) or not (`false`).'),
                    ),
                    lastModifiedUtc: v.pipe(
                      v.string(),
                      v.description(
                        'Date and time of the last update of the coupon in UTC format.',
                      ),
                    ),
                    maxItemsPerClient: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Maximum items per client that the coupon can be applied.'),
                    ),
                    utmCampaign: v.pipe(v.string(), v.description('UTM campaign code.')),
                    utmSource: v.pipe(v.string(), v.description('UTM source code.')),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['promo10'] })) }),
    ),
    validator(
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
                v.pipe(
                  v.array(v.pipe(v.string(), v.description('Coupon code.'))),
                  v.description('Array with the generated coupon codes.'),
                ),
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        'Creates a Multiple SKU Promotion. This scenario allows to create a single promotion for multiples SKUs with the Percentage Effect. \r\n> ⚠️ \r\n>\r\n> The limit of SKUs on a Multiple Effects promotion is 400.',
      responses: { '200': { description: 'OK' } },
      summary: 'Create Multiple SKU Promotion',
      tags: ['Promotions and Taxes'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates information from a Multiple SKU Promotion. This scenario allows to create a single promotion for multiples SKUs with the Percentage Effect.  \r\n> ⚠️ \r\n>\r\n> The limit of SKUs on a Multiple Effects promotion is 400.',
      responses: { '202': { description: 'Accepted' } },
      summary: 'Update Multiple SKU Promotion',
      tags: ['Promotions and Taxes'],
    }),
    validator(
      'param',
      v.object({
        promotionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'] }),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      description:
        'Creates multiple coupons with different coupon codes. This endpoint has a throttling of 60 requests per minute.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['promobf'],
              schema: resolver(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Coupon code.'),
                      v.metadata({ examples: ['promobf'] }),
                    ),
                  ),
                  v.description('Array with the coupon codes that were created.'),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create multiple coupons',
      tags: ['Coupons'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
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
                v.partial(
                  v.object({
                    archivedItems: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Archived item.'))),
                      v.description('Archived items.'),
                    ),
                    disabledItems: v.pipe(
                      v.array(v.pipe(v.string(), v.description('Disabled item.'))),
                      v.description('Disabled items.'),
                    ),
                    items: GetTaxesSchema,
                    limitConfiguration: v.pipe(
                      v.partial(
                        v.object({
                          activesCount: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Actives count.'),
                          ),
                          limit: v.pipe(v.pipe(v.number(), v.integer()), v.description('Limit.')),
                        }),
                      ),
                      v.description('Limit configuration.'),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get All Taxes',
      tags: ['Promotions and Taxes'],
    }),
    validator(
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
    describeRoute({
      description: 'Unarchives a Promotion or Tax by its ID.',
      operationId: 'UnarchivePromotion',
      responses: { '204': { description: 'No Content' } },
      summary: 'Unarchive Promotion or Tax',
      tags: ['Promotions and Taxes'],
    }),
    validator(
      'param',
      v.object({
        idCalculatorConfiguration: v.pipe(
          v.string(),
          v.metadata({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
        ),
      }),
    ),
    validator(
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
    describeRoute({
      description: 'Unarchives a specifc coupon by its coupon code.',
      operationId: 'Unarchivebycouponcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: 'test',
              schema: resolver(v.pipe(v.string(), v.description('Coupon code.'))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      v.object({ couponCode: v.pipe(v.string(), v.metadata({ examples: ['test'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
