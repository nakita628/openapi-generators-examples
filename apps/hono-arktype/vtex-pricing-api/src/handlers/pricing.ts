import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/migration',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator('param', type({ priceTableId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator('param', type({ priceTableId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/computed/:priceTableId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        priceTableId: 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        categoryIds: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        brandId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        quantity: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        priceTableId: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        priceTableId: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    sValidator(
      'json',
      type(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      type({
        itemId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        priceTableId: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/tables',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
