import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { UsagenotificationRequestSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/rnb/pub/notifications',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(UsagenotificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rnb/pvt/archive/benefits/calculatorConfiguration',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCalculatorConfiguration: Schema.String.annotate({
            jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
          }),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['promo10'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCalculatorConfiguration: Schema.String.annotate({
            jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
          }),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.String.annotate({
            jsonSchemaExamples: ['dd270d06-1ed1-47fc-b04e-a2431121b5a4'],
          }),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['promo10'] }) }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          promotionId: Schema.String.annotate({
            jsonSchemaExamples: ['dc6b6f59-ec2b-4a13-8490-0d1e0c53ddf9'],
          }),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCalculatorConfiguration: Schema.String.annotate({
            jsonSchemaExamples: ['d8a1cd2e-b667-4054-b3ae-b79124c7218e'],
          }),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ couponCode: Schema.String.annotate({ jsonSchemaExamples: ['test'] }) }),
      ),
    ),
    sValidator(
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
