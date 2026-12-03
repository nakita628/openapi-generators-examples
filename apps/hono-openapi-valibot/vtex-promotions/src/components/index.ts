import * as v from 'valibot'

export const ParamSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), value: v.string() }),
    v.metadata({ examples: [{ name: 'Seller@CatalogSystem', value: '1' }] }),
  ),
  v.metadata({ ref: 'Param' }),
)

export type Param = v.InferOutput<typeof ParamSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      isGift: v.boolean(),
      logisticsInfos: v.pipe(v.array(v.string()), v.description('')),
      measurementUnit: v.string(),
      params: v.pipe(v.array(ParamSchema), v.description('')),
      priceSheet: v.pipe(v.array(v.string()), v.description('')),
      priceTags: v.pipe(v.array(v.string()), v.description('')),
      productSpecifications: v.pipe(v.array(v.string()), v.description('')),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      sellerId: v.string(),
      unitMultiplier: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
    v.metadata({
      examples: [
        {
          id: '160',
          index: 0,
          isGift: false,
          logisticsInfos: [],
          measurementUnit: 'un',
          params: [
            { name: 'Seller@CatalogSystem', value: '1' },
            { name: 'product@CatalogSystem', value: '94' },
          ],
          priceSheet: [],
          priceTags: [],
          productSpecifications: [],
          quantity: 3,
          sellerId: '1',
          unitMultiplier: 1,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const CalculatediscountsandtaxesBundlesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      isShoppingCart: v.boolean(),
      items: v.pipe(v.array(ItemSchema), v.description('')),
      origin: v.string(),
      params: v.pipe(v.array(ParamSchema), v.description('')),
      profileId: v.string(),
      salesChannel: v.string(),
    }),
    v.metadata({
      examples: [
        {
          isShoppingCart: true,
          items: [
            {
              id: '160',
              index: 0,
              isGift: false,
              logisticsInfos: [],
              measurementUnit: 'un',
              params: [
                { name: 'Seller@CatalogSystem', value: '1' },
                { name: 'product@CatalogSystem', value: '94' },
              ],
              priceSheet: [],
              priceTags: [],
              productSpecifications: [],
              quantity: 3,
              sellerId: '1',
              unitMultiplier: 1,
            },
          ],
          origin: 'Marketplace',
          params: [
            { name: 'product@CatalogSystem', value: '2662' },
            { name: 'couponCode@Marketing', value: 'coupon' },
          ],
          profileId: 'aa',
          salesChannel: '1',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Calculatediscountsandtaxes_Bundles_Request' }),
)

export type CalculatediscountsandtaxesBundlesRequest = v.InferOutput<
  typeof CalculatediscountsandtaxesBundlesRequestSchema
>

export const GetPromotionsSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            Campaigns: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Campaign Audience.'),
                  v.metadata({ examples: ['Campaign Audience example'] }),
                ),
              ),
              v.description('Array with campaign audiences that activate this promotion.'),
            ),
            activateGiftsMultiplier: v.pipe(
              v.boolean(),
              v.description('If set as `true`, it activates gifts Multiplier.'),
              v.metadata({ examples: [false] }),
            ),
            areSalesChannelIdsExclusive: v.pipe(
              v.boolean(),
              v.description(
                'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
              ),
            ),
            beginDate: v.pipe(v.string(), v.description('Promotion Begin Date (UTC).')),
            description: v.pipe(v.string(), v.description('Promotion internal description.')),
            endDate: v.pipe(v.string(), v.description('Promotion End Date (UTC).')),
            hasMaxPricePerItem: v.pipe(
              v.boolean(),
              v.description('Defines if there is a maximum price per item.'),
            ),
            idCalculatorConfiguration: v.pipe(v.string(), v.description('Promotion ID.')),
            idsSalesChannel: v.pipe(
              v.array(v.pipe(v.string(), v.description('Trade Policy ID.'))),
              v.description('List of Trade Policies that activate this promotion.'),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description(
                'If set as `true` the promotion is activated. If set as `false` the promotion is deactivated.',
              ),
            ),
            isArchived: v.pipe(
              v.boolean(),
              v.description(
                'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
              ),
            ),
            isTax: v.pipe(v.boolean(), v.description('Defines if it is a tax.')),
            lastModifiedUtc: v.pipe(
              v.string(),
              v.description('Date and time when the promotion was last modified (UTC).'),
            ),
            maxUsage: v.pipe(
              v.number(),
              v.description('Defines how many times the promotion can be used.'),
            ),
            name: v.pipe(v.string(), v.description('Promotion Name.')),
            percentualTax: v.pipe(v.number(), v.description('Percentual tax applied.')),
            scope: v.pipe(
              v.partial(
                v.object({
                  allCatalog: v.pipe(
                    v.boolean(),
                    v.description(
                      'Determines if the promotion applies to all products in the Catalog (`true`) or not (`false`).',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  brands: v.pipe(
                    v.number(),
                    v.description('Quantity of brands which activate or deactivate the promotion.'),
                    v.metadata({ examples: [1] }),
                  ),
                  brandsAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  categories: v.pipe(
                    v.number(),
                    v.description(
                      'Quantity of categories which activate or deactivate the promotion.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  categoriesAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  collections: v.pipe(
                    v.number(),
                    v.description(
                      'Quantity of collections which activate or deactivate the promotion.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  collectionsAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  products: v.pipe(
                    v.number(),
                    v.description(
                      'Quantity of products which activate or deactivate the promotion.',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                  productsAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  sellers: v.pipe(
                    v.number(),
                    v.description(
                      'Quantity of sellers which activate or deactivate the promotion.',
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  sellersAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this promotion will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  skus: v.pipe(
                    v.number(),
                    v.description('Quantity of SKUs which activate or deactivate the promotion.'),
                    v.metadata({ examples: [1] }),
                  ),
                  skusAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              v.description('Scope of the promotion.'),
            ),
            status: v.pipe(v.string(), v.description('Status of the promotion.')),
            type: v.pipe(v.string(), v.description('Defines the type of promotion.')),
            utmCampain: v.pipe(v.string(), v.description('utmCampaign code.')),
            utmSource: v.pipe(v.string(), v.description('utmSource code.')),
            utmiCampaign: v.pipe(v.string(), v.description('utmiCampaign code.')),
          }),
        ),
        v.description('Object with information about a promotion.'),
      ),
    ),
    v.description('Array with promotions.'),
  ),
  v.metadata({ ref: 'GetPromotions' }),
)

export type GetPromotions = v.InferOutput<typeof GetPromotionsSchema>

export const GetTaxesSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            Campaigns: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Campaign Audience.'),
                  v.metadata({ examples: ['Campaign Audience example'] }),
                ),
              ),
              v.description('Array with campaign audiences that activate this tax.'),
            ),
            activateGiftsMultiplier: v.pipe(
              v.boolean(),
              v.description('If set as `true`, it activates gifts Multiplier.'),
              v.metadata({ examples: [false] }),
            ),
            areSalesChannelIdsExclusive: v.pipe(
              v.boolean(),
              v.description(
                'If set to `false`, this tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this tax not to be applied.',
              ),
            ),
            beginDate: v.pipe(v.string(), v.description('Tax start date (UTC).')),
            description: v.pipe(v.string(), v.description('Tax internal description.')),
            endDate: v.pipe(v.string(), v.description('Tax end date (UTC).')),
            hasMaxPricePerItem: v.pipe(
              v.boolean(),
              v.description('Defines if there is a maximum price per item.'),
            ),
            idCalculatorConfiguration: v.pipe(v.string(), v.description('Tax ID.')),
            idsSalesChannel: v.pipe(
              v.array(v.pipe(v.string(), v.description('Trade Policy ID.'))),
              v.description('List of Trade Policies that activate this tax.'),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description(
                'If set as `true` the tax is activated. If set as `false` the tax is deactivated.',
              ),
            ),
            isArchived: v.pipe(
              v.boolean(),
              v.description(
                'If set as `true` the tax is archived. If set as `false` the tax is not archived.',
              ),
            ),
            isTax: v.pipe(v.boolean(), v.description('Defines if it is a tax.')),
            lastModifiedUtc: v.pipe(
              v.string(),
              v.description('Date and time when the tax was last modified (UTC).'),
            ),
            maxUsage: v.pipe(
              v.number(),
              v.description('Defines how many times the tax can be used.'),
            ),
            name: v.pipe(v.string(), v.description('Tax name.')),
            percentualTax: v.pipe(v.number(), v.description('Percentual tax applied.')),
            scope: v.pipe(
              v.partial(
                v.object({
                  allCatalog: v.pipe(
                    v.boolean(),
                    v.description(
                      'Determines if the tax applies to all products in the Catalog (`true`) or not (`false`).',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  brands: v.pipe(
                    v.number(),
                    v.description('Quantity of brands which activate or deactivate the tax.'),
                    v.metadata({ examples: [1] }),
                  ),
                  brandsAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this tax not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  categories: v.pipe(
                    v.number(),
                    v.description('Quantity of categories which activate or deactivate the tax.'),
                    v.metadata({ examples: [1] }),
                  ),
                  categoriesAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this tax not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  collections: v.pipe(
                    v.number(),
                    v.description('Quantity of collections which activate or deactivate the tax.'),
                    v.metadata({ examples: [1] }),
                  ),
                  collectionsAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this tax not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  products: v.pipe(
                    v.number(),
                    v.description('Quantity of products which activate or deactivate the tax.'),
                    v.metadata({ examples: [1] }),
                  ),
                  productsAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this tax not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  sellers: v.pipe(
                    v.number(),
                    v.description('Quantity of sellers which activate or deactivate the tax.'),
                    v.metadata({ examples: [0] }),
                  ),
                  sellersAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this tax will be applied to any seller present on the `sellers` field. If set to `false`, sellers present on that field will make this tax not to be applied.',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  skus: v.pipe(
                    v.number(),
                    v.description('Quantity of SKUs which activate or deactivate the tax.'),
                    v.metadata({ examples: [1] }),
                  ),
                  skusAreInclusive: v.pipe(
                    v.boolean(),
                    v.description(
                      'If set to `true`, this tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this tax not to be applied.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                }),
              ),
              v.description('Scope of the tax.'),
            ),
            status: v.pipe(v.string(), v.description('Status of the tax.')),
            type: v.pipe(v.string(), v.description('Defines the type of tax.')),
            utmCampain: v.pipe(v.string(), v.description('utmCampaign code.')),
            utmSource: v.pipe(v.string(), v.description('utmSource code.')),
            utmiCampaign: v.pipe(v.string(), v.description('utmiCampaign code.')),
          }),
        ),
        v.description('Object with information about a tax.'),
      ),
    ),
    v.description('Array with taxes.'),
  ),
  v.metadata({ ref: 'GetTaxes' }),
)

export type GetTaxes = v.InferOutput<typeof GetTaxesSchema>

export const PricebycontextRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      itemId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      salesChannel: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sellerId: v.string(),
      validFrom: v.string(),
      validTo: v.string(),
    }),
    v.metadata({
      examples: [
        {
          id: 6324,
          itemId: 2390148,
          salesChannel: 1,
          sellerId: '1',
          validFrom: '1900-01-01T00:00:00',
          validTo: '4000-01-01T00:00:00',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'PricebycontextRequest' }),
)

export type PricebycontextRequest = v.InferOutput<typeof PricebycontextRequestSchema>

export const SavepriceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      itemId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      listPrice: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      salesChannel: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sellerId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      validFrom: v.string(),
      validTo: v.string(),
    }),
    v.metadata({
      examples: [
        {
          itemId: 2390148,
          listPrice: 1,
          price: 1,
          salesChannel: 1,
          sellerId: 1,
          validFrom: '2016-01-01T02:00:00Z',
          validTo: '2017-01-01T02:00:00Z',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SavepriceRequest' }),
)

export type SavepriceRequest = v.InferOutput<typeof SavepriceRequestSchema>

export const UsagenotificationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      accountId: v.string(),
      calculatorIds: v.pipe(v.array(v.string()), v.description('')),
      coupon: v.string(),
      itemsCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      orderId: v.string(),
      profileId: v.string(),
      used: v.boolean(),
    }),
    v.metadata({
      examples: [
        {
          accountId: 'ffffffff-gggg-hhhh-iiii-jjjjjjjjjjjj',
          calculatorIds: ['discount_basetestqa_1'],
          coupon: 'cupom',
          itemsCount: 4,
          orderId: 'vbbbbbb-1',
          profileId: 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee',
          used: true,
        },
      ],
    }),
  ),
  v.metadata({ ref: 'UsagenotificationRequest' }),
)

export type UsagenotificationRequest = v.InferOutput<typeof UsagenotificationRequestSchema>

export const ZipCodeRangeSchema = v.pipe(
  v.pipe(v.object({ inclusive: v.boolean() }), v.metadata({ examples: [{ inclusive: true }] })),
  v.metadata({ ref: 'ZipCodeRange' }),
)

export type ZipCodeRange = v.InferOutput<typeof ZipCodeRangeSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
