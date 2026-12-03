import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UsagenotificationRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ items: Schema.optionalKey(GetPromotionsSchema) }).annotate({
                    description: 'Response object.',
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCalculatorConfiguration: Schema.String.annotate({
            jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    couponCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon code.' }),
                    ),
                    expirationIntervalPerUse: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Coupon expiration interval per use.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                      }),
                    ),
                    lastModifiedUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Date and time of the last update of the coupon in UTC format.',
                      }),
                    ),
                    maxItemsPerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum items per client that the coupon can be applied.',
                      }),
                    ),
                    utmCampaign: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM campaign code.' }),
                    ),
                    utmSource: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM source code.' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['promo10'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.String.annotate({ description: 'Coupon code of the archived coupon.' }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ items: Schema.optionalKey(GetTaxesSchema) }).annotate({
                    description: 'Response object.',
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    archivedItems: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Archived item.' }),
                      ).annotate({ description: 'Archived items.' }),
                    ),
                    disabledItems: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ description: 'Disabled items.' }),
                    ),
                    items: Schema.optionalKey(GetPromotionsSchema),
                    limitConfiguration: Schema.optionalKey(
                      Schema.Struct({
                        activesCount: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Actives count.',
                          }),
                        ),
                        limit: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({ description: 'Limit.' }),
                        ),
                      }).annotate({ description: 'Limit configuration.' }),
                    ),
                    limitConfigurationMaxPrice: Schema.optionalKey(
                      Schema.Struct({
                        activesCount: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Actives count.',
                          }),
                        ),
                        limit: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({ description: 'Limit.' }),
                        ),
                      }).annotate({ description: 'Limit configuration max price.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    absoluteShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Maximum shipping value.' }),
                    ),
                    accumulateWithManualPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
                      }),
                    ),
                    activateGiftsMultiplier: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If set as `true`, it activates gifts Multiplier.',
                      }),
                    ),
                    activeDaysOfWeek: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Day of the week that the promotion will be valid.',
                        }),
                      ).annotate({
                        description: 'Defines which days of the week the promotion will applied.',
                      }),
                    ),
                    affiliates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Affiliate ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Affiliate Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the affiliate.' }),
                      ).annotate({
                        description:
                          'Marketplace order identifier. The discount will apply to selected affiliates.',
                      }),
                    ),
                    applyToAllShippings: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Promotion will be applied to all kind of shipping.',
                      }),
                    ),
                    areSalesChannelIdsExclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    beginDateUtc: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion Begin Date (UTC).' }),
                    ),
                    brands: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Brand ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Brand Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the brand.' }),
                      ).annotate({
                        description:
                          'Object composed by the brands that will activate or deactivate the promotion.',
                      }),
                    ),
                    brandsAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    campaigns: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Campaign Audiences that activate this promotion.',
                      }),
                    ),
                    cardIssuers: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    categories: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Category ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Category Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the category.' }),
                      ).annotate({
                        description:
                          'Object composed by the categories that will activate or deactivate the promotion.',
                      }),
                    ),
                    categoriesAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    clusterExpressions: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Cluster expression.' }),
                      ).annotate({ description: 'An expression to use with clusters.' }),
                    ),
                    collections: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Collection ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Collection Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the collection.' }),
                      ).annotate({
                        description:
                          'Object composed by the collections that will activate or deactivate the promotion.',
                      }),
                    ),
                    collections1BuyTogether: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Collection ID.' }),
                      ).annotate({
                        description:
                          'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                      }),
                    ),
                    collections2BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    collectionsIsInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    compareListPriceAndPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If the **List Price** and **Price** are the same.',
                      }),
                    ),
                    conditionsIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Condition ID.' }),
                      ).annotate({ description: 'Array with conditions IDs.' }),
                    ),
                    coupon: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    cumulative: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
                      }),
                    ),
                    daysAgoOfPurchases: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of days that are considered to add the purchase history.',
                      }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion internal description.' }),
                    ),
                    disableDeal: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    discountType: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The type of discount that will apply to the promotion.',
                      }),
                    ),
                    enableBuyTogetherPerSku: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
                    ),
                    endDateUtc: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion End Date (UTC).' }),
                    ),
                    firstBuyIsProfileOptimistic: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Applies the discount even if the user is not logged.',
                      }),
                    ),
                    giftListTypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Gift List Type.' }),
                      ).annotate({ description: 'Gifts List Type.' }),
                    ),
                    idCalculatorConfiguration: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion ID.' }),
                    ),
                    idSeller: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Seller Name.' }),
                    ),
                    idSellerIsInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    idsSalesChannel: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Trade Policy ID.' }),
                      ).annotate({
                        description: 'List of Trade Policies that activate this promotion.',
                      }),
                    ),
                    installment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
                      }),
                    ),
                    isDifferentListPriceAndPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Applies the promotion only if the list price and price is different.',
                      }),
                    ),
                    isFeatured: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Insert a flag with the promotion name used in the product's window display and page.",
                      }),
                    ),
                    isFirstBuy: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Applies the discount only if it's a first buy.",
                      }),
                    ),
                    isMinMaxInstallments: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Set if the promotion will be applied considering a minimum and maximum values for installments.',
                      }),
                    ),
                    isSlaSelected: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                      }),
                    ),
                    itemMaxPrice: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Maximum price of the item.' }),
                    ),
                    itemMinPrice: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Minimum price of the item.' }),
                    ),
                    lastModified: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'When the Promotion was last modified.',
                      }),
                    ),
                    listSku1BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'SKU first list for the promotion **Buy Together**.',
                      }),
                    ),
                    listSku2BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'SKU second list for the promotion **Buy Together**.',
                      }),
                    ),
                    marketingTags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Promotion Marketing tag.' }),
                      ).annotate({ description: 'Promotion Marketing tags.' }),
                    ),
                    marketingTagsAreNotInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    maxInstallment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum value for installment.',
                      }),
                    ),
                    maxNumberOfAffectedItems: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The maximum number of affected items for a promotion.',
                      }),
                    ),
                    maxNumberOfAffectedItemsGroupKey: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The maximum number of affected items by group key for a promotion.',
                      }),
                    ),
                    maxPricesPerItems: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    maxUsage: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Defines how many times the promotion can be used.',
                      }),
                    ),
                    maxUsagePerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Defines if the promotion can be used multiple times per client.',
                      }),
                    ),
                    maximumUnitPriceDiscount: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The maximum price for each item of the purchase will be the price set up.',
                      }),
                    ),
                    merchants: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    minInstallment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Minimum value for installment.',
                      }),
                    ),
                    minimumQuantityBuyTogether: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Minimum quantity for **Buy Together** promotion.',
                      }),
                    ),
                    multipleUsePerClient: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if the promotion can be used multiple times per client.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion Name.' }),
                    ),
                    newOffset: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'New time offset from UTC in seconds.',
                      }),
                    ),
                    nominalDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Exact discount to be applied for the total purchase value.',
                      }),
                    ),
                    nominalRewardValue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Nominal value for rewards program.' }),
                    ),
                    nominalShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Exact discount to be applied for the shipping value.',
                      }),
                    ),
                    nominalTax: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Nominal Tax.' }),
                    ),
                    offset: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Time offset from UTC in seconds.',
                      }),
                    ),
                    orderStatusRewardValue: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Order status reward value.' }),
                    ),
                    origin: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      }),
                    ),
                    paymentsMethods: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment Method ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment Method Name.' }),
                          ),
                        }).annotate({
                          description: 'Object with information of the Payment Method.',
                        }),
                      ).annotate({ description: 'Array composed by all the Payments Methods.' }),
                    ),
                    paymentsRules: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    percentualDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage discount to be applied for total purchase value.',
                      }),
                    ),
                    percentualDiscountValueList: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.annotate({ description: 'Percentual discount value.' }),
                      ).annotate({ description: 'Percentual discount value list.' }),
                    ),
                    percentualDiscountValueList1: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                      }),
                    ),
                    percentualDiscountValueList2: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Equivalent to `percentualDiscountValueList1`.',
                      }),
                    ),
                    percentualRewardValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage value for rewards program.',
                      }),
                    ),
                    percentualShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage discount to be applied for shipping value.',
                      }),
                    ),
                    percentualTax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentual Tax over purchase total value.',
                      }),
                    ),
                    products: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Product ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Product Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the product.' }),
                      ).annotate({
                        description:
                          'Object composed by the products that will activate or deactivate the promotion.',
                      }),
                    ),
                    productsAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    productsSpecifications: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    quantityToAffectBuyTogether: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Quantity to affect **Buy Together** promotion.',
                      }),
                    ),
                    rebatePercentualDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentual Shipping Discount Value.',
                      }),
                    ),
                    restrictionsBins: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate(
                        { description: "The discount will be granted if the card's BIN is given." },
                      ),
                    ),
                    shippingPercentualTax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Shipping Percentual Tax over purchase total value.',
                      }),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Should distribute discount among matched items.',
                      }),
                    ),
                    skus: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the SKU.' }),
                      ).annotate({
                        description:
                          'Object composed by the SKUs that will activate or deactivate the promotion.',
                      }),
                    ),
                    skusAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    skusGift: Schema.optionalKey(
                      Schema.Struct({
                        gifts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Array with SKU Gifts IDs.',
                          }),
                        ),
                        quantitySelectable: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Quantity of SKU Gifts.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'SKU Gift Object. Total discount on the product value set as a gift.',
                      }),
                    ),
                    slasIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Shipping method.' }),
                      ).annotate({
                        description:
                          'The discount will be granted if the shipping method is the same as the one given.',
                      }),
                    ),
                    stores: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    storesAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    totalValueCeling: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Maximum chart value to activate the promotion.',
                      }),
                    ),
                    totalValueFloor: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Minimum chart value to activate the promotion.',
                      }),
                    ),
                    totalValueIncludeAllItems: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    totalValueMode: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                      }),
                    ),
                    totalValuePurchase: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Total value a client must have in past orders to active the promotion.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                      }),
                    ),
                    useNewProgressiveAlgorithm: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
                    ),
                    utmCampaign: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon utmCampaign code.' }),
                    ),
                    utmSource: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon utmSource code.' }),
                    ),
                    zipCodeRanges: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Range of the zip code that applies the promotion.',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          absoluteShippingDiscountValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Maximum shipping value.',
              jsonSchemaExamples: [0],
            }),
          ),
          accumulateWithManualPrice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
              jsonSchemaExamples: [false],
            }),
          ),
          activateGiftsMultiplier: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If set as `true`, it activates gifts Multiplier.',
              jsonSchemaExamples: [false],
            }),
          ),
          activeDaysOfWeek: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Day of the week that the Promotion or Tax will be valid.',
                jsonSchemaExamples: ['Monday'],
              }),
            ).annotate({
              description: 'Defines which days of the week the Promotion or Tax will applied.',
            }),
          ),
          affiliates: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Affiliate ID.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Affiliate Name.',
                    jsonSchemaExamples: ['Amazon'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the affiliate.' }),
            ).annotate({
              description:
                'Marketplace order identifier. The discount will apply to selected affiliates.',
            }),
          ),
          applyToAllShippings: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Promotion or Tax will be applied to all kind of shipping.',
              jsonSchemaExamples: [false],
            }),
          ),
          areSalesChannelIdsExclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [false],
            }),
          ),
          beginDateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Promotion or Tax Begin Date (UTC).',
              jsonSchemaExamples: ['2020-05-01T18:47:15.89Z'],
            }),
          ),
          brands: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Brand ID.', jsonSchemaExamples: ['1'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Brand Name.',
                    jsonSchemaExamples: ['Brand (1)'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the brand.' }),
            ).annotate({
              description:
                'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
            }),
          ),
          brandsAreInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [true],
            }),
          ),
          campaigns: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Campaign Audiences that activate this Promotion or Tax.',
              jsonSchemaExamples: [['Campaign Audience test']],
            }),
          ),
          cardIssuers: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Category ID.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Category Name.',
                    jsonSchemaExamples: ['Vinhos Tintos (1)'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the category.' }),
            ).annotate({
              description:
                'Object composed by the categories that will activate or deactivate the Promotion or Tax.',
            }),
          ),
          categoriesAreInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [true],
            }),
          ),
          clusterExpressions: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Cluster expression.',
                jsonSchemaExamples: ['birthday=true'],
              }),
            ).annotate({ description: 'An expression to use with clusters.' }),
          ),
          collections: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Collection ID.',
                    jsonSchemaExamples: ['1'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Collection Name.',
                    jsonSchemaExamples: ['Collection (1)'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the collection.' }),
            ).annotate({
              description:
                'Object composed by the collections that will activate or deactivate the Promotion or Tax.',
            }),
          ),
          collections1BuyTogether: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: 'Collection ID.', jsonSchemaExamples: ['1'] }),
            ).annotate({
              description:
                'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
            }),
          ),
          collections2BuyTogether: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          collectionsIsInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [false],
            }),
          ),
          compareListPriceAndPrice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If the **List Price** and **Price** are the same.',
              jsonSchemaExamples: [false],
            }),
          ),
          conditionsIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: 'Condition ID.', jsonSchemaExamples: ['1'] }),
            ).annotate({ description: 'Array with conditions IDs.' }),
          ),
          coupon: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          cumulative: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          daysAgoOfPurchases: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of days that are considered to add the purchase history.',
              jsonSchemaExamples: [0],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Internal description of the Promotion or Tax.',
              jsonSchemaExamples: ['Description of the promotion.'],
            }),
          ),
          disableDeal: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
          discountType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The type of discount that will apply to the promotion.',
              jsonSchemaExamples: ['percentual'],
            }),
          ),
          enableBuyTogetherPerSku: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable **Buy Together** per SKU.',
              jsonSchemaExamples: [false],
            }),
          ),
          endDateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Promotion or Tax End Date (UTC).',
              jsonSchemaExamples: ['2020-05-01T18:47:15.89Z'],
            }),
          ),
          firstBuyIsProfileOptimistic: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Applies the discount even if the user is not logged.',
              jsonSchemaExamples: [false],
            }),
          ),
          giftListTypes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Gift List Type.',
                jsonSchemaExamples: ['Gift SKU'],
              }),
            ).annotate({ description: 'Gifts List Type.' }),
          ),
          idCalculatorConfiguration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Promotion ID or Tax ID.',
              jsonSchemaExamples: ['ba087fa9-8587-44b3-8ef1-ade8d053e9e9'],
            }),
          ),
          idSeller: Schema.optionalKey(
            Schema.String.annotate({ description: 'Seller Name.', jsonSchemaExamples: ['1'] }),
          ),
          idSellerIsInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [false],
            }),
          ),
          idsSalesChannel: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Trade Policy ID.',
                jsonSchemaExamples: ['Principal'],
              }),
            ).annotate({
              description: 'List of Trade Policies that activate this Promotion or Tax.',
            }),
          ),
          installment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
              jsonSchemaExamples: [true],
            }),
          ),
          isArchived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
              jsonSchemaExamples: [false],
            }),
          ),
          isDifferentListPriceAndPrice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Applies the Promotion or Tax only if the list price and price is different.',
              jsonSchemaExamples: [false],
            }),
          ),
          isFeatured: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Insert a flag with the promotion name used in the product's window display and page.",
              jsonSchemaExamples: [true],
            }),
          ),
          isFirstBuy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Applies the discount only if it's a first buy.",
              jsonSchemaExamples: [false],
            }),
          ),
          isMinMaxInstallments: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
              jsonSchemaExamples: [false],
            }),
          ),
          isSlaSelected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Applies selected discount only when one of the defined shipping method is selected by the customer.',
              jsonSchemaExamples: [false],
            }),
          ),
          itemMaxPrice: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Maximum price of the item.',
              jsonSchemaExamples: [0],
            }),
          ),
          itemMinPrice: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Minimum price of the item.',
              jsonSchemaExamples: [0],
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Date when the Promotion or Tax was last modified.',
              jsonSchemaExamples: ['2021-02-23T20:58:38.7963862Z'],
            }),
          ),
          listSku1BuyTogether: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'SKU first list for the promotion **Buy Together**.',
              jsonSchemaExamples: [['SKU']],
            }),
          ),
          listSku2BuyTogether: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'SKU second list for the promotion **Buy Together**.',
              jsonSchemaExamples: [['SKU']],
            }),
          ),
          marketingTags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Promotion or Tax Marketing tag.',
                jsonSchemaExamples: ['MKT1'],
              }),
            ).annotate({ description: 'Promotion or Tax Marketing tags.' }),
          ),
          marketingTagsAreNotInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [false],
            }),
          ),
          maxInstallment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum value for installment.',
              jsonSchemaExamples: [0],
            }),
          ),
          maxNumberOfAffectedItems: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The maximum number of affected items for a promotion.',
              jsonSchemaExamples: [0],
            }),
          ),
          maxNumberOfAffectedItemsGroupKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The maximum number of affected items by group key for a promotion.',
              jsonSchemaExamples: ['perCart'],
            }),
          ),
          maxPricesPerItems: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          maxUsage: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Defines how many times the Promotion or Tax can be used.',
              jsonSchemaExamples: [0],
            }),
          ),
          maxUsagePerClient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Defines if the promotion can be used multiple times per client.',
              jsonSchemaExamples: [0],
            }),
          ),
          maximumUnitPriceDiscount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The maximum price for each item of the purchase will be the price set up.',
              jsonSchemaExamples: [0],
            }),
          ),
          merchants: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          minInstallment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum value for installment.',
              jsonSchemaExamples: [0],
            }),
          ),
          minimumQuantityBuyTogether: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum quantity for **Buy Together** promotion.',
              jsonSchemaExamples: [0],
            }),
          ),
          multipleUsePerClient: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the promotion can be used multiple times per client.',
              jsonSchemaExamples: [false],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Promotion name or Tax name.',
              jsonSchemaExamples: ['Promoção Social Seller'],
            }),
          ),
          newOffset: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'New time offset from UTC in seconds.',
              jsonSchemaExamples: [-3],
            }),
          ),
          nominalDiscountValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Exact discount to be applied for the total purchase value.',
              jsonSchemaExamples: [0],
            }),
          ),
          nominalRewardValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Nominal value for rewards program.',
              jsonSchemaExamples: [0],
            }),
          ),
          nominalShippingDiscountValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Exact discount to be applied for the shipping value.',
              jsonSchemaExamples: [0],
            }),
          ),
          nominalTax: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Nominal Tax.', jsonSchemaExamples: [0] }),
          ),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Time offset from UTC in seconds.',
              jsonSchemaExamples: [-3],
            }),
          ),
          orderStatusRewardValue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Order status reward value.',
              jsonSchemaExamples: ['invoiced'],
            }),
          ),
          origin: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
              jsonSchemaExamples: ['marketplace'],
            }),
          ),
          paymentsMethods: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Payment Method ID.',
                    jsonSchemaExamples: ['2'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Payment Method Name.',
                    jsonSchemaExamples: ['Visa (2)'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the Payment Method.' }),
            ).annotate({
              description:
                'Array composed by all the Payments Methods that activate this Promotion or Tax.',
            }),
          ),
          paymentsRules: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          percentualDiscountValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Percentage discount to be applied for total purchase value.',
              jsonSchemaExamples: [10],
            }),
          ),
          percentualDiscountValueList: Schema.optionalKey(
            Schema.Array(
              Schema.Number.annotate({
                description: 'Percentual discount value.',
                jsonSchemaExamples: [10],
              }),
            ).annotate({ description: 'Percentual discount value list.' }),
          ),
          percentualDiscountValueList1: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
              jsonSchemaExamples: [0],
            }),
          ),
          percentualDiscountValueList2: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Equivalent to `percentualDiscountValueList1`.',
              jsonSchemaExamples: [0],
            }),
          ),
          percentualRewardValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Percentage value for rewards program.',
              jsonSchemaExamples: [0],
            }),
          ),
          percentualShippingDiscountValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Percentage discount to be applied for shipping value.',
              jsonSchemaExamples: [0],
            }),
          ),
          percentualTax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Percentual Tax over purchase total value.',
              jsonSchemaExamples: [0],
            }),
          ),
          products: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.', jsonSchemaExamples: ['1'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product Name.',
                    jsonSchemaExamples: ['Vinho (1)'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the product.' }),
            ).annotate({
              description:
                'Object composed by the products that will activate or deactivate the Promotion or Tax.',
            }),
          ),
          productsAreInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [true],
            }),
          ),
          productsSpecifications: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          quantityToAffectBuyTogether: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Quantity to affect **Buy Together** promotion.',
              jsonSchemaExamples: [0],
            }),
          ),
          rebatePercentualDiscountValue: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Percentual Shipping Discount Value.',
              jsonSchemaExamples: [0],
            }),
          ),
          restrictionsBins: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: "Card's BIN.", jsonSchemaExamples: ['1234'] }),
            ).annotate({ description: "The discount will be granted if the card's BIN is given." }),
          ),
          shippingPercentualTax: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Shipping Percentual Tax over purchase total value.',
              jsonSchemaExamples: [0],
            }),
          ),
          shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Should distribute discount among matched items.',
              jsonSchemaExamples: [false],
            }),
          ),
          skus: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SKU ID.', jsonSchemaExamples: ['1'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'SKU Name.',
                    jsonSchemaExamples: ['Vinho tinto (1)'],
                  }),
                ),
              }).annotate({ description: 'Object with information of the SKU.' }),
            ).annotate({
              description:
                'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
            }),
          ),
          skusAreInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
              jsonSchemaExamples: [true],
            }),
          ),
          skusGift: Schema.optionalKey(
            Schema.Struct({
              gifts: Schema.optionalKey(
                Schema.Array(Schema.Unknown).annotate({
                  description: 'Array with SKU Gifts IDs.',
                  jsonSchemaExamples: [['SKU']],
                }),
              ),
              quantitySelectable: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Quantity of SKU Gifts.',
                  jsonSchemaExamples: [0],
                }),
              ),
            }).annotate({
              description: 'SKU Gift Object. Total discount on the product value set as a gift.',
            }),
          ),
          slasIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Shipping method.',
                jsonSchemaExamples: ['Express'],
              }),
            ).annotate({
              description:
                'The discount will be granted if the shipping method is the same as the one given.',
            }),
          ),
          stores: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
          ),
          storesAreInclusive: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          totalValueCeling: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Maximum chart value to activate the Promotion or Tax.',
              jsonSchemaExamples: [0],
            }),
          ),
          totalValueFloor: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Minimum chart value to activate the Promotion or Tax.',
              jsonSchemaExamples: [0],
            }),
          ),
          totalValueIncludeAllItems: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
          ),
          totalValueMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
              jsonSchemaExamples: ['IncludeMatchedItems'],
            }),
          ),
          totalValuePurchase: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Total value a client must have in past orders to activate the Promotion or Tax.',
              jsonSchemaExamples: [0],
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
              jsonSchemaExamples: ['regular'],
            }),
          ),
          useNewProgressiveAlgorithm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use new progressive algorithm.',
              jsonSchemaExamples: [false],
            }),
          ),
          utmCampaign: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Coupon utmCampaign code.',
              jsonSchemaExamples: ['testSource'],
            }),
          ),
          utmSource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Coupon utmSource code.',
              jsonSchemaExamples: ['testSource'],
            }),
          ),
          zipCodeRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                inclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Defines if the zip code applies the promotion.',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }).annotate({ description: 'Zip code that applies the promotion.' }),
            ).annotate({ description: 'Range of the zip code that applies the promotion.' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    absoluteShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Maximum value for the shipping.' }),
                    ),
                    accumulateWithManualPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Allows the promotion to apply to products whose prices have been manually added by a call center operator.',
                      }),
                    ),
                    activateGiftsMultiplier: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If set as `true`, it activates gifts Multiplier.',
                      }),
                    ),
                    activeDaysOfWeek: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Day of the week that the promotion will be valid.',
                        }),
                      ).annotate({
                        description: 'Defines which days of the week the promotion will applied.',
                      }),
                    ),
                    affiliates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Affiliate ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Affiliate Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the affiliate.' }),
                      ).annotate({
                        description:
                          'Marketplace order identifier. The discount will apply to selected affiliates.',
                      }),
                    ),
                    applyToAllShippings: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Promotion will be applied to all kind of shipping.',
                      }),
                    ),
                    areSalesChannelIdsExclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    beginDateUtc: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion Begin Date (UTC).' }),
                    ),
                    brands: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Brand ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Brand Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the brand.' }),
                      ).annotate({
                        description:
                          'Object composed by the brands that will activate or deactivate the promotion.',
                      }),
                    ),
                    brandsAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    campaigns: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'Campaign Audiences that activate this promotion.',
                      }),
                    ),
                    cardIssuers: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    categories: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Category ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Category Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the category.' }),
                      ).annotate({
                        description:
                          'Object composed by the categories that will activate or deactivate the promotion.',
                      }),
                    ),
                    categoriesAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    clusterExpressions: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Cluster expression.' }),
                      ).annotate({ description: 'An expression to use with clusters.' }),
                    ),
                    collections: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Collection ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Collection Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the collection.' }),
                      ).annotate({
                        description:
                          'Array composed by the collections that will be activated or deactivated the promotion.',
                      }),
                    ),
                    collections1BuyTogether: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Collection ID.' }),
                      ).annotate({
                        description:
                          'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                      }),
                    ),
                    collections2BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    collectionsIsInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    compareListPriceAndPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If the **List Price** and **Price** are the same.',
                      }),
                    ),
                    conditionsIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Condition ID.' }),
                      ).annotate({ description: 'Array with conditions IDs.' }),
                    ),
                    coupon: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    cumulative: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
                      }),
                    ),
                    daysAgoOfPurchases: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of days that are considered to add the purchase history.',
                      }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion internal description.' }),
                    ),
                    disableDeal: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    discountType: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The type of discount that will apply to the promotion.',
                      }),
                    ),
                    enableBuyTogetherPerSku: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
                    ),
                    endDateUtc: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion End Date (UTC).' }),
                    ),
                    firstBuyIsProfileOptimistic: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Applies the discount even if the user is not logged.',
                      }),
                    ),
                    giftListTypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Gift List Type.' }),
                      ).annotate({ description: 'Gifts List Type.' }),
                    ),
                    idCalculatorConfiguration: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion ID.' }),
                    ),
                    idSeller: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Seller Name.' }),
                    ),
                    idSellerIsInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    idsSalesChannel: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Trade Policy ID.' }),
                      ).annotate({
                        description: 'List of Trade Policies that activate this promotion.',
                      }),
                    ),
                    installment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
                      }),
                    ),
                    isDifferentListPriceAndPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Applies the promotion only if the list price and price is different.',
                      }),
                    ),
                    isFeatured: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Insert a flag with the promotion name used in the product's window display and page.",
                      }),
                    ),
                    isFirstBuy: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Applies the discount only if it's a first buy.",
                      }),
                    ),
                    isMinMaxInstallments: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Set if the promotion will be applied considering a minimum and maximum values for installments.',
                      }),
                    ),
                    isSlaSelected: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                      }),
                    ),
                    itemMaxPrice: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Maximum price of the item.' }),
                    ),
                    itemMinPrice: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Minimum price of the item.' }),
                    ),
                    lastModified: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'When the Promotion was last modified.',
                      }),
                    ),
                    listSku1BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'SKU first list for the promotion **Buy Together**.',
                      }),
                    ),
                    listSku2BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({
                        description: 'SKU second list for the promotion **Buy Together**.',
                      }),
                    ),
                    marketingTags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Promotion Marketing tag.' }),
                      ).annotate({ description: 'Promotion Marketing tags.' }),
                    ),
                    marketingTagsAreNotInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    maxInstallment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum value for installment.',
                      }),
                    ),
                    maxNumberOfAffectedItems: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The maximum number of affected items for a promotion.',
                      }),
                    ),
                    maxNumberOfAffectedItemsGroupKey: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The maximum number of affected items by group key for a promotion.',
                      }),
                    ),
                    maxPricesPerItems: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    maxUsage: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Defines how many times the promotion can be used.',
                      }),
                    ),
                    maxUsagePerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Defines if the promotion can be used multiple times per client.',
                      }),
                    ),
                    maximumUnitPriceDiscount: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The maximum price for each item of the purchase will be the price set up.',
                      }),
                    ),
                    merchants: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    minInstallment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Minimum value for installment.',
                      }),
                    ),
                    minimumQuantityBuyTogether: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Minimum quantity for **Buy Together** promotion.',
                      }),
                    ),
                    multipleSkusCause: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.String.annotate({ description: 'SKU ID.' }),
                      ).annotate({
                        description:
                          'Object composed by a list of SKUs on a Multiple Effects promotion. Structure: `"{SkuId}": {PercentageDiscount}`. There is a limit of 400 SKUs for this type of promotion.',
                      }),
                    ),
                    multipleUsePerClient: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if the promotion can be used multiple times per client.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Promotion Name.' }),
                    ),
                    newOffset: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'New time offset from UTC in seconds.',
                      }),
                    ),
                    nominalDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Exact discount to be applied for the total purchase value.',
                      }),
                    ),
                    nominalRewardValue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Nominal value for rewards program.' }),
                    ),
                    nominalShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Exact discount to be applied for the shipping value.',
                      }),
                    ),
                    nominalTax: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Nominal Tax.' }),
                    ),
                    offset: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Time offset from UTC in seconds.',
                      }),
                    ),
                    orderStatusRewardValue: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Order status reward value.' }),
                    ),
                    origin: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Origin of the promotion, `marketplace` or `Fulfillment`. Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      }),
                    ),
                    paymentsMethods: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment Method ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment Method Name.' }),
                          ),
                        }).annotate({
                          description: 'Object with information of the Payment Method.',
                        }),
                      ).annotate({ description: 'Array composed by all the Payments Methods.' }),
                    ),
                    paymentsRules: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    percentualDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage discount to be applied for total purchase value.',
                      }),
                    ),
                    percentualDiscountValueList: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.annotate({ description: 'Percentual discount value.' }),
                      ).annotate({ description: 'Percentual discount value list.' }),
                    ),
                    percentualDiscountValueList1: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                      }),
                    ),
                    percentualDiscountValueList2: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Equivalent to `percentualDiscountValueList1`.',
                      }),
                    ),
                    percentualRewardValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage value for rewards program.',
                      }),
                    ),
                    percentualShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage discount to be applied for shipping value.',
                      }),
                    ),
                    percentualTax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentual Tax over purchase total value.',
                      }),
                    ),
                    products: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Product ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Product Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the product.' }),
                      ).annotate({
                        description:
                          'Object composed by the products that will activate or deactivate the promotion.',
                      }),
                    ),
                    productsAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    productsSpecifications: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    quantityToAffectBuyTogether: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Quantity to affect **Buy Together** promotion.',
                      }),
                    ),
                    rebatePercentualDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentual Shipping Discount Value.',
                      }),
                    ),
                    restrictionsBins: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate(
                        { description: "The discount will be granted if the card's BIN is given." },
                      ),
                    ),
                    shippingPercentualTax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Shipping Percentual Tax over purchase total value.',
                      }),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Should distribute discount among matched items.',
                      }),
                    ),
                    skus: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the SKU.' }),
                      ).annotate({
                        description:
                          'Object composed by the SKUs that will activate or deactivate the promotion.',
                      }),
                    ),
                    skusAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                      }),
                    ),
                    skusGift: Schema.optionalKey(
                      Schema.Struct({
                        gifts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Array with SKU Gifts IDs.',
                          }),
                        ),
                        quantitySelectable: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Quantity of SKU Gifts.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'SKU Gift Object. Total discount on the product value set as a gift.',
                      }),
                    ),
                    slasIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Shipping method.' }),
                      ).annotate({
                        description:
                          'The discount will be granted if the shipping method is the same as the one given.',
                      }),
                    ),
                    stores: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    storesAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    totalValueCeling: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Maximum chart value to activate the promotion.',
                      }),
                    ),
                    totalValueFloor: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Minimum chart value to activate the promotion.',
                      }),
                    ),
                    totalValueIncludeAllItems: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    totalValueMode: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'If products that already are receiving a promotion, will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
                      }),
                    ),
                    totalValuePurchase: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Total value a client must have in past orders to active the promotion.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                      }),
                    ),
                    useNewProgressiveAlgorithm: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
                    ),
                    utmCampaign: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon utmCampaign code.' }),
                    ),
                    utmSource: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon utmSource code.' }),
                    ),
                    zipCodeRanges: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          inclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if the zip code range is included in the promotion.',
                            }),
                          ),
                          zipCodeFrom: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Initial Zip Code.' }),
                          ),
                          zipCodeTo: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Final Zip Code.' }),
                          ),
                        }),
                      ).annotate({
                        description: 'Range of the zip code that applies the promotion.',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    absoluteShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Maximum value for the shipping.' }),
                    ),
                    activateGiftsMultiplier: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If set as `true`, it activates gifts Multiplier.',
                      }),
                    ),
                    activeDaysOfWeek: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Day of the week that the Tax will be valid.',
                        }),
                      ).annotate({
                        description: 'Defines days of the week in which the Tax will applied.',
                      }),
                    ),
                    affiliates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Affiliate ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Affiliate Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the affiliate.' }),
                      ).annotate({
                        description:
                          'Marketplace order identifier. The discount will apply to selected affiliates.',
                      }),
                    ),
                    applyToAllShippings: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Tax will be applied to all kind of shipping.',
                      }),
                    ),
                    areSalesChannelIdsExclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `false`, this Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    beginDateUtc: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Tax Begin Date (UTC).' }),
                    ),
                    brands: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Brand ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Brand Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the brand.' }),
                      ).annotate({
                        description:
                          'Object composed by the brands that will activate or deactivate the Tax.',
                      }),
                    ),
                    brandsAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    campaigns: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          description: 'Campaign Audience.',
                          jsonSchemaExamples: ['Campaign Audience example'],
                        }),
                      ).annotate({ description: 'Campaign Audiences that activate this Tax.' }),
                    ),
                    cardIssuers: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    categories: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Category ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Category Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the category.' }),
                      ).annotate({
                        description:
                          'Object composed by the categories that will activate or deactivate the Tax.',
                      }),
                    ),
                    categoriesAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    clusterExpressions: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Cluster expression.' }),
                      ).annotate({ description: 'An expression to use with clusters.' }),
                    ),
                    collections: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Collection ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Collection Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the collection.' }),
                      ).annotate({
                        description:
                          'Array composed by the collections that will be activated or deactivated the Tax.',
                      }),
                    ),
                    collections1BuyTogether: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Collection ID.' }),
                      ).annotate({
                        description:
                          'Collections that will generate the Tax, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                      }),
                    ),
                    collections2BuyTogether: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    collectionsIsInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Tax not be applied.',
                      }),
                    ),
                    compareListPriceAndPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If the **List Price** and **Price** are the same.',
                      }),
                    ),
                    coupon: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    cumulative: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if a Tax can accumulate with another one. (`true`) or not (`false`).',
                      }),
                    ),
                    daysAgoOfPurchases: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Number of days that are considered to add the purchase history.',
                      }),
                    ),
                    description: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Tax internal description.' }),
                    ),
                    disableDeal: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    enableBuyTogetherPerSku: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Enable **Buy Together** per SKU.' }),
                    ),
                    endDateUtc: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Tax End Date (UTC).' }),
                    ),
                    firstBuyIsProfileOptimistic: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Applies the Tax even if the user is not logged.',
                      }),
                    ),
                    giftListTypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Gift List Type.' }),
                      ).annotate({ description: 'Gifts List Type.' }),
                    ),
                    idCalculatorConfiguration: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Tax ID.' }),
                    ),
                    idSeller: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Seller Name.' }),
                    ),
                    idSellerIsInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this Tax will be applied to any seller present on the idSeller field. If set to `false`, sellers present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    idsSalesChannel: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Trade Policy ID.' }),
                      ).annotate({ description: 'List of Trade Policies that activate this Tax.' }),
                    ),
                    installment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set as `true` the Tax is activated. If set as `false` the Tax is deactivated.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set as `true` the Tax is archived. If set as `false` the Tax is not archived.',
                      }),
                    ),
                    isDifferentListPriceAndPrice: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Applies the Tax only if the list price and price is different.',
                      }),
                    ),
                    isFeatured: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Insert a flag with the Tax name used in the product's window display and page.",
                      }),
                    ),
                    isFirstBuy: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: "Applies the Tax only if it's a first buy.",
                      }),
                    ),
                    isMinMaxInstallments: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Set if the Tax will be applied considering a minimum and maximum values for installments.',
                      }),
                    ),
                    isSlaSelected: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Applies the Tax only when one of the defined shipping method is selected by the customer.',
                      }),
                    ),
                    itemMaxPrice: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Maximum price of the item.' }),
                    ),
                    itemMinPrice: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Minimum price of the item.' }),
                    ),
                    lastModified: Schema.optionalKey(
                      Schema.String.annotate({ description: 'When the Tax was last modified.' }),
                    ),
                    listSku1BuyTogether: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'SKU ID.',
                          jsonSchemaExamples: [1],
                        }),
                      ).annotate({
                        description: 'SKU first list for the promotion **Buy Together**.',
                      }),
                    ),
                    listSku2BuyTogether: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'SKU ID.',
                          jsonSchemaExamples: [1],
                        }),
                      ).annotate({
                        description: 'SKU second list for the promotion **Buy Together**.',
                      }),
                    ),
                    marketingTags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Promotion Marketing tag.' }),
                      ).annotate({ description: 'Tax Marketing tags.' }),
                    ),
                    marketingTagsAreNotInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `false`, this Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    maxInstallment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum value for installment.',
                      }),
                    ),
                    maxNumberOfAffectedItems: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The maximum number of affected items for a promotion.',
                      }),
                    ),
                    maxNumberOfAffectedItemsGroupKey: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The maximum number of affected items by group key for a promotion.',
                      }),
                    ),
                    maxPricesPerItems: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    maxUsage: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Defines how many times the Tax can be applied.',
                      }),
                    ),
                    maxUsagePerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Defines the maximum amount of times the Tax can be applied per client.',
                      }),
                    ),
                    maximumUnitPriceDiscount: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'The maximum price for each item of the purchase will be the price set up.',
                      }),
                    ),
                    merchants: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    minInstallment: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Minimum value for installment.',
                      }),
                    ),
                    minimumQuantityBuyTogether: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Minimum quantity for **Buy Together** promotion.',
                      }),
                    ),
                    multipleUsePerClient: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the Tax can be applied multiple times per client.',
                      }),
                    ),
                    name: Schema.optionalKey(Schema.String.annotate({ description: 'Tax Name.' })),
                    newOffset: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'New time offset from UTC in seconds.',
                      }),
                    ),
                    nominalDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Exact discount to be applied for the total purchase value.',
                      }),
                    ),
                    nominalRewardValue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Nominal value for rewards program.' }),
                    ),
                    nominalShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Exact discount to be applied for the shipping value.',
                      }),
                    ),
                    nominalTax: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Nominal Tax.' }),
                    ),
                    offset: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Time offset from UTC in seconds.',
                      }),
                    ),
                    orderStatusRewardValue: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Order status reward value.' }),
                    ),
                    origin: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Origin of the Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                      }),
                    ),
                    paymentsMethods: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment Method ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Payment Method Name.' }),
                          ),
                        }).annotate({
                          description: 'Object with information of the Payment Method.',
                        }),
                      ).annotate({ description: 'Array composed by all the Payments Methods.' }),
                    ),
                    paymentsRules: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    percentualDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage discount to be applied for total purchase value.',
                      }),
                    ),
                    percentualDiscountValueList: Schema.optionalKey(
                      Schema.Array(
                        Schema.Number.annotate({ description: 'Percentual discount value.' }),
                      ).annotate({ description: 'Percentual discount value list.' }),
                    ),
                    percentualDiscountValueList1: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
                      }),
                    ),
                    percentualDiscountValueList2: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Equivalent to `percentualDiscountValueList1`.',
                      }),
                    ),
                    percentualRewardValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage value for rewards program.',
                      }),
                    ),
                    percentualShippingDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentage discount to be applied for shipping value.',
                      }),
                    ),
                    percentualTax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentual Tax over purchase total value.',
                      }),
                    ),
                    products: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Product ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Product Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the product.' }),
                      ).annotate({
                        description:
                          'Array composed by the products that will activate or deactivate the Tax.',
                      }),
                    ),
                    productsAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    productsSpecifications: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    quantityToAffectBuyTogether: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Quantity to affect **Buy Together** promotion.',
                      }),
                    ),
                    rebatePercentualDiscountValue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Percentual Shipping Discount Value.',
                      }),
                    ),
                    restrictionsBins: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ description: "Card's BIN." })).annotate(
                        { description: "The Tax will be applied if the card's BIN is given." },
                      ),
                    ),
                    shippingPercentualTax: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Shipping Percentual Tax over purchase total value.',
                      }),
                    ),
                    shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Should distribute the Tax among matched items.',
                      }),
                    ),
                    skus: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU ID.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'SKU Name.' }),
                          ),
                        }).annotate({ description: 'Object with information of the SKU.' }),
                      ).annotate({
                        description:
                          'Array composed by the SKUs that will activate or deactivate the Tax.',
                      }),
                    ),
                    skusAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'If set to `true`, this Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Tax not to be applied.',
                      }),
                    ),
                    skusGift: Schema.optionalKey(
                      Schema.Struct({
                        gifts: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Array with SKU Gifts IDs.',
                          }),
                        ),
                        quantitySelectable: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Quantity of SKU Gifts.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'SKU Gift Object. Total discount on the product value set as a gift.',
                      }),
                    ),
                    slasIds: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Shipping method.' }),
                      ).annotate({
                        description:
                          'The Tax will be applied if the shipping method is the same as the one given.',
                      }),
                    ),
                    stores: Schema.optionalKey(
                      Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                    ),
                    storesAreInclusive: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    totalValueCeling: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Maximum chart value to activate the Tax.',
                      }),
                    ),
                    totalValueFloor: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Minimum chart value to activate the Tax.',
                      }),
                    ),
                    totalValueIncludeAllItems: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                    ),
                    totalValueMode: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "If products that are already receiving a Tax will be considered on the cart's total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.",
                      }),
                    ),
                    totalValuePurchase: Schema.optionalKey(
                      Schema.Number.annotate({
                        description:
                          'Total value a client must have in past orders to activate the Tax.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
                      }),
                    ),
                    useNewProgressiveAlgorithm: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Use new progressive algorithm.' }),
                    ),
                    zipCodeRanges: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          inclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Defines if the zip code range is included in the Tax.',
                            }),
                          ),
                          zipCodeFrom: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Initial Zip Code.' }),
                          ),
                          zipCodeTo: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Final Zip Code.' }),
                          ),
                        }),
                      ).annotate({ description: 'Range of the zip code that activate the Tax.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCalculatorConfiguration: Schema.String.annotate({
            jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      beginDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Start date of the campaign audience in UTC format.',
                        }),
                      ),
                      endDateUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'End date of the campaign audience in UTC format.',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Campaign audience ID.' }),
                      ),
                      isActive: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Defines if the campaign audience is active (`true`) or not (`false`).',
                        }),
                      ),
                      isAndOperator: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                        }),
                      ),
                      isArchived: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Defines if the campaign audience is archived (`true`) or not (`false`).',
                        }),
                      ),
                      lastModified: Schema.optionalKey(
                        Schema.Struct({
                          dateUtc: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Date of the most recent update in UTC format.',
                            }),
                          ),
                          user: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Email of the user who updated the campaign audience for the latest time.',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Object with information about the most recent update of the campaign audience.',
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Campaign audience name.' }),
                      ),
                      targetConfigurations: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            affiliates: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Affiliate ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Affiliate Name.' }),
                                  ),
                                }).annotate({
                                  description: 'Object with information of the affiliate.',
                                }),
                              ).annotate({
                                description:
                                  'Marketplace order identifier. The discount will apply to selected affiliates.',
                              }),
                            ),
                            areSalesChannelIdsExclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Defines if the trade policy IDs are exclusive.',
                              }),
                            ),
                            brands: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Brand ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Brand Name.' }),
                                  ),
                                }).annotate({
                                  description: 'Object with information of the brand.',
                                }),
                              ).annotate({
                                description:
                                  'Object composed by the brands that will activate or deactivate the campaign audience.',
                              }),
                            ),
                            brandsAreInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                              }),
                            ),
                            campaigns: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({
                                description: 'Campaign Audiences that activate this promotion.',
                              }),
                            ),
                            cardIssuers: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            categories: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Category ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Category Name.' }),
                                  ),
                                }).annotate({
                                  description: 'Object with information of the category.',
                                }),
                              ).annotate({
                                description:
                                  'Object composed by the categories that will activate or deactivate the campaign audience.',
                              }),
                            ),
                            categoriesAreInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                              }),
                            ),
                            clusterExpressions: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({ description: 'Cluster expression.' }),
                              ).annotate({ description: 'An expression to use with clusters.' }),
                            ),
                            clusterOperator: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaDeprecated: true }),
                            ),
                            collections: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Collection ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Collection Name.' }),
                                  ),
                                }).annotate({
                                  description: 'Object with information of the collection.',
                                }),
                              ).annotate({
                                description:
                                  'Object composed by the collections that will activate or deactivate the campaign audience.',
                              }),
                            ),
                            collections1BuyTogether: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({ description: 'Collection ID.' }),
                              ).annotate({
                                description:
                                  'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                              }),
                            ),
                            collections2BuyTogether: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            collectionsIsInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                              }),
                            ),
                            compareListPriceAndPrice: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'If the **List Price** and **Price** are the same.',
                              }),
                            ),
                            coupon: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            daysAgoOfPurchases: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Number of days that are considered to add the purchase history.',
                              }),
                            ),
                            enableBuyTogetherPerSku: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Enable **Buy Together** per SKU.',
                              }),
                            ),
                            featured: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Defines if the target audience is featured (`true`) or not (`false`).',
                              }),
                            ),
                            firstBuyIsProfileOptimistic: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Applies the discount even if the user is not logged.',
                              }),
                            ),
                            giftListTypes: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({ description: 'Gift List Type.' }),
                              ).annotate({ description: 'Gifts List Type.' }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Target audience ID.' }),
                            ),
                            idSellerIsInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Defines if at least one of the sellers must be valid to active the campaign audience.',
                              }),
                            ),
                            idsSalesChannel: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({ description: 'Trade policy ID.' }),
                              ).annotate({
                                description:
                                  'Array with all the trade policies that activate the campaign audience.',
                              }),
                            ),
                            installment: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                jsonSchemaDeprecated: true,
                              }),
                            ),
                            isDifferentListPriceAndPrice: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Applies the campaign audience only if the list price and price is different.',
                              }),
                            ),
                            isFirstBuy: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: "Applies the discount only if it's a first buy.",
                              }),
                            ),
                            isMinMaxInstallments: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                              }),
                            ),
                            isSlaSelected: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                              }),
                            ),
                            itemMaxPrice: Schema.optionalKey(
                              Schema.Number.annotate({ description: 'Maximum price of the item.' }),
                            ),
                            itemMinPrice: Schema.optionalKey(
                              Schema.Number.annotate({ description: 'Minimum price of the item.' }),
                            ),
                            listBrand1BuyTogether: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({
                                description: 'Brand first list for the promotion **Buy Together.',
                              }),
                            ),
                            listCategory1BuyTogether: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({
                                description:
                                  'Category first list for the promotion **Buy Together**.',
                              }),
                            ),
                            listSku1BuyTogether: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({
                                description: 'SKU first list for the promotion **Buy Together**.',
                              }),
                            ),
                            listSku2BuyTogether: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({
                                description: 'SKU second list for the promotion **Buy Together**.',
                              }),
                            ),
                            marketingTags: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({
                                  description: 'Campaign audience marketing tags.',
                                }),
                              ).annotate({
                                description:
                                  "Array with all the campaign audience's marketing tags.",
                              }),
                            ),
                            marketingTagsAreNotInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Defines if marketing tags are not inclusive.',
                              }),
                            ),
                            maxInstallment: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Maximum value for installment.',
                              }),
                            ),
                            maxUsage: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Defines how many times the campaign audience can be used.',
                              }),
                            ),
                            maxUsagePerClient: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Defines if the campaign audience can be used multiple times per client.',
                              }),
                            ),
                            merchants: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            minInstallment: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Minimum value for installment.',
                              }),
                            ),
                            minimumQuantityBuyTogether: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Minimum quantity for **Buy Together** promotion.',
                              }),
                            ),
                            multipleUsePerClient: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'Defines if the campaign audience can be used multiple times per client.',
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Target audience name.' }),
                            ),
                            origin: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                              }),
                            ),
                            paymentsMethods: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Payment Method ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Payment Method Name.' }),
                                  ),
                                }).annotate({
                                  description: 'Object with information of the Payment Method.',
                                }),
                              ).annotate({
                                description: 'Array composed by all the Payments Methods.',
                              }),
                            ),
                            paymentsRules: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            percentualDiscountValueList: Schema.optionalKey(
                              Schema.Array(
                                Schema.Number.annotate({
                                  description: 'Percentual discount value.',
                                }),
                              ).annotate({ description: 'Percentual discount value list.' }),
                            ),
                            products: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Product ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Product Name.' }),
                                  ),
                                }).annotate({
                                  description: 'Object with information of the product.',
                                }),
                              ).annotate({
                                description:
                                  'Object composed by the products that will activate or deactivate the campaign audience.',
                              }),
                            ),
                            productsAreInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                              }),
                            ),
                            productsSpecifications: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            quantityToAffectBuyTogether: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Quantity to affect **Buy Together** promotion.',
                              }),
                            ),
                            restrictionsBins: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({ description: "Card's BIN." }),
                              ).annotate({
                                description:
                                  "The discount will be granted if the card's BIN is given.",
                              }),
                            ),
                            shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Should distribute discount among matched items.',
                              }),
                            ),
                            skus: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'SKU ID.' }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'SKU Name.' }),
                                  ),
                                }).annotate({ description: 'Object with information of the SKU.' }),
                              ).annotate({
                                description:
                                  'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                              }),
                            ),
                            skusAreInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                              }),
                            ),
                            slasIds: Schema.optionalKey(
                              Schema.Array(
                                Schema.String.annotate({ description: 'Shipping method.' }),
                              ).annotate({
                                description:
                                  'The discount will be granted if the shipping method is the same as the one given.',
                              }),
                            ),
                            stores: Schema.optionalKey(
                              Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                            ),
                            storesAreInclusive: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                            ),
                            totalValueCeling: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Maximum chart value to active the campaign audience.',
                              }),
                            ),
                            totalValueFloor: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Minimum chart value to active the campaign audience.',
                              }),
                            ),
                            totalValueIncludeAllItems: Schema.optionalKey(
                              Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                            ),
                            totalValueMode: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Total chart value to active the campaign audience.',
                              }),
                            ),
                            totalValuePurchase: Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'Total value a client must have in past orders to active the campaign audience.',
                              }),
                            ),
                            useNewProgressiveAlgorithm: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Use new progressive algorithm.',
                              }),
                            ),
                            zipCodeRanges: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  inclusive: Schema.optionalKey(
                                    Schema.Boolean.annotate({
                                      description:
                                        'Defines if the zip code applies the campaign audience.',
                                    }),
                                  ),
                                }).annotate({
                                  description: 'Zip code that applies the campaign audience.',
                                }),
                              ).annotate({
                                description:
                                  'Range of the zip code that applies the campaign audience.',
                              }),
                            ),
                          }).annotate({
                            description: 'Object with information about the target audience.',
                          }),
                        ).annotate({
                          description:
                            'Array that contains all target audience that the campaign audience will be valid.',
                        }),
                      ),
                    }).annotate({
                      description: 'Object containing information about the campaign audience.',
                    }),
                  ).annotate({ description: 'Array of campaign audiences.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    beginDateUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Start date of the campaign audience in UTC format.',
                      }),
                    ),
                    endDateUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'End date of the campaign audience in UTC format.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Campaign audience ID.' }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if the campaign audience is active (`true`) or not (`false`).',
                      }),
                    ),
                    isAndOperator: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if the campaign audience is archived (`true`) or not (`false`).',
                      }),
                    ),
                    lastModified: Schema.optionalKey(
                      Schema.Struct({
                        dateUtc: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date of the most recent update in UTC format.',
                          }),
                        ),
                        user: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Email of the user who updated the campaign audience for the latest time.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Object with information about the most recent update of the campaign audience.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Campaign audience name.' }),
                    ),
                    targetConfigurations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          affiliates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Affiliate ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Affiliate Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the affiliate.',
                              }),
                            ).annotate({
                              description:
                                'Marketplace order identifier. The discount will apply to selected affiliates.',
                            }),
                          ),
                          areSalesChannelIdsExclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Defines if the trade policy IDs are exclusive.',
                            }),
                          ),
                          brands: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Brand ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Brand Name.' }),
                                ),
                              }).annotate({ description: 'Object with information of the brand.' }),
                            ).annotate({
                              description:
                                'Object composed by the brands that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          brandsAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          campaigns: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'Campaign Audiences that activate this promotion.',
                            }),
                          ),
                          cardIssuers: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          categories: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Category ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Category Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the category.',
                              }),
                            ).annotate({
                              description:
                                'Object composed by the categories that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          categoriesAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          clusterExpressions: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Cluster expression.' }),
                            ).annotate({ description: 'An expression to use with clusters.' }),
                          ),
                          clusterOperator: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaDeprecated: true }),
                          ),
                          collections: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Collection ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Collection Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the collection.',
                              }),
                            ).annotate({
                              description:
                                'Object composed by the collections that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          collections1BuyTogether: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Collection ID.' }),
                            ).annotate({
                              description:
                                'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                            }),
                          ),
                          collections2BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          collectionsIsInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          compareListPriceAndPrice: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'If the **List Price** and **Price** are the same.',
                            }),
                          ),
                          coupon: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          daysAgoOfPurchases: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Number of days that are considered to add the purchase history.',
                            }),
                          ),
                          enableBuyTogetherPerSku: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Enable **Buy Together** per SKU.',
                            }),
                          ),
                          featured: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if the target audience is feature (`true`) or not (`false`).',
                            }),
                          ),
                          firstBuyIsProfileOptimistic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Applies the discount even if the user is not logged.',
                            }),
                          ),
                          giftListTypes: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Gift List Type.' }),
                            ).annotate({ description: 'Gifts List Type.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Target audience ID.' }),
                          ),
                          idSellerIsInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if at least one of the sellers must be valid to active the campaign audience.',
                            }),
                          ),
                          idsSalesChannel: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Trade policy ID.' }),
                            ).annotate({
                              description:
                                'Array with all the trade policies that activate the campaign audience.',
                            }),
                          ),
                          installment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaDeprecated: true,
                            }),
                          ),
                          isDifferentListPriceAndPrice: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Applies the campaign audience only if the list price and price is different.',
                            }),
                          ),
                          isFirstBuy: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: "Applies the discount only if it's a first buy.",
                            }),
                          ),
                          isMinMaxInstallments: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                            }),
                          ),
                          isSlaSelected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                            }),
                          ),
                          itemMaxPrice: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Maximum price of the item.' }),
                          ),
                          itemMinPrice: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Minimum price of the item.' }),
                          ),
                          listBrand1BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'Brand first list for the promotion **Buy Together.',
                            }),
                          ),
                          listCategory1BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description:
                                'Category first list for the promotion **Buy Together**.',
                            }),
                          ),
                          listSku1BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'SKU first list for the promotion **Buy Together**.',
                            }),
                          ),
                          listSku2BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'SKU second list for the promotion **Buy Together**.',
                            }),
                          ),
                          marketingTags: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({
                                description: 'Campaign audience marketing tags.',
                              }),
                            ).annotate({
                              description: "Array with all the campaign audience's marketing tags.",
                            }),
                          ),
                          marketingTagsAreNotInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Defines if marketing tags are not inclusive.',
                            }),
                          ),
                          maxInstallment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Maximum value for installment.',
                            }),
                          ),
                          maxUsage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Defines how many times the campaign audience can be used.',
                            }),
                          ),
                          maxUsagePerClient: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            }),
                          ),
                          merchants: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          minInstallment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Minimum value for installment.',
                            }),
                          ),
                          minimumQuantityBuyTogether: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Minimum quantity for **Buy Together** promotion.',
                            }),
                          ),
                          multipleUsePerClient: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Target audience name.' }),
                          ),
                          origin: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                            }),
                          ),
                          paymentsMethods: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Payment Method ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Payment Method Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the Payment Method.',
                              }),
                            ).annotate({
                              description: 'Array composed by all the Payments Methods.',
                            }),
                          ),
                          paymentsRules: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          percentualDiscountValueList: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.annotate({ description: 'Percentual discount value.' }),
                            ).annotate({ description: 'Percentual discount value list.' }),
                          ),
                          products: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Product ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Product Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the product.',
                              }),
                            ).annotate({
                              description:
                                'Object composed by the products that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          productsAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          productsSpecifications: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          quantityToAffectBuyTogether: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Quantity to affect **Buy Together** promotion.',
                            }),
                          ),
                          restrictionsBins: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: "Card's BIN." }),
                            ).annotate({
                              description:
                                "The discount will be granted if the card's BIN is given.",
                            }),
                          ),
                          shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Should distribute discount among matched items.',
                            }),
                          ),
                          skus: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'SKU ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'SKU Name.' }),
                                ),
                              }).annotate({ description: 'Object with information of the SKU.' }),
                            ).annotate({
                              description:
                                'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          skusAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          slasIds: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Shipping method.' }),
                            ).annotate({
                              description:
                                'The discount will be granted if the shipping method is the same as the one given.',
                            }),
                          ),
                          stores: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          storesAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                          ),
                          totalValueCeling: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Maximum chart value to active the campaign audience.',
                            }),
                          ),
                          totalValueFloor: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Minimum chart value to active the campaign audience.',
                            }),
                          ),
                          totalValueIncludeAllItems: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                          ),
                          totalValueMode: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Total chart value to active the campaign audience.',
                            }),
                          ),
                          totalValuePurchase: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'Total value a client must have in past orders to active the campaign audience.',
                            }),
                          ),
                          useNewProgressiveAlgorithm: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Use new progressive algorithm.',
                            }),
                          ),
                          zipCodeRanges: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                inclusive: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Defines if the zip code applies the campaign audience.',
                                  }),
                                ),
                              }).annotate({
                                description: 'Zip code that applies the campaign audience.',
                              }),
                            ).annotate({
                              description:
                                'Range of the zip code that applies the campaign audience.',
                            }),
                          ),
                        }).annotate({
                          description: 'Object with information about the target audience.',
                        }),
                      ).annotate({
                        description:
                          'Array that contains all target audience that the campaign audience will be valid.',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          beginDateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Start date of the campaign audience in UTC format.',
              jsonSchemaExamples: ['2020-05-01T21:30:00Z'],
            }),
          ),
          endDateUtc: Schema.optionalKey(
            Schema.String.annotate({
              description: 'End date of the campaign audience in UTC format.',
              jsonSchemaExamples: ['2020-05-02T01:30:00Z'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Campaign audience ID.',
              jsonSchemaExamples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
              jsonSchemaExamples: [true],
            }),
          ),
          isAndOperator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
              jsonSchemaExamples: [true],
            }),
          ),
          isArchived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defines if the campaign audience is archived (`true`) or not (`false`).',
              jsonSchemaExamples: [false],
            }),
          ),
          lastModified: Schema.optionalKey(
            Schema.Struct({
              dateUtc: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Date of the last update in UTC format.',
                  jsonSchemaExamples: ['2020-05-01T21:22:01.807398Z'],
                }),
              ),
              user: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email of the user who made the last update.',
                  jsonSchemaExamples: ['email@email.com'],
                }),
              ),
            }).annotate({
              description:
                'Object with information about the last update of the campaign audience.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Campaign audience name.',
              jsonSchemaExamples: ['Interna'],
            }),
          ),
          targetConfigurations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                affiliates: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Affiliate ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Affiliate Name.',
                          jsonSchemaExamples: ['Amazon'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the affiliate.' }),
                  ).annotate({
                    description:
                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                  }),
                ),
                areSalesChannelIdsExclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Shows if the trade policy IDs are exclusive.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                brands: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Brand ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Brand Name.',
                          jsonSchemaExamples: ['Brand (1)'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the brand.' }),
                  ).annotate({
                    description:
                      'Object composed by the brands that will activate or deactivate the campaign audience.',
                  }),
                ),
                brandsAreInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                campaigns: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Campaign Audiences that activate this promotion.',
                    jsonSchemaExamples: [[]],
                  }),
                ),
                cardIssuers: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                categories: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Category ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Category Name.',
                          jsonSchemaExamples: ['Vinhos Tintos (1)'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the category.' }),
                  ).annotate({
                    description:
                      'Object composed by the categories that will activate or deactivate the campaign audience.',
                  }),
                ),
                categoriesAreInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                clusterExpressions: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Cluster expression.',
                      jsonSchemaExamples: ['birthday=true'],
                    }),
                  ).annotate({ description: 'An expression to use with clusters.' }),
                ),
                clusterOperator: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaDeprecated: true }),
                ),
                collections: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Collection ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Collection Name.',
                          jsonSchemaExamples: ['Collection (1)'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the collection.' }),
                  ).annotate({
                    description:
                      'Object composed by the collections that will activate or deactivate the campaign audience.',
                  }),
                ),
                collections1BuyTogether: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Collection ID.',
                      jsonSchemaExamples: ['1'],
                    }),
                  ).annotate({
                    description:
                      'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                  }),
                ),
                collections2BuyTogether: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                collectionsIsInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                compareListPriceAndPrice: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'If the **List Price** and **Price** are the same.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                coupon: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                daysAgoOfPurchases: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of days that are considered to add the purchase history.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                enableBuyTogetherPerSku: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Enable **Buy Together** per SKU.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                featured: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Defines if the target audience is featured (`true`) or not (`false`).',
                    jsonSchemaExamples: [false],
                  }),
                ),
                firstBuyIsProfileOptimistic: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Applies the discount even if the user is not logged.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                giftListTypes: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Gift List Type.',
                      jsonSchemaExamples: ['Wishlist'],
                    }),
                  ).annotate({ description: 'Gifts List Type.' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Target audience ID.',
                    jsonSchemaExamples: ['77ae1e4c-a216-4b15-a4a3-ae64ec298988'],
                  }),
                ),
                idSellerIsInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Shows if at least one of the sellers must be valid to active the campaign audience.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                idsSalesChannel: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Trade policy ID.',
                      jsonSchemaExamples: ['Principal'],
                    }),
                  ).annotate({
                    description: 'Shows the trade policies that active the campaign audience.',
                  }),
                ),
                installment: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
                ),
                isDifferentListPriceAndPrice: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Applies the campaign audience only if the list price and price is different.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                isFirstBuy: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: "Applies the discount only if it's a first buy.",
                    jsonSchemaExamples: [false],
                  }),
                ),
                isMinMaxInstallments: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                isSlaSelected: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                itemMaxPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Maximum price of the item.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                itemMinPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Minimum price of the item.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                listBrand1BuyTogether: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'Brand first list for the promotion **Buy Together.',
                    jsonSchemaExamples: [[]],
                  }),
                ),
                listCategory1BuyTogether: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Category ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Category name.',
                          jsonSchemaExamples: ['Vinhos Tintos (1)'],
                        }),
                      ),
                    }),
                  ).annotate({
                    description: 'Category first list for the promotion **Buy Together**.',
                  }),
                ),
                listSku1BuyTogether: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'SKU first list for the promotion **Buy Together**.',
                    jsonSchemaExamples: [[]],
                  }),
                ),
                listSku2BuyTogether: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({
                    description: 'SKU second list for the promotion **Buy Together**.',
                    jsonSchemaExamples: [[]],
                  }),
                ),
                marketingTags: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Campaign audience marketing tags.',
                      jsonSchemaExamples: ['MKT1'],
                    }),
                  ).annotate({ description: "Array with all campaign audience's marketing tags." }),
                ),
                marketingTagsAreNotInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Shows if marketing tags are not inclusive.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                maxInstallment: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Maximum value for installment.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                maxUsage: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Defines how many times the campaign audience can be used.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                maxUsagePerClient: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                merchants: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                minInstallment: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Minimum value for installment.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                minimumQuantityBuyTogether: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Minimum quantity for **Buy Together** promotion.',
                    jsonSchemaExamples: [1],
                  }),
                ),
                multipleUsePerClient: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Target audience name.',
                    jsonSchemaExamples: ['Social Sellers'],
                  }),
                ),
                origin: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                    jsonSchemaExamples: ['Marketplace'],
                  }),
                ),
                paymentsMethods: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Payment Method ID.',
                          jsonSchemaExamples: ['2'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Payment Method Name.',
                          jsonSchemaExamples: ['Visa (2)'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the Payment Method.' }),
                  ).annotate({ description: 'Array composed by all the Payments Methods.' }),
                ),
                paymentsRules: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                percentualDiscountValueList: Schema.optionalKey(
                  Schema.Array(
                    Schema.Number.annotate({
                      description: 'Percentual discount value.',
                      jsonSchemaExamples: [0],
                    }),
                  ).annotate({ description: 'Percentual discount value list.' }),
                ),
                products: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Product ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Product Name.',
                          jsonSchemaExamples: ['Vinho (1)'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the product.' }),
                  ).annotate({
                    description:
                      'Object composed by the products that will activate or deactivate the campaign audience.',
                  }),
                ),
                productsAreInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                productsSpecifications: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                quantityToAffectBuyTogether: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Quantity to affect **Buy Together** promotion.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                restrictionsBins: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: "Card's BIN.",
                      jsonSchemaExamples: ['1234'],
                    }),
                  ).annotate({
                    description: "The discount will be granted if the card's BIN is given.",
                  }),
                ),
                shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Should distribute discount among matched items.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                skus: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'SKU ID.',
                          jsonSchemaExamples: ['1'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'SKU Name.',
                          jsonSchemaExamples: ['Vinho tinto (1)'],
                        }),
                      ),
                    }).annotate({ description: 'Object with information of the SKU.' }),
                  ).annotate({
                    description:
                      'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                  }),
                ),
                skusAreInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                    jsonSchemaExamples: [true],
                  }),
                ),
                slasIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Shipping method.',
                      jsonSchemaExamples: ['Express'],
                    }),
                  ).annotate({
                    description:
                      'The discount will be granted if the shipping method is the same as the one given.',
                  }),
                ),
                stores: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                ),
                storesAreInclusive: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                ),
                totalValueCeling: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Maximum chart value to active the campaign audience.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                totalValueFloor: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Minimum chart value to active the campaign audience.',
                    jsonSchemaExamples: [40],
                  }),
                ),
                totalValueIncludeAllItems: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                ),
                totalValueMode: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Total chart value to active the campaign audience.',
                    jsonSchemaExamples: ['IncludeMatchedItems'],
                  }),
                ),
                totalValuePurchase: Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Total value a client must have in past orders to active the campaign audience.',
                    jsonSchemaExamples: [0],
                  }),
                ),
                useNewProgressiveAlgorithm: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Use new progressive algorithm.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                zipCodeRanges: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      inclusive: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Defines if the zip code applies the campaign audience.',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                    }).annotate({ description: 'Zip code that applies the campaign audience.' }),
                  ).annotate({
                    description: 'Range of the zip code that applies the campaign audience.',
                  }),
                ),
              }).annotate({ description: 'Object with information about the target audience.' }),
            ).annotate({
              description:
                'Array that contains all target audience that the campaign audience will be valid.',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    beginDateUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Start date of the campaign audience in UTC format.',
                      }),
                    ),
                    endDateUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'End date of the campaign audience in UTC format.',
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Campaign audience ID.' }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if the campaign audience is active (`true`) or not (`false`).',
                      }),
                    ),
                    isAndOperator: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Defines if the campaign audience is archived (`true`) or not (`false`).',
                      }),
                    ),
                    lastModified: Schema.optionalKey(
                      Schema.Struct({
                        dateUtc: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Date of the most recent update in UTC format.',
                          }),
                        ),
                        user: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Email of the user who updated the campaign audience for the latest time.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Object with information about the most recent update of the campaign audience.',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Campaign audience name.' }),
                    ),
                    targetConfigurations: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          affiliates: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Affiliate ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Affiliate Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the affiliate.',
                              }),
                            ).annotate({
                              description:
                                'Marketplace order identifier. The discount will apply to selected affiliates.',
                            }),
                          ),
                          areSalesChannelIdsExclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Defines if the trade policy IDs are exclusive.',
                            }),
                          ),
                          brands: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Brand ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Brand Name.' }),
                                ),
                              }).annotate({ description: 'Object with information of the brand.' }),
                            ).annotate({
                              description:
                                'Object composed by the brands that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          brandsAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          campaigns: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'Campaign Audiences that activate this promotion.',
                            }),
                          ),
                          cardIssuers: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          categories: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Category ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Category Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the category.',
                              }),
                            ).annotate({
                              description:
                                'Object composed by the categories that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          categoriesAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          clusterExpressions: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Cluster expression.' }),
                            ).annotate({ description: 'An expression to use with clusters.' }),
                          ),
                          collections: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Collection ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Collection Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the collection.',
                              }),
                            ).annotate({
                              description:
                                'Object composed by the collections that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          collections1BuyTogether: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Collection ID.' }),
                            ).annotate({
                              description:
                                'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                            }),
                          ),
                          collections2BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          collectionsIsInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          compareListPriceAndPrice: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'If the **List Price** and **Price** are the same.',
                            }),
                          ),
                          coupon: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          daysAgoOfPurchases: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Number of days that are considered to add the purchase history.',
                            }),
                          ),
                          enableBuyTogetherPerSku: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Enable **Buy Together** per SKU.',
                            }),
                          ),
                          featured: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if the target audience is featured (`true`) or not (`false`).',
                            }),
                          ),
                          firstBuyIsProfileOptimistic: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Applies the discount even if the user is not logged.',
                            }),
                          ),
                          giftListTypes: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Gift List Type.' }),
                            ).annotate({ description: 'Gifts List Type.' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Target audience ID.' }),
                          ),
                          idSellerIsInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if at least one of the sellers must be valid to active the campaign audience.',
                            }),
                          ),
                          idsSalesChannel: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Trade policy ID.' }),
                            ).annotate({
                              description:
                                'Array with all the trade policies that activate the campaign audience.',
                            }),
                          ),
                          installment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              jsonSchemaDeprecated: true,
                            }),
                          ),
                          isDifferentListPriceAndPrice: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Applies the campaign audience only if the list price and price is different.',
                            }),
                          ),
                          isFirstBuy: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: "Applies the discount only if it's a first buy.",
                            }),
                          ),
                          isMinMaxInstallments: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                            }),
                          ),
                          isSlaSelected: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                            }),
                          ),
                          itemMaxPrice: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Maximum price of the item.' }),
                          ),
                          itemMinPrice: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Minimum price of the item.' }),
                          ),
                          listBrand1BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'Brand first list for the promotion **Buy Together.',
                            }),
                          ),
                          listCategory1BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description:
                                'Category first list for the promotion **Buy Together**.',
                            }),
                          ),
                          listSku1BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'SKU first list for the promotion **Buy Together**.',
                            }),
                          ),
                          listSku2BuyTogether: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({
                              description: 'SKU second list for the promotion **Buy Together**.',
                            }),
                          ),
                          marketingTags: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({
                                description: 'Campaign audience marketing tags.',
                              }),
                            ).annotate({
                              description: "Array with all the campaign audience's marketing tags.",
                            }),
                          ),
                          marketingTagsAreNotInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Defines if marketing tags are not inclusive.',
                            }),
                          ),
                          maxInstallment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Maximum value for installment.',
                            }),
                          ),
                          maxUsage: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Defines how many times the campaign audience can be used.',
                            }),
                          ),
                          maxUsagePerClient: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            }),
                          ),
                          merchants: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          minInstallment: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Minimum value for installment.',
                            }),
                          ),
                          minimumQuantityBuyTogether: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Minimum quantity for **Buy Together** promotion.',
                            }),
                          ),
                          multipleUsePerClient: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Defines if the campaign audience can be used multiple times per client.',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Target audience name.' }),
                          ),
                          origin: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                            }),
                          ),
                          paymentsMethods: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Payment Method ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Payment Method Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the Payment Method.',
                              }),
                            ).annotate({
                              description: 'Array composed by all the Payments Methods.',
                            }),
                          ),
                          paymentsRules: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          percentualDiscountValueList: Schema.optionalKey(
                            Schema.Array(
                              Schema.Number.annotate({ description: 'Percentual discount value.' }),
                            ).annotate({ description: 'Percentual discount value list.' }),
                          ),
                          products: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Product ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'Product Name.' }),
                                ),
                              }).annotate({
                                description: 'Object with information of the product.',
                              }),
                            ).annotate({
                              description:
                                'Object composed by the products that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          productsAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          productsSpecifications: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          quantityToAffectBuyTogether: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Quantity to affect **Buy Together** promotion.',
                            }),
                          ),
                          restrictionsBins: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: "Card's BIN." }),
                            ).annotate({
                              description:
                                "The discount will be granted if the card's BIN is given.",
                            }),
                          ),
                          shouldDistributeDiscountAmongMatchedItems: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Should distribute discount among matched items.',
                            }),
                          ),
                          skus: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'SKU ID.' }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.String.annotate({ description: 'SKU Name.' }),
                                ),
                              }).annotate({ description: 'Object with information of the SKU.' }),
                            ).annotate({
                              description:
                                'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                            }),
                          ),
                          skusAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                            }),
                          ),
                          slasIds: Schema.optionalKey(
                            Schema.Array(
                              Schema.String.annotate({ description: 'Shipping method.' }),
                            ).annotate({
                              description:
                                'The discount will be granted if the shipping method is the same as the one given.',
                            }),
                          ),
                          stores: Schema.optionalKey(
                            Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true }),
                          ),
                          storesAreInclusive: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                          ),
                          totalValueCeling: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Maximum chart value to active the campaign audience.',
                            }),
                          ),
                          totalValueFloor: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Minimum chart value to active the campaign audience.',
                            }),
                          ),
                          totalValueIncludeAllItems: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaDeprecated: true }),
                          ),
                          totalValueMode: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Total chart value to active the campaign audience.',
                            }),
                          ),
                          totalValuePurchase: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'Total value a client must have in past orders to active the campaign audience.',
                            }),
                          ),
                          useNewProgressiveAlgorithm: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Use new progressive algorithm.',
                            }),
                          ),
                          zipCodeRanges: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                inclusive: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description:
                                      'Defines if the zip code applies the campaign audience.',
                                  }),
                                ),
                              }).annotate({
                                description: 'Zip code that applies the campaign audience.',
                              }),
                            ).annotate({
                              description:
                                'Range of the zip code that applies the campaign audience.',
                            }),
                          ),
                        }).annotate({
                          description: 'Object with information about the target audience.',
                        }),
                      ).annotate({
                        description:
                          'Array that contains all target audience that the campaign audience will be valid.',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.String.annotate({
            jsonSchemaExamples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      couponCode: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Coupon code.' }),
                      ),
                      expirationIntervalPerUse: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Coupon expiration interval per use.',
                        }),
                      ),
                      isArchived: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Defines if the coupon is archived (`true`) or not (`false`).',
                        }),
                      ),
                      lastModifiedUtc: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Date and time of the last update of the coupon in UTC format.',
                        }),
                      ),
                      maxItemsPerClient: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Maximum items per client that the coupon can be applied.',
                        }),
                      ),
                      utmCampaign: Schema.optionalKey(
                        Schema.String.annotate({ description: 'UTM campaign code.' }),
                      ),
                      utmSource: Schema.optionalKey(
                        Schema.String.annotate({ description: 'UTM source code.' }),
                      ),
                    }).annotate({ description: 'Object with information about the coupon.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    couponCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon code.' }),
                    ),
                    expirationIntervalPerUse: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Coupon expiration interval per use.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                      }),
                    ),
                    lastModifiedUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Date and time of the last update of the coupon in UTC format.',
                      }),
                    ),
                    maxItemsPerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum items per client that the coupon can be applied.',
                      }),
                    ),
                    utmCampaign: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM campaign code.' }),
                    ),
                    utmSource: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM source code.' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          couponCode: Schema.String.annotate({
            description: 'Coupon code.',
            jsonSchemaExamples: ['test'],
          }),
          expirationIntervalPerUse: Schema.String.annotate({
            description: 'Coupon expiration interval per use.',
            jsonSchemaExamples: ['00:00:00'],
          }),
          isArchived: Schema.Boolean.annotate({
            description: 'Defines if the coupon is archived (`true`) or not (`false`).',
            jsonSchemaExamples: [false],
          }),
          maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum items per client that the coupon can be applied.',
            jsonSchemaExamples: [10],
          }),
          utmCampaign: Schema.String.annotate({
            description: 'UTM campaign code.',
            jsonSchemaExamples: ['coupon3'],
          }),
          utmSource: Schema.String.annotate({
            description: 'UTM source code.',
            jsonSchemaExamples: ['coupon3'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    couponCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon code.' }),
                    ),
                    expirationIntervalPerUse: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Coupon expiration interval per use.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                      }),
                    ),
                    lastModifiedUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Date and time of the last update of the coupon in UTC format.',
                      }),
                    ),
                    maxItemsPerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum items per client that the coupon can be applied.',
                      }),
                    ),
                    utmCampaign: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM campaign code.' }),
                    ),
                    utmSource: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM source code.' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          couponCode: Schema.String.annotate({
            description: 'Coupon code.',
            jsonSchemaExamples: ['summersale10'],
          }),
          expirationIntervalPerUse: Schema.String.annotate({
            description: 'Coupon expiration interval per use.',
            jsonSchemaExamples: ['00:00:00'],
          }),
          maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum items per client that the coupon can be applied.',
            jsonSchemaExamples: [10],
          }),
          utmCampaign: Schema.optionalKey(
            Schema.String.annotate({
              description: 'UTM campaign code.',
              jsonSchemaExamples: ['summer'],
            }),
          ),
          utmSource: Schema.String.annotate({
            description: 'UTM source code.',
            jsonSchemaExamples: ['email'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    couponCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon code.' }),
                    ),
                    hostName: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the store.' }),
                    ),
                    profileUsages: Schema.optionalKey(
                      Schema.Struct({
                        profileId: Schema.optionalKey(
                          Schema.Struct({
                            orderUsage: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  orderId: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Order ID.' }),
                                  ),
                                  usageDateUtc: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'Date and time when the coupon was used in the order in UTC format.',
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'Object with information about the order that the coupon was used.',
                                }),
                              ).annotate({
                                description: 'Array with all the orders that the coupon was used.',
                              }),
                            ),
                          }).annotate({ description: 'Profile ID.' }),
                        ),
                      }).annotate({
                        description: 'Object with information where and when the coupon was used.',
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    couponCode: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Coupon code.' }),
                    ),
                    expirationIntervalPerUse: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Coupon expiration interval per use.',
                      }),
                    ),
                    isArchived: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                      }),
                    ),
                    lastModifiedUtc: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Date and time of the last update of the coupon in UTC format.',
                      }),
                    ),
                    maxItemsPerClient: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum items per client that the coupon can be applied.',
                      }),
                    ),
                    utmCampaign: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM campaign code.' }),
                    ),
                    utmSource: Schema.optionalKey(
                      Schema.String.annotate({ description: 'UTM source code.' }),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['promo10'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(Schema.String.annotate({ description: 'Coupon code.' })).annotate({
                    description: 'Array with the generated coupon codes.',
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quantity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ jsonSchemaExamples: [10] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          couponCode: Schema.String.annotate({
            description: 'Coupon code.',
            jsonSchemaExamples: ['ctest'],
          }),
          expirationIntervalPerUse: Schema.String.annotate({
            description: 'Coupon expiration interval per use.',
            jsonSchemaExamples: ['00:00:00'],
          }),
          maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Defines if the coupon is archived (`true`) or not (`false`).',
            jsonSchemaExamples: [1],
          }),
          utmCampaign: Schema.String.annotate({
            description: 'UTM campaign code.',
            jsonSchemaExamples: ['cupom3'],
          }),
          utmSource: Schema.String.annotate({
            description: 'UTM source code.',
            jsonSchemaExamples: ['cupom3'],
          }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['text/csv'] }),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-calculator-name': Schema.String.annotate({ jsonSchemaExamples: ['Test'] }),
          'x-vtex-cumulative': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          'x-vtex-cluster-operator': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['any'] }),
          ),
          'x-vtex-cluster-expression': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cluster_name=true'] }),
          ),
          'x-vtex-start-date': Schema.String.annotate({
            jsonSchemaExamples: ['2020-08-18T16:00:00+3:00'],
          }),
          'x-vtex-end-date': Schema.String.annotate({
            jsonSchemaExamples: ['2020-08-18T16:30:00+3:00'],
          }),
          'x-vtex-accumulate-with-manual-prices': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promotionId: Schema.String.annotate({
            jsonSchemaExamples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['text/csv'] }),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-calculator-name': Schema.String.annotate({ jsonSchemaExamples: ['Test'] }),
          'x-vtex-cumulative': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          'x-vtex-cluster-operator': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['any'] }),
          ),
          'x-vtex-cluster-expression': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cluster_name=true'] }),
          ),
          'x-vtex-start-date': Schema.String.annotate({
            jsonSchemaExamples: ['2020-08-18T16:00:00+3:00'],
          }),
          'x-vtex-end-date': Schema.String.annotate({
            jsonSchemaExamples: ['2020-08-18T16:30:00+3:00'],
          }),
          'x-vtex-accumulate-with-manual-prices': Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.String.annotate({
                      description: 'Coupon code.',
                      jsonSchemaExamples: ['promobf'],
                    }),
                  ).annotate({ description: 'Array with the coupon codes that were created.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            couponConfiguration: Schema.Struct({
              couponCode: Schema.String.annotate({
                description: 'Coupon code.',
                jsonSchemaExamples: ['test'],
              }),
              expirationIntervalPerUse: Schema.String.annotate({
                description: 'Coupon expiration interval per use.',
                jsonSchemaExamples: ['00:00:00'],
              }),
              isArchived: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Defines if the coupon is archived (`true`) or not (`false`).',
                  jsonSchemaExamples: [false],
                }),
              ),
              maxItemsPerClient: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Maximum items per client that the coupon can be applied.',
                jsonSchemaExamples: [10],
              }),
              utmCampaign: Schema.String.annotate({
                description: 'utmCampaign code.',
                jsonSchemaExamples: [''],
              }),
              utmSource: Schema.String.annotate({
                description: 'utmSource code.',
                jsonSchemaExamples: ['coupon3'],
              }),
            }).annotate({
              description: 'Object that contains all coupon configuration.',
              jsonSchemaExamples: [
                {
                  couponCode: 'test',
                  expirationIntervalPerUse: '00:00:00',
                  maxItemsPerClient: 10,
                  utmCampaign: '',
                  utmSource: 'coupon3',
                },
              ],
            }),
            quantity: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
              jsonSchemaExamples: [1],
            }),
          }),
        ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    archivedItems: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Archived item.' }),
                      ).annotate({ description: 'Archived items.' }),
                    ),
                    disabledItems: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'Disabled item.' }),
                      ).annotate({ description: 'Disabled items.' }),
                    ),
                    items: Schema.optionalKey(GetTaxesSchema),
                    limitConfiguration: Schema.optionalKey(
                      Schema.Struct({
                        activesCount: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Actives count.',
                          }),
                        ),
                        limit: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({ description: 'Limit.' }),
                        ),
                      }).annotate({ description: 'Limit configuration.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCalculatorConfiguration: Schema.String.annotate({
            jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'Coupon code.' })),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
