import { t, type UnwrapSchema } from 'elysia'
import { GetPromotionsSchema, GetTaxesSchema } from '../../components/schemas'

export const ApiModel = {
  UsagenotificationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetArchivedPromotionsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetArchivedPromotionsResponse200: t.Object(
    { items: t.Optional(GetPromotionsSchema) },
    { title: '', description: 'Response object.' },
  ),
  ArchivePromotionParams: t.Object({
    idCalculatorConfiguration: t.String({ example: 'd8a1cd2e-b667-4054-b3ae-b79124c7218e' }),
  }),
  ArchivePromotionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetarchivedbycouponcodeParams: t.Object({ couponCode: t.String({ example: 'promo10' }) }),
  GetarchivedbycouponcodeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetarchivedbycouponcodeResponse200: t.Object(
    {
      couponCode: t.Optional(t.String({ description: 'Coupon code.' })),
      expirationIntervalPerUse: t.Optional(
        t.String({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: t.Optional(
        t.Boolean({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' }),
      ),
      lastModifiedUtc: t.Optional(
        t.String({ description: 'Date and time of the last update of the coupon in UTC format.' }),
      ),
      maxItemsPerClient: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: t.Optional(t.String({ description: 'UTM campaign code.' })),
      utmSource: t.Optional(t.String({ description: 'UTM source code.' })),
    },
    { title: '' },
  ),
  ArchivebycouponcodeParams: t.Object({ couponCode: t.String({ example: 'test' }) }),
  ArchivebycouponcodeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ArchivebycouponcodeResponse200: t.String({
    title: 'couponCode',
    description: 'Coupon code of the archived coupon.',
  }),
  GetArchivedTaxesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetArchivedTaxesResponse200: t.Object(
    { items: t.Optional(GetTaxesSchema) },
    { title: '', description: 'Response object.' },
  ),
  GetAllBenefitsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetAllBenefitsResponse200: t.Object(
    {
      archivedItems: t.Optional(
        t.Array(t.String({ description: 'Archived item.' }), { description: 'Archived items.' }),
      ),
      disabledItems: t.Optional(t.Array(t.Unknown(), { description: 'Disabled items.' })),
      items: t.Optional(GetPromotionsSchema),
      limitConfiguration: t.Optional(
        t.Object(
          {
            activesCount: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Actives count.' }),
            ),
            limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Limit.' })),
          },
          { description: 'Limit configuration.' },
        ),
      ),
      limitConfigurationMaxPrice: t.Optional(
        t.Object(
          {
            activesCount: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Actives count.' }),
            ),
            limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Limit.' })),
          },
          { description: 'Limit configuration max price.' },
        ),
      ),
    },
    { title: '' },
  ),
  CreateOrUpdateCalculatorConfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateOrUpdateCalculatorConfigurationBody: t.Object({
    absoluteShippingDiscountValue: t.Optional(
      t.Number({ example: 0, description: 'Maximum shipping value.' }),
    ),
    accumulateWithManualPrice: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
      }),
    ),
    activateGiftsMultiplier: t.Optional(
      t.Boolean({
        example: false,
        description: 'If set as `true`, it activates gifts Multiplier.',
      }),
    ),
    activeDaysOfWeek: t.Optional(
      t.Array(
        t.String({
          example: 'Monday',
          description: 'Day of the week that the Promotion or Tax will be valid.',
        }),
        { description: 'Defines which days of the week the Promotion or Tax will applied.' },
      ),
    ),
    affiliates: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '1', description: 'Affiliate ID.' })),
            name: t.Optional(t.String({ example: 'Amazon', description: 'Affiliate Name.' })),
          },
          { description: 'Object with information of the affiliate.' },
        ),
        {
          description:
            'Marketplace order identifier. The discount will apply to selected affiliates.',
        },
      ),
    ),
    applyToAllShippings: t.Optional(
      t.Boolean({
        example: false,
        description: 'Promotion or Tax will be applied to all kind of shipping.',
      }),
    ),
    areSalesChannelIdsExclusive: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set to `false`, this Promotion or Tax will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    beginDateUtc: t.Optional(
      t.String({
        example: '2020-05-01T18:47:15.89Z',
        description: 'Promotion or Tax Begin Date (UTC).',
      }),
    ),
    brands: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '1', description: 'Brand ID.' })),
            name: t.Optional(t.String({ example: 'Brand (1)', description: 'Brand Name.' })),
          },
          { description: 'Object with information of the brand.' },
        ),
        {
          description:
            'Object composed by the brands that will activate or deactivate the Promotion or Tax.',
        },
      ),
    ),
    brandsAreInclusive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set to `true`, this Promotion or Tax will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    campaigns: t.Optional(
      t.Array(t.Unknown(), {
        example: ['Campaign Audience test'],
        description: 'Campaign Audiences that activate this Promotion or Tax.',
      }),
    ),
    cardIssuers: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    categories: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '1', description: 'Category ID.' })),
            name: t.Optional(
              t.String({ example: 'Vinhos Tintos (1)', description: 'Category Name.' }),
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
    categoriesAreInclusive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set to `true`, this Promotion or Tax will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    clusterExpressions: t.Optional(
      t.Array(t.String({ example: 'birthday=true', description: 'Cluster expression.' }), {
        description: 'An expression to use with clusters.',
      }),
    ),
    collections: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '1', description: 'Collection ID.' })),
            name: t.Optional(
              t.String({ example: 'Collection (1)', description: 'Collection Name.' }),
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
    collections1BuyTogether: t.Optional(
      t.Array(t.String({ example: '1', description: 'Collection ID.' }), {
        description:
          'Collections that will generate the Promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
      }),
    ),
    collections2BuyTogether: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    collectionsIsInclusive: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set to `true`, this Promotion or Tax will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    compareListPriceAndPrice: t.Optional(
      t.Boolean({
        example: false,
        description: 'If the **List Price** and **Price** are the same.',
      }),
    ),
    conditionsIds: t.Optional(
      t.Array(t.String({ example: '1', description: 'Condition ID.' }), {
        description: 'Array with conditions IDs.',
      }),
    ),
    coupon: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    cumulative: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Defines if a Promotion or Tax can accumulate with another one. (`true`) or not (`false`).',
      }),
    ),
    daysAgoOfPurchases: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Number of days that are considered to add the purchase history.',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Description of the promotion.',
        description: 'Internal description of the Promotion or Tax.',
      }),
    ),
    disableDeal: t.Optional(t.Boolean({ deprecated: true })),
    discountType: t.Optional(
      t.String({
        example: 'percentual',
        description: 'The type of discount that will apply to the promotion.',
      }),
    ),
    enableBuyTogetherPerSku: t.Optional(
      t.Boolean({ example: false, description: 'Enable **Buy Together** per SKU.' }),
    ),
    endDateUtc: t.Optional(
      t.String({
        example: '2020-05-01T18:47:15.89Z',
        description: 'Promotion or Tax End Date (UTC).',
      }),
    ),
    firstBuyIsProfileOptimistic: t.Optional(
      t.Boolean({
        example: false,
        description: 'Applies the discount even if the user is not logged.',
      }),
    ),
    giftListTypes: t.Optional(
      t.Array(t.String({ example: 'Gift SKU', description: 'Gift List Type.' }), {
        description: 'Gifts List Type.',
      }),
    ),
    idCalculatorConfiguration: t.Optional(
      t.String({
        example: 'ba087fa9-8587-44b3-8ef1-ade8d053e9e9',
        description: 'Promotion ID or Tax ID.',
      }),
    ),
    idSeller: t.Optional(t.String({ example: '1', description: 'Seller Name.' })),
    idSellerIsInclusive: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set to `true`, this Promotion or Tax will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    idsSalesChannel: t.Optional(
      t.Array(t.String({ example: 'Principal', description: 'Trade Policy ID.' }), {
        description: 'List of Trade Policies that activate this Promotion or Tax.',
      }),
    ),
    installment: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
    isActive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set as `true` the Promotion or Tax is activated. If set as `false` the Promotion or Tax is deactivated.',
      }),
    ),
    isArchived: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set as `true` the Promotion or Tax is archived. If set as `false` the Promotion or Tax is not archived.',
      }),
    ),
    isDifferentListPriceAndPrice: t.Optional(
      t.Boolean({
        example: false,
        description: 'Applies the Promotion or Tax only if the list price and price is different.',
      }),
    ),
    isFeatured: t.Optional(
      t.Boolean({
        example: true,
        description:
          "Insert a flag with the promotion name used in the product's window display and page.",
      }),
    ),
    isFirstBuy: t.Optional(
      t.Boolean({ example: false, description: "Applies the discount only if it's a first buy." }),
    ),
    isMinMaxInstallments: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Set if the Promotion or Tax will be applied considering a minimum and maximum values for installments.',
      }),
    ),
    isSlaSelected: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
      }),
    ),
    itemMaxPrice: t.Optional(t.Number({ example: 0, description: 'Maximum price of the item.' })),
    itemMinPrice: t.Optional(t.Number({ example: 0, description: 'Minimum price of the item.' })),
    lastModified: t.Optional(
      t.String({
        example: '2021-02-23T20:58:38.7963862Z',
        description: 'Date when the Promotion or Tax was last modified.',
      }),
    ),
    listSku1BuyTogether: t.Optional(
      t.Array(t.Unknown(), {
        example: ['SKU'],
        description: 'SKU first list for the promotion **Buy Together**.',
      }),
    ),
    listSku2BuyTogether: t.Optional(
      t.Array(t.Unknown(), {
        example: ['SKU'],
        description: 'SKU second list for the promotion **Buy Together**.',
      }),
    ),
    marketingTags: t.Optional(
      t.Array(t.String({ example: 'MKT1', description: 'Promotion or Tax Marketing tag.' }), {
        description: 'Promotion or Tax Marketing tags.',
      }),
    ),
    marketingTagsAreNotInclusive: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set to `false`, this Promotion or Tax will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    maxInstallment: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Maximum value for installment.',
      }),
    ),
    maxNumberOfAffectedItems: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The maximum number of affected items for a promotion.',
      }),
    ),
    maxNumberOfAffectedItemsGroupKey: t.Optional(
      t.String({
        example: 'perCart',
        description: 'The maximum number of affected items by group key for a promotion.',
      }),
    ),
    maxPricesPerItems: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    maxUsage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Defines how many times the Promotion or Tax can be used.',
      }),
    ),
    maxUsagePerClient: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Defines if the promotion can be used multiple times per client.',
      }),
    ),
    maximumUnitPriceDiscount: t.Optional(
      t.Number({
        example: 0,
        description: 'The maximum price for each item of the purchase will be the price set up.',
      }),
    ),
    merchants: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    minInstallment: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Minimum value for installment.',
      }),
    ),
    minimumQuantityBuyTogether: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Minimum quantity for **Buy Together** promotion.',
      }),
    ),
    multipleUsePerClient: t.Optional(
      t.Boolean({
        example: false,
        description: 'Defines if the promotion can be used multiple times per client.',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Promoção Social Seller', description: 'Promotion name or Tax name.' }),
    ),
    newOffset: t.Optional(
      t.Number({ example: -3, description: 'New time offset from UTC in seconds.' }),
    ),
    nominalDiscountValue: t.Optional(
      t.Number({
        example: 0,
        description: 'Exact discount to be applied for the total purchase value.',
      }),
    ),
    nominalRewardValue: t.Optional(
      t.Number({ example: 0, description: 'Nominal value for rewards program.' }),
    ),
    nominalShippingDiscountValue: t.Optional(
      t.Number({ example: 0, description: 'Exact discount to be applied for the shipping value.' }),
    ),
    nominalTax: t.Optional(t.Number({ example: 0, description: 'Nominal Tax.' })),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: -3,
        description: 'Time offset from UTC in seconds.',
      }),
    ),
    orderStatusRewardValue: t.Optional(
      t.String({ example: 'invoiced', description: 'Order status reward value.' }),
    ),
    origin: t.Optional(
      t.String({
        example: 'marketplace',
        description:
          'Origin of the Promotion or Tax, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
      }),
    ),
    paymentsMethods: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '2', description: 'Payment Method ID.' })),
            name: t.Optional(
              t.String({ example: 'Visa (2)', description: 'Payment Method Name.' }),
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
    paymentsRules: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    percentualDiscountValue: t.Optional(
      t.Number({
        example: 10,
        description: 'Percentage discount to be applied for total purchase value.',
      }),
    ),
    percentualDiscountValueList: t.Optional(
      t.Array(t.Number({ example: 10, description: 'Percentual discount value.' }), {
        description: 'Percentual discount value list.',
      }),
    ),
    percentualDiscountValueList1: t.Optional(
      t.Number({
        example: 0,
        description:
          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
      }),
    ),
    percentualDiscountValueList2: t.Optional(
      t.Number({ example: 0, description: 'Equivalent to `percentualDiscountValueList1`.' }),
    ),
    percentualRewardValue: t.Optional(
      t.Number({ example: 0, description: 'Percentage value for rewards program.' }),
    ),
    percentualShippingDiscountValue: t.Optional(
      t.Number({
        example: 0,
        description: 'Percentage discount to be applied for shipping value.',
      }),
    ),
    percentualTax: t.Optional(
      t.Number({ example: 0, description: 'Percentual Tax over purchase total value.' }),
    ),
    products: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '1', description: 'Product ID.' })),
            name: t.Optional(t.String({ example: 'Vinho (1)', description: 'Product Name.' })),
          },
          { description: 'Object with information of the product.' },
        ),
        {
          description:
            'Object composed by the products that will activate or deactivate the Promotion or Tax.',
        },
      ),
    ),
    productsAreInclusive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set to `true`, this Promotion or Tax will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    productsSpecifications: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    quantityToAffectBuyTogether: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'Quantity to affect **Buy Together** promotion.',
      }),
    ),
    rebatePercentualDiscountValue: t.Optional(
      t.Number({ example: 0, description: 'Percentual Shipping Discount Value.' }),
    ),
    restrictionsBins: t.Optional(
      t.Array(t.String({ example: '1234', description: "Card's BIN." }), {
        description: "The discount will be granted if the card's BIN is given.",
      }),
    ),
    shippingPercentualTax: t.Optional(
      t.Number({ example: 0, description: 'Shipping Percentual Tax over purchase total value.' }),
    ),
    shouldDistributeDiscountAmongMatchedItems: t.Optional(
      t.Boolean({ example: false, description: 'Should distribute discount among matched items.' }),
    ),
    skus: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ example: '1', description: 'SKU ID.' })),
            name: t.Optional(t.String({ example: 'Vinho tinto (1)', description: 'SKU Name.' })),
          },
          { description: 'Object with information of the SKU.' },
        ),
        {
          description:
            'Object composed by the SKUs that will activate or deactivate the Promotion or Tax.',
        },
      ),
    ),
    skusAreInclusive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If set to `true`, this Promotion or Tax will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this Promotion or Tax not to be applied.',
      }),
    ),
    skusGift: t.Optional(
      t.Object(
        {
          gifts: t.Optional(
            t.Array(t.Unknown(), { example: ['SKU'], description: 'Array with SKU Gifts IDs.' }),
          ),
          quantitySelectable: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Quantity of SKU Gifts.',
            }),
          ),
        },
        { description: 'SKU Gift Object. Total discount on the product value set as a gift.' },
      ),
    ),
    slasIds: t.Optional(
      t.Array(t.String({ example: 'Express', description: 'Shipping method.' }), {
        description:
          'The discount will be granted if the shipping method is the same as the one given.',
      }),
    ),
    stores: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    storesAreInclusive: t.Optional(t.Boolean({ deprecated: true })),
    totalValueCeling: t.Optional(
      t.Number({
        example: 0,
        description: 'Maximum chart value to activate the Promotion or Tax.',
      }),
    ),
    totalValueFloor: t.Optional(
      t.Number({
        example: 0,
        description: 'Minimum chart value to activate the Promotion or Tax.',
      }),
    ),
    totalValueIncludeAllItems: t.Optional(t.Boolean({ deprecated: true })),
    totalValueMode: t.Optional(
      t.String({
        example: 'IncludeMatchedItems',
        description:
          'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
      }),
    ),
    totalValuePurchase: t.Optional(
      t.Number({
        example: 0,
        description:
          'Total value a client must have in past orders to activate the Promotion or Tax.',
      }),
    ),
    type: t.Optional(
      t.String({
        example: 'regular',
        description:
          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
      }),
    ),
    useNewProgressiveAlgorithm: t.Optional(
      t.Boolean({ example: false, description: 'Use new progressive algorithm.' }),
    ),
    utmCampaign: t.Optional(
      t.String({ example: 'testSource', description: 'Coupon utmCampaign code.' }),
    ),
    utmSource: t.Optional(
      t.String({ example: 'testSource', description: 'Coupon utmSource code.' }),
    ),
    zipCodeRanges: t.Optional(
      t.Array(
        t.Object(
          {
            inclusive: t.Optional(
              t.Boolean({
                example: false,
                description: 'Defines if the zip code applies the promotion.',
              }),
            ),
          },
          { description: 'Zip code that applies the promotion.' },
        ),
        { description: 'Range of the zip code that applies the promotion.' },
      ),
    ),
  }),
  CreateOrUpdateCalculatorConfigurationResponse200: t.Object({
    absoluteShippingDiscountValue: t.Optional(t.Number({ description: 'Maximum shipping value.' })),
    accumulateWithManualPrice: t.Optional(
      t.Boolean({
        description:
          'Allows the promotion to apply to products whose prices have been manually added by a call-center operator.',
      }),
    ),
    activateGiftsMultiplier: t.Optional(
      t.Boolean({ description: 'If set as `true`, it activates gifts Multiplier.' }),
    ),
    activeDaysOfWeek: t.Optional(
      t.Array(t.String({ description: 'Day of the week that the promotion will be valid.' }), {
        description: 'Defines which days of the week the promotion will applied.',
      }),
    ),
    affiliates: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'Affiliate ID.' })),
            name: t.Optional(t.String({ description: 'Affiliate Name.' })),
          },
          { description: 'Object with information of the affiliate.' },
        ),
        {
          description:
            'Marketplace order identifier. The discount will apply to selected affiliates.',
        },
      ),
    ),
    applyToAllShippings: t.Optional(
      t.Boolean({ description: 'Promotion will be applied to all kind of shipping.' }),
    ),
    areSalesChannelIdsExclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `false`, this promotion will be applied to any trade policies present on the `idsSalesChannel` field. If set to `true`, trade policies present on that field will make this promotion not to be applied.',
      }),
    ),
    beginDateUtc: t.Optional(t.String({ description: 'Promotion Begin Date (UTC).' })),
    brands: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'Brand ID.' })),
            name: t.Optional(t.String({ description: 'Brand Name.' })),
          },
          { description: 'Object with information of the brand.' },
        ),
        {
          description:
            'Object composed by the brands that will activate or deactivate the promotion.',
        },
      ),
    ),
    brandsAreInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, this promotion will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this promotion not to be applied.',
      }),
    ),
    campaigns: t.Optional(
      t.Array(t.Unknown(), { description: 'Campaign Audiences that activate this promotion.' }),
    ),
    cardIssuers: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    categories: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'Category ID.' })),
            name: t.Optional(t.String({ description: 'Category Name.' })),
          },
          { description: 'Object with information of the category.' },
        ),
        {
          description:
            'Object composed by the categories that will activate or deactivate the promotion.',
        },
      ),
    ),
    categoriesAreInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, this promotion will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this promotion not to be applied.',
      }),
    ),
    clusterExpressions: t.Optional(
      t.Array(t.String({ description: 'Cluster expression.' }), {
        description: 'An expression to use with clusters.',
      }),
    ),
    collections: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'Collection ID.' })),
            name: t.Optional(t.String({ description: 'Collection Name.' })),
          },
          { description: 'Object with information of the collection.' },
        ),
        {
          description:
            'Object composed by the collections that will activate or deactivate the promotion.',
        },
      ),
    ),
    collections1BuyTogether: t.Optional(
      t.Array(t.String({ description: 'Collection ID.' }), {
        description:
          'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
      }),
    ),
    collections2BuyTogether: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    collectionsIsInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, this promotion will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this promotion not to be applied.',
      }),
    ),
    compareListPriceAndPrice: t.Optional(
      t.Boolean({ description: 'If the **List Price** and **Price** are the same.' }),
    ),
    conditionsIds: t.Optional(
      t.Array(t.String({ description: 'Condition ID.' }), {
        description: 'Array with conditions IDs.',
      }),
    ),
    coupon: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    cumulative: t.Optional(
      t.Boolean({
        description:
          'Defines if a promotion can accumulate with another one. (`true`) or not (`false`).',
      }),
    ),
    daysAgoOfPurchases: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of days that are considered to add the purchase history.',
      }),
    ),
    description: t.Optional(t.String({ description: 'Promotion internal description.' })),
    disableDeal: t.Optional(t.Boolean({ deprecated: true })),
    discountType: t.Optional(
      t.String({ description: 'The type of discount that will apply to the promotion.' }),
    ),
    enableBuyTogetherPerSku: t.Optional(
      t.Boolean({ description: 'Enable **Buy Together** per SKU.' }),
    ),
    endDateUtc: t.Optional(t.String({ description: 'Promotion End Date (UTC).' })),
    firstBuyIsProfileOptimistic: t.Optional(
      t.Boolean({ description: 'Applies the discount even if the user is not logged.' }),
    ),
    giftListTypes: t.Optional(
      t.Array(t.String({ description: 'Gift List Type.' }), { description: 'Gifts List Type.' }),
    ),
    idCalculatorConfiguration: t.Optional(t.String({ description: 'Promotion ID.' })),
    idSeller: t.Optional(t.String({ description: 'Seller Name.' })),
    idSellerIsInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, this promotion will be applied to any seller present on the `idSeller` field. If set to `false`, sellers present on that field will make this promotion not to be applied.',
      }),
    ),
    idsSalesChannel: t.Optional(
      t.Array(t.String({ description: 'Trade Policy ID.' }), {
        description: 'List of Trade Policies that activate this promotion.',
      }),
    ),
    installment: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
    isActive: t.Optional(
      t.Boolean({
        description:
          'If set as `true` the Promotion is activated. If set as `false` the Promotion is deactivated.',
      }),
    ),
    isArchived: t.Optional(
      t.Boolean({
        description:
          'If set as `true` the Promotion is archived. If set as `false` the Promotion is not archived.',
      }),
    ),
    isDifferentListPriceAndPrice: t.Optional(
      t.Boolean({
        description: 'Applies the promotion only if the list price and price is different.',
      }),
    ),
    isFeatured: t.Optional(
      t.Boolean({
        description:
          "Insert a flag with the promotion name used in the product's window display and page.",
      }),
    ),
    isFirstBuy: t.Optional(
      t.Boolean({ description: "Applies the discount only if it's a first buy." }),
    ),
    isMinMaxInstallments: t.Optional(
      t.Boolean({
        description:
          'Set if the promotion will be applied considering a minimum and maximum values for installments.',
      }),
    ),
    isSlaSelected: t.Optional(
      t.Boolean({
        description:
          'Applies selected discount only when one of the defined shipping method is selected by the customer.',
      }),
    ),
    itemMaxPrice: t.Optional(t.Number({ description: 'Maximum price of the item.' })),
    itemMinPrice: t.Optional(t.Number({ description: 'Minimum price of the item.' })),
    lastModified: t.Optional(t.String({ description: 'When the Promotion was last modified.' })),
    listSku1BuyTogether: t.Optional(
      t.Array(t.Unknown(), { description: 'SKU first list for the promotion **Buy Together**.' }),
    ),
    listSku2BuyTogether: t.Optional(
      t.Array(t.Unknown(), { description: 'SKU second list for the promotion **Buy Together**.' }),
    ),
    marketingTags: t.Optional(
      t.Array(t.String({ description: 'Promotion Marketing tag.' }), {
        description: 'Promotion Marketing tags.',
      }),
    ),
    marketingTagsAreNotInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `false`, this promotion will be applied to any marketing tag present on the `marketingTags` field. If set to `true`, marketing tags present on that field will make this promotion not to be applied.',
      }),
    ),
    maxInstallment: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum value for installment.' }),
    ),
    maxNumberOfAffectedItems: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The maximum number of affected items for a promotion.',
      }),
    ),
    maxNumberOfAffectedItemsGroupKey: t.Optional(
      t.String({
        description: 'The maximum number of affected items by group key for a promotion.',
      }),
    ),
    maxPricesPerItems: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    maxUsage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Defines how many times the promotion can be used.',
      }),
    ),
    maxUsagePerClient: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Defines if the promotion can be used multiple times per client.',
      }),
    ),
    maximumUnitPriceDiscount: t.Optional(
      t.Number({
        description: 'The maximum price for each item of the purchase will be the price set up.',
      }),
    ),
    merchants: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    minInstallment: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Minimum value for installment.' }),
    ),
    minimumQuantityBuyTogether: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Minimum quantity for **Buy Together** promotion.',
      }),
    ),
    multipleUsePerClient: t.Optional(
      t.Boolean({ description: 'Defines if the promotion can be used multiple times per client.' }),
    ),
    name: t.Optional(t.String({ description: 'Promotion Name.' })),
    newOffset: t.Optional(t.Number({ description: 'New time offset from UTC in seconds.' })),
    nominalDiscountValue: t.Optional(
      t.Number({ description: 'Exact discount to be applied for the total purchase value.' }),
    ),
    nominalRewardValue: t.Optional(t.Number({ description: 'Nominal value for rewards program.' })),
    nominalShippingDiscountValue: t.Optional(
      t.Number({ description: 'Exact discount to be applied for the shipping value.' }),
    ),
    nominalTax: t.Optional(t.Number({ description: 'Nominal Tax.' })),
    offset: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Time offset from UTC in seconds.' }),
    ),
    orderStatusRewardValue: t.Optional(t.String({ description: 'Order status reward value.' })),
    origin: t.Optional(
      t.String({
        description:
          'Origin of the promotion, `marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
      }),
    ),
    paymentsMethods: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'Payment Method ID.' })),
            name: t.Optional(t.String({ description: 'Payment Method Name.' })),
          },
          { description: 'Object with information of the Payment Method.' },
        ),
        { description: 'Array composed by all the Payments Methods.' },
      ),
    ),
    paymentsRules: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    percentualDiscountValue: t.Optional(
      t.Number({ description: 'Percentage discount to be applied for total purchase value.' }),
    ),
    percentualDiscountValueList: t.Optional(
      t.Array(t.Number({ description: 'Percentual discount value.' }), {
        description: 'Percentual discount value list.',
      }),
    ),
    percentualDiscountValueList1: t.Optional(
      t.Number({
        description:
          'Valid discounts for the SKUs in `listSku1BuyTogether`, discount list used for Buy Together Promotions.',
      }),
    ),
    percentualDiscountValueList2: t.Optional(
      t.Number({ description: 'Equivalent to `percentualDiscountValueList1`.' }),
    ),
    percentualRewardValue: t.Optional(
      t.Number({ description: 'Percentage value for rewards program.' }),
    ),
    percentualShippingDiscountValue: t.Optional(
      t.Number({ description: 'Percentage discount to be applied for shipping value.' }),
    ),
    percentualTax: t.Optional(
      t.Number({ description: 'Percentual Tax over purchase total value.' }),
    ),
    products: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'Product ID.' })),
            name: t.Optional(t.String({ description: 'Product Name.' })),
          },
          { description: 'Object with information of the product.' },
        ),
        {
          description:
            'Object composed by the products that will activate or deactivate the promotion.',
        },
      ),
    ),
    productsAreInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, this promotion will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this promotion not to be applied.',
      }),
    ),
    productsSpecifications: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    quantityToAffectBuyTogether: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Quantity to affect **Buy Together** promotion.',
      }),
    ),
    rebatePercentualDiscountValue: t.Optional(
      t.Number({ description: 'Percentual Shipping Discount Value.' }),
    ),
    restrictionsBins: t.Optional(
      t.Array(t.String({ description: "Card's BIN." }), {
        description: "The discount will be granted if the card's BIN is given.",
      }),
    ),
    shippingPercentualTax: t.Optional(
      t.Number({ description: 'Shipping Percentual Tax over purchase total value.' }),
    ),
    shouldDistributeDiscountAmongMatchedItems: t.Optional(
      t.Boolean({ description: 'Should distribute discount among matched items.' }),
    ),
    skus: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.Optional(t.String({ description: 'SKU ID.' })),
            name: t.Optional(t.String({ description: 'SKU Name.' })),
          },
          { description: 'Object with information of the SKU.' },
        ),
        {
          description:
            'Object composed by the SKUs that will activate or deactivate the promotion.',
        },
      ),
    ),
    skusAreInclusive: t.Optional(
      t.Boolean({
        description:
          'If set to `true`, this promotion will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this promotion not to be applied.',
      }),
    ),
    skusGift: t.Optional(
      t.Object(
        {
          gifts: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Array with SKU Gifts IDs.' }),
          ),
          quantitySelectable: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Quantity of SKU Gifts.' }),
          ),
        },
        { description: 'SKU Gift Object. Total discount on the product value set as a gift.' },
      ),
    ),
    slasIds: t.Optional(
      t.Array(t.String({ description: 'Shipping method.' }), {
        description:
          'The discount will be granted if the shipping method is the same as the one given.',
      }),
    ),
    stores: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
    storesAreInclusive: t.Optional(t.Boolean({ deprecated: true })),
    totalValueCeling: t.Optional(
      t.Number({ description: 'Maximum chart value to activate the promotion.' }),
    ),
    totalValueFloor: t.Optional(
      t.Number({ description: 'Minimum chart value to activate the promotion.' }),
    ),
    totalValueIncludeAllItems: t.Optional(t.Boolean({ deprecated: true })),
    totalValueMode: t.Optional(
      t.String({
        description:
          'Defines if products that already are receiving a promotion will be considered on the chart total value. There are three options available: `IncludeMatchedItems`, `ExcludeMatchedItems`, `AllItems`.',
      }),
    ),
    totalValuePurchase: t.Optional(
      t.Number({
        description: 'Total value a client must have in past orders to active the promotion.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'Defines what is the type of the promotion or indicates if it is a tax. Possible values: `regular` ([Regular Promotion](https://help.vtex.com/tutorial/regular-promotion--tutorials_327)), `combo` ([Buy Together](https://help.vtex.com/en/tutorial/buy-together--tutorials_323)), `forThePriceOf` ([More for Less](https://help.vtex.com/en/tutorial/creating-a-more-for-less-promotion--tutorials_325)), `progressive` ([Progressive Discount](https://help.vtex.com/en/tutorial/progressive-discount--tutorials_324)), `buyAndWin` ([Buy One Get One](https://help.vtex.com/en/tutorial/buy-one-get-one--tutorials_322)), `maxPricePerItem` (Deprecated), `campaign` ([Campaign Promotion](https://help.vtex.com/en/tutorial/campaign-promotion--1ChYXhK2AQGuS6wAqS8Ume)), `tax` (Tax), `multipleEffects` (Multiple Effects).',
      }),
    ),
    useNewProgressiveAlgorithm: t.Optional(
      t.Boolean({ description: 'Use new progressive algorithm.' }),
    ),
    utmCampaign: t.Optional(t.String({ description: 'Coupon utmCampaign code.' })),
    utmSource: t.Optional(t.String({ description: 'Coupon utmSource code.' })),
    zipCodeRanges: t.Optional(
      t.Array(t.Unknown(), { description: 'Range of the zip code that applies the promotion.' }),
    ),
  }),
  GetCalculatorConfigurationByIdParams: t.Object({
    idCalculatorConfiguration: t.String({ example: 'd8a1cd2e-b667-4054-b3ae-b79124c7218e' }),
  }),
  GetCalculatorConfigurationByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetcampaignaudiencesHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetcampaignaudiencesResponse200: t.Array(
    t.Object(
      {
        beginDateUtc: t.Optional(
          t.String({ description: 'Start date of the campaign audience in UTC format.' }),
        ),
        endDateUtc: t.Optional(
          t.String({ description: 'End date of the campaign audience in UTC format.' }),
        ),
        id: t.Optional(t.String({ description: 'Campaign audience ID.' })),
        isActive: t.Optional(
          t.Boolean({
            description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
          }),
        ),
        isAndOperator: t.Optional(
          t.Boolean({
            description:
              'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
          }),
        ),
        isArchived: t.Optional(
          t.Boolean({
            description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
          }),
        ),
        lastModified: t.Optional(
          t.Object(
            {
              dateUtc: t.Optional(
                t.String({ description: 'Date of the most recent update in UTC format.' }),
              ),
              user: t.Optional(
                t.String({
                  description:
                    'Email of the user who updated the campaign audience for the latest time.',
                }),
              ),
            },
            {
              description:
                'Object with information about the most recent update of the campaign audience.',
            },
          ),
        ),
        name: t.Optional(t.String({ description: 'Campaign audience name.' })),
        targetConfigurations: t.Optional(
          t.Array(
            t.Object(
              {
                affiliates: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'Affiliate ID.' })),
                        name: t.Optional(t.String({ description: 'Affiliate Name.' })),
                      },
                      { description: 'Object with information of the affiliate.' },
                    ),
                    {
                      description:
                        'Marketplace order identifier. The discount will apply to selected affiliates.',
                    },
                  ),
                ),
                areSalesChannelIdsExclusive: t.Optional(
                  t.Boolean({ description: 'Defines if the trade policy IDs are exclusive.' }),
                ),
                brands: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'Brand ID.' })),
                        name: t.Optional(t.String({ description: 'Brand Name.' })),
                      },
                      { description: 'Object with information of the brand.' },
                    ),
                    {
                      description:
                        'Object composed by the brands that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                brandsAreInclusive: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                  }),
                ),
                campaigns: t.Optional(
                  t.Array(t.Unknown(), {
                    description: 'Campaign Audiences that activate this promotion.',
                  }),
                ),
                cardIssuers: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                categories: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'Category ID.' })),
                        name: t.Optional(t.String({ description: 'Category Name.' })),
                      },
                      { description: 'Object with information of the category.' },
                    ),
                    {
                      description:
                        'Object composed by the categories that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                categoriesAreInclusive: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                  }),
                ),
                clusterExpressions: t.Optional(
                  t.Array(t.String({ description: 'Cluster expression.' }), {
                    description: 'An expression to use with clusters.',
                  }),
                ),
                clusterOperator: t.Optional(t.String({ deprecated: true })),
                collections: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'Collection ID.' })),
                        name: t.Optional(t.String({ description: 'Collection Name.' })),
                      },
                      { description: 'Object with information of the collection.' },
                    ),
                    {
                      description:
                        'Object composed by the collections that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                collections1BuyTogether: t.Optional(
                  t.Array(t.String({ description: 'Collection ID.' }), {
                    description:
                      'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                  }),
                ),
                collections2BuyTogether: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                collectionsIsInclusive: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                  }),
                ),
                compareListPriceAndPrice: t.Optional(
                  t.Boolean({ description: 'If the **List Price** and **Price** are the same.' }),
                ),
                coupon: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                daysAgoOfPurchases: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of days that are considered to add the purchase history.',
                  }),
                ),
                enableBuyTogetherPerSku: t.Optional(
                  t.Boolean({ description: 'Enable **Buy Together** per SKU.' }),
                ),
                featured: t.Optional(
                  t.Boolean({
                    description:
                      'Defines if the target audience is featured (`true`) or not (`false`).',
                  }),
                ),
                firstBuyIsProfileOptimistic: t.Optional(
                  t.Boolean({
                    description: 'Applies the discount even if the user is not logged.',
                  }),
                ),
                giftListTypes: t.Optional(
                  t.Array(t.String({ description: 'Gift List Type.' }), {
                    description: 'Gifts List Type.',
                  }),
                ),
                id: t.Optional(t.String({ description: 'Target audience ID.' })),
                idSellerIsInclusive: t.Optional(
                  t.Boolean({
                    description:
                      'Defines if at least one of the sellers must be valid to active the campaign audience.',
                  }),
                ),
                idsSalesChannel: t.Optional(
                  t.Array(t.String({ description: 'Trade policy ID.' }), {
                    description:
                      'Array with all the trade policies that activate the campaign audience.',
                  }),
                ),
                installment: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
                isDifferentListPriceAndPrice: t.Optional(
                  t.Boolean({
                    description:
                      'Applies the campaign audience only if the list price and price is different.',
                  }),
                ),
                isFirstBuy: t.Optional(
                  t.Boolean({ description: "Applies the discount only if it's a first buy." }),
                ),
                isMinMaxInstallments: t.Optional(
                  t.Boolean({
                    description:
                      'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                  }),
                ),
                isSlaSelected: t.Optional(
                  t.Boolean({
                    description:
                      'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                  }),
                ),
                itemMaxPrice: t.Optional(t.Number({ description: 'Maximum price of the item.' })),
                itemMinPrice: t.Optional(t.Number({ description: 'Minimum price of the item.' })),
                listBrand1BuyTogether: t.Optional(
                  t.Array(t.Unknown(), {
                    description: 'Brand first list for the promotion **Buy Together.',
                  }),
                ),
                listCategory1BuyTogether: t.Optional(
                  t.Array(t.Unknown(), {
                    description: 'Category first list for the promotion **Buy Together**.',
                  }),
                ),
                listSku1BuyTogether: t.Optional(
                  t.Array(t.Unknown(), {
                    description: 'SKU first list for the promotion **Buy Together**.',
                  }),
                ),
                listSku2BuyTogether: t.Optional(
                  t.Array(t.Unknown(), {
                    description: 'SKU second list for the promotion **Buy Together**.',
                  }),
                ),
                marketingTags: t.Optional(
                  t.Array(t.String({ description: 'Campaign audience marketing tags.' }), {
                    description: "Array with all the campaign audience's marketing tags.",
                  }),
                ),
                marketingTagsAreNotInclusive: t.Optional(
                  t.Boolean({ description: 'Defines if marketing tags are not inclusive.' }),
                ),
                maxInstallment: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Maximum value for installment.',
                  }),
                ),
                maxUsage: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Defines how many times the campaign audience can be used.',
                  }),
                ),
                maxUsagePerClient: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                  }),
                ),
                merchants: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                minInstallment: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Minimum value for installment.',
                  }),
                ),
                minimumQuantityBuyTogether: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Minimum quantity for **Buy Together** promotion.',
                  }),
                ),
                multipleUsePerClient: t.Optional(
                  t.Boolean({
                    description:
                      'Defines if the campaign audience can be used multiple times per client.',
                  }),
                ),
                name: t.Optional(t.String({ description: 'Target audience name.' })),
                origin: t.Optional(
                  t.String({
                    description:
                      'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                  }),
                ),
                paymentsMethods: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'Payment Method ID.' })),
                        name: t.Optional(t.String({ description: 'Payment Method Name.' })),
                      },
                      { description: 'Object with information of the Payment Method.' },
                    ),
                    { description: 'Array composed by all the Payments Methods.' },
                  ),
                ),
                paymentsRules: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                percentualDiscountValueList: t.Optional(
                  t.Array(t.Number({ description: 'Percentual discount value.' }), {
                    description: 'Percentual discount value list.',
                  }),
                ),
                products: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'Product ID.' })),
                        name: t.Optional(t.String({ description: 'Product Name.' })),
                      },
                      { description: 'Object with information of the product.' },
                    ),
                    {
                      description:
                        'Object composed by the products that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                productsAreInclusive: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                  }),
                ),
                productsSpecifications: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                quantityToAffectBuyTogether: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Quantity to affect **Buy Together** promotion.',
                  }),
                ),
                restrictionsBins: t.Optional(
                  t.Array(t.String({ description: "Card's BIN." }), {
                    description: "The discount will be granted if the card's BIN is given.",
                  }),
                ),
                shouldDistributeDiscountAmongMatchedItems: t.Optional(
                  t.Boolean({ description: 'Should distribute discount among matched items.' }),
                ),
                skus: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        id: t.Optional(t.String({ description: 'SKU ID.' })),
                        name: t.Optional(t.String({ description: 'SKU Name.' })),
                      },
                      { description: 'Object with information of the SKU.' },
                    ),
                    {
                      description:
                        'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                    },
                  ),
                ),
                skusAreInclusive: t.Optional(
                  t.Boolean({
                    description:
                      'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                  }),
                ),
                slasIds: t.Optional(
                  t.Array(t.String({ description: 'Shipping method.' }), {
                    description:
                      'The discount will be granted if the shipping method is the same as the one given.',
                  }),
                ),
                stores: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
                storesAreInclusive: t.Optional(t.Boolean({ deprecated: true })),
                totalValueCeling: t.Optional(
                  t.Number({ description: 'Maximum chart value to active the campaign audience.' }),
                ),
                totalValueFloor: t.Optional(
                  t.Number({ description: 'Minimum chart value to active the campaign audience.' }),
                ),
                totalValueIncludeAllItems: t.Optional(t.Boolean({ deprecated: true })),
                totalValueMode: t.Optional(
                  t.String({ description: 'Total chart value to active the campaign audience.' }),
                ),
                totalValuePurchase: t.Optional(
                  t.Number({
                    description:
                      'Total value a client must have in past orders to active the campaign audience.',
                  }),
                ),
                useNewProgressiveAlgorithm: t.Optional(
                  t.Boolean({ description: 'Use new progressive algorithm.' }),
                ),
                zipCodeRanges: t.Optional(
                  t.Array(
                    t.Object(
                      {
                        inclusive: t.Optional(
                          t.Boolean({
                            description: 'Defines if the zip code applies the campaign audience.',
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
      },
      { title: '', description: 'Object containing information about the campaign audience.' },
    ),
    { description: 'Array of campaign audiences.' },
  ),
  SetcampaignconfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  SetcampaignconfigurationBody: t.Object(
    {
      beginDateUtc: t.Optional(
        t.String({
          example: '2020-05-01T21:30:00Z',
          description: 'Start date of the campaign audience in UTC format.',
        }),
      ),
      endDateUtc: t.Optional(
        t.String({
          example: '2020-05-02T01:30:00Z',
          description: 'End date of the campaign audience in UTC format.',
        }),
      ),
      id: t.Optional(
        t.String({
          example: 'dd270d06-1ed1-47fc-b04e-a2431121b5a4',
          description: 'Campaign audience ID.',
        }),
      ),
      isActive: t.Optional(
        t.Boolean({
          example: true,
          description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
        }),
      ),
      isAndOperator: t.Optional(
        t.Boolean({
          example: true,
          description:
            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        }),
      ),
      isArchived: t.Optional(
        t.Boolean({
          example: false,
          description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
        }),
      ),
      lastModified: t.Optional(
        t.Object(
          {
            dateUtc: t.Optional(
              t.String({
                example: '2020-05-01T21:22:01.807398Z',
                description: 'Date of the last update in UTC format.',
              }),
            ),
            user: t.Optional(
              t.String({
                example: 'email@email.com',
                description: 'Email of the user who made the last update.',
              }),
            ),
          },
          {
            description: 'Object with information about the last update of the campaign audience.',
          },
        ),
      ),
      name: t.Optional(t.String({ example: 'Interna', description: 'Campaign audience name.' })),
      targetConfigurations: t.Optional(
        t.Array(
          t.Object(
            {
              affiliates: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'Affiliate ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Amazon', description: 'Affiliate Name.' }),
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
              areSalesChannelIdsExclusive: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Shows if the trade policy IDs are exclusive.',
                }),
              ),
              brands: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'Brand ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Brand (1)', description: 'Brand Name.' }),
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
              brandsAreInclusive: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                }),
              ),
              campaigns: t.Optional(
                t.Array(t.Unknown(), {
                  example: [],
                  description: 'Campaign Audiences that activate this promotion.',
                }),
              ),
              cardIssuers: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              categories: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'Category ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Vinhos Tintos (1)', description: 'Category Name.' }),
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
              categoriesAreInclusive: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                }),
              ),
              clusterExpressions: t.Optional(
                t.Array(
                  t.String({ example: 'birthday=true', description: 'Cluster expression.' }),
                  { description: 'An expression to use with clusters.' },
                ),
              ),
              clusterOperator: t.Optional(t.String({ deprecated: true })),
              collections: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'Collection ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Collection (1)', description: 'Collection Name.' }),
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
              collections1BuyTogether: t.Optional(
                t.Array(t.String({ example: '1', description: 'Collection ID.' }), {
                  description:
                    'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                }),
              ),
              collections2BuyTogether: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              collectionsIsInclusive: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                }),
              ),
              compareListPriceAndPrice: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'If the **List Price** and **Price** are the same.',
                }),
              ),
              coupon: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              daysAgoOfPurchases: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Number of days that are considered to add the purchase history.',
                }),
              ),
              enableBuyTogetherPerSku: t.Optional(
                t.Boolean({ example: false, description: 'Enable **Buy Together** per SKU.' }),
              ),
              featured: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Defines if the target audience is featured (`true`) or not (`false`).',
                }),
              ),
              firstBuyIsProfileOptimistic: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Applies the discount even if the user is not logged.',
                }),
              ),
              giftListTypes: t.Optional(
                t.Array(t.String({ example: 'Wishlist', description: 'Gift List Type.' }), {
                  description: 'Gifts List Type.',
                }),
              ),
              id: t.Optional(
                t.String({
                  example: '77ae1e4c-a216-4b15-a4a3-ae64ec298988',
                  description: 'Target audience ID.',
                }),
              ),
              idSellerIsInclusive: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Shows if at least one of the sellers must be valid to active the campaign audience.',
                }),
              ),
              idsSalesChannel: t.Optional(
                t.Array(t.String({ example: 'Principal', description: 'Trade policy ID.' }), {
                  description: 'Shows the trade policies that active the campaign audience.',
                }),
              ),
              installment: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
              isDifferentListPriceAndPrice: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Applies the campaign audience only if the list price and price is different.',
                }),
              ),
              isFirstBuy: t.Optional(
                t.Boolean({
                  example: false,
                  description: "Applies the discount only if it's a first buy.",
                }),
              ),
              isMinMaxInstallments: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                }),
              ),
              isSlaSelected: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                }),
              ),
              itemMaxPrice: t.Optional(
                t.Number({ example: 0, description: 'Maximum price of the item.' }),
              ),
              itemMinPrice: t.Optional(
                t.Number({ example: 0, description: 'Minimum price of the item.' }),
              ),
              listBrand1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  example: [],
                  description: 'Brand first list for the promotion **Buy Together.',
                }),
              ),
              listCategory1BuyTogether: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'Category ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Vinhos Tintos (1)', description: 'Category name.' }),
                      ),
                    },
                    { title: '' },
                  ),
                  { description: 'Category first list for the promotion **Buy Together**.' },
                ),
              ),
              listSku1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  example: [],
                  description: 'SKU first list for the promotion **Buy Together**.',
                }),
              ),
              listSku2BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  example: [],
                  description: 'SKU second list for the promotion **Buy Together**.',
                }),
              ),
              marketingTags: t.Optional(
                t.Array(
                  t.String({ example: 'MKT1', description: 'Campaign audience marketing tags.' }),
                  { description: "Array with all campaign audience's marketing tags." },
                ),
              ),
              marketingTagsAreNotInclusive: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Shows if marketing tags are not inclusive.',
                }),
              ),
              maxInstallment: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Maximum value for installment.',
                }),
              ),
              maxUsage: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Defines how many times the campaign audience can be used.',
                }),
              ),
              maxUsagePerClient: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              merchants: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              minInstallment: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Minimum value for installment.',
                }),
              ),
              minimumQuantityBuyTogether: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Minimum quantity for **Buy Together** promotion.',
                }),
              ),
              multipleUsePerClient: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'Social Sellers', description: 'Target audience name.' }),
              ),
              origin: t.Optional(
                t.String({
                  example: 'Marketplace',
                  description:
                    'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                }),
              ),
              paymentsMethods: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '2', description: 'Payment Method ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Visa (2)', description: 'Payment Method Name.' }),
                      ),
                    },
                    { description: 'Object with information of the Payment Method.' },
                  ),
                  { description: 'Array composed by all the Payments Methods.' },
                ),
              ),
              paymentsRules: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              percentualDiscountValueList: t.Optional(
                t.Array(t.Number({ example: 0, description: 'Percentual discount value.' }), {
                  description: 'Percentual discount value list.',
                }),
              ),
              products: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'Product ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Vinho (1)', description: 'Product Name.' }),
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
              productsAreInclusive: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                }),
              ),
              productsSpecifications: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              quantityToAffectBuyTogether: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Quantity to affect **Buy Together** promotion.',
                }),
              ),
              restrictionsBins: t.Optional(
                t.Array(t.String({ example: '1234', description: "Card's BIN." }), {
                  description: "The discount will be granted if the card's BIN is given.",
                }),
              ),
              shouldDistributeDiscountAmongMatchedItems: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Should distribute discount among matched items.',
                }),
              ),
              skus: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ example: '1', description: 'SKU ID.' })),
                      name: t.Optional(
                        t.String({ example: 'Vinho tinto (1)', description: 'SKU Name.' }),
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
              skusAreInclusive: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                }),
              ),
              slasIds: t.Optional(
                t.Array(t.String({ example: 'Express', description: 'Shipping method.' }), {
                  description:
                    'The discount will be granted if the shipping method is the same as the one given.',
                }),
              ),
              stores: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              storesAreInclusive: t.Optional(t.Boolean({ deprecated: true })),
              totalValueCeling: t.Optional(
                t.Number({
                  example: 0,
                  description: 'Maximum chart value to active the campaign audience.',
                }),
              ),
              totalValueFloor: t.Optional(
                t.Number({
                  example: 40,
                  description: 'Minimum chart value to active the campaign audience.',
                }),
              ),
              totalValueIncludeAllItems: t.Optional(t.Boolean({ deprecated: true })),
              totalValueMode: t.Optional(
                t.String({
                  example: 'IncludeMatchedItems',
                  description: 'Total chart value to active the campaign audience.',
                }),
              ),
              totalValuePurchase: t.Optional(
                t.Number({
                  example: 0,
                  description:
                    'Total value a client must have in past orders to active the campaign audience.',
                }),
              ),
              useNewProgressiveAlgorithm: t.Optional(
                t.Boolean({ example: false, description: 'Use new progressive algorithm.' }),
              ),
              zipCodeRanges: t.Optional(
                t.Array(
                  t.Object(
                    {
                      inclusive: t.Optional(
                        t.Boolean({
                          example: false,
                          description: 'Defines if the zip code applies the campaign audience.',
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
    },
    { title: '' },
  ),
  SetcampaignconfigurationResponse200: t.Object(
    {
      beginDateUtc: t.Optional(
        t.String({ description: 'Start date of the campaign audience in UTC format.' }),
      ),
      endDateUtc: t.Optional(
        t.String({ description: 'End date of the campaign audience in UTC format.' }),
      ),
      id: t.Optional(t.String({ description: 'Campaign audience ID.' })),
      isActive: t.Optional(
        t.Boolean({
          description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
        }),
      ),
      isAndOperator: t.Optional(
        t.Boolean({
          description:
            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        }),
      ),
      isArchived: t.Optional(
        t.Boolean({
          description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
        }),
      ),
      lastModified: t.Optional(
        t.Object(
          {
            dateUtc: t.Optional(
              t.String({ description: 'Date of the most recent update in UTC format.' }),
            ),
            user: t.Optional(
              t.String({
                description:
                  'Email of the user who updated the campaign audience for the latest time.',
              }),
            ),
          },
          {
            description:
              'Object with information about the most recent update of the campaign audience.',
          },
        ),
      ),
      name: t.Optional(t.String({ description: 'Campaign audience name.' })),
      targetConfigurations: t.Optional(
        t.Array(
          t.Object(
            {
              affiliates: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Affiliate ID.' })),
                      name: t.Optional(t.String({ description: 'Affiliate Name.' })),
                    },
                    { description: 'Object with information of the affiliate.' },
                  ),
                  {
                    description:
                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                  },
                ),
              ),
              areSalesChannelIdsExclusive: t.Optional(
                t.Boolean({ description: 'Defines if the trade policy IDs are exclusive.' }),
              ),
              brands: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Brand ID.' })),
                      name: t.Optional(t.String({ description: 'Brand Name.' })),
                    },
                    { description: 'Object with information of the brand.' },
                  ),
                  {
                    description:
                      'Object composed by the brands that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              brandsAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                }),
              ),
              campaigns: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Campaign Audiences that activate this promotion.',
                }),
              ),
              cardIssuers: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              categories: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Category ID.' })),
                      name: t.Optional(t.String({ description: 'Category Name.' })),
                    },
                    { description: 'Object with information of the category.' },
                  ),
                  {
                    description:
                      'Object composed by the categories that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              categoriesAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                }),
              ),
              clusterExpressions: t.Optional(
                t.Array(t.String({ description: 'Cluster expression.' }), {
                  description: 'An expression to use with clusters.',
                }),
              ),
              clusterOperator: t.Optional(t.String({ deprecated: true })),
              collections: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Collection ID.' })),
                      name: t.Optional(t.String({ description: 'Collection Name.' })),
                    },
                    { description: 'Object with information of the collection.' },
                  ),
                  {
                    description:
                      'Object composed by the collections that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              collections1BuyTogether: t.Optional(
                t.Array(t.String({ description: 'Collection ID.' }), {
                  description:
                    'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                }),
              ),
              collections2BuyTogether: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              collectionsIsInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                }),
              ),
              compareListPriceAndPrice: t.Optional(
                t.Boolean({ description: 'If the **List Price** and **Price** are the same.' }),
              ),
              coupon: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              daysAgoOfPurchases: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of days that are considered to add the purchase history.',
                }),
              ),
              enableBuyTogetherPerSku: t.Optional(
                t.Boolean({ description: 'Enable **Buy Together** per SKU.' }),
              ),
              featured: t.Optional(
                t.Boolean({
                  description:
                    'Defines if the target audience is feature (`true`) or not (`false`).',
                }),
              ),
              firstBuyIsProfileOptimistic: t.Optional(
                t.Boolean({ description: 'Applies the discount even if the user is not logged.' }),
              ),
              giftListTypes: t.Optional(
                t.Array(t.String({ description: 'Gift List Type.' }), {
                  description: 'Gifts List Type.',
                }),
              ),
              id: t.Optional(t.String({ description: 'Target audience ID.' })),
              idSellerIsInclusive: t.Optional(
                t.Boolean({
                  description:
                    'Defines if at least one of the sellers must be valid to active the campaign audience.',
                }),
              ),
              idsSalesChannel: t.Optional(
                t.Array(t.String({ description: 'Trade policy ID.' }), {
                  description:
                    'Array with all the trade policies that activate the campaign audience.',
                }),
              ),
              installment: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
              isDifferentListPriceAndPrice: t.Optional(
                t.Boolean({
                  description:
                    'Applies the campaign audience only if the list price and price is different.',
                }),
              ),
              isFirstBuy: t.Optional(
                t.Boolean({ description: "Applies the discount only if it's a first buy." }),
              ),
              isMinMaxInstallments: t.Optional(
                t.Boolean({
                  description:
                    'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                }),
              ),
              isSlaSelected: t.Optional(
                t.Boolean({
                  description:
                    'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                }),
              ),
              itemMaxPrice: t.Optional(t.Number({ description: 'Maximum price of the item.' })),
              itemMinPrice: t.Optional(t.Number({ description: 'Minimum price of the item.' })),
              listBrand1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Brand first list for the promotion **Buy Together.',
                }),
              ),
              listCategory1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Category first list for the promotion **Buy Together**.',
                }),
              ),
              listSku1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'SKU first list for the promotion **Buy Together**.',
                }),
              ),
              listSku2BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'SKU second list for the promotion **Buy Together**.',
                }),
              ),
              marketingTags: t.Optional(
                t.Array(t.String({ description: 'Campaign audience marketing tags.' }), {
                  description: "Array with all the campaign audience's marketing tags.",
                }),
              ),
              marketingTagsAreNotInclusive: t.Optional(
                t.Boolean({ description: 'Defines if marketing tags are not inclusive.' }),
              ),
              maxInstallment: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Maximum value for installment.',
                }),
              ),
              maxUsage: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Defines how many times the campaign audience can be used.',
                }),
              ),
              maxUsagePerClient: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              merchants: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              minInstallment: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Minimum value for installment.',
                }),
              ),
              minimumQuantityBuyTogether: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Minimum quantity for **Buy Together** promotion.',
                }),
              ),
              multipleUsePerClient: t.Optional(
                t.Boolean({
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              name: t.Optional(t.String({ description: 'Target audience name.' })),
              origin: t.Optional(
                t.String({
                  description:
                    'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                }),
              ),
              paymentsMethods: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Payment Method ID.' })),
                      name: t.Optional(t.String({ description: 'Payment Method Name.' })),
                    },
                    { description: 'Object with information of the Payment Method.' },
                  ),
                  { description: 'Array composed by all the Payments Methods.' },
                ),
              ),
              paymentsRules: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              percentualDiscountValueList: t.Optional(
                t.Array(t.Number({ description: 'Percentual discount value.' }), {
                  description: 'Percentual discount value list.',
                }),
              ),
              products: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Product ID.' })),
                      name: t.Optional(t.String({ description: 'Product Name.' })),
                    },
                    { description: 'Object with information of the product.' },
                  ),
                  {
                    description:
                      'Object composed by the products that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              productsAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                }),
              ),
              productsSpecifications: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              quantityToAffectBuyTogether: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Quantity to affect **Buy Together** promotion.',
                }),
              ),
              restrictionsBins: t.Optional(
                t.Array(t.String({ description: "Card's BIN." }), {
                  description: "The discount will be granted if the card's BIN is given.",
                }),
              ),
              shouldDistributeDiscountAmongMatchedItems: t.Optional(
                t.Boolean({ description: 'Should distribute discount among matched items.' }),
              ),
              skus: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'SKU ID.' })),
                      name: t.Optional(t.String({ description: 'SKU Name.' })),
                    },
                    { description: 'Object with information of the SKU.' },
                  ),
                  {
                    description:
                      'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              skusAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                }),
              ),
              slasIds: t.Optional(
                t.Array(t.String({ description: 'Shipping method.' }), {
                  description:
                    'The discount will be granted if the shipping method is the same as the one given.',
                }),
              ),
              stores: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              storesAreInclusive: t.Optional(t.Boolean({ deprecated: true })),
              totalValueCeling: t.Optional(
                t.Number({ description: 'Maximum chart value to active the campaign audience.' }),
              ),
              totalValueFloor: t.Optional(
                t.Number({ description: 'Minimum chart value to active the campaign audience.' }),
              ),
              totalValueIncludeAllItems: t.Optional(t.Boolean({ deprecated: true })),
              totalValueMode: t.Optional(
                t.String({ description: 'Total chart value to active the campaign audience.' }),
              ),
              totalValuePurchase: t.Optional(
                t.Number({
                  description:
                    'Total value a client must have in past orders to active the campaign audience.',
                }),
              ),
              useNewProgressiveAlgorithm: t.Optional(
                t.Boolean({ description: 'Use new progressive algorithm.' }),
              ),
              zipCodeRanges: t.Optional(
                t.Array(
                  t.Object(
                    {
                      inclusive: t.Optional(
                        t.Boolean({
                          description: 'Defines if the zip code applies the campaign audience.',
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
    },
    { title: '' },
  ),
  GetcampaignconfigurationParams: t.Object({
    campaignId: t.String({ example: 'dd270d06-1ed1-47fc-b04e-a2431121b5a4' }),
  }),
  GetcampaignconfigurationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetcampaignconfigurationResponse200: t.Object(
    {
      beginDateUtc: t.Optional(
        t.String({ description: 'Start date of the campaign audience in UTC format.' }),
      ),
      endDateUtc: t.Optional(
        t.String({ description: 'End date of the campaign audience in UTC format.' }),
      ),
      id: t.Optional(t.String({ description: 'Campaign audience ID.' })),
      isActive: t.Optional(
        t.Boolean({
          description: 'Defines if the campaign audience is active (`true`) or not (`false`).',
        }),
      ),
      isAndOperator: t.Optional(
        t.Boolean({
          description:
            'When `true`, determines that all the `targetConfigurations` need to be valid for the campaign audience to be active. When `false`, determines that if at least one of the `targetConfigurations` is valid, the campaign audience will be active.',
        }),
      ),
      isArchived: t.Optional(
        t.Boolean({
          description: 'Defines if the campaign audience is archived (`true`) or not (`false`).',
        }),
      ),
      lastModified: t.Optional(
        t.Object(
          {
            dateUtc: t.Optional(
              t.String({ description: 'Date of the most recent update in UTC format.' }),
            ),
            user: t.Optional(
              t.String({
                description:
                  'Email of the user who updated the campaign audience for the latest time.',
              }),
            ),
          },
          {
            description:
              'Object with information about the most recent update of the campaign audience.',
          },
        ),
      ),
      name: t.Optional(t.String({ description: 'Campaign audience name.' })),
      targetConfigurations: t.Optional(
        t.Array(
          t.Object(
            {
              affiliates: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Affiliate ID.' })),
                      name: t.Optional(t.String({ description: 'Affiliate Name.' })),
                    },
                    { description: 'Object with information of the affiliate.' },
                  ),
                  {
                    description:
                      'Marketplace order identifier. The discount will apply to selected affiliates.',
                  },
                ),
              ),
              areSalesChannelIdsExclusive: t.Optional(
                t.Boolean({ description: 'Defines if the trade policy IDs are exclusive.' }),
              ),
              brands: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Brand ID.' })),
                      name: t.Optional(t.String({ description: 'Brand Name.' })),
                    },
                    { description: 'Object with information of the brand.' },
                  ),
                  {
                    description:
                      'Object composed by the brands that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              brandsAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any brand present on the `brands` field. If set to `false`, brands present on that field will make this campaign audience not to be applied.',
                }),
              ),
              campaigns: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Campaign Audiences that activate this promotion.',
                }),
              ),
              cardIssuers: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              categories: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Category ID.' })),
                      name: t.Optional(t.String({ description: 'Category Name.' })),
                    },
                    { description: 'Object with information of the category.' },
                  ),
                  {
                    description:
                      'Object composed by the categories that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              categoriesAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any category present on the `categories` field. If set to `false`, categories present on that field will make this campaign audience not to be applied.',
                }),
              ),
              clusterExpressions: t.Optional(
                t.Array(t.String({ description: 'Cluster expression.' }), {
                  description: 'An expression to use with clusters.',
                }),
              ),
              collections: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Collection ID.' })),
                      name: t.Optional(t.String({ description: 'Collection Name.' })),
                    },
                    { description: 'Object with information of the collection.' },
                  ),
                  {
                    description:
                      'Object composed by the collections that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              collections1BuyTogether: t.Optional(
                t.Array(t.String({ description: 'Collection ID.' }), {
                  description:
                    'Collections that will generate the promotion, type **Buy Together**, **More for less**, **Progressive Discount**, **Buy One Get One**.',
                }),
              ),
              collections2BuyTogether: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              collectionsIsInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any collection present on the `collections` field. If set to `false`, collections present on that field will make this campaign audience not to be applied.',
                }),
              ),
              compareListPriceAndPrice: t.Optional(
                t.Boolean({ description: 'If the **List Price** and **Price** are the same.' }),
              ),
              coupon: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              daysAgoOfPurchases: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of days that are considered to add the purchase history.',
                }),
              ),
              enableBuyTogetherPerSku: t.Optional(
                t.Boolean({ description: 'Enable **Buy Together** per SKU.' }),
              ),
              featured: t.Optional(
                t.Boolean({
                  description:
                    'Defines if the target audience is featured (`true`) or not (`false`).',
                }),
              ),
              firstBuyIsProfileOptimistic: t.Optional(
                t.Boolean({ description: 'Applies the discount even if the user is not logged.' }),
              ),
              giftListTypes: t.Optional(
                t.Array(t.String({ description: 'Gift List Type.' }), {
                  description: 'Gifts List Type.',
                }),
              ),
              id: t.Optional(t.String({ description: 'Target audience ID.' })),
              idSellerIsInclusive: t.Optional(
                t.Boolean({
                  description:
                    'Defines if at least one of the sellers must be valid to active the campaign audience.',
                }),
              ),
              idsSalesChannel: t.Optional(
                t.Array(t.String({ description: 'Trade policy ID.' }), {
                  description:
                    'Array with all the trade policies that activate the campaign audience.',
                }),
              ),
              installment: t.Optional(t.Integer({ maximum: 9007199254740991, deprecated: true })),
              isDifferentListPriceAndPrice: t.Optional(
                t.Boolean({
                  description:
                    'Applies the campaign audience only if the list price and price is different.',
                }),
              ),
              isFirstBuy: t.Optional(
                t.Boolean({ description: "Applies the discount only if it's a first buy." }),
              ),
              isMinMaxInstallments: t.Optional(
                t.Boolean({
                  description:
                    'Set if the campaign audience will be applied considering a minimum and maximum values for installments.',
                }),
              ),
              isSlaSelected: t.Optional(
                t.Boolean({
                  description:
                    'Applies selected discount only when one of the defined shipping method is selected by the customer.',
                }),
              ),
              itemMaxPrice: t.Optional(t.Number({ description: 'Maximum price of the item.' })),
              itemMinPrice: t.Optional(t.Number({ description: 'Minimum price of the item.' })),
              listBrand1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Brand first list for the promotion **Buy Together.',
                }),
              ),
              listCategory1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'Category first list for the promotion **Buy Together**.',
                }),
              ),
              listSku1BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'SKU first list for the promotion **Buy Together**.',
                }),
              ),
              listSku2BuyTogether: t.Optional(
                t.Array(t.Unknown(), {
                  description: 'SKU second list for the promotion **Buy Together**.',
                }),
              ),
              marketingTags: t.Optional(
                t.Array(t.String({ description: 'Campaign audience marketing tags.' }), {
                  description: "Array with all the campaign audience's marketing tags.",
                }),
              ),
              marketingTagsAreNotInclusive: t.Optional(
                t.Boolean({ description: 'Defines if marketing tags are not inclusive.' }),
              ),
              maxInstallment: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Maximum value for installment.',
                }),
              ),
              maxUsage: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Defines how many times the campaign audience can be used.',
                }),
              ),
              maxUsagePerClient: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              merchants: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              minInstallment: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Minimum value for installment.',
                }),
              ),
              minimumQuantityBuyTogether: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Minimum quantity for **Buy Together** promotion.',
                }),
              ),
              multipleUsePerClient: t.Optional(
                t.Boolean({
                  description:
                    'Defines if the campaign audience can be used multiple times per client.',
                }),
              ),
              name: t.Optional(t.String({ description: 'Target audience name.' })),
              origin: t.Optional(
                t.String({
                  description:
                    'Shows the campaign audience origin, `Marketplace` or `Fulfillment`.  Read [Difference between orders with marketplace and fulfillment sources](https://help.vtex.com/en/tutorial/what-are-orders-with-marketplace-source-and-orders-with-fulfillment-source--6eVYrmUAwMOeKICU2KuG06) for more information.',
                }),
              ),
              paymentsMethods: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Payment Method ID.' })),
                      name: t.Optional(t.String({ description: 'Payment Method Name.' })),
                    },
                    { description: 'Object with information of the Payment Method.' },
                  ),
                  { description: 'Array composed by all the Payments Methods.' },
                ),
              ),
              paymentsRules: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              percentualDiscountValueList: t.Optional(
                t.Array(t.Number({ description: 'Percentual discount value.' }), {
                  description: 'Percentual discount value list.',
                }),
              ),
              products: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'Product ID.' })),
                      name: t.Optional(t.String({ description: 'Product Name.' })),
                    },
                    { description: 'Object with information of the product.' },
                  ),
                  {
                    description:
                      'Object composed by the products that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              productsAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any product present on the `products` field. If set to `false`, products present on that field will make this campaign audience not to be applied.',
                }),
              ),
              productsSpecifications: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              quantityToAffectBuyTogether: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Quantity to affect **Buy Together** promotion.',
                }),
              ),
              restrictionsBins: t.Optional(
                t.Array(t.String({ description: "Card's BIN." }), {
                  description: "The discount will be granted if the card's BIN is given.",
                }),
              ),
              shouldDistributeDiscountAmongMatchedItems: t.Optional(
                t.Boolean({ description: 'Should distribute discount among matched items.' }),
              ),
              skus: t.Optional(
                t.Array(
                  t.Object(
                    {
                      id: t.Optional(t.String({ description: 'SKU ID.' })),
                      name: t.Optional(t.String({ description: 'SKU Name.' })),
                    },
                    { description: 'Object with information of the SKU.' },
                  ),
                  {
                    description:
                      'Object composed by the SKUs that will activate or deactivate the campaign audience.',
                  },
                ),
              ),
              skusAreInclusive: t.Optional(
                t.Boolean({
                  description:
                    'If set to `true`, this campaign audience will be applied to any SKU present on the `skus` field. If set to `false`, SKUs present on that field will make this campaign audience not to be applied.',
                }),
              ),
              slasIds: t.Optional(
                t.Array(t.String({ description: 'Shipping method.' }), {
                  description:
                    'The discount will be granted if the shipping method is the same as the one given.',
                }),
              ),
              stores: t.Optional(t.Array(t.Unknown(), { deprecated: true })),
              storesAreInclusive: t.Optional(t.Boolean({ deprecated: true })),
              totalValueCeling: t.Optional(
                t.Number({ description: 'Maximum chart value to active the campaign audience.' }),
              ),
              totalValueFloor: t.Optional(
                t.Number({ description: 'Minimum chart value to active the campaign audience.' }),
              ),
              totalValueIncludeAllItems: t.Optional(t.Boolean({ deprecated: true })),
              totalValueMode: t.Optional(
                t.String({ description: 'Total chart value to active the campaign audience.' }),
              ),
              totalValuePurchase: t.Optional(
                t.Number({
                  description:
                    'Total value a client must have in past orders to active the campaign audience.',
                }),
              ),
              useNewProgressiveAlgorithm: t.Optional(
                t.Boolean({ description: 'Use new progressive algorithm.' }),
              ),
              zipCodeRanges: t.Optional(
                t.Array(
                  t.Object(
                    {
                      inclusive: t.Optional(
                        t.Boolean({
                          description: 'Defines if the zip code applies the campaign audience.',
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
    },
    { title: '' },
  ),
  GetallHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetallResponse200: t.Array(
    t.Object(
      {
        couponCode: t.Optional(t.String({ description: 'Coupon code.' })),
        expirationIntervalPerUse: t.Optional(
          t.String({ description: 'Coupon expiration interval per use.' }),
        ),
        isArchived: t.Optional(
          t.Boolean({
            description: 'Defines if the coupon is archived (`true`) or not (`false`).',
          }),
        ),
        lastModifiedUtc: t.Optional(
          t.String({
            description: 'Date and time of the last update of the coupon in UTC format.',
          }),
        ),
        maxItemsPerClient: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Maximum items per client that the coupon can be applied.',
          }),
        ),
        utmCampaign: t.Optional(t.String({ description: 'UTM campaign code.' })),
        utmSource: t.Optional(t.String({ description: 'UTM source code.' })),
      },
      { title: '', description: 'Object with information about the coupon.' },
    ),
    { title: '' },
  ),
  UpdateHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateBody: t.Object(
    {
      couponCode: t.String({ example: 'test', description: 'Coupon code.' }),
      expirationIntervalPerUse: t.String({
        example: '00:00:00',
        description: 'Coupon expiration interval per use.',
      }),
      isArchived: t.Boolean({
        example: false,
        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
      }),
      maxItemsPerClient: t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Maximum items per client that the coupon can be applied.',
      }),
      utmCampaign: t.String({ example: 'coupon3', description: 'UTM campaign code.' }),
      utmSource: t.String({ example: 'coupon3', description: 'UTM source code.' }),
    },
    { title: '' },
  ),
  UpdateResponse200: t.Object(
    {
      couponCode: t.Optional(t.String({ description: 'Coupon code.' })),
      expirationIntervalPerUse: t.Optional(
        t.String({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: t.Optional(
        t.Boolean({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' }),
      ),
      lastModifiedUtc: t.Optional(
        t.String({ description: 'Date and time of the last update of the coupon in UTC format.' }),
      ),
      maxItemsPerClient: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: t.Optional(t.String({ description: 'UTM campaign code.' })),
      utmSource: t.Optional(t.String({ description: 'UTM source code.' })),
    },
    { title: '' },
  ),
  postApiRnbPvtCouponHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiRnbPvtCouponBody: t.Object(
    {
      couponCode: t.String({ example: 'summersale10', description: 'Coupon code.' }),
      expirationIntervalPerUse: t.String({
        example: '00:00:00',
        description: 'Coupon expiration interval per use.',
      }),
      maxItemsPerClient: t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Maximum items per client that the coupon can be applied.',
      }),
      utmCampaign: t.Optional(t.String({ example: 'summer', description: 'UTM campaign code.' })),
      utmSource: t.String({ example: 'email', description: 'UTM source code.' }),
    },
    { title: '' },
  ),
  postApiRnbPvtCouponResponse201: t.Object(
    {
      couponCode: t.Optional(t.String({ description: 'Coupon code.' })),
      expirationIntervalPerUse: t.Optional(
        t.String({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: t.Optional(
        t.Boolean({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' }),
      ),
      lastModifiedUtc: t.Optional(
        t.String({ description: 'Date and time of the last update of the coupon in UTC format.' }),
      ),
      maxItemsPerClient: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: t.Optional(t.String({ description: 'UTM campaign code.' })),
      utmSource: t.Optional(t.String({ description: 'UTM source code.' })),
    },
    { title: '' },
  ),
  GetusageParams: t.Object({ couponCode: t.String({ example: 'test' }) }),
  GetusageHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetusageResponse200: t.Object(
    {
      couponCode: t.Optional(t.String({ description: 'Coupon code.' })),
      hostName: t.Optional(t.String({ description: 'Name of the store.' })),
      profileUsages: t.Optional(
        t.Object(
          {
            profileId: t.Optional(
              t.Object(
                {
                  orderUsage: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          orderId: t.Optional(t.String({ description: 'Order ID.' })),
                          usageDateUtc: t.Optional(
                            t.String({
                              description:
                                'Date and time when the coupon was used in the order in UTC format.',
                            }),
                          ),
                        },
                        {
                          description:
                            'Object with information about the order that the coupon was used.',
                        },
                      ),
                      { description: 'Array with all the orders that the coupon was used.' },
                    ),
                  ),
                },
                { description: 'Profile ID.' },
              ),
            ),
          },
          { description: 'Object with information where and when the coupon was used.' },
        ),
      ),
    },
    { title: '' },
  ),
  GetbycouponcodeParams: t.Object({ couponCode: t.String({ example: 'promo10' }) }),
  GetbycouponcodeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetbycouponcodeResponse200: t.Object(
    {
      couponCode: t.Optional(t.String({ description: 'Coupon code.' })),
      expirationIntervalPerUse: t.Optional(
        t.String({ description: 'Coupon expiration interval per use.' }),
      ),
      isArchived: t.Optional(
        t.Boolean({ description: 'Defines if the coupon is archived (`true`) or not (`false`).' }),
      ),
      lastModifiedUtc: t.Optional(
        t.String({ description: 'Date and time of the last update of the coupon in UTC format.' }),
      ),
      maxItemsPerClient: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum items per client that the coupon can be applied.',
        }),
      ),
      utmCampaign: t.Optional(t.String({ description: 'UTM campaign code.' })),
      utmSource: t.Optional(t.String({ description: 'UTM source code.' })),
    },
    { title: '' },
  ),
  MassiveGenerationQuery: t.Object({
    quantity: t.Integer({ maximum: 9007199254740991, example: 10 }),
  }),
  MassiveGenerationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  MassiveGenerationBody: t.Object(
    {
      couponCode: t.String({ example: 'ctest', description: 'Coupon code.' }),
      expirationIntervalPerUse: t.String({
        example: '00:00:00',
        description: 'Coupon expiration interval per use.',
      }),
      maxItemsPerClient: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Defines if the coupon is archived (`true`) or not (`false`).',
      }),
      utmCampaign: t.String({ example: 'cupom3', description: 'UTM campaign code.' }),
      utmSource: t.String({ example: 'cupom3', description: 'UTM source code.' }),
    },
    { title: '' },
  ),
  MassiveGenerationResponse200: t.Array(
    t.String({ title: 'couponCode', description: 'Coupon code.' }),
    { title: '', description: 'Array with the generated coupon codes.' },
  ),
  postApiRnbPvtImportCalculatorConfigurationHeaders: t.Object({
    'content-type': t.String({ example: 'text/csv' }),
    accept: t.String({ default: 'application/json' }),
    'x-vtex-calculator-name': t.String({ example: 'Test' }),
    'x-vtex-cumulative': t.Optional(t.Boolean({ example: false })),
    'x-vtex-cluster-operator': t.Optional(t.String({ example: 'any' })),
    'x-vtex-cluster-expression': t.Optional(t.String({ example: 'cluster_name=true' })),
    'x-vtex-start-date': t.String({ example: '2020-08-18T16:00:00+3:00' }),
    'x-vtex-end-date': t.String({ example: '2020-08-18T16:30:00+3:00' }),
    'x-vtex-accumulate-with-manual-prices': t.Boolean({ example: false }),
  }),
  putApiRnbPvtImportCalculatorConfigurationByPromotionIdParams: t.Object({
    promotionId: t.String({ example: 'dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9' }),
  }),
  putApiRnbPvtImportCalculatorConfigurationByPromotionIdHeaders: t.Object({
    'content-type': t.String({ example: 'text/csv' }),
    accept: t.String({ default: 'application/json' }),
    'x-vtex-calculator-name': t.String({ example: 'Test' }),
    'x-vtex-cumulative': t.Optional(t.Boolean({ example: false })),
    'x-vtex-cluster-operator': t.Optional(t.String({ example: 'any' })),
    'x-vtex-cluster-expression': t.Optional(t.String({ example: 'cluster_name=true' })),
    'x-vtex-start-date': t.String({ example: '2020-08-18T16:00:00+3:00' }),
    'x-vtex-end-date': t.String({ example: '2020-08-18T16:30:00+3:00' }),
    'x-vtex-accumulate-with-manual-prices': t.Boolean({ example: false }),
  }),
  postApiRnbPvtMultipleCouponsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  postApiRnbPvtMultipleCouponsBody: t.Array(
    t.Object({
      couponConfiguration: t.Object(
        {
          couponCode: t.String({
            example: 'test',
            title: 'couponCode',
            description: 'Coupon code.',
          }),
          expirationIntervalPerUse: t.String({
            example: '00:00:00',
            title: 'expirationIntervalPerUse',
            description: 'Coupon expiration interval per use.',
          }),
          isArchived: t.Optional(
            t.Boolean({
              example: false,
              title: 'isArchived',
              description: 'Defines if the coupon is archived (`true`) or not (`false`).',
            }),
          ),
          maxItemsPerClient: t.Integer({
            maximum: 9007199254740991,
            example: 10,
            title: 'maxItemsPerClient',
            description: 'Maximum items per client that the coupon can be applied.',
          }),
          utmCampaign: t.String({
            example: '',
            title: 'utmCampaign',
            description: 'utmCampaign code.',
          }),
          utmSource: t.String({
            example: 'coupon3',
            title: 'utmSource',
            description: 'utmSource code.',
          }),
        },
        {
          example: {
            couponCode: 'test',
            expirationIntervalPerUse: '00:00:00',
            maxItemsPerClient: 10,
            utmCampaign: '',
            utmSource: 'coupon3',
          },
          title: 'couponConfiguration',
          description: 'Object that contains all coupon configuration.',
        },
      ),
      quantity: t.Integer({
        maximum: 9007199254740991,
        example: 1,
        title: 'quantity',
        description:
          'Quantity of coupons created. The value must be a minimum of `1` and at maximum `1000`. If the amount is `1`, the coupon code will be the value of the `couponCode` parameter. If the value is greater than `1`, the coupon code will receive a random suffix.',
      }),
    }),
    { title: '' },
  ),
  postApiRnbPvtMultipleCouponsResponse200: t.Array(
    t.String({ example: 'promobf', title: 'items', description: 'Coupon code.' }),
    { description: 'Array with the coupon codes that were created.' },
  ),
  GetAllTaxesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetAllTaxesResponse200: t.Object(
    {
      archivedItems: t.Optional(
        t.Array(t.String({ description: 'Archived item.' }), { description: 'Archived items.' }),
      ),
      disabledItems: t.Optional(
        t.Array(t.String({ description: 'Disabled item.' }), { description: 'Disabled items.' }),
      ),
      items: t.Optional(GetTaxesSchema),
      limitConfiguration: t.Optional(
        t.Object(
          {
            activesCount: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Actives count.' }),
            ),
            limit: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Limit.' })),
          },
          { description: 'Limit configuration.' },
        ),
      ),
    },
    { title: '' },
  ),
  UnarchivePromotionParams: t.Object({
    idCalculatorConfiguration: t.String({ example: 'd8a1cd2e-b667-4054-b3ae-b79124c7218e' }),
  }),
  UnarchivePromotionHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UnarchivebycouponcodeParams: t.Object({ couponCode: t.String({ example: 'test' }) }),
  UnarchivebycouponcodeHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UnarchivebycouponcodeResponse200: t.String({ title: 'couponCode', description: 'Coupon code.' }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
