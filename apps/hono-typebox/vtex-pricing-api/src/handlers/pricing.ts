import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/migration',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog/:priceTableId',
    tbValidator('param', Type.Object({ priceTableId: Type.String({ examples: ['b2c'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/pipeline/catalog/:priceTableId',
    tbValidator('param', Type.Object({ priceTableId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Array(
            Type.Object(
              {
                context: Type.Object(
                  {
                    brands: Type.Record(
                      Type.String(),
                      Type.String({ description: 'Brand ID.', examples: ['421'] }),
                      {
                        description:
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      },
                    ),
                    categories: Type.Record(
                      Type.String(),
                      Type.String({ description: 'Category ID.', examples: ['209'] }),
                      {
                        description:
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      },
                    ),
                    dateRange: Type.Object(
                      {
                        from: Type.String({
                          description: 'Date when rule will be activated. Date format: `RFC3339`.',
                          examples: ['2019-10-23T19:00:00.000Z'],
                        }),
                        to: Type.String({
                          description:
                            'Date when the rule will be deactivated. Date format: `RFC3339`.',
                          examples: ['2019-10-26T00:00:00.000Z'],
                        }),
                      },
                      { description: 'The rule will be active during this time range.' },
                    ),
                    internalCategories: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Internal Categories.', examples: [null] }),
                        Type.Null(),
                      ]),
                    ),
                    markupRange: Type.Union([
                      Type.Object(
                        {
                          from: Type.Integer({
                            description:
                              'Item markup should be greater than or equal to this value.',
                            examples: [0],
                          }),
                          to: Type.Integer({
                            description: 'Item markup should be less than or equal to this value.',
                            examples: [200],
                          }),
                        },
                        {
                          description:
                            "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                          examples: [null],
                        },
                      ),
                      Type.Null(),
                    ]),
                    stockStatuses: Type.Optional(
                      Type.Union([
                        Type.Object({}, { description: 'Stock statuses.', examples: [null] }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  {
                    description:
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  },
                ),
                id: Type.Integer({ description: 'Rule ID.', examples: [0] }),
                percentualModifier: Type.Number({
                  description: 'Percentual modifier.',
                  examples: [0],
                }),
              },
              { description: 'Object containing a price table rule.' },
            ),
            { description: 'Array of rules for the price table.' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/prices/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        basePrice: Type.Optional(
          Type.Number({
            description:
              'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
            default: 100,
          }),
        ),
        costPrice: Type.Optional(
          Type.Number({
            description:
              'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
            default: 35,
          }),
        ),
        fixedPrices: Type.Optional(
          Type.Array(
            Type.Object(
              {
                dateRange: Type.Optional(
                  Type.Object(
                    {
                      from: Type.String({
                        description: 'Start date of the price.',
                        examples: ['2021-12-30T22:00:00-03:00'],
                      }),
                      to: Type.String({
                        description: 'End date of the price.',
                        examples: ['2021-12-30T22:00:00-03:00'],
                      }),
                    },
                    {
                      description:
                        'Period of time when the fixed price will be applied to the SKU.',
                    },
                  ),
                ),
                listPrice: Type.Optional(
                  Type.Number({ description: 'SKU List Fixed Price.', examples: [50.5] }),
                ),
                minQuantity: Type.Integer({
                  description: 'Minimum quantity of the SKU for the fixed price to be applied.',
                  examples: [2],
                }),
                tradePolicyId: Type.String({
                  description: 'Trade policy name or ID that will have the fixed price configured.',
                  examples: ['1'],
                }),
                value: Type.Number({ description: 'Fixed price value.', examples: [50.5] }),
              },
              { description: "Array with general information about the SKU's fixed prices." },
            ),
          ),
        ),
        listPrice: Type.Optional(
          Type.Number({ description: "SKU's suggested selling price.", default: 50 }),
        ),
        markup: Type.Optional(
          Type.Integer({
            description:
              'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
            default: 30,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/computed/:priceTableId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        priceTableId: Type.String({ examples: ['gold'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        categoryIds: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        brandId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        quantity: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        priceTableId: Type.String({ examples: ['gold'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        priceTableId: Type.String({ examples: ['priceTableA'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          dateRange: Type.Optional(
            Type.Object(
              {
                from: Type.String({
                  description: 'Start date of the price.',
                  examples: ['2021-12-30T22:00:00-03:00'],
                }),
                to: Type.String({
                  description: 'End date of the price.',
                  examples: ['2021-12-30T22:00:00-04:00'],
                }),
              },
              { description: 'Period of time when the fixed price will be applied to the SKU.' },
            ),
          ),
          listPrice: Type.Optional(
            Type.Number({ description: 'SKU List Fixed Price.', examples: [50.5] }),
          ),
          minQuantity: Type.Integer({
            description: 'The minimum SKU quantity for the fixed price to be applied.',
            examples: [2],
          }),
          value: Type.Number({ description: 'Fixed price value.', examples: [50.5] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    tbValidator(
      'param',
      Type.Object({
        itemId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        priceTableId: Type.String({ examples: ['gold'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/tables',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
