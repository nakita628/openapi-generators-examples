import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FixedPriceSchema,
  GetcomputedpriceSchema,
  GetpriceSchema,
  PricingConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const pricingRouter = t.router({
  getPricingConfig: t.procedure.output(PricingConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPricingMigration: t.procedure
    .output(
      type({
        'hasMigrated?': type('boolean').describe(
          'Defines if the account has migrated to Pricing V2.',
        ),
        'isActive?': type('boolean').describe('Defines if the account is active.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalog: t.procedure
    .output(
      type(
        type({
          'percentualModifier?': type('number.integer').describe('Percentual modifier.'),
          'rules?': type(
            type({
              'context?': type({
                'brands?': type({ '[string]': type('string').describe('Brand ID.') }).describe(
                  'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                ),
                'categories?': type({
                  '[string]': type('string').describe('Category ID.'),
                }).describe(
                  'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                ),
                'dateRange?': type(
                  type({
                    'from?': type('string').describe(
                      'Date when rule will be activated. Date format: `RFC3339`.',
                    ),
                    'to?': type('string').describe(
                      'Date when the rule will be deactivated. Date format: `RFC3339`.',
                    ),
                  }),
                )
                  .or('null')
                  .describe('The rule will be active during this time range.'),
                'internalCategories?': type(type({})).or('null').describe('Internal Categories.'),
                'markupRange?': type(
                  type({
                    'from?': type('number.integer').describe(
                      'Item markup should be greater than or equal to this value.',
                    ),
                    'to?': type('number.integer').describe(
                      'Item markup should be less than or equal to this value.',
                    ),
                  }),
                )
                  .or('null')
                  .describe(
                    "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                  ),
                'stockStatuses?': type(type({})).or('null').describe('Stock statuses.'),
              }).describe(
                'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
              ),
              'id?': type('number').describe('Rule ID.'),
            }).describe('Object containing a price table rule.'),
          )
            .array()
            .describe('Array of rules for the price table.'),
          'tradePolicyId?': type('string').describe('Trade Policy ID (Price Table ID).'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPipelineCatalogPriceTableId: t.procedure
    .input(type({ priceTableId: 'string' }))
    .output(
      type({
        'percentualModifier?': type('number.integer').describe('Percentual modifier.'),
        'rules?': type(
          type({
            'context?': type({
              'brands?': type({ '[string]': type('string').describe('Brand ID.') }).describe(
                'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
              ),
              'categories?': type({ '[string]': type('string').describe('Category ID.') }).describe(
                'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
              ),
              'dateRange?': type(
                type({
                  'from?': type('string').describe(
                    'Date when rule will be activated. Date format: `RFC3339`.',
                  ),
                  'to?': type('string').describe(
                    'Date when the rule will be deactivated. Date format: `RFC3339`.',
                  ),
                }),
              )
                .or('null')
                .describe('The rule will be active during this time range.'),
              'internalCategories?': type(type({})).or('null').describe('Internal Categories.'),
              'markupRange?': type(
                type({
                  'from?': type('number.integer').describe(
                    'Item markup should be greater than or equal to this value.',
                  ),
                  'to?': type('number.integer').describe(
                    'Item markup should be less than or equal to this value.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                ),
              'stockStatuses?': type(type({})).or('null').describe('Stock statuses.'),
            }).describe(
              'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
            ),
            'id?': type('number').describe('Rule ID.'),
          }).describe('Object containing a price table rule.'),
        )
          .array()
          .describe('Array of rules for the price table.'),
        'tradePolicyId?': type('string').describe('Trade Policy ID (Price Table ID).'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPipelineCatalogPriceTableId: t.procedure
    .input(
      type({
        priceTableId: 'string',
        rules: type(
          type({
            context: type({
              brands: type({ '[string]': type('string').describe('Brand ID.') }).describe(
                'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
              ),
              categories: type({ '[string]': type('string').describe('Category ID.') }).describe(
                'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
              ),
              dateRange: type({
                from: type('string').describe(
                  'Date when rule will be activated. Date format: `RFC3339`.',
                ),
                to: type('string').describe(
                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                ),
              }).describe('The rule will be active during this time range.'),
              'internalCategories?': type(type({})).or('null').describe('Internal Categories.'),
              markupRange: type(
                type({
                  from: type('number.integer').describe(
                    'Item markup should be greater than or equal to this value.',
                  ),
                  to: type('number.integer').describe(
                    'Item markup should be less than or equal to this value.',
                  ),
                }),
              )
                .or('null')
                .describe(
                  "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                ),
              'stockStatuses?': type(type({})).or('null').describe('Stock statuses.'),
            }).describe(
              'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
            ),
            id: type('number.integer').describe('Rule ID.'),
            percentualModifier: type('number').describe('Percentual modifier.'),
          }).describe('Object containing a price table rule.'),
        )
          .array()
          .describe('Array of rules for the price table.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(GetpriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPricingPricesItemId: t.procedure
    .input(
      type({
        itemId: 'number.integer',
        basePrice: type('number').describe(
          'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
        ),
        'costPrice?': type('number').describe(
          'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
        ),
        'fixedPrices?': type(
          type({
            'dateRange?': type({
              from: type('string').describe('Start date of the price.'),
              to: type('string').describe('End date of the price.'),
            }).describe('Period of time when the fixed price will be applied to the SKU.'),
            'listPrice?': type('number').describe('SKU List Fixed Price.'),
            minQuantity: type('number.integer').describe(
              'Minimum quantity of the SKU for the fixed price to be applied.',
            ),
            tradePolicyId: type('string').describe(
              'Trade policy name or ID that will have the fixed price configured.',
            ),
            value: type('number').describe('Fixed price value.'),
          }).describe("Array with general information about the SKU's fixed prices."),
        ).array(),
        listPrice: type('number').describe("SKU's suggested selling price."),
        markup: type('number.integer').describe(
          'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemId: t.procedure.input(type({ itemId: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPricingPricesItemIdComputedPriceTableId: t.procedure
    .input(
      type({
        categoryIds: 'number.integer',
        brandId: 'number.integer',
        quantity: 'number.integer',
        itemId: 'number.integer',
        priceTableId: 'string',
      }),
    )
    .output(GetcomputedpriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixed: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(type(FixedPriceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(type({ itemId: 'number.integer', priceTableId: 'string' }))
    .output(type(FixedPriceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPricesItemIdFixedPriceTableId: t.procedure
    .input(
      type({
        itemId: 'number.integer',
        priceTableId: 'string',
        body: type(
          type({
            'dateRange?': type({
              from: type('string').describe('Start date of the price.'),
              to: type('string').describe('End date of the price.'),
            }).describe('Period of time when the fixed price will be applied to the SKU.'),
            'listPrice?': type('number').describe('SKU List Fixed Price.'),
            minQuantity: type('number.integer').describe(
              'The minimum SKU quantity for the fixed price to be applied.',
            ),
            value: type('number').describe('Fixed price value.'),
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePricingPricesItemIdFixedPriceTableId: t.procedure
    .input(type({ itemId: 'number.integer', priceTableId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricingTables: t.procedure
    .output(
      type(type('string').describe('Price table name.')).array().describe('Array of price tables.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
