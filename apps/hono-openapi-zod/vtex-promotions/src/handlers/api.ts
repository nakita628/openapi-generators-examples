import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z
                  .object({ items: GetPromotionsSchema.exactOptional() })
                  .meta({ description: 'Response object.' }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
      z.object({
        idCalculatorConfiguration: z
          .string()
          .meta({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.object({
                  couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
                  expirationIntervalPerUse: z
                    .string()
                    .meta({ description: 'Coupon expiration interval per use.' })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  lastModifiedUtc: z
                    .string()
                    .meta({
                      description: 'Date and time of the last update of the coupon in UTC format.',
                    })
                    .exactOptional(),
                  maxItemsPerClient: z
                    .int()
                    .meta({
                      description: 'Maximum items per client that the coupon can be applied.',
                    })
                    .exactOptional(),
                  utmCampaign: z
                    .string()
                    .meta({ description: 'UTM campaign code.' })
                    .exactOptional(),
                  utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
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
    validator('param', z.object({ couponCode: z.string().meta({ examples: ['promo10'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.string().meta({ description: 'Coupon code of the archived coupon.' }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator('param', z.object({ couponCode: z.string().meta({ examples: ['test'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z
                  .object({ items: GetTaxesSchema.exactOptional() })
                  .meta({ description: 'Response object.' }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.object({
                  archivedItems: z
                    .array(z.string().meta({ description: 'Archived item.' }))
                    .meta({ description: 'Archived items.' })
                    .exactOptional(),
                  disabledItems: z
                    .array(z.any())
                    .meta({ description: 'Disabled items.' })
                    .exactOptional(),
                  items: GetPromotionsSchema.exactOptional(),
                  limitConfiguration: z
                    .object({
                      activesCount: z.int().meta({ description: 'Actives count.' }).exactOptional(),
                      limit: z.int().meta({ description: 'Limit.' }).exactOptional(),
                    })
                    .meta({ description: 'Limit configuration.' })
                    .exactOptional(),
                  limitConfigurationMaxPrice: z
                    .object({
                      activesCount: z.int().meta({ description: 'Actives count.' }).exactOptional(),
                      limit: z.int().meta({ description: 'Limit.' }).exactOptional(),
                    })
                    .meta({ description: 'Limit configuration max price.' })
                    .exactOptional(),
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.object({
                  absoluteShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Maximum shipping value.' })
                    .exactOptional(),
                  accumulateWithManualPrice: z
                    .boolean()
                    .meta({
                      description:
                        'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
                    })
                    .exactOptional(),
                  activateGiftsMultiplier: z
                    .boolean()
                    .meta({ description: 'If set as `true`, it activates gifts Multiplier.' })
                    .exactOptional(),
                  activeDaysOfWeek: z
                    .array(
                      z
                        .string()
                        .meta({ description: 'Day of the week that the promotion will be valid.' }),
                    )
                    .meta({
                      description: 'Defines which days of the week the promotion will applied.',
                    })
                    .exactOptional(),
                  affiliates: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the affiliate.' }),
                    )
                    .meta({
                      description:
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                    })
                    .exactOptional(),
                  applyToAllShippings: z
                    .boolean()
                    .meta({ description: 'Promotion will be applied to all kind of shipping.' })
                    .exactOptional(),
                  areSalesChannelIdsExclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  beginDateUtc: z
                    .string()
                    .meta({ description: 'Promotion Begin Date (UTC).' })
                    .exactOptional(),
                  brands: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the brand.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the brands that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  brandsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  campaigns: z
                    .array(z.any())
                    .meta({ description: 'Campaign Audiences that activate this promotion.' })
                    .exactOptional(),
                  cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  categories: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the category.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the categories that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  categoriesAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  clusterExpressions: z
                    .array(z.string().meta({ description: 'Cluster expression.' }))
                    .meta({ description: 'An expression to use with clusters.' })
                    .exactOptional(),
                  collections: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Collection Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the collection.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the collections that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  collections1BuyTogether: z
                    .array(z.string().meta({ description: 'Collection ID.' }))
                    .meta({
                      description:
                        'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                    })
                    .exactOptional(),
                  collections2BuyTogether: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  collectionsIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  compareListPriceAndPrice: z
                    .boolean()
                    .meta({ description: 'If the **List Price** and **Price** are the same.' })
                    .exactOptional(),
                  conditionsIds: z
                    .array(z.string().meta({ description: 'Condition ID.' }))
                    .meta({ description: 'Array with conditions IDs.' })
                    .exactOptional(),
                  coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  cumulative: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  daysAgoOfPurchases: z
                    .int()
                    .meta({
                      description:
                        'Number of days that are considered to add the purchase history.',
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Promotion internal description.' })
                    .exactOptional(),
                  disableDeal: z.boolean().meta({ deprecated: true }).exactOptional(),
                  discountType: z
                    .string()
                    .meta({ description: 'The type of discount that will apply to the promotion.' })
                    .exactOptional(),
                  enableBuyTogetherPerSku: z
                    .boolean()
                    .meta({ description: 'Enable **Buy Together** per SKU.' })
                    .exactOptional(),
                  endDateUtc: z
                    .string()
                    .meta({ description: 'Promotion End Date (UTC).' })
                    .exactOptional(),
                  firstBuyIsProfileOptimistic: z
                    .boolean()
                    .meta({ description: 'Applies the discount even if the user is not logged.' })
                    .exactOptional(),
                  giftListTypes: z
                    .array(z.string().meta({ description: 'Gift List Type.' }))
                    .meta({ description: 'Gifts List Type.' })
                    .exactOptional(),
                  idCalculatorConfiguration: z
                    .string()
                    .meta({ description: 'Promotion ID.' })
                    .exactOptional(),
                  idSeller: z.string().meta({ description: 'Seller Name.' }).exactOptional(),
                  idSellerIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  idsSalesChannel: z
                    .array(z.string().meta({ description: 'Trade Policy ID.' }))
                    .meta({ description: 'List of Trade Policies that activate this promotion.' })
                    .exactOptional(),
                  installment: z.int().meta({ deprecated: true }).exactOptional(),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
                    })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description:
                        'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
                    })
                    .exactOptional(),
                  isDifferentListPriceAndPrice: z
                    .boolean()
                    .meta({
                      description:
                        'Applies the promotion only if the list price and price is different.',
                    })
                    .exactOptional(),
                  isFeatured: z
                    .boolean()
                    .meta({
                      description:
                        "Insert a flag with the promotion name used in the product's window display and page.",
                    })
                    .exactOptional(),
                  isFirstBuy: z
                    .boolean()
                    .meta({ description: "Applies the discount only if it's a first buy." })
                    .exactOptional(),
                  isMinMaxInstallments: z
                    .boolean()
                    .meta({
                      description:
                        'Set if the promotion will be applied considering a minimum and maximum values for installments.',
                    })
                    .exactOptional(),
                  isSlaSelected: z
                    .boolean()
                    .meta({
                      description:
                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                    })
                    .exactOptional(),
                  itemMaxPrice: z
                    .number()
                    .meta({ description: 'Maximum price of the item.' })
                    .exactOptional(),
                  itemMinPrice: z
                    .number()
                    .meta({ description: 'Minimum price of the item.' })
                    .exactOptional(),
                  lastModified: z
                    .string()
                    .meta({ description: 'When the Promotion was last modified.' })
                    .exactOptional(),
                  listSku1BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  listSku2BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  marketingTags: z
                    .array(z.string().meta({ description: 'Promotion Marketing tag.' }))
                    .meta({ description: 'Promotion Marketing tags.' })
                    .exactOptional(),
                  marketingTagsAreNotInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  maxInstallment: z
                    .int()
                    .meta({ description: 'Maximum value for installment.' })
                    .exactOptional(),
                  maxNumberOfAffectedItems: z
                    .int()
                    .meta({ description: 'The maximum number of affected items for a promotion.' })
                    .exactOptional(),
                  maxNumberOfAffectedItemsGroupKey: z
                    .string()
                    .meta({
                      description:
                        'The maximum number of affected items by group key for a promotion.',
                    })
                    .exactOptional(),
                  maxPricesPerItems: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  maxUsage: z
                    .int()
                    .meta({ description: 'Defines how many times the promotion can be used.' })
                    .exactOptional(),
                  maxUsagePerClient: z
                    .int()
                    .meta({
                      description:
                        'Defines if the promotion can be used multiple times per client.',
                    })
                    .exactOptional(),
                  maximumUnitPriceDiscount: z
                    .number()
                    .meta({
                      description:
                        'The maximum price for each item of the purchase will be the price set up.',
                    })
                    .exactOptional(),
                  merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  minInstallment: z
                    .int()
                    .meta({ description: 'Minimum value for installment.' })
                    .exactOptional(),
                  minimumQuantityBuyTogether: z
                    .int()
                    .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
                    .exactOptional(),
                  multipleUsePerClient: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the promotion can be used multiple times per client.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Promotion Name.' }).exactOptional(),
                  newOffset: z
                    .number()
                    .meta({ description: 'New time offset from UTC in seconds.' })
                    .exactOptional(),
                  nominalDiscountValue: z
                    .number()
                    .meta({
                      description: 'Exact discount to be applied for the total purchase value.',
                    })
                    .exactOptional(),
                  nominalRewardValue: z
                    .number()
                    .meta({ description: 'Nominal value for rewards program.' })
                    .exactOptional(),
                  nominalShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Exact discount to be applied for the shipping value.' })
                    .exactOptional(),
                  nominalTax: z.number().meta({ description: 'Nominal Tax.' }).exactOptional(),
                  offset: z
                    .int()
                    .meta({ description: 'Time offset from UTC in seconds.' })
                    .exactOptional(),
                  orderStatusRewardValue: z
                    .string()
                    .meta({ description: 'Order status reward value.' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .meta({
                      description:
                        'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    })
                    .exactOptional(),
                  paymentsMethods: z
                    .array(
                      z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Payment Method ID.' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Payment Method Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the Payment Method.' }),
                    )
                    .meta({ description: 'Array composed by all the Payments Methods.' })
                    .exactOptional(),
                  paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  percentualDiscountValue: z
                    .number()
                    .meta({
                      description: 'Percentage discount to be applied for total purchase value.',
                    })
                    .exactOptional(),
                  percentualDiscountValueList: z
                    .array(z.number().meta({ description: 'Percentual discount value.' }))
                    .meta({ description: 'Percentual discount value list.' })
                    .exactOptional(),
                  percentualDiscountValueList1: z
                    .number()
                    .meta({
                      description:
                        'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                    })
                    .exactOptional(),
                  percentualDiscountValueList2: z
                    .number()
                    .meta({ description: 'Equivalent to `percentualDiscountValueList1`.' })
                    .exactOptional(),
                  percentualRewardValue: z
                    .number()
                    .meta({ description: 'Percentage value for rewards program.' })
                    .exactOptional(),
                  percentualShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Percentage discount to be applied for shipping value.' })
                    .exactOptional(),
                  percentualTax: z
                    .number()
                    .meta({ description: 'Percentual Tax over purchase total value.' })
                    .exactOptional(),
                  products: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the product.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the products that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  productsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  productsSpecifications: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  quantityToAffectBuyTogether: z
                    .int()
                    .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
                    .exactOptional(),
                  rebatePercentualDiscountValue: z
                    .number()
                    .meta({ description: 'Percentual Shipping Discount Value.' })
                    .exactOptional(),
                  restrictionsBins: z
                    .array(z.string().meta({ description: "Card's BIN." }))
                    .meta({
                      description: "The discount will be granted if the card's BIN is given.",
                    })
                    .exactOptional(),
                  shippingPercentualTax: z
                    .number()
                    .meta({ description: 'Shipping Percentual Tax over purchase total value.' })
                    .exactOptional(),
                  shouldDistributeDiscountAmongMatchedItems: z
                    .boolean()
                    .meta({ description: 'Should distribute discount among matched items.' })
                    .exactOptional(),
                  skus: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the SKU.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the SKUs that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  skusAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  skusGift: z
                    .object({
                      gifts: z
                        .int()
                        .meta({ description: 'Array with SKU Gifts IDs.' })
                        .exactOptional(),
                      quantitySelectable: z
                        .int()
                        .meta({ description: 'Quantity of SKU Gifts.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'SKU Gift Object. Total discount on the product value set as a gift.',
                    })
                    .exactOptional(),
                  slasIds: z
                    .array(z.string().meta({ description: 'Shipping method.' }))
                    .meta({
                      description:
                        'The discount will be granted if the shipping method is the same as the one given.',
                    })
                    .exactOptional(),
                  stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueCeling: z
                    .number()
                    .meta({ description: 'Maximum chart value to activate the promotion.' })
                    .exactOptional(),
                  totalValueFloor: z
                    .number()
                    .meta({ description: 'Minimum chart value to activate the promotion.' })
                    .exactOptional(),
                  totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueMode: z
                    .string()
                    .meta({
                      description:
                        'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                    })
                    .exactOptional(),
                  totalValuePurchase: z
                    .number()
                    .meta({
                      description:
                        'Total value a client must have in past orders to active the promotion.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                    })
                    .exactOptional(),
                  useNewProgressiveAlgorithm: z
                    .boolean()
                    .meta({ description: 'Use new progressive algorithm.' })
                    .exactOptional(),
                  utmCampaign: z
                    .string()
                    .meta({ description: 'Coupon utmCampaign code.' })
                    .exactOptional(),
                  utmSource: z
                    .string()
                    .meta({ description: 'Coupon utmSource code.' })
                    .exactOptional(),
                  zipCodeRanges: z
                    .array(z.any())
                    .meta({ description: 'Range of the zip code that applies the promotion.' })
                    .exactOptional(),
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        absoluteShippingDiscountValue: z
          .number()
          .meta({ description: 'Maximum shipping value.', examples: [0] })
          .exactOptional(),
        accumulateWithManualPrice: z
          .boolean()
          .meta({
            description:
              'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
            examples: [false],
          })
          .exactOptional(),
        activateGiftsMultiplier: z
          .boolean()
          .meta({
            description: 'If set as `true`, it activates gifts Multiplier.',
            examples: [false],
          })
          .exactOptional(),
        activeDaysOfWeek: z
          .array(
            z
              .string()
              .meta({
                description: 'Day of the week that the Promotion or Tax will be valid.',
                examples: ['Monday'],
              }),
          )
          .meta({
            description: 'Defines which days of the week the Promotion or Tax will applied.',
          })
          .exactOptional(),
        affiliates: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'Affiliate ID.', examples: ['1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Affiliate Name.', examples: ['Amazon'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the affiliate.' }),
          )
          .meta({
            description:
              'Marketplace order identifier. The discount will apply to selected affiliates.',
          })
          .exactOptional(),
        applyToAllShippings: z
          .boolean()
          .meta({
            description: 'Promotion or Tax will be applied to all kind of shipping.',
            examples: [false],
          })
          .exactOptional(),
        areSalesChannelIdsExclusive: z
          .boolean()
          .meta({
            description:
              'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          })
          .exactOptional(),
        beginDateUtc: z
          .string()
          .meta({
            description: 'Promotion or Tax Begin Date (UTC).',
            examples: ['2020-05-01T18:47:15.89Z'],
          })
          .exactOptional(),
        brands: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'Brand ID.', examples: ['1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Brand Name.', examples: ['Brand (1)'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the brand.' }),
          )
          .meta({
            description:
              'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
          })
          .exactOptional(),
        brandsAreInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          })
          .exactOptional(),
        campaigns: z
          .array(z.any())
          .meta({
            description: 'Campaign Audiences that activate this Promotion or Tax.',
            examples: [['Campaign Audience test']],
          })
          .exactOptional(),
        cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        categories: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'Category ID.', examples: ['1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Category Name.', examples: ['Vinhos Tintos (1)'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the category.' }),
          )
          .meta({
            description:
              'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
          })
          .exactOptional(),
        categoriesAreInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          })
          .exactOptional(),
        clusterExpressions: z
          .array(
            z.string().meta({ description: 'Cluster expression.', examples: ['birthday=true'] }),
          )
          .meta({ description: 'An expression to use with clusters.' })
          .exactOptional(),
        collections: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'Collection ID.', examples: ['1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Collection Name.', examples: ['Collection (1)'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the collection.' }),
          )
          .meta({
            description:
              'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
          })
          .exactOptional(),
        collections1BuyTogether: z
          .array(z.string().meta({ description: 'Collection ID.', examples: ['1'] }))
          .meta({
            description:
              'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
          })
          .exactOptional(),
        collections2BuyTogether: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        collectionsIsInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          })
          .exactOptional(),
        compareListPriceAndPrice: z
          .boolean()
          .meta({
            description: 'If the **List Price** and **Price** are the same.',
            examples: [false],
          })
          .exactOptional(),
        conditionsIds: z
          .array(z.string().meta({ description: 'Condition ID.', examples: ['1'] }))
          .meta({ description: 'Array with conditions IDs.' })
          .exactOptional(),
        coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        cumulative: z
          .boolean()
          .meta({
            description:
              'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
            examples: [false],
          })
          .exactOptional(),
        daysAgoOfPurchases: z
          .int()
          .meta({
            description: 'Number of days that are considered to add the purchase history.',
            examples: [0],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Internal description of the Promotion or Tax.',
            examples: ['Description of the promotion.'],
          })
          .exactOptional(),
        disableDeal: z.boolean().meta({ deprecated: true }).exactOptional(),
        discountType: z
          .string()
          .meta({
            description: 'The type of discount that will apply to the promotion.',
            examples: ['percentual'],
          })
          .exactOptional(),
        enableBuyTogetherPerSku: z
          .boolean()
          .meta({ description: 'Enable **Buy Together** per SKU.', examples: [false] })
          .exactOptional(),
        endDateUtc: z
          .string()
          .meta({
            description: 'Promotion or Tax End Date (UTC).',
            examples: ['2020-05-01T18:47:15.89Z'],
          })
          .exactOptional(),
        firstBuyIsProfileOptimistic: z
          .boolean()
          .meta({
            description: 'Applies the discount even if the user is not logged.',
            examples: [false],
          })
          .exactOptional(),
        giftListTypes: z
          .array(z.string().meta({ description: 'Gift List Type.', examples: ['Gift SKU'] }))
          .meta({ description: 'Gifts List Type.' })
          .exactOptional(),
        idCalculatorConfiguration: z
          .string()
          .meta({
            description: 'Promotion ID or Tax ID.',
            examples: ['ba087fa9-8587-44b3-8ef1-ade8d053e9e9'],
          })
          .exactOptional(),
        idSeller: z
          .string()
          .meta({ description: 'Seller Name.', examples: ['1'] })
          .exactOptional(),
        idSellerIsInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          })
          .exactOptional(),
        idsSalesChannel: z
          .array(z.string().meta({ description: 'Trade Policy ID.', examples: ['Principal'] }))
          .meta({ description: 'List of Trade Policies that activate this Promotion or Tax.' })
          .exactOptional(),
        installment: z.int().meta({ deprecated: true }).exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description:
              'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
            examples: [true],
          })
          .exactOptional(),
        isArchived: z
          .boolean()
          .meta({
            description:
              'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
            examples: [false],
          })
          .exactOptional(),
        isDifferentListPriceAndPrice: z
          .boolean()
          .meta({
            description:
              'Applies the Promotion or Tax only if the list price and price is different.',
            examples: [false],
          })
          .exactOptional(),
        isFeatured: z
          .boolean()
          .meta({
            description:
              "Insert a flag with the promotion name used in the product's window display and page.",
            examples: [true],
          })
          .exactOptional(),
        isFirstBuy: z
          .boolean()
          .meta({
            description: "Applies the discount only if it's a first buy.",
            examples: [false],
          })
          .exactOptional(),
        isMinMaxInstallments: z
          .boolean()
          .meta({
            description:
              'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
            examples: [false],
          })
          .exactOptional(),
        isSlaSelected: z
          .boolean()
          .meta({
            description:
              'Applies selected discount only when one of the defined shipping method is selected by the customer.',
            examples: [false],
          })
          .exactOptional(),
        itemMaxPrice: z
          .number()
          .meta({ description: 'Maximum price of the item.', examples: [0] })
          .exactOptional(),
        itemMinPrice: z
          .number()
          .meta({ description: 'Minimum price of the item.', examples: [0] })
          .exactOptional(),
        lastModified: z
          .string()
          .meta({
            description: 'Date when the Promotion or Tax was last modified.',
            examples: ['2021-02-23T20:58:38.7963862Z'],
          })
          .exactOptional(),
        listSku1BuyTogether: z
          .array(z.any())
          .meta({
            description: 'SKU first list for the promotion **Buy Together**.',
            examples: [['SKU']],
          })
          .exactOptional(),
        listSku2BuyTogether: z
          .array(z.any())
          .meta({
            description: 'SKU second list for the promotion **Buy Together**.',
            examples: [['SKU']],
          })
          .exactOptional(),
        marketingTags: z
          .array(
            z.string().meta({ description: 'Promotion or Tax Marketing tag.', examples: ['MKT1'] }),
          )
          .meta({ description: 'Promotion or Tax Marketing tags.' })
          .exactOptional(),
        marketingTagsAreNotInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
            examples: [false],
          })
          .exactOptional(),
        maxInstallment: z
          .int()
          .meta({ description: 'Maximum value for installment.', examples: [0] })
          .exactOptional(),
        maxNumberOfAffectedItems: z
          .int()
          .meta({
            description: 'The maximum number of affected items for a promotion.',
            examples: [0],
          })
          .exactOptional(),
        maxNumberOfAffectedItemsGroupKey: z
          .string()
          .meta({
            description: 'The maximum number of affected items by group key for a promotion.',
            examples: ['perCart'],
          })
          .exactOptional(),
        maxPricesPerItems: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        maxUsage: z
          .int()
          .meta({
            description: 'Defines how many times the Promotion or Tax can be used.',
            examples: [0],
          })
          .exactOptional(),
        maxUsagePerClient: z
          .int()
          .meta({
            description: 'Defines if the promotion can be used multiple times per client.',
            examples: [0],
          })
          .exactOptional(),
        maximumUnitPriceDiscount: z
          .number()
          .meta({
            description:
              'The maximum price for each item of the purchase will be the price set up.',
            examples: [0],
          })
          .exactOptional(),
        merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        minInstallment: z
          .int()
          .meta({ description: 'Minimum value for installment.', examples: [0] })
          .exactOptional(),
        minimumQuantityBuyTogether: z
          .int()
          .meta({ description: 'Minimum quantity for **Buy Together** promotion.', examples: [0] })
          .exactOptional(),
        multipleUsePerClient: z
          .boolean()
          .meta({
            description: 'Defines if the promotion can be used multiple times per client.',
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Promotion name or Tax name.',
            examples: ['Promoção Social Seller'],
          })
          .exactOptional(),
        newOffset: z
          .number()
          .meta({ description: 'New time offset from UTC in seconds.', examples: [-3] })
          .exactOptional(),
        nominalDiscountValue: z
          .number()
          .meta({
            description: 'Exact discount to be applied for the total purchase value.',
            examples: [0],
          })
          .exactOptional(),
        nominalRewardValue: z
          .number()
          .meta({ description: 'Nominal value for rewards program.', examples: [0] })
          .exactOptional(),
        nominalShippingDiscountValue: z
          .number()
          .meta({
            description: 'Exact discount to be applied for the shipping value.',
            examples: [0],
          })
          .exactOptional(),
        nominalTax: z
          .number()
          .meta({ description: 'Nominal Tax.', examples: [0] })
          .exactOptional(),
        offset: z
          .int()
          .meta({ description: 'Time offset from UTC in seconds.', examples: [-3] })
          .exactOptional(),
        orderStatusRewardValue: z
          .string()
          .meta({ description: 'Order status reward value.', examples: ['invoiced'] })
          .exactOptional(),
        origin: z
          .string()
          .meta({
            description:
              'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
            examples: ['marketplace'],
          })
          .exactOptional(),
        paymentsMethods: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'Payment Method ID.', examples: ['2'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Payment Method Name.', examples: ['Visa (2)'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the Payment Method.' }),
          )
          .meta({
            description:
              'Array composed by all the Payments Methods that activate this Promotion or Tax.',
          })
          .exactOptional(),
        paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        percentualDiscountValue: z
          .number()
          .meta({
            description: 'Percentage discount to be applied for total purchase value.',
            examples: [10],
          })
          .exactOptional(),
        percentualDiscountValueList: z
          .array(z.number().meta({ description: 'Percentual discount value.', examples: [10] }))
          .meta({ description: 'Percentual discount value list.' })
          .exactOptional(),
        percentualDiscountValueList1: z
          .number()
          .meta({
            description:
              'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
            examples: [0],
          })
          .exactOptional(),
        percentualDiscountValueList2: z
          .number()
          .meta({ description: 'Equivalent to `percentualDiscountValueList1`.', examples: [0] })
          .exactOptional(),
        percentualRewardValue: z
          .number()
          .meta({ description: 'Percentage value for rewards program.', examples: [0] })
          .exactOptional(),
        percentualShippingDiscountValue: z
          .number()
          .meta({
            description: 'Percentage discount to be applied for shipping value.',
            examples: [0],
          })
          .exactOptional(),
        percentualTax: z
          .number()
          .meta({ description: 'Percentual Tax over purchase total value.', examples: [0] })
          .exactOptional(),
        products: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'Product ID.', examples: ['1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Product Name.', examples: ['Vinho (1)'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the product.' }),
          )
          .meta({
            description:
              'Object composed by the products that will activate or deactivate the Promotion or Tax.',
          })
          .exactOptional(),
        productsAreInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          })
          .exactOptional(),
        productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        quantityToAffectBuyTogether: z
          .int()
          .meta({ description: 'Quantity to affect **Buy Together** promotion.', examples: [0] })
          .exactOptional(),
        rebatePercentualDiscountValue: z
          .number()
          .meta({ description: 'Percentual Shipping Discount Value.', examples: [0] })
          .exactOptional(),
        restrictionsBins: z
          .array(z.string().meta({ description: "Card's BIN.", examples: ['1234'] }))
          .meta({ description: "The discount will be granted if the card's BIN is given." })
          .exactOptional(),
        shippingPercentualTax: z
          .number()
          .meta({
            description: 'Shipping Percentual Tax over purchase total value.',
            examples: [0],
          })
          .exactOptional(),
        shouldDistributeDiscountAmongMatchedItems: z
          .boolean()
          .meta({
            description: 'Should distribute discount among matched items.',
            examples: [false],
          })
          .exactOptional(),
        skus: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'SKU ID.', examples: ['1'] })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'SKU Name.', examples: ['Vinho tinto (1)'] })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information of the SKU.' }),
          )
          .meta({
            description:
              'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
          })
          .exactOptional(),
        skusAreInclusive: z
          .boolean()
          .meta({
            description:
              'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
            examples: [true],
          })
          .exactOptional(),
        skusGift: z
          .object({
            gifts: z
              .array(z.any())
              .meta({ description: 'Array with SKU Gifts IDs.', examples: [['SKU']] })
              .exactOptional(),
            quantitySelectable: z
              .int()
              .meta({ description: 'Quantity of SKU Gifts.', examples: [0] })
              .exactOptional(),
          })
          .meta({
            description: 'SKU Gift Object. Total discount on the product value set as a gift.',
          })
          .exactOptional(),
        slasIds: z
          .array(z.string().meta({ description: 'Shipping method.', examples: ['Express'] }))
          .meta({
            description:
              'The discount will be granted if the shipping method is the same as the one given.',
          })
          .exactOptional(),
        stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
        storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
        totalValueCeling: z
          .number()
          .meta({
            description: 'Maximum chart value to activate the Promotion or Tax.',
            examples: [0],
          })
          .exactOptional(),
        totalValueFloor: z
          .number()
          .meta({
            description: 'Minimum chart value to activate the Promotion or Tax.',
            examples: [0],
          })
          .exactOptional(),
        totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
        totalValueMode: z
          .string()
          .meta({
            description:
              'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
            examples: ['IncludeMatchedItems'],
          })
          .exactOptional(),
        totalValuePurchase: z
          .number()
          .meta({
            description:
              'Total value a client must have in past orders to activate the Promotion or Tax.',
            examples: [0],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
            examples: ['regular'],
          })
          .exactOptional(),
        useNewProgressiveAlgorithm: z
          .boolean()
          .meta({ description: 'Use new progressive algorithm.', examples: [false] })
          .exactOptional(),
        utmCampaign: z
          .string()
          .meta({ description: 'Coupon utmCampaign code.', examples: ['testSource'] })
          .exactOptional(),
        utmSource: z
          .string()
          .meta({ description: 'Coupon utmSource code.', examples: ['testSource'] })
          .exactOptional(),
        zipCodeRanges: z
          .array(
            z
              .object({
                inclusive: z
                  .boolean()
                  .meta({
                    description: 'Defines if the zip code applies the promotion.',
                    examples: [false],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Zip code that applies the promotion.' }),
          )
          .meta({ description: 'Range of the zip code that applies the promotion.' })
          .exactOptional(),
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
                z.object({
                  absoluteShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Maximum value for the shipping.' })
                    .exactOptional(),
                  accumulateWithManualPrice: z
                    .boolean()
                    .meta({
                      description:
                        'Allows the promotion to apply to products whose prices have been manually added by a call center operator.',
                    })
                    .exactOptional(),
                  activateGiftsMultiplier: z
                    .boolean()
                    .meta({ description: 'If set as `true`, it activates gifts Multiplier.' })
                    .exactOptional(),
                  activeDaysOfWeek: z
                    .array(
                      z
                        .string()
                        .meta({ description: 'Day of the week that the promotion will be valid.' }),
                    )
                    .meta({
                      description: 'Defines which days of the week the promotion will applied.',
                    })
                    .exactOptional(),
                  affiliates: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the affiliate.' }),
                    )
                    .meta({
                      description:
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                    })
                    .exactOptional(),
                  applyToAllShippings: z
                    .boolean()
                    .meta({ description: 'Promotion will be applied to all kind of shipping.' })
                    .exactOptional(),
                  areSalesChannelIdsExclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  beginDateUtc: z
                    .string()
                    .meta({ description: 'Promotion Begin Date (UTC).' })
                    .exactOptional(),
                  brands: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the brand.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the brands that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  brandsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  campaigns: z
                    .array(z.any())
                    .meta({ description: 'Campaign Audiences that activate this promotion.' })
                    .exactOptional(),
                  cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  categories: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the category.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the categories that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  categoriesAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  clusterExpressions: z
                    .array(z.string().meta({ description: 'Cluster expression.' }))
                    .meta({ description: 'An expression to use with clusters.' })
                    .exactOptional(),
                  collections: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Collection Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the collection.' }),
                    )
                    .meta({
                      description:
                        'Array composed by the collections that will be activated or deactivated the promotion.',
                    })
                    .exactOptional(),
                  collections1BuyTogether: z
                    .array(z.string().meta({ description: 'Collection ID.' }))
                    .meta({
                      description:
                        'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                    })
                    .exactOptional(),
                  collections2BuyTogether: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  collectionsIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  compareListPriceAndPrice: z
                    .boolean()
                    .meta({ description: 'If the **List Price** and **Price** are the same.' })
                    .exactOptional(),
                  conditionsIds: z
                    .array(z.string().meta({ description: 'Condition ID.' }))
                    .meta({ description: 'Array with conditions IDs.' })
                    .exactOptional(),
                  coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  cumulative: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  daysAgoOfPurchases: z
                    .int()
                    .meta({
                      description:
                        'Number of days that are considered to add the purchase history.',
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Promotion internal description.' })
                    .exactOptional(),
                  disableDeal: z.boolean().meta({ deprecated: true }).exactOptional(),
                  discountType: z
                    .string()
                    .meta({ description: 'The type of discount that will apply to the promotion.' })
                    .exactOptional(),
                  enableBuyTogetherPerSku: z
                    .boolean()
                    .meta({ description: 'Enable **Buy Together** per SKU.' })
                    .exactOptional(),
                  endDateUtc: z
                    .string()
                    .meta({ description: 'Promotion End Date (UTC).' })
                    .exactOptional(),
                  firstBuyIsProfileOptimistic: z
                    .boolean()
                    .meta({ description: 'Applies the discount even if the user is not logged.' })
                    .exactOptional(),
                  giftListTypes: z
                    .array(z.string().meta({ description: 'Gift List Type.' }))
                    .meta({ description: 'Gifts List Type.' })
                    .exactOptional(),
                  idCalculatorConfiguration: z
                    .string()
                    .meta({ description: 'Promotion ID.' })
                    .exactOptional(),
                  idSeller: z.string().meta({ description: 'Seller Name.' }).exactOptional(),
                  idSellerIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  idsSalesChannel: z
                    .array(z.string().meta({ description: 'Trade Policy ID.' }))
                    .meta({ description: 'List of Trade Policies that activate this promotion.' })
                    .exactOptional(),
                  installment: z.int().meta({ deprecated: true }).exactOptional(),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
                    })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description:
                        'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
                    })
                    .exactOptional(),
                  isDifferentListPriceAndPrice: z
                    .boolean()
                    .meta({
                      description:
                        'Applies the promotion only if the list price and price is different.',
                    })
                    .exactOptional(),
                  isFeatured: z
                    .boolean()
                    .meta({
                      description:
                        "Insert a flag with the promotion name used in the product's window display and page.",
                    })
                    .exactOptional(),
                  isFirstBuy: z
                    .boolean()
                    .meta({ description: "Applies the discount only if it's a first buy." })
                    .exactOptional(),
                  isMinMaxInstallments: z
                    .boolean()
                    .meta({
                      description:
                        'Set if the promotion will be applied considering a minimum and maximum values for installments.',
                    })
                    .exactOptional(),
                  isSlaSelected: z
                    .boolean()
                    .meta({
                      description:
                        'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                    })
                    .exactOptional(),
                  itemMaxPrice: z
                    .number()
                    .meta({ description: 'Maximum price of the item.' })
                    .exactOptional(),
                  itemMinPrice: z
                    .number()
                    .meta({ description: 'Minimum price of the item.' })
                    .exactOptional(),
                  lastModified: z
                    .string()
                    .meta({ description: 'When the Promotion was last modified.' })
                    .exactOptional(),
                  listSku1BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  listSku2BuyTogether: z
                    .array(z.any())
                    .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  marketingTags: z
                    .array(z.string().meta({ description: 'Promotion Marketing tag.' }))
                    .meta({ description: 'Promotion Marketing tags.' })
                    .exactOptional(),
                  marketingTagsAreNotInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  maxInstallment: z
                    .int()
                    .meta({ description: 'Maximum value for installment.' })
                    .exactOptional(),
                  maxNumberOfAffectedItems: z
                    .int()
                    .meta({ description: 'The maximum number of affected items for a promotion.' })
                    .exactOptional(),
                  maxNumberOfAffectedItemsGroupKey: z
                    .string()
                    .meta({
                      description:
                        'The maximum number of affected items by group key for a promotion.',
                    })
                    .exactOptional(),
                  maxPricesPerItems: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  maxUsage: z
                    .int()
                    .meta({ description: 'Defines how many times the promotion can be used.' })
                    .exactOptional(),
                  maxUsagePerClient: z
                    .int()
                    .meta({
                      description:
                        'Defines if the promotion can be used multiple times per client.',
                    })
                    .exactOptional(),
                  maximumUnitPriceDiscount: z
                    .number()
                    .meta({
                      description:
                        'The maximum price for each item of the purchase will be the price set up.',
                    })
                    .exactOptional(),
                  merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  minInstallment: z
                    .int()
                    .meta({ description: 'Minimum value for installment.' })
                    .exactOptional(),
                  minimumQuantityBuyTogether: z
                    .int()
                    .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
                    .exactOptional(),
                  multipleSkusCause: z
                    .record(z.string(), z.string().meta({ description: 'SKU ID.' }))
                    .meta({
                      description:
                        'Object composed by a list of SKUs on a Multiple Effects promotion. Structure: `"{SkuId}": {PercentageDiscount}`. There is a limit of 400 SKUs for this type of promotion.',
                    })
                    .exactOptional(),
                  multipleUsePerClient: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the promotion can be used multiple times per client.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Promotion Name.' }).exactOptional(),
                  newOffset: z
                    .number()
                    .meta({ description: 'New time offset from UTC in seconds.' })
                    .exactOptional(),
                  nominalDiscountValue: z
                    .number()
                    .meta({
                      description: 'Exact discount to be applied for the total purchase value.',
                    })
                    .exactOptional(),
                  nominalRewardValue: z
                    .number()
                    .meta({ description: 'Nominal value for rewards program.' })
                    .exactOptional(),
                  nominalShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Exact discount to be applied for the shipping value.' })
                    .exactOptional(),
                  nominalTax: z.number().meta({ description: 'Nominal Tax.' }).exactOptional(),
                  offset: z
                    .int()
                    .meta({ description: 'Time offset from UTC in seconds.' })
                    .exactOptional(),
                  orderStatusRewardValue: z
                    .string()
                    .meta({ description: 'Order status reward value.' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .meta({
                      description:
                        'Origin of the promotion, `marketplace` or `Fulfillment`. Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    })
                    .exactOptional(),
                  paymentsMethods: z
                    .array(
                      z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Payment Method ID.' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Payment Method Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the Payment Method.' }),
                    )
                    .meta({ description: 'Array composed by all the Payments Methods.' })
                    .exactOptional(),
                  paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  percentualDiscountValue: z
                    .number()
                    .meta({
                      description: 'Percentage discount to be applied for total purchase value.',
                    })
                    .exactOptional(),
                  percentualDiscountValueList: z
                    .array(z.number().meta({ description: 'Percentual discount value.' }))
                    .meta({ description: 'Percentual discount value list.' })
                    .exactOptional(),
                  percentualDiscountValueList1: z
                    .number()
                    .meta({
                      description:
                        'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                    })
                    .exactOptional(),
                  percentualDiscountValueList2: z
                    .number()
                    .meta({ description: 'Equivalent to `percentualDiscountValueList1`.' })
                    .exactOptional(),
                  percentualRewardValue: z
                    .number()
                    .meta({ description: 'Percentage value for rewards program.' })
                    .exactOptional(),
                  percentualShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Percentage discount to be applied for shipping value.' })
                    .exactOptional(),
                  percentualTax: z
                    .number()
                    .meta({ description: 'Percentual Tax over purchase total value.' })
                    .exactOptional(),
                  products: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the product.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the products that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  productsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  productsSpecifications: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  quantityToAffectBuyTogether: z
                    .int()
                    .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
                    .exactOptional(),
                  rebatePercentualDiscountValue: z
                    .number()
                    .meta({ description: 'Percentual Shipping Discount Value.' })
                    .exactOptional(),
                  restrictionsBins: z
                    .array(z.string().meta({ description: "Card's BIN." }))
                    .meta({
                      description: "The discount will be granted if the card's BIN is given.",
                    })
                    .exactOptional(),
                  shippingPercentualTax: z
                    .number()
                    .meta({ description: 'Shipping Percentual Tax over purchase total value.' })
                    .exactOptional(),
                  shouldDistributeDiscountAmongMatchedItems: z
                    .boolean()
                    .meta({ description: 'Should distribute discount among matched items.' })
                    .exactOptional(),
                  skus: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the SKU.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the SKUs that will activate or deactivate the promotion.',
                    })
                    .exactOptional(),
                  skusAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                    })
                    .exactOptional(),
                  skusGift: z
                    .object({
                      gifts: z
                        .int()
                        .meta({ description: 'Array with SKU Gifts IDs.' })
                        .exactOptional(),
                      quantitySelectable: z
                        .int()
                        .meta({ description: 'Quantity of SKU Gifts.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'SKU Gift Object. Total discount on the product value set as a gift.',
                    })
                    .exactOptional(),
                  slasIds: z
                    .array(z.string().meta({ description: 'Shipping method.' }))
                    .meta({
                      description:
                        'The discount will be granted if the shipping method is the same as the one given.',
                    })
                    .exactOptional(),
                  stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueCeling: z
                    .number()
                    .meta({ description: 'Maximum chart value to activate the promotion.' })
                    .exactOptional(),
                  totalValueFloor: z
                    .number()
                    .meta({ description: 'Minimum chart value to activate the promotion.' })
                    .exactOptional(),
                  totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueMode: z
                    .string()
                    .meta({
                      description:
                        'If products that already are receiving a promotion, will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                    })
                    .exactOptional(),
                  totalValuePurchase: z
                    .number()
                    .meta({
                      description:
                        'Total value a client must have in past orders to active the promotion.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                    })
                    .exactOptional(),
                  useNewProgressiveAlgorithm: z
                    .boolean()
                    .meta({ description: 'Use new progressive algorithm.' })
                    .exactOptional(),
                  utmCampaign: z
                    .string()
                    .meta({ description: 'Coupon utmCampaign code.' })
                    .exactOptional(),
                  utmSource: z
                    .string()
                    .meta({ description: 'Coupon utmSource code.' })
                    .exactOptional(),
                  zipCodeRanges: z
                    .array(
                      z.object({
                        inclusive: z
                          .boolean()
                          .meta({
                            description:
                              'Defines if the zip code range is included in the promotion.',
                          })
                          .exactOptional(),
                        zipCodeFrom: z
                          .string()
                          .meta({ description: 'Initial Zip Code.' })
                          .exactOptional(),
                        zipCodeTo: z
                          .string()
                          .meta({ description: 'Final Zip Code.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Range of the zip code that applies the promotion.' })
                    .exactOptional(),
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
                z.object({
                  absoluteShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Maximum value for the shipping.' })
                    .exactOptional(),
                  activateGiftsMultiplier: z
                    .boolean()
                    .meta({ description: 'If set as `true`, it activates gifts Multiplier.' })
                    .exactOptional(),
                  activeDaysOfWeek: z
                    .array(
                      z
                        .string()
                        .meta({ description: 'Day of the week that the Tax will be valid.' }),
                    )
                    .meta({
                      description: 'Defines days of the week in which the Tax will applied.',
                    })
                    .exactOptional(),
                  affiliates: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Affiliate ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Affiliate Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the affiliate.' }),
                    )
                    .meta({
                      description:
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                    })
                    .exactOptional(),
                  applyToAllShippings: z
                    .boolean()
                    .meta({ description: 'Tax will be applied to all kind of shipping.' })
                    .exactOptional(),
                  areSalesChannelIdsExclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `false`, this Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  beginDateUtc: z
                    .string()
                    .meta({ description: 'Tax Begin Date (UTC).' })
                    .exactOptional(),
                  brands: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Brand Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the brand.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the brands that will activate or deactivate the Tax.',
                    })
                    .exactOptional(),
                  brandsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  campaigns: z
                    .array(
                      z
                        .string()
                        .meta({
                          description: 'Campaign Audience.',
                          examples: ['Campaign Audience example'],
                        }),
                    )
                    .meta({ description: 'Campaign Audiences that activate this Tax.' })
                    .exactOptional(),
                  cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  categories: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Category ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Category Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the category.' }),
                    )
                    .meta({
                      description:
                        'Object composed by the categories that will activate or deactivate the Tax.',
                    })
                    .exactOptional(),
                  categoriesAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  clusterExpressions: z
                    .array(z.string().meta({ description: 'Cluster expression.' }))
                    .meta({ description: 'An expression to use with clusters.' })
                    .exactOptional(),
                  collections: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Collection ID.' }).exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Collection Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the collection.' }),
                    )
                    .meta({
                      description:
                        'Array composed by the collections that will be activated or deactivated the Tax.',
                    })
                    .exactOptional(),
                  collections1BuyTogether: z
                    .array(z.string().meta({ description: 'Collection ID.' }))
                    .meta({
                      description:
                        'Collections that will generate the Tax, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                    })
                    .exactOptional(),
                  collections2BuyTogether: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  collectionsIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Tax not be applied.',
                    })
                    .exactOptional(),
                  compareListPriceAndPrice: z
                    .boolean()
                    .meta({ description: 'If the **List Price** and **Price** are the same.' })
                    .exactOptional(),
                  coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  cumulative: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if a Tax can accumulate with another one. (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  daysAgoOfPurchases: z
                    .int()
                    .meta({
                      description:
                        'Number of days that are considered to add the purchase history.',
                    })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Tax internal description.' })
                    .exactOptional(),
                  disableDeal: z.boolean().meta({ deprecated: true }).exactOptional(),
                  enableBuyTogetherPerSku: z
                    .boolean()
                    .meta({ description: 'Enable **Buy Together** per SKU.' })
                    .exactOptional(),
                  endDateUtc: z
                    .string()
                    .meta({ description: 'Tax End Date (UTC).' })
                    .exactOptional(),
                  firstBuyIsProfileOptimistic: z
                    .boolean()
                    .meta({ description: 'Applies the Tax even if the user is not logged.' })
                    .exactOptional(),
                  giftListTypes: z
                    .array(z.string().meta({ description: 'Gift List Type.' }))
                    .meta({ description: 'Gifts List Type.' })
                    .exactOptional(),
                  idCalculatorConfiguration: z
                    .string()
                    .meta({ description: 'Tax ID.' })
                    .exactOptional(),
                  idSeller: z.string().meta({ description: 'Seller Name.' }).exactOptional(),
                  idSellerIsInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this Tax will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  idsSalesChannel: z
                    .array(z.string().meta({ description: 'Trade Policy ID.' }))
                    .meta({ description: 'List of Trade Policies that activate this Tax.' })
                    .exactOptional(),
                  installment: z.int().meta({ deprecated: true }).exactOptional(),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'If set as `true` the Tax is activated. If set as `false` the Tax is deactivated.',
                    })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description:
                        'If set as `true` the Tax is archived. If set as `false` the Tax is not archived.',
                    })
                    .exactOptional(),
                  isDifferentListPriceAndPrice: z
                    .boolean()
                    .meta({
                      description: 'Applies the Tax only if the list price and price is different.',
                    })
                    .exactOptional(),
                  isFeatured: z
                    .boolean()
                    .meta({
                      description:
                        "Insert a flag with the Tax name used in the product's window display and page.",
                    })
                    .exactOptional(),
                  isFirstBuy: z
                    .boolean()
                    .meta({ description: "Applies the Tax only if it's a first buy." })
                    .exactOptional(),
                  isMinMaxInstallments: z
                    .boolean()
                    .meta({
                      description:
                        'Set if the Tax will be applied considering a minimum and maximum values for installments.',
                    })
                    .exactOptional(),
                  isSlaSelected: z
                    .boolean()
                    .meta({
                      description:
                        'Applies the Tax only when one of the defined shipping method is selected by the customer.',
                    })
                    .exactOptional(),
                  itemMaxPrice: z
                    .number()
                    .meta({ description: 'Maximum price of the item.' })
                    .exactOptional(),
                  itemMinPrice: z
                    .number()
                    .meta({ description: 'Minimum price of the item.' })
                    .exactOptional(),
                  lastModified: z
                    .string()
                    .meta({ description: 'When the Tax was last modified.' })
                    .exactOptional(),
                  listSku1BuyTogether: z
                    .array(z.int().meta({ description: 'SKU ID.', examples: [1] }))
                    .meta({ description: 'SKU first list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  listSku2BuyTogether: z
                    .array(z.int().meta({ description: 'SKU ID.', examples: [1] }))
                    .meta({ description: 'SKU second list for the promotion **Buy Together**.' })
                    .exactOptional(),
                  marketingTags: z
                    .array(z.string().meta({ description: 'Promotion Marketing tag.' }))
                    .meta({ description: 'Tax Marketing tags.' })
                    .exactOptional(),
                  marketingTagsAreNotInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `false`, this Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  maxInstallment: z
                    .int()
                    .meta({ description: 'Maximum value for installment.' })
                    .exactOptional(),
                  maxNumberOfAffectedItems: z
                    .int()
                    .meta({ description: 'The maximum number of affected items for a promotion.' })
                    .exactOptional(),
                  maxNumberOfAffectedItemsGroupKey: z
                    .string()
                    .meta({
                      description:
                        'The maximum number of affected items by group key for a promotion.',
                    })
                    .exactOptional(),
                  maxPricesPerItems: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  maxUsage: z
                    .int()
                    .meta({ description: 'Defines how many times the Tax can be applied.' })
                    .exactOptional(),
                  maxUsagePerClient: z
                    .int()
                    .meta({
                      description:
                        'Defines the maximum amount of times the Tax can be applied per client.',
                    })
                    .exactOptional(),
                  maximumUnitPriceDiscount: z
                    .number()
                    .meta({
                      description:
                        'The maximum price for each item of the purchase will be the price set up.',
                    })
                    .exactOptional(),
                  merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  minInstallment: z
                    .int()
                    .meta({ description: 'Minimum value for installment.' })
                    .exactOptional(),
                  minimumQuantityBuyTogether: z
                    .int()
                    .meta({ description: 'Minimum quantity for **Buy Together** promotion.' })
                    .exactOptional(),
                  multipleUsePerClient: z
                    .boolean()
                    .meta({
                      description: 'Defines if the Tax can be applied multiple times per client.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Tax Name.' }).exactOptional(),
                  newOffset: z
                    .number()
                    .meta({ description: 'New time offset from UTC in seconds.' })
                    .exactOptional(),
                  nominalDiscountValue: z
                    .number()
                    .meta({
                      description: 'Exact discount to be applied for the total purchase value.',
                    })
                    .exactOptional(),
                  nominalRewardValue: z
                    .number()
                    .meta({ description: 'Nominal value for rewards program.' })
                    .exactOptional(),
                  nominalShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Exact discount to be applied for the shipping value.' })
                    .exactOptional(),
                  nominalTax: z.number().meta({ description: 'Nominal Tax.' }).exactOptional(),
                  offset: z
                    .int()
                    .meta({ description: 'Time offset from UTC in seconds.' })
                    .exactOptional(),
                  orderStatusRewardValue: z
                    .string()
                    .meta({ description: 'Order status reward value.' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .meta({
                      description:
                        'Origin of the Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    })
                    .exactOptional(),
                  paymentsMethods: z
                    .array(
                      z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Payment Method ID.' })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Payment Method Name.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Object with information of the Payment Method.' }),
                    )
                    .meta({ description: 'Array composed by all the Payments Methods.' })
                    .exactOptional(),
                  paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  percentualDiscountValue: z
                    .number()
                    .meta({
                      description: 'Percentage discount to be applied for total purchase value.',
                    })
                    .exactOptional(),
                  percentualDiscountValueList: z
                    .array(z.number().meta({ description: 'Percentual discount value.' }))
                    .meta({ description: 'Percentual discount value list.' })
                    .exactOptional(),
                  percentualDiscountValueList1: z
                    .number()
                    .meta({
                      description:
                        'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                    })
                    .exactOptional(),
                  percentualDiscountValueList2: z
                    .number()
                    .meta({ description: 'Equivalent to `percentualDiscountValueList1`.' })
                    .exactOptional(),
                  percentualRewardValue: z
                    .number()
                    .meta({ description: 'Percentage value for rewards program.' })
                    .exactOptional(),
                  percentualShippingDiscountValue: z
                    .number()
                    .meta({ description: 'Percentage discount to be applied for shipping value.' })
                    .exactOptional(),
                  percentualTax: z
                    .number()
                    .meta({ description: 'Percentual Tax over purchase total value.' })
                    .exactOptional(),
                  products: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'Product ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'Product Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the product.' }),
                    )
                    .meta({
                      description:
                        'Array composed by the products that will activate or deactivate the Tax.',
                    })
                    .exactOptional(),
                  productsAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  productsSpecifications: z
                    .array(z.any())
                    .meta({ deprecated: true })
                    .exactOptional(),
                  quantityToAffectBuyTogether: z
                    .int()
                    .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
                    .exactOptional(),
                  rebatePercentualDiscountValue: z
                    .number()
                    .meta({ description: 'Percentual Shipping Discount Value.' })
                    .exactOptional(),
                  restrictionsBins: z
                    .array(z.string().meta({ description: "Card's BIN." }))
                    .meta({ description: "The Tax will be applied if the card's BIN is given." })
                    .exactOptional(),
                  shippingPercentualTax: z
                    .number()
                    .meta({ description: 'Shipping Percentual Tax over purchase total value.' })
                    .exactOptional(),
                  shouldDistributeDiscountAmongMatchedItems: z
                    .boolean()
                    .meta({ description: 'Should distribute the Tax among matched items.' })
                    .exactOptional(),
                  skus: z
                    .array(
                      z
                        .object({
                          id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                          name: z.string().meta({ description: 'SKU Name.' }).exactOptional(),
                        })
                        .meta({ description: 'Object with information of the SKU.' }),
                    )
                    .meta({
                      description:
                        'Array composed by the SKUs that will activate or deactivate the Tax.',
                    })
                    .exactOptional(),
                  skusAreInclusive: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, this Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Tax not to be applied.',
                    })
                    .exactOptional(),
                  skusGift: z
                    .object({
                      gifts: z
                        .int()
                        .meta({ description: 'Array with SKU Gifts IDs.' })
                        .exactOptional(),
                      quantitySelectable: z
                        .int()
                        .meta({ description: 'Quantity of SKU Gifts.' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'SKU Gift Object. Total discount on the product value set as a gift.',
                    })
                    .exactOptional(),
                  slasIds: z
                    .array(z.string().meta({ description: 'Shipping method.' }))
                    .meta({
                      description:
                        'The Tax will be applied if the shipping method is the same as the one given.',
                    })
                    .exactOptional(),
                  stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                  storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueCeling: z
                    .number()
                    .meta({ description: 'Maximum chart value to activate the Tax.' })
                    .exactOptional(),
                  totalValueFloor: z
                    .number()
                    .meta({ description: 'Minimum chart value to activate the Tax.' })
                    .exactOptional(),
                  totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
                  totalValueMode: z
                    .string()
                    .meta({
                      description:
                        "If products that are already receiving a Tax will be considered on the cart's total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.",
                    })
                    .exactOptional(),
                  totalValuePurchase: z
                    .number()
                    .meta({
                      description:
                        'Total value a client must have in past orders to activate the Tax.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                    })
                    .exactOptional(),
                  useNewProgressiveAlgorithm: z
                    .boolean()
                    .meta({ description: 'Use new progressive algorithm.' })
                    .exactOptional(),
                  zipCodeRanges: z
                    .array(
                      z.object({
                        inclusive: z
                          .boolean()
                          .meta({
                            description: 'Defines if the zip code range is included in the Tax.',
                          })
                          .exactOptional(),
                        zipCodeFrom: z
                          .string()
                          .meta({ description: 'Initial Zip Code.' })
                          .exactOptional(),
                        zipCodeTo: z
                          .string()
                          .meta({ description: 'Final Zip Code.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Range of the zip code that activate the Tax.' })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({
        idCalculatorConfiguration: z
          .string()
          .meta({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z
                  .array(
                    z
                      .object({
                        beginDateUtc: z
                          .string()
                          .meta({
                            description: 'Start date of the campaign audience in UTC format.',
                          })
                          .exactOptional(),
                        endDateUtc: z
                          .string()
                          .meta({ description: 'End date of the campaign audience in UTC format.' })
                          .exactOptional(),
                        id: z
                          .string()
                          .meta({ description: 'Campaign audience ID.' })
                          .exactOptional(),
                        isActive: z
                          .boolean()
                          .meta({
                            description:
                              'Defines if the campaign audience is active (`true`) or not (`false`).',
                          })
                          .exactOptional(),
                        isAndOperator: z
                          .boolean()
                          .meta({
                            description:
                              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                          })
                          .exactOptional(),
                        isArchived: z
                          .boolean()
                          .meta({
                            description:
                              'Defines if the campaign audience is archived (`true`) or not (`false`).',
                          })
                          .exactOptional(),
                        lastModified: z
                          .object({
                            dateUtc: z
                              .string()
                              .meta({
                                description: 'Date of the most recent update in UTC format.',
                              })
                              .exactOptional(),
                            user: z
                              .string()
                              .meta({
                                description:
                                  'Email of the user who updated the campaign audience for the latest time.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Object with information about the most recent update of the campaign audience.',
                          })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Campaign audience name.' })
                          .exactOptional(),
                        targetConfigurations: z
                          .array(
                            z
                              .object({
                                affiliates: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'Affiliate ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'Affiliate Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Object with information of the affiliate.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                                  })
                                  .exactOptional(),
                                areSalesChannelIdsExclusive: z
                                  .boolean()
                                  .meta({
                                    description: 'Defines if the trade policy IDs are exclusive.',
                                  })
                                  .exactOptional(),
                                brands: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'Brand ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'Brand Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Object with information of the brand.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Object composed by the brands that will activate or deactivate the campaign audience.',
                                  })
                                  .exactOptional(),
                                brandsAreInclusive: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                                  })
                                  .exactOptional(),
                                campaigns: z
                                  .array(z.any())
                                  .meta({
                                    description: 'Campaign Audiences that activate this promotion.',
                                  })
                                  .exactOptional(),
                                cardIssuers: z
                                  .array(z.any())
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                categories: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'Category ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'Category Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Object with information of the category.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Object composed by the categories that will activate or deactivate the campaign audience.',
                                  })
                                  .exactOptional(),
                                categoriesAreInclusive: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                                  })
                                  .exactOptional(),
                                clusterExpressions: z
                                  .array(z.string().meta({ description: 'Cluster expression.' }))
                                  .meta({ description: 'An expression to use with clusters.' })
                                  .exactOptional(),
                                clusterOperator: z
                                  .string()
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                collections: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'Collection ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'Collection Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Object with information of the collection.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Object composed by the collections that will activate or deactivate the campaign audience.',
                                  })
                                  .exactOptional(),
                                collections1BuyTogether: z
                                  .array(z.string().meta({ description: 'Collection ID.' }))
                                  .meta({
                                    description:
                                      'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                                  })
                                  .exactOptional(),
                                collections2BuyTogether: z
                                  .array(z.any())
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                collectionsIsInclusive: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                                  })
                                  .exactOptional(),
                                compareListPriceAndPrice: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'If the **List Price** and **Price** are the same.',
                                  })
                                  .exactOptional(),
                                coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                                daysAgoOfPurchases: z
                                  .int()
                                  .meta({
                                    description:
                                      'Number of days that are considered to add the purchase history.',
                                  })
                                  .exactOptional(),
                                enableBuyTogetherPerSku: z
                                  .boolean()
                                  .meta({ description: 'Enable **Buy Together** per SKU.' })
                                  .exactOptional(),
                                featured: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Defines if the target audience is featured (`true`) or not (`false`).',
                                  })
                                  .exactOptional(),
                                firstBuyIsProfileOptimistic: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Applies the discount even if the user is not logged.',
                                  })
                                  .exactOptional(),
                                giftListTypes: z
                                  .array(z.string().meta({ description: 'Gift List Type.' }))
                                  .meta({ description: 'Gifts List Type.' })
                                  .exactOptional(),
                                id: z
                                  .string()
                                  .meta({ description: 'Target audience ID.' })
                                  .exactOptional(),
                                idSellerIsInclusive: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Defines if at least one of the sellers must be valid to active the campaign audience.',
                                  })
                                  .exactOptional(),
                                idsSalesChannel: z
                                  .array(z.string().meta({ description: 'Trade policy ID.' }))
                                  .meta({
                                    description:
                                      'Array with all the trade policies that activate the campaign audience.',
                                  })
                                  .exactOptional(),
                                installment: z.int().meta({ deprecated: true }).exactOptional(),
                                isDifferentListPriceAndPrice: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Applies the campaign audience only if the list price and price is different.',
                                  })
                                  .exactOptional(),
                                isFirstBuy: z
                                  .boolean()
                                  .meta({
                                    description: "Applies the discount only if it's a first buy.",
                                  })
                                  .exactOptional(),
                                isMinMaxInstallments: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                                  })
                                  .exactOptional(),
                                isSlaSelected: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                                  })
                                  .exactOptional(),
                                itemMaxPrice: z
                                  .number()
                                  .meta({ description: 'Maximum price of the item.' })
                                  .exactOptional(),
                                itemMinPrice: z
                                  .number()
                                  .meta({ description: 'Minimum price of the item.' })
                                  .exactOptional(),
                                listBrand1BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Brand first list for the promotion **Buy Together.',
                                  })
                                  .exactOptional(),
                                listCategory1BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'Category first list for the promotion **Buy Together**.',
                                  })
                                  .exactOptional(),
                                listSku1BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'SKU first list for the promotion **Buy Together**.',
                                  })
                                  .exactOptional(),
                                listSku2BuyTogether: z
                                  .array(z.any())
                                  .meta({
                                    description:
                                      'SKU second list for the promotion **Buy Together**.',
                                  })
                                  .exactOptional(),
                                marketingTags: z
                                  .array(
                                    z
                                      .string()
                                      .meta({ description: 'Campaign audience marketing tags.' }),
                                  )
                                  .meta({
                                    description:
                                      "Array with all the campaign audience's marketing tags.",
                                  })
                                  .exactOptional(),
                                marketingTagsAreNotInclusive: z
                                  .boolean()
                                  .meta({
                                    description: 'Defines if marketing tags are not inclusive.',
                                  })
                                  .exactOptional(),
                                maxInstallment: z
                                  .int()
                                  .meta({ description: 'Maximum value for installment.' })
                                  .exactOptional(),
                                maxUsage: z
                                  .int()
                                  .meta({
                                    description:
                                      'Defines how many times the campaign audience can be used.',
                                  })
                                  .exactOptional(),
                                maxUsagePerClient: z
                                  .int()
                                  .meta({
                                    description:
                                      'Defines if the campaign audience can be used multiple times per client.',
                                  })
                                  .exactOptional(),
                                merchants: z
                                  .array(z.any())
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                minInstallment: z
                                  .int()
                                  .meta({ description: 'Minimum value for installment.' })
                                  .exactOptional(),
                                minimumQuantityBuyTogether: z
                                  .int()
                                  .meta({
                                    description: 'Minimum quantity for **Buy Together** promotion.',
                                  })
                                  .exactOptional(),
                                multipleUsePerClient: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Defines if the campaign audience can be used multiple times per client.',
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .meta({ description: 'Target audience name.' })
                                  .exactOptional(),
                                origin: z
                                  .string()
                                  .meta({
                                    description:
                                      'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                                  })
                                  .exactOptional(),
                                paymentsMethods: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'Payment Method ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'Payment Method Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Object with information of the Payment Method.',
                                      }),
                                  )
                                  .meta({
                                    description: 'Array composed by all the Payments Methods.',
                                  })
                                  .exactOptional(),
                                paymentsRules: z
                                  .array(z.any())
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                percentualDiscountValueList: z
                                  .array(
                                    z.number().meta({ description: 'Percentual discount value.' }),
                                  )
                                  .meta({ description: 'Percentual discount value list.' })
                                  .exactOptional(),
                                products: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'Product ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'Product Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Object with information of the product.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Object composed by the products that will activate or deactivate the campaign audience.',
                                  })
                                  .exactOptional(),
                                productsAreInclusive: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                                  })
                                  .exactOptional(),
                                productsSpecifications: z
                                  .array(z.any())
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                quantityToAffectBuyTogether: z
                                  .int()
                                  .meta({
                                    description: 'Quantity to affect **Buy Together** promotion.',
                                  })
                                  .exactOptional(),
                                restrictionsBins: z
                                  .array(z.string().meta({ description: "Card's BIN." }))
                                  .meta({
                                    description:
                                      "The discount will be granted if the card's BIN is given.",
                                  })
                                  .exactOptional(),
                                shouldDistributeDiscountAmongMatchedItems: z
                                  .boolean()
                                  .meta({
                                    description: 'Should distribute discount among matched items.',
                                  })
                                  .exactOptional(),
                                skus: z
                                  .array(
                                    z
                                      .object({
                                        id: z
                                          .string()
                                          .meta({ description: 'SKU ID.' })
                                          .exactOptional(),
                                        name: z
                                          .string()
                                          .meta({ description: 'SKU Name.' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Object with information of the SKU.' }),
                                  )
                                  .meta({
                                    description:
                                      'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                                  })
                                  .exactOptional(),
                                skusAreInclusive: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                                  })
                                  .exactOptional(),
                                slasIds: z
                                  .array(z.string().meta({ description: 'Shipping method.' }))
                                  .meta({
                                    description:
                                      'The discount will be granted if the shipping method is the same as the one given.',
                                  })
                                  .exactOptional(),
                                stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                                storesAreInclusive: z
                                  .boolean()
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                totalValueCeling: z
                                  .number()
                                  .meta({
                                    description:
                                      'Maximum chart value to active the campaign audience.',
                                  })
                                  .exactOptional(),
                                totalValueFloor: z
                                  .number()
                                  .meta({
                                    description:
                                      'Minimum chart value to active the campaign audience.',
                                  })
                                  .exactOptional(),
                                totalValueIncludeAllItems: z
                                  .boolean()
                                  .meta({ deprecated: true })
                                  .exactOptional(),
                                totalValueMode: z
                                  .string()
                                  .meta({
                                    description:
                                      'Total chart value to active the campaign audience.',
                                  })
                                  .exactOptional(),
                                totalValuePurchase: z
                                  .number()
                                  .meta({
                                    description:
                                      'Total value a client must have in past orders to active the campaign audience.',
                                  })
                                  .exactOptional(),
                                useNewProgressiveAlgorithm: z
                                  .boolean()
                                  .meta({ description: 'Use new progressive algorithm.' })
                                  .exactOptional(),
                                zipCodeRanges: z
                                  .array(
                                    z
                                      .object({
                                        inclusive: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Defines if the zip code applies the campaign audience.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description: 'Zip code that applies the campaign audience.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Range of the zip code that applies the campaign audience.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description: 'Object with information about the target audience.',
                              }),
                          )
                          .meta({
                            description:
                              'Array that contains all target audience that the campaign audience will be valid.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Object containing information about the campaign audience.',
                      }),
                  )
                  .meta({ description: 'Array of campaign audiences.' }),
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
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().default('application/json'),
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
                z.object({
                  beginDateUtc: z
                    .string()
                    .meta({ description: 'Start date of the campaign audience in UTC format.' })
                    .exactOptional(),
                  endDateUtc: z
                    .string()
                    .meta({ description: 'End date of the campaign audience in UTC format.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Campaign audience ID.' }).exactOptional(),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the campaign audience is active (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  isAndOperator: z
                    .boolean()
                    .meta({
                      description:
                        'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                    })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the campaign audience is archived (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  lastModified: z
                    .object({
                      dateUtc: z
                        .string()
                        .meta({ description: 'Date of the most recent update in UTC format.' })
                        .exactOptional(),
                      user: z
                        .string()
                        .meta({
                          description:
                            'Email of the user who updated the campaign audience for the latest time.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Object with information about the most recent update of the campaign audience.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Campaign audience name.' }).exactOptional(),
                  targetConfigurations: z
                    .array(
                      z
                        .object({
                          affiliates: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Affiliate ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Affiliate Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the affiliate.' }),
                            )
                            .meta({
                              description:
                                'Marketplace order identifier. The discount will apply to selected affiliates.',
                            })
                            .exactOptional(),
                          areSalesChannelIdsExclusive: z
                            .boolean()
                            .meta({ description: 'Defines if the trade policy IDs are exclusive.' })
                            .exactOptional(),
                          brands: z
                            .array(
                              z
                                .object({
                                  id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Brand Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the brand.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the brands that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          brandsAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          campaigns: z
                            .array(z.any())
                            .meta({
                              description: 'Campaign Audiences that activate this promotion.',
                            })
                            .exactOptional(),
                          cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          categories: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Category ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Category Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the category.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the categories that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          categoriesAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          clusterExpressions: z
                            .array(z.string().meta({ description: 'Cluster expression.' }))
                            .meta({ description: 'An expression to use with clusters.' })
                            .exactOptional(),
                          clusterOperator: z.string().meta({ deprecated: true }).exactOptional(),
                          collections: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Collection ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Collection Name.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Object with information of the collection.',
                                }),
                            )
                            .meta({
                              description:
                                'Object composed by the collections that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          collections1BuyTogether: z
                            .array(z.string().meta({ description: 'Collection ID.' }))
                            .meta({
                              description:
                                'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                            })
                            .exactOptional(),
                          collections2BuyTogether: z
                            .array(z.any())
                            .meta({ deprecated: true })
                            .exactOptional(),
                          collectionsIsInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          compareListPriceAndPrice: z
                            .boolean()
                            .meta({
                              description: 'If the **List Price** and **Price** are the same.',
                            })
                            .exactOptional(),
                          coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          daysAgoOfPurchases: z
                            .int()
                            .meta({
                              description:
                                'Number of days that are considered to add the purchase history.',
                            })
                            .exactOptional(),
                          enableBuyTogetherPerSku: z
                            .boolean()
                            .meta({ description: 'Enable **Buy Together** per SKU.' })
                            .exactOptional(),
                          featured: z
                            .boolean()
                            .meta({
                              description:
                                'Defines if the target audience is feature (`true`) or not (`false`).',
                            })
                            .exactOptional(),
                          firstBuyIsProfileOptimistic: z
                            .boolean()
                            .meta({
                              description: 'Applies the discount even if the user is not logged.',
                            })
                            .exactOptional(),
                          giftListTypes: z
                            .array(z.string().meta({ description: 'Gift List Type.' }))
                            .meta({ description: 'Gifts List Type.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: 'Target audience ID.' })
                            .exactOptional(),
                          idSellerIsInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'Defines if at least one of the sellers must be valid to active the campaign audience.',
                            })
                            .exactOptional(),
                          idsSalesChannel: z
                            .array(z.string().meta({ description: 'Trade policy ID.' }))
                            .meta({
                              description:
                                'Array with all the trade policies that activate the campaign audience.',
                            })
                            .exactOptional(),
                          installment: z.int().meta({ deprecated: true }).exactOptional(),
                          isDifferentListPriceAndPrice: z
                            .boolean()
                            .meta({
                              description:
                                'Applies the campaign audience only if the list price and price is different.',
                            })
                            .exactOptional(),
                          isFirstBuy: z
                            .boolean()
                            .meta({ description: "Applies the discount only if it's a first buy." })
                            .exactOptional(),
                          isMinMaxInstallments: z
                            .boolean()
                            .meta({
                              description:
                                'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                            })
                            .exactOptional(),
                          isSlaSelected: z
                            .boolean()
                            .meta({
                              description:
                                'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                            })
                            .exactOptional(),
                          itemMaxPrice: z
                            .number()
                            .meta({ description: 'Maximum price of the item.' })
                            .exactOptional(),
                          itemMinPrice: z
                            .number()
                            .meta({ description: 'Minimum price of the item.' })
                            .exactOptional(),
                          listBrand1BuyTogether: z
                            .array(z.any())
                            .meta({
                              description: 'Brand first list for the promotion **Buy Together.',
                            })
                            .exactOptional(),
                          listCategory1BuyTogether: z
                            .array(z.any())
                            .meta({
                              description:
                                'Category first list for the promotion **Buy Together**.',
                            })
                            .exactOptional(),
                          listSku1BuyTogether: z
                            .array(z.any())
                            .meta({
                              description: 'SKU first list for the promotion **Buy Together**.',
                            })
                            .exactOptional(),
                          listSku2BuyTogether: z
                            .array(z.any())
                            .meta({
                              description: 'SKU second list for the promotion **Buy Together**.',
                            })
                            .exactOptional(),
                          marketingTags: z
                            .array(
                              z.string().meta({ description: 'Campaign audience marketing tags.' }),
                            )
                            .meta({
                              description: "Array with all the campaign audience's marketing tags.",
                            })
                            .exactOptional(),
                          marketingTagsAreNotInclusive: z
                            .boolean()
                            .meta({ description: 'Defines if marketing tags are not inclusive.' })
                            .exactOptional(),
                          maxInstallment: z
                            .int()
                            .meta({ description: 'Maximum value for installment.' })
                            .exactOptional(),
                          maxUsage: z
                            .int()
                            .meta({
                              description:
                                'Defines how many times the campaign audience can be used.',
                            })
                            .exactOptional(),
                          maxUsagePerClient: z
                            .int()
                            .meta({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            })
                            .exactOptional(),
                          merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          minInstallment: z
                            .int()
                            .meta({ description: 'Minimum value for installment.' })
                            .exactOptional(),
                          minimumQuantityBuyTogether: z
                            .int()
                            .meta({
                              description: 'Minimum quantity for **Buy Together** promotion.',
                            })
                            .exactOptional(),
                          multipleUsePerClient: z
                            .boolean()
                            .meta({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Target audience name.' })
                            .exactOptional(),
                          origin: z
                            .string()
                            .meta({
                              description:
                                'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                            })
                            .exactOptional(),
                          paymentsMethods: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Payment Method ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Payment Method Name.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Object with information of the Payment Method.',
                                }),
                            )
                            .meta({ description: 'Array composed by all the Payments Methods.' })
                            .exactOptional(),
                          paymentsRules: z
                            .array(z.any())
                            .meta({ deprecated: true })
                            .exactOptional(),
                          percentualDiscountValueList: z
                            .array(z.number().meta({ description: 'Percentual discount value.' }))
                            .meta({ description: 'Percentual discount value list.' })
                            .exactOptional(),
                          products: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Product ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Product Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the product.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the products that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          productsAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          productsSpecifications: z
                            .array(z.any())
                            .meta({ deprecated: true })
                            .exactOptional(),
                          quantityToAffectBuyTogether: z
                            .int()
                            .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
                            .exactOptional(),
                          restrictionsBins: z
                            .array(z.string().meta({ description: "Card's BIN." }))
                            .meta({
                              description:
                                "The discount will be granted if the card's BIN is given.",
                            })
                            .exactOptional(),
                          shouldDistributeDiscountAmongMatchedItems: z
                            .boolean()
                            .meta({
                              description: 'Should distribute discount among matched items.',
                            })
                            .exactOptional(),
                          skus: z
                            .array(
                              z
                                .object({
                                  id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'SKU Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the SKU.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          skusAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          slasIds: z
                            .array(z.string().meta({ description: 'Shipping method.' }))
                            .meta({
                              description:
                                'The discount will be granted if the shipping method is the same as the one given.',
                            })
                            .exactOptional(),
                          stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          storesAreInclusive: z
                            .boolean()
                            .meta({ deprecated: true })
                            .exactOptional(),
                          totalValueCeling: z
                            .number()
                            .meta({
                              description: 'Maximum chart value to active the campaign audience.',
                            })
                            .exactOptional(),
                          totalValueFloor: z
                            .number()
                            .meta({
                              description: 'Minimum chart value to active the campaign audience.',
                            })
                            .exactOptional(),
                          totalValueIncludeAllItems: z
                            .boolean()
                            .meta({ deprecated: true })
                            .exactOptional(),
                          totalValueMode: z
                            .string()
                            .meta({
                              description: 'Total chart value to active the campaign audience.',
                            })
                            .exactOptional(),
                          totalValuePurchase: z
                            .number()
                            .meta({
                              description:
                                'Total value a client must have in past orders to active the campaign audience.',
                            })
                            .exactOptional(),
                          useNewProgressiveAlgorithm: z
                            .boolean()
                            .meta({ description: 'Use new progressive algorithm.' })
                            .exactOptional(),
                          zipCodeRanges: z
                            .array(
                              z
                                .object({
                                  inclusive: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Defines if the zip code applies the campaign audience.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Zip code that applies the campaign audience.',
                                }),
                            )
                            .meta({
                              description:
                                'Range of the zip code that applies the campaign audience.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Object with information about the target audience.',
                        }),
                    )
                    .meta({
                      description:
                        'Array that contains all target audience that the campaign audience will be valid.',
                    })
                    .exactOptional(),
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        beginDateUtc: z
          .string()
          .meta({
            description: 'Start date of the campaign audience in UTC format.',
            examples: ['2020-05-01T21:30:00Z'],
          })
          .exactOptional(),
        endDateUtc: z
          .string()
          .meta({
            description: 'End date of the campaign audience in UTC format.',
            examples: ['2020-05-02T01:30:00Z'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'Campaign audience ID.',
            examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
          })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({
            description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
            examples: [true],
          })
          .exactOptional(),
        isAndOperator: z
          .boolean()
          .meta({
            description:
              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
            examples: [true],
          })
          .exactOptional(),
        isArchived: z
          .boolean()
          .meta({
            description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
            examples: [false],
          })
          .exactOptional(),
        lastModified: z
          .object({
            dateUtc: z
              .string()
              .meta({
                description: 'Date of the last update in UTC format.',
                examples: ['2020-05-01T21:22:01.807398Z'],
              })
              .exactOptional(),
            user: z
              .string()
              .meta({
                description: 'Email of the user who made the last update.',
                examples: ['email@email.com'],
              })
              .exactOptional(),
          })
          .meta({
            description: 'Object with information about the last update of the campaign audience.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Campaign audience name.', examples: ['Interna'] })
          .exactOptional(),
        targetConfigurations: z
          .array(
            z
              .object({
                affiliates: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Affiliate ID.', examples: ['1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Affiliate Name.', examples: ['Amazon'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the affiliate.' }),
                  )
                  .meta({
                    description:
                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                  })
                  .exactOptional(),
                areSalesChannelIdsExclusive: z
                  .boolean()
                  .meta({
                    description: 'Shows if the trade policy IDs are exclusive.',
                    examples: [false],
                  })
                  .exactOptional(),
                brands: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Brand ID.', examples: ['1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Brand Name.', examples: ['Brand (1)'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the brand.' }),
                  )
                  .meta({
                    description:
                      'Object composed by the brands that will activate or deactivate the campaign audience.',
                  })
                  .exactOptional(),
                brandsAreInclusive: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  })
                  .exactOptional(),
                campaigns: z
                  .array(z.any())
                  .meta({
                    description: 'Campaign Audiences that activate this promotion.',
                    examples: [[]],
                  })
                  .exactOptional(),
                cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                categories: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Category ID.', examples: ['1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Category Name.', examples: ['Vinhos Tintos (1)'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the category.' }),
                  )
                  .meta({
                    description:
                      'Object composed by the categories that will activate or deactivate the campaign audience.',
                  })
                  .exactOptional(),
                categoriesAreInclusive: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  })
                  .exactOptional(),
                clusterExpressions: z
                  .array(
                    z
                      .string()
                      .meta({ description: 'Cluster expression.', examples: ['birthday=true'] }),
                  )
                  .meta({ description: 'An expression to use with clusters.' })
                  .exactOptional(),
                clusterOperator: z.string().meta({ deprecated: true }).exactOptional(),
                collections: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Collection ID.', examples: ['1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Collection Name.', examples: ['Collection (1)'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the collection.' }),
                  )
                  .meta({
                    description:
                      'Object composed by the collections that will activate or deactivate the campaign audience.',
                  })
                  .exactOptional(),
                collections1BuyTogether: z
                  .array(z.string().meta({ description: 'Collection ID.', examples: ['1'] }))
                  .meta({
                    description:
                      'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                  })
                  .exactOptional(),
                collections2BuyTogether: z
                  .array(z.any())
                  .meta({ deprecated: true })
                  .exactOptional(),
                collectionsIsInclusive: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  })
                  .exactOptional(),
                compareListPriceAndPrice: z
                  .boolean()
                  .meta({
                    description: 'If the **List Price** and **Price** are the same.',
                    examples: [false],
                  })
                  .exactOptional(),
                coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                daysAgoOfPurchases: z
                  .int()
                  .meta({
                    description: 'Number of days that are considered to add the purchase history.',
                    examples: [0],
                  })
                  .exactOptional(),
                enableBuyTogetherPerSku: z
                  .boolean()
                  .meta({ description: 'Enable **Buy Together** per SKU.', examples: [false] })
                  .exactOptional(),
                featured: z
                  .boolean()
                  .meta({
                    description:
                      'Defines if the target audience is featured (`true`) or not (`false`).',
                    examples: [false],
                  })
                  .exactOptional(),
                firstBuyIsProfileOptimistic: z
                  .boolean()
                  .meta({
                    description: 'Applies the discount even if the user is not logged.',
                    examples: [false],
                  })
                  .exactOptional(),
                giftListTypes: z
                  .array(
                    z.string().meta({ description: 'Gift List Type.', examples: ['Wishlist'] }),
                  )
                  .meta({ description: 'Gifts List Type.' })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({
                    description: 'Target audience ID.',
                    examples: ['77ae1e4c-a216-4b15-a4a3-ae64ec298988'],
                  })
                  .exactOptional(),
                idSellerIsInclusive: z
                  .boolean()
                  .meta({
                    description:
                      'Shows if at least one of the sellers must be valid to active the campaign audience.',
                    examples: [false],
                  })
                  .exactOptional(),
                idsSalesChannel: z
                  .array(
                    z.string().meta({ description: 'Trade policy ID.', examples: ['Principal'] }),
                  )
                  .meta({
                    description: 'Shows the trade policies that active the campaign audience.',
                  })
                  .exactOptional(),
                installment: z.int().meta({ deprecated: true }).exactOptional(),
                isDifferentListPriceAndPrice: z
                  .boolean()
                  .meta({
                    description:
                      'Applies the campaign audience only if the list price and price is different.',
                    examples: [false],
                  })
                  .exactOptional(),
                isFirstBuy: z
                  .boolean()
                  .meta({
                    description: "Applies the discount only if it's a first buy.",
                    examples: [false],
                  })
                  .exactOptional(),
                isMinMaxInstallments: z
                  .boolean()
                  .meta({
                    description:
                      'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                    examples: [false],
                  })
                  .exactOptional(),
                isSlaSelected: z
                  .boolean()
                  .meta({
                    description:
                      'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                    examples: [false],
                  })
                  .exactOptional(),
                itemMaxPrice: z
                  .number()
                  .meta({ description: 'Maximum price of the item.', examples: [0] })
                  .exactOptional(),
                itemMinPrice: z
                  .number()
                  .meta({ description: 'Minimum price of the item.', examples: [0] })
                  .exactOptional(),
                listBrand1BuyTogether: z
                  .array(z.any())
                  .meta({
                    description: 'Brand first list for the promotion **Buy Together.',
                    examples: [[]],
                  })
                  .exactOptional(),
                listCategory1BuyTogether: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({ description: 'Category ID.', examples: ['1'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Category name.', examples: ['Vinhos Tintos (1)'] })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Category first list for the promotion **Buy Together**.' })
                  .exactOptional(),
                listSku1BuyTogether: z
                  .array(z.any())
                  .meta({
                    description: 'SKU first list for the promotion **Buy Together**.',
                    examples: [[]],
                  })
                  .exactOptional(),
                listSku2BuyTogether: z
                  .array(z.any())
                  .meta({
                    description: 'SKU second list for the promotion **Buy Together**.',
                    examples: [[]],
                  })
                  .exactOptional(),
                marketingTags: z
                  .array(
                    z
                      .string()
                      .meta({
                        description: 'Campaign audience marketing tags.',
                        examples: ['MKT1'],
                      }),
                  )
                  .meta({ description: "Array with all campaign audience's marketing tags." })
                  .exactOptional(),
                marketingTagsAreNotInclusive: z
                  .boolean()
                  .meta({
                    description: 'Shows if marketing tags are not inclusive.',
                    examples: [false],
                  })
                  .exactOptional(),
                maxInstallment: z
                  .int()
                  .meta({ description: 'Maximum value for installment.', examples: [0] })
                  .exactOptional(),
                maxUsage: z
                  .int()
                  .meta({
                    description: 'Defines how many times the campaign audience can be used.',
                    examples: [0],
                  })
                  .exactOptional(),
                maxUsagePerClient: z
                  .int()
                  .meta({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                    examples: [0],
                  })
                  .exactOptional(),
                merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                minInstallment: z
                  .int()
                  .meta({ description: 'Minimum value for installment.', examples: [0] })
                  .exactOptional(),
                minimumQuantityBuyTogether: z
                  .int()
                  .meta({
                    description: 'Minimum quantity for **Buy Together** promotion.',
                    examples: [1],
                  })
                  .exactOptional(),
                multipleUsePerClient: z
                  .boolean()
                  .meta({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                    examples: [false],
                  })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Target audience name.', examples: ['Social Sellers'] })
                  .exactOptional(),
                origin: z
                  .string()
                  .meta({
                    description:
                      'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    examples: ['Marketplace'],
                  })
                  .exactOptional(),
                paymentsMethods: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Payment Method ID.', examples: ['2'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Payment Method Name.', examples: ['Visa (2)'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the Payment Method.' }),
                  )
                  .meta({ description: 'Array composed by all the Payments Methods.' })
                  .exactOptional(),
                paymentsRules: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                percentualDiscountValueList: z
                  .array(
                    z.number().meta({ description: 'Percentual discount value.', examples: [0] }),
                  )
                  .meta({ description: 'Percentual discount value list.' })
                  .exactOptional(),
                products: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Product ID.', examples: ['1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Product Name.', examples: ['Vinho (1)'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the product.' }),
                  )
                  .meta({
                    description:
                      'Object composed by the products that will activate or deactivate the campaign audience.',
                  })
                  .exactOptional(),
                productsAreInclusive: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  })
                  .exactOptional(),
                productsSpecifications: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                quantityToAffectBuyTogether: z
                  .int()
                  .meta({
                    description: 'Quantity to affect **Buy Together** promotion.',
                    examples: [0],
                  })
                  .exactOptional(),
                restrictionsBins: z
                  .array(z.string().meta({ description: "Card's BIN.", examples: ['1234'] }))
                  .meta({ description: "The discount will be granted if the card's BIN is given." })
                  .exactOptional(),
                shouldDistributeDiscountAmongMatchedItems: z
                  .boolean()
                  .meta({
                    description: 'Should distribute discount among matched items.',
                    examples: [false],
                  })
                  .exactOptional(),
                skus: z
                  .array(
                    z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'SKU ID.', examples: ['1'] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'SKU Name.', examples: ['Vinho tinto (1)'] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Object with information of the SKU.' }),
                  )
                  .meta({
                    description:
                      'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                  })
                  .exactOptional(),
                skusAreInclusive: z
                  .boolean()
                  .meta({
                    description:
                      'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                    examples: [true],
                  })
                  .exactOptional(),
                slasIds: z
                  .array(
                    z.string().meta({ description: 'Shipping method.', examples: ['Express'] }),
                  )
                  .meta({
                    description:
                      'The discount will be granted if the shipping method is the same as the one given.',
                  })
                  .exactOptional(),
                stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                storesAreInclusive: z.boolean().meta({ deprecated: true }).exactOptional(),
                totalValueCeling: z
                  .number()
                  .meta({
                    description: 'Maximum chart value to active the campaign audience.',
                    examples: [0],
                  })
                  .exactOptional(),
                totalValueFloor: z
                  .number()
                  .meta({
                    description: 'Minimum chart value to active the campaign audience.',
                    examples: [40],
                  })
                  .exactOptional(),
                totalValueIncludeAllItems: z.boolean().meta({ deprecated: true }).exactOptional(),
                totalValueMode: z
                  .string()
                  .meta({
                    description: 'Total chart value to active the campaign audience.',
                    examples: ['IncludeMatchedItems'],
                  })
                  .exactOptional(),
                totalValuePurchase: z
                  .number()
                  .meta({
                    description:
                      'Total value a client must have in past orders to active the campaign audience.',
                    examples: [0],
                  })
                  .exactOptional(),
                useNewProgressiveAlgorithm: z
                  .boolean()
                  .meta({ description: 'Use new progressive algorithm.', examples: [false] })
                  .exactOptional(),
                zipCodeRanges: z
                  .array(
                    z
                      .object({
                        inclusive: z
                          .boolean()
                          .meta({
                            description: 'Defines if the zip code applies the campaign audience.',
                            examples: [false],
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Zip code that applies the campaign audience.' }),
                  )
                  .meta({
                    description: 'Range of the zip code that applies the campaign audience.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Object with information about the target audience.' }),
          )
          .meta({
            description:
              'Array that contains all target audience that the campaign audience will be valid.',
          })
          .exactOptional(),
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
                z.object({
                  beginDateUtc: z
                    .string()
                    .meta({ description: 'Start date of the campaign audience in UTC format.' })
                    .exactOptional(),
                  endDateUtc: z
                    .string()
                    .meta({ description: 'End date of the campaign audience in UTC format.' })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Campaign audience ID.' }).exactOptional(),
                  isActive: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the campaign audience is active (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  isAndOperator: z
                    .boolean()
                    .meta({
                      description:
                        'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                    })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description:
                        'Defines if the campaign audience is archived (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  lastModified: z
                    .object({
                      dateUtc: z
                        .string()
                        .meta({ description: 'Date of the most recent update in UTC format.' })
                        .exactOptional(),
                      user: z
                        .string()
                        .meta({
                          description:
                            'Email of the user who updated the campaign audience for the latest time.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Object with information about the most recent update of the campaign audience.',
                    })
                    .exactOptional(),
                  name: z.string().meta({ description: 'Campaign audience name.' }).exactOptional(),
                  targetConfigurations: z
                    .array(
                      z
                        .object({
                          affiliates: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Affiliate ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Affiliate Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the affiliate.' }),
                            )
                            .meta({
                              description:
                                'Marketplace order identifier. The discount will apply to selected affiliates.',
                            })
                            .exactOptional(),
                          areSalesChannelIdsExclusive: z
                            .boolean()
                            .meta({ description: 'Defines if the trade policy IDs are exclusive.' })
                            .exactOptional(),
                          brands: z
                            .array(
                              z
                                .object({
                                  id: z.string().meta({ description: 'Brand ID.' }).exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Brand Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the brand.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the brands that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          brandsAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          campaigns: z
                            .array(z.any())
                            .meta({
                              description: 'Campaign Audiences that activate this promotion.',
                            })
                            .exactOptional(),
                          cardIssuers: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          categories: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Category ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Category Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the category.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the categories that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          categoriesAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          clusterExpressions: z
                            .array(z.string().meta({ description: 'Cluster expression.' }))
                            .meta({ description: 'An expression to use with clusters.' })
                            .exactOptional(),
                          collections: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Collection ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Collection Name.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Object with information of the collection.',
                                }),
                            )
                            .meta({
                              description:
                                'Object composed by the collections that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          collections1BuyTogether: z
                            .array(z.string().meta({ description: 'Collection ID.' }))
                            .meta({
                              description:
                                'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                            })
                            .exactOptional(),
                          collections2BuyTogether: z
                            .array(z.any())
                            .meta({ deprecated: true })
                            .exactOptional(),
                          collectionsIsInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          compareListPriceAndPrice: z
                            .boolean()
                            .meta({
                              description: 'If the **List Price** and **Price** are the same.',
                            })
                            .exactOptional(),
                          coupon: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          daysAgoOfPurchases: z
                            .int()
                            .meta({
                              description:
                                'Number of days that are considered to add the purchase history.',
                            })
                            .exactOptional(),
                          enableBuyTogetherPerSku: z
                            .boolean()
                            .meta({ description: 'Enable **Buy Together** per SKU.' })
                            .exactOptional(),
                          featured: z
                            .boolean()
                            .meta({
                              description:
                                'Defines if the target audience is featured (`true`) or not (`false`).',
                            })
                            .exactOptional(),
                          firstBuyIsProfileOptimistic: z
                            .boolean()
                            .meta({
                              description: 'Applies the discount even if the user is not logged.',
                            })
                            .exactOptional(),
                          giftListTypes: z
                            .array(z.string().meta({ description: 'Gift List Type.' }))
                            .meta({ description: 'Gifts List Type.' })
                            .exactOptional(),
                          id: z
                            .string()
                            .meta({ description: 'Target audience ID.' })
                            .exactOptional(),
                          idSellerIsInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'Defines if at least one of the sellers must be valid to active the campaign audience.',
                            })
                            .exactOptional(),
                          idsSalesChannel: z
                            .array(z.string().meta({ description: 'Trade policy ID.' }))
                            .meta({
                              description:
                                'Array with all the trade policies that activate the campaign audience.',
                            })
                            .exactOptional(),
                          installment: z.int().meta({ deprecated: true }).exactOptional(),
                          isDifferentListPriceAndPrice: z
                            .boolean()
                            .meta({
                              description:
                                'Applies the campaign audience only if the list price and price is different.',
                            })
                            .exactOptional(),
                          isFirstBuy: z
                            .boolean()
                            .meta({ description: "Applies the discount only if it's a first buy." })
                            .exactOptional(),
                          isMinMaxInstallments: z
                            .boolean()
                            .meta({
                              description:
                                'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                            })
                            .exactOptional(),
                          isSlaSelected: z
                            .boolean()
                            .meta({
                              description:
                                'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                            })
                            .exactOptional(),
                          itemMaxPrice: z
                            .number()
                            .meta({ description: 'Maximum price of the item.' })
                            .exactOptional(),
                          itemMinPrice: z
                            .number()
                            .meta({ description: 'Minimum price of the item.' })
                            .exactOptional(),
                          listBrand1BuyTogether: z
                            .array(z.any())
                            .meta({
                              description: 'Brand first list for the promotion **Buy Together.',
                            })
                            .exactOptional(),
                          listCategory1BuyTogether: z
                            .array(z.any())
                            .meta({
                              description:
                                'Category first list for the promotion **Buy Together**.',
                            })
                            .exactOptional(),
                          listSku1BuyTogether: z
                            .array(z.any())
                            .meta({
                              description: 'SKU first list for the promotion **Buy Together**.',
                            })
                            .exactOptional(),
                          listSku2BuyTogether: z
                            .array(z.any())
                            .meta({
                              description: 'SKU second list for the promotion **Buy Together**.',
                            })
                            .exactOptional(),
                          marketingTags: z
                            .array(
                              z.string().meta({ description: 'Campaign audience marketing tags.' }),
                            )
                            .meta({
                              description: "Array with all the campaign audience's marketing tags.",
                            })
                            .exactOptional(),
                          marketingTagsAreNotInclusive: z
                            .boolean()
                            .meta({ description: 'Defines if marketing tags are not inclusive.' })
                            .exactOptional(),
                          maxInstallment: z
                            .int()
                            .meta({ description: 'Maximum value for installment.' })
                            .exactOptional(),
                          maxUsage: z
                            .int()
                            .meta({
                              description:
                                'Defines how many times the campaign audience can be used.',
                            })
                            .exactOptional(),
                          maxUsagePerClient: z
                            .int()
                            .meta({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            })
                            .exactOptional(),
                          merchants: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          minInstallment: z
                            .int()
                            .meta({ description: 'Minimum value for installment.' })
                            .exactOptional(),
                          minimumQuantityBuyTogether: z
                            .int()
                            .meta({
                              description: 'Minimum quantity for **Buy Together** promotion.',
                            })
                            .exactOptional(),
                          multipleUsePerClient: z
                            .boolean()
                            .meta({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({ description: 'Target audience name.' })
                            .exactOptional(),
                          origin: z
                            .string()
                            .meta({
                              description:
                                'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                            })
                            .exactOptional(),
                          paymentsMethods: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Payment Method ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Payment Method Name.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Object with information of the Payment Method.',
                                }),
                            )
                            .meta({ description: 'Array composed by all the Payments Methods.' })
                            .exactOptional(),
                          paymentsRules: z
                            .array(z.any())
                            .meta({ deprecated: true })
                            .exactOptional(),
                          percentualDiscountValueList: z
                            .array(z.number().meta({ description: 'Percentual discount value.' }))
                            .meta({ description: 'Percentual discount value list.' })
                            .exactOptional(),
                          products: z
                            .array(
                              z
                                .object({
                                  id: z
                                    .string()
                                    .meta({ description: 'Product ID.' })
                                    .exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'Product Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the product.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the products that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          productsAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          productsSpecifications: z
                            .array(z.any())
                            .meta({ deprecated: true })
                            .exactOptional(),
                          quantityToAffectBuyTogether: z
                            .int()
                            .meta({ description: 'Quantity to affect **Buy Together** promotion.' })
                            .exactOptional(),
                          restrictionsBins: z
                            .array(z.string().meta({ description: "Card's BIN." }))
                            .meta({
                              description:
                                "The discount will be granted if the card's BIN is given.",
                            })
                            .exactOptional(),
                          shouldDistributeDiscountAmongMatchedItems: z
                            .boolean()
                            .meta({
                              description: 'Should distribute discount among matched items.',
                            })
                            .exactOptional(),
                          skus: z
                            .array(
                              z
                                .object({
                                  id: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'SKU Name.' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Object with information of the SKU.' }),
                            )
                            .meta({
                              description:
                                'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                            })
                            .exactOptional(),
                          skusAreInclusive: z
                            .boolean()
                            .meta({
                              description:
                                'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                            })
                            .exactOptional(),
                          slasIds: z
                            .array(z.string().meta({ description: 'Shipping method.' }))
                            .meta({
                              description:
                                'The discount will be granted if the shipping method is the same as the one given.',
                            })
                            .exactOptional(),
                          stores: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
                          storesAreInclusive: z
                            .boolean()
                            .meta({ deprecated: true })
                            .exactOptional(),
                          totalValueCeling: z
                            .number()
                            .meta({
                              description: 'Maximum chart value to active the campaign audience.',
                            })
                            .exactOptional(),
                          totalValueFloor: z
                            .number()
                            .meta({
                              description: 'Minimum chart value to active the campaign audience.',
                            })
                            .exactOptional(),
                          totalValueIncludeAllItems: z
                            .boolean()
                            .meta({ deprecated: true })
                            .exactOptional(),
                          totalValueMode: z
                            .string()
                            .meta({
                              description: 'Total chart value to active the campaign audience.',
                            })
                            .exactOptional(),
                          totalValuePurchase: z
                            .number()
                            .meta({
                              description:
                                'Total value a client must have in past orders to active the campaign audience.',
                            })
                            .exactOptional(),
                          useNewProgressiveAlgorithm: z
                            .boolean()
                            .meta({ description: 'Use new progressive algorithm.' })
                            .exactOptional(),
                          zipCodeRanges: z
                            .array(
                              z
                                .object({
                                  inclusive: z
                                    .boolean()
                                    .meta({
                                      description:
                                        'Defines if the zip code applies the campaign audience.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Zip code that applies the campaign audience.',
                                }),
                            )
                            .meta({
                              description:
                                'Range of the zip code that applies the campaign audience.',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description: 'Object with information about the target audience.',
                        }),
                    )
                    .meta({
                      description:
                        'Array that contains all target audience that the campaign audience will be valid.',
                    })
                    .exactOptional(),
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
    validator(
      'param',
      z.object({
        campaignId: z.string().meta({ examples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.array(
                  z
                    .object({
                      couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
                      expirationIntervalPerUse: z
                        .string()
                        .meta({ description: 'Coupon expiration interval per use.' })
                        .exactOptional(),
                      isArchived: z
                        .boolean()
                        .meta({
                          description:
                            'Defines if the coupon is archived (`true`) or not (`false`).',
                        })
                        .exactOptional(),
                      lastModifiedUtc: z
                        .string()
                        .meta({
                          description:
                            'Date and time of the last update of the coupon in UTC format.',
                        })
                        .exactOptional(),
                      maxItemsPerClient: z
                        .int()
                        .meta({
                          description: 'Maximum items per client that the coupon can be applied.',
                        })
                        .exactOptional(),
                      utmCampaign: z
                        .string()
                        .meta({ description: 'UTM campaign code.' })
                        .exactOptional(),
                      utmSource: z
                        .string()
                        .meta({ description: 'UTM source code.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Object with information about the coupon.' }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.object({
                  couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
                  expirationIntervalPerUse: z
                    .string()
                    .meta({ description: 'Coupon expiration interval per use.' })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  lastModifiedUtc: z
                    .string()
                    .meta({
                      description: 'Date and time of the last update of the coupon in UTC format.',
                    })
                    .exactOptional(),
                  maxItemsPerClient: z
                    .int()
                    .meta({
                      description: 'Maximum items per client that the coupon can be applied.',
                    })
                    .exactOptional(),
                  utmCampaign: z
                    .string()
                    .meta({ description: 'UTM campaign code.' })
                    .exactOptional(),
                  utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        couponCode: z.string().meta({ description: 'Coupon code.', examples: ['test'] }),
        expirationIntervalPerUse: z
          .string()
          .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
        isArchived: z
          .boolean()
          .meta({
            description: 'Defines if the coupon is archived (`true`) or not (`false`).',
            examples: [false],
          }),
        maxItemsPerClient: z
          .int()
          .meta({
            description: 'Maximum items per client that the coupon can be applied.',
            examples: [10],
          }),
        utmCampaign: z.string().meta({ description: 'UTM campaign code.', examples: ['coupon3'] }),
        utmSource: z.string().meta({ description: 'UTM source code.', examples: ['coupon3'] }),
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
                z.object({
                  couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
                  expirationIntervalPerUse: z
                    .string()
                    .meta({ description: 'Coupon expiration interval per use.' })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  lastModifiedUtc: z
                    .string()
                    .meta({
                      description: 'Date and time of the last update of the coupon in UTC format.',
                    })
                    .exactOptional(),
                  maxItemsPerClient: z
                    .int()
                    .meta({
                      description: 'Maximum items per client that the coupon can be applied.',
                    })
                    .exactOptional(),
                  utmCampaign: z
                    .string()
                    .meta({ description: 'UTM campaign code.' })
                    .exactOptional(),
                  utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        couponCode: z.string().meta({ description: 'Coupon code.', examples: ['summersale10'] }),
        expirationIntervalPerUse: z
          .string()
          .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
        maxItemsPerClient: z
          .int()
          .meta({
            description: 'Maximum items per client that the coupon can be applied.',
            examples: [10],
          }),
        utmCampaign: z
          .string()
          .meta({ description: 'UTM campaign code.', examples: ['summer'] })
          .exactOptional(),
        utmSource: z.string().meta({ description: 'UTM source code.', examples: ['email'] }),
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
                z.object({
                  couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
                  hostName: z.string().meta({ description: 'Name of the store.' }).exactOptional(),
                  profileUsages: z
                    .object({
                      profileId: z
                        .object({
                          orderUsage: z
                            .array(
                              z
                                .object({
                                  orderId: z
                                    .string()
                                    .meta({ description: 'Order ID.' })
                                    .exactOptional(),
                                  usageDateUtc: z
                                    .string()
                                    .meta({
                                      description:
                                        'Date and time when the coupon was used in the order in UTC format.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'Object with information about the order that the coupon was used.',
                                }),
                            )
                            .meta({
                              description: 'Array with all the orders that the coupon was used.',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Profile ID.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Object with information where and when the coupon was used.',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ couponCode: z.string().meta({ examples: ['test'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z.object({
                  couponCode: z.string().meta({ description: 'Coupon code.' }).exactOptional(),
                  expirationIntervalPerUse: z
                    .string()
                    .meta({ description: 'Coupon expiration interval per use.' })
                    .exactOptional(),
                  isArchived: z
                    .boolean()
                    .meta({
                      description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                    })
                    .exactOptional(),
                  lastModifiedUtc: z
                    .string()
                    .meta({
                      description: 'Date and time of the last update of the coupon in UTC format.',
                    })
                    .exactOptional(),
                  maxItemsPerClient: z
                    .int()
                    .meta({
                      description: 'Maximum items per client that the coupon can be applied.',
                    })
                    .exactOptional(),
                  utmCampaign: z
                    .string()
                    .meta({ description: 'UTM campaign code.' })
                    .exactOptional(),
                  utmSource: z.string().meta({ description: 'UTM source code.' }).exactOptional(),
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
    validator('param', z.object({ couponCode: z.string().meta({ examples: ['promo10'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
                z
                  .array(z.string().meta({ description: 'Coupon code.' }))
                  .meta({ description: 'Array with the generated coupon codes.' }),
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
      z.object({
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.object({
        couponCode: z.string().meta({ description: 'Coupon code.', examples: ['ctest'] }),
        expirationIntervalPerUse: z
          .string()
          .meta({ description: 'Coupon expiration interval per use.', examples: ['00:00:00'] }),
        maxItemsPerClient: z
          .int()
          .meta({
            description: 'Defines if the coupon is archived (`true`) or not (`false`).',
            examples: [1],
          }),
        utmCampaign: z.string().meta({ description: 'UTM campaign code.', examples: ['cupom3'] }),
        utmSource: z.string().meta({ description: 'UTM source code.', examples: ['cupom3'] }),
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
      z.object({
        'content-type': z.string().meta({ examples: ['text/csv'] }),
        accept: z.string().default('application/json'),
        'x-vtex-calculator-name': z.string().meta({ examples: ['Test'] }),
        'x-vtex-cumulative': z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        'x-vtex-cluster-operator': z
          .string()
          .meta({ examples: ['any'] })
          .exactOptional(),
        'x-vtex-cluster-expression': z
          .string()
          .meta({ examples: ['cluster_name=true'] })
          .exactOptional(),
        'x-vtex-start-date': z.string().meta({ examples: ['2020-08-18T16:00:00+3:00'] }),
        'x-vtex-end-date': z.string().meta({ examples: ['2020-08-18T16:30:00+3:00'] }),
        'x-vtex-accumulate-with-manual-prices': z.stringbool().meta({ examples: [false] }),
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
      z.object({
        promotionId: z.string().meta({ examples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['text/csv'] }),
        accept: z.string().default('application/json'),
        'x-vtex-calculator-name': z.string().meta({ examples: ['Test'] }),
        'x-vtex-cumulative': z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        'x-vtex-cluster-operator': z
          .string()
          .meta({ examples: ['any'] })
          .exactOptional(),
        'x-vtex-cluster-expression': z
          .string()
          .meta({ examples: ['cluster_name=true'] })
          .exactOptional(),
        'x-vtex-start-date': z.string().meta({ examples: ['2020-08-18T16:00:00+3:00'] }),
        'x-vtex-end-date': z.string().meta({ examples: ['2020-08-18T16:30:00+3:00'] }),
        'x-vtex-accumulate-with-manual-prices': z.stringbool().meta({ examples: [false] }),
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
                z
                  .array(z.string().meta({ description: 'Coupon code.', examples: ['promobf'] }))
                  .meta({ description: 'Array with the coupon codes that were created.' }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator(
      'json',
      z.array(
        z.object({
          couponConfiguration: z
            .object({
              couponCode: z.string().meta({ description: 'Coupon code.', examples: ['test'] }),
              expirationIntervalPerUse: z
                .string()
                .meta({
                  description: 'Coupon expiration interval per use.',
                  examples: ['00:00:00'],
                }),
              isArchived: z
                .boolean()
                .meta({
                  description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                  examples: [false],
                })
                .exactOptional(),
              maxItemsPerClient: z
                .int()
                .meta({
                  description: 'Maximum items per client that the coupon can be applied.',
                  examples: [10],
                }),
              utmCampaign: z.string().meta({ description: 'utmCampaign code.', examples: [''] }),
              utmSource: z.string().meta({ description: 'utmSource code.', examples: ['coupon3'] }),
            })
            .meta({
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
            }),
          quantity: z
            .int()
            .meta({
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
                z.object({
                  archivedItems: z
                    .array(z.string().meta({ description: 'Archived item.' }))
                    .meta({ description: 'Archived items.' })
                    .exactOptional(),
                  disabledItems: z
                    .array(z.string().meta({ description: 'Disabled item.' }))
                    .meta({ description: 'Disabled items.' })
                    .exactOptional(),
                  items: GetTaxesSchema.exactOptional(),
                  limitConfiguration: z
                    .object({
                      activesCount: z.int().meta({ description: 'Actives count.' }).exactOptional(),
                      limit: z.int().meta({ description: 'Limit.' }).exactOptional(),
                    })
                    .meta({ description: 'Limit configuration.' })
                    .exactOptional(),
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
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
      z.object({
        idCalculatorConfiguration: z
          .string()
          .meta({ examples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
              schema: resolver(z.string().meta({ description: 'Coupon code.' })),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive coupon by coupon code',
      tags: ['Coupons'],
    }),
    validator('param', z.object({ couponCode: z.string().meta({ examples: ['test'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
