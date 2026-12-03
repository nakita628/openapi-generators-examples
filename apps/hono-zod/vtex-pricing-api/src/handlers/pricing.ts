import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/migration',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator('param', z.object({ priceTableId: z.string().meta({ examples: ['b2c'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator('param', z.object({ priceTableId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z
                .object({
                  context: z
                    .object({
                      brands: z
                        .record(
                          z.string(),
                          z.string().meta({ description: 'Brand ID.', examples: ['421'] }),
                        )
                        .meta({
                          description:
                            'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                        }),
                      categories: z
                        .record(
                          z.string(),
                          z.string().meta({ description: 'Category ID.', examples: ['209'] }),
                        )
                        .meta({
                          description:
                            'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                        }),
                      dateRange: z
                        .object({
                          from: z
                            .string()
                            .meta({
                              description:
                                'Date when rule will be activated. Date format: `RFC3339`.',
                              examples: ['2019-10-23T19:00:00.000Z'],
                            }),
                          to: z
                            .string()
                            .meta({
                              description:
                                'Date when the rule will be deactivated. Date format: `RFC3339`.',
                              examples: ['2019-10-26T00:00:00.000Z'],
                            }),
                        })
                        .meta({ description: 'The rule will be active during this time range.' }),
                      internalCategories: z
                        .object({})
                        .nullable()
                        .meta({ description: 'Internal Categories.', examples: [null] })
                        .exactOptional(),
                      markupRange: z
                        .object({
                          from: z
                            .int()
                            .meta({
                              description:
                                'Item markup should be greater than or equal to this value.',
                              examples: [0],
                            }),
                          to: z
                            .int()
                            .meta({
                              description:
                                'Item markup should be less than or equal to this value.',
                              examples: [200],
                            }),
                        })
                        .nullable()
                        .meta({
                          description:
                            "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                          examples: [null],
                        }),
                      stockStatuses: z
                        .object({})
                        .nullable()
                        .meta({ description: 'Stock statuses.', examples: [null] })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                    }),
                  id: z.int().meta({ description: 'Rule ID.', examples: [0] }),
                  percentualModifier: z
                    .number()
                    .meta({ description: 'Percentual modifier.', examples: [0] }),
                })
                .meta({ description: 'Object containing a price table rule.' }),
            )
            .meta({ description: 'Array of rules for the price table.' }),
        })
        .meta({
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        basePrice: z
          .number()
          .default(100)
          .meta({
            description:
              'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          }),
        costPrice: z
          .number()
          .default(35)
          .meta({
            description:
              'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          })
          .exactOptional(),
        fixedPrices: z
          .array(
            z
              .object({
                dateRange: z
                  .object({
                    from: z
                      .string()
                      .meta({
                        description: 'Start date of the price.',
                        examples: ['2021-12-30T22:00:00-03:00'],
                      }),
                    to: z
                      .string()
                      .meta({
                        description: 'End date of the price.',
                        examples: ['2021-12-30T22:00:00-03:00'],
                      }),
                  })
                  .meta({
                    description: 'Period of time when the fixed price will be applied to the SKU.',
                  })
                  .exactOptional(),
                listPrice: z
                  .number()
                  .meta({ description: 'SKU List Fixed Price.', examples: [50.5] })
                  .exactOptional(),
                minQuantity: z
                  .int()
                  .meta({
                    description: 'Minimum quantity of the SKU for the fixed price to be applied.',
                    examples: [2],
                  }),
                tradePolicyId: z
                  .string()
                  .meta({
                    description:
                      'Trade policy name or ID that will have the fixed price configured.',
                    examples: ['1'],
                  }),
                value: z.number().meta({ description: 'Fixed price value.', examples: [50.5] }),
              })
              .meta({
                description: "Array with general information about the SKU's fixed prices.",
              }),
          )
          .exactOptional(),
        listPrice: z.number().default(50).meta({ description: "SKU's suggested selling price." }),
        markup: z
          .int()
          .default(30)
          .meta({
            description:
              'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/computed/:priceTableId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['gold'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        categoryIds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        brandId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [3] }),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [2] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['gold'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['priceTableA'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.array(
        z.object({
          dateRange: z
            .object({
              from: z
                .string()
                .meta({
                  description: 'Start date of the price.',
                  examples: ['2021-12-30T22:00:00-03:00'],
                }),
              to: z
                .string()
                .meta({
                  description: 'End date of the price.',
                  examples: ['2021-12-30T22:00:00-04:00'],
                }),
            })
            .meta({
              description: 'Period of time when the fixed price will be applied to the SKU.',
            })
            .exactOptional(),
          listPrice: z
            .number()
            .meta({ description: 'SKU List Fixed Price.', examples: [50.5] })
            .exactOptional(),
          minQuantity: z
            .int()
            .meta({
              description: 'The minimum SKU quantity for the fixed price to be applied.',
              examples: [2],
            }),
          value: z.number().meta({ description: 'Fixed price value.', examples: [50.5] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      z.object({
        itemId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] }),
        priceTableId: z.string().meta({ examples: ['gold'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/tables',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
