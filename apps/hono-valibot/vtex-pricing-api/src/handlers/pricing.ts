import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/migration',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator(
      'param',
      v.object({ priceTableId: v.pipe(v.string(), v.metadata({ examples: ['b2c'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator('param', v.object({ priceTableId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          rules: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  context: v.pipe(
                    v.object({
                      brands: v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.string(),
                            v.description('Brand ID.'),
                            v.metadata({ examples: ['421'] }),
                          ),
                        ),
                        v.description(
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                        ),
                      ),
                      categories: v.pipe(
                        v.record(
                          v.string(),
                          v.pipe(
                            v.string(),
                            v.description('Category ID.'),
                            v.metadata({ examples: ['209'] }),
                          ),
                        ),
                        v.description(
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                        ),
                      ),
                      dateRange: v.pipe(
                        v.object({
                          from: v.pipe(
                            v.string(),
                            v.description(
                              'Date when rule will be activated. Date format: `RFC3339`.',
                            ),
                            v.metadata({ examples: ['2019-10-23T19:00:00.000Z'] }),
                          ),
                          to: v.pipe(
                            v.string(),
                            v.description(
                              'Date when the rule will be deactivated. Date format: `RFC3339`.',
                            ),
                            v.metadata({ examples: ['2019-10-26T00:00:00.000Z'] }),
                          ),
                        }),
                        v.description('The rule will be active during this time range.'),
                      ),
                      internalCategories: v.optional(
                        v.pipe(
                          v.nullable(v.object({})),
                          v.description('Internal Categories.'),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      markupRange: v.pipe(
                        v.nullable(
                          v.object({
                            from: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Item markup should be greater than or equal to this value.',
                              ),
                              v.metadata({ examples: [0] }),
                            ),
                            to: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Item markup should be less than or equal to this value.',
                              ),
                              v.metadata({ examples: [200] }),
                            ),
                          }),
                        ),
                        v.description(
                          "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                        ),
                        v.metadata({ examples: [null] }),
                      ),
                      stockStatuses: v.optional(
                        v.pipe(
                          v.nullable(v.object({})),
                          v.description('Stock statuses.'),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                    }),
                    v.description(
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                    ),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Rule ID.'),
                    v.metadata({ examples: [0] }),
                  ),
                  percentualModifier: v.pipe(
                    v.number(),
                    v.description('Percentual modifier.'),
                    v.metadata({ examples: [0] }),
                  ),
                }),
                v.description('Object containing a price table rule.'),
              ),
            ),
            v.description('Array of rules for the price table.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              rules: [
                {
                  context: {
                    brands: { 'Brand ID': '2000002', 'Brand Name': 'Whiskas' },
                    categories: { 'Category ID': '1', 'Category Name': 'Alimentação' },
                    dateRange: { from: '2022-01-23T19:00:00.000Z', to: '2023-10-26T00:00:00.000Z' },
                    markupRange: { from: 0, to: 200 },
                  },
                  id: 1,
                  percentualModifier: 0,
                },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        basePrice: v.pipe(
          v.optional(v.number(), 100),
          v.description(
            'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          ),
        ),
        costPrice: v.pipe(
          v.optional(v.number(), 35),
          v.description(
            'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          ),
        ),
        fixedPrices: v.optional(
          v.array(
            v.pipe(
              v.object({
                dateRange: v.optional(
                  v.pipe(
                    v.object({
                      from: v.pipe(
                        v.string(),
                        v.description('Start date of the price.'),
                        v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                      ),
                      to: v.pipe(
                        v.string(),
                        v.description('End date of the price.'),
                        v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                      ),
                    }),
                    v.description(
                      'Period of time when the fixed price will be applied to the SKU.',
                    ),
                  ),
                ),
                listPrice: v.optional(
                  v.pipe(
                    v.number(),
                    v.description('SKU List Fixed Price.'),
                    v.metadata({ examples: [50.5] }),
                  ),
                ),
                minQuantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Minimum quantity of the SKU for the fixed price to be applied.'),
                  v.metadata({ examples: [2] }),
                ),
                tradePolicyId: v.pipe(
                  v.string(),
                  v.description(
                    'Trade policy name or ID that will have the fixed price configured.',
                  ),
                  v.metadata({ examples: ['1'] }),
                ),
                value: v.pipe(
                  v.number(),
                  v.description('Fixed price value.'),
                  v.metadata({ examples: [50.5] }),
                ),
              }),
              v.description("Array with general information about the SKU's fixed prices."),
            ),
          ),
        ),
        listPrice: v.pipe(
          v.optional(v.number(), 50),
          v.description("SKU's suggested selling price."),
        ),
        markup: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 30),
          v.description(
            'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/computed/:priceTableId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        categoryIds: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        brandId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [3] }),
        ),
        quantity: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['priceTableA'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.array(
        v.object({
          dateRange: v.optional(
            v.pipe(
              v.object({
                from: v.pipe(
                  v.string(),
                  v.description('Start date of the price.'),
                  v.metadata({ examples: ['2021-12-30T22:00:00-03:00'] }),
                ),
                to: v.pipe(
                  v.string(),
                  v.description('End date of the price.'),
                  v.metadata({ examples: ['2021-12-30T22:00:00-04:00'] }),
                ),
              }),
              v.description('Period of time when the fixed price will be applied to the SKU.'),
            ),
          ),
          listPrice: v.optional(
            v.pipe(
              v.number(),
              v.description('SKU List Fixed Price.'),
              v.metadata({ examples: [50.5] }),
            ),
          ),
          minQuantity: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The minimum SKU quantity for the fixed price to be applied.'),
            v.metadata({ examples: [2] }),
          ),
          value: v.pipe(
            v.number(),
            v.description('Fixed price value.'),
            v.metadata({ examples: [50.5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      v.object({
        itemId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
        priceTableId: v.pipe(v.string(), v.metadata({ examples: ['gold'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/tables',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
