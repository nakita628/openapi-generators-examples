import { t, type UnwrapSchema } from 'elysia'

export const PricingModel = {
  GetPricingConfigHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetPricingv2StatusHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getallpricetablesandrulesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  getallpricetablesandrulesResponse200: t.Array(
    t.Object({
      percentualModifier: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Percentual modifier.' }),
      ),
      rules: t.Optional(
        t.Array(
          t.Object(
            {
              context: t.Optional(
                t.Object(
                  {
                    brands: t.Optional(
                      t.Record(t.String(), t.String({ description: 'Brand ID.' }), {
                        description:
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      }),
                    ),
                    categories: t.Optional(
                      t.Record(t.String(), t.String({ description: 'Category ID.' }), {
                        description:
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      }),
                    ),
                    dateRange: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            from: t.Optional(
                              t.String({
                                description:
                                  'Date when rule will be activated. Date format: `RFC3339`.',
                              }),
                            ),
                            to: t.Optional(
                              t.String({
                                description:
                                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                              }),
                            ),
                          },
                          { description: 'The rule will be active during this time range.' },
                        ),
                        t.Null(),
                      ]),
                    ),
                    internalCategories: t.Optional(
                      t.Union([t.Object({}, { description: 'Internal Categories.' }), t.Null()]),
                    ),
                    markupRange: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            from: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Item markup should be greater than or equal to this value.',
                              }),
                            ),
                            to: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Item markup should be less than or equal to this value.',
                              }),
                            ),
                          },
                          {
                            description:
                              "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                    stockStatuses: t.Optional(
                      t.Union([t.Object({}, { description: 'Stock statuses.' }), t.Null()]),
                    ),
                  },
                  {
                    description:
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  },
                ),
              ),
              id: t.Optional(t.Number({ description: 'Rule ID.' })),
            },
            { description: 'Object containing a price table rule.' },
          ),
          { description: 'Array of rules for the price table.' },
        ),
      ),
      tradePolicyId: t.Optional(t.String({ description: 'Trade Policy ID (Price Table ID).' })),
    }),
    { title: '' },
  ),
  GetrulesforapricetableParams: t.Object({ priceTableId: t.String({ example: 'b2c' }) }),
  GetrulesforapricetableHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetrulesforapricetableResponse200: t.Object(
    {
      percentualModifier: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Percentual modifier.' }),
      ),
      rules: t.Optional(
        t.Array(
          t.Object(
            {
              context: t.Optional(
                t.Object(
                  {
                    brands: t.Optional(
                      t.Record(t.String(), t.String({ description: 'Brand ID.' }), {
                        description:
                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                      }),
                    ),
                    categories: t.Optional(
                      t.Record(t.String(), t.String({ description: 'Category ID.' }), {
                        description:
                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                      }),
                    ),
                    dateRange: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            from: t.Optional(
                              t.String({
                                description:
                                  'Date when rule will be activated. Date format: `RFC3339`.',
                              }),
                            ),
                            to: t.Optional(
                              t.String({
                                description:
                                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                              }),
                            ),
                          },
                          { description: 'The rule will be active during this time range.' },
                        ),
                        t.Null(),
                      ]),
                    ),
                    internalCategories: t.Optional(
                      t.Union([t.Object({}, { description: 'Internal Categories.' }), t.Null()]),
                    ),
                    markupRange: t.Optional(
                      t.Union([
                        t.Object(
                          {
                            from: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Item markup should be greater than or equal to this value.',
                              }),
                            ),
                            to: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description:
                                  'Item markup should be less than or equal to this value.',
                              }),
                            ),
                          },
                          {
                            description:
                              "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                          },
                        ),
                        t.Null(),
                      ]),
                    ),
                    stockStatuses: t.Optional(
                      t.Union([t.Object({}, { description: 'Stock statuses.' }), t.Null()]),
                    ),
                  },
                  {
                    description:
                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                  },
                ),
              ),
              id: t.Optional(t.Number({ description: 'Rule ID.' })),
            },
            { description: 'Object containing a price table rule.' },
          ),
          { description: 'Array of rules for the price table.' },
        ),
      ),
      tradePolicyId: t.Optional(t.String({ description: 'Trade Policy ID (Price Table ID).' })),
    },
    { title: '' },
  ),
  putPricingPipelineCatalogByPriceTableIdParams: t.Object({ priceTableId: t.String() }),
  putPricingPipelineCatalogByPriceTableIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  putPricingPipelineCatalogByPriceTableIdBody: t.Object(
    {
      rules: t.Array(
        t.Object(
          {
            context: t.Object(
              {
                brands: t.Record(
                  t.String(),
                  t.String({ example: '421', description: 'Brand ID.' }),
                  {
                    title: 'brands',
                    description:
                      'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                  },
                ),
                categories: t.Record(
                  t.String(),
                  t.String({ example: '209', description: 'Category ID.' }),
                  {
                    title: 'categories',
                    description:
                      'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                  },
                ),
                dateRange: t.Object(
                  {
                    from: t.String({
                      example: '2019-10-23T19:00:00.000Z',
                      title: 'from',
                      description: 'Date when rule will be activated. Date format: `RFC3339`.',
                    }),
                    to: t.String({
                      example: '2019-10-26T00:00:00.000Z',
                      title: 'to',
                      description:
                        'Date when the rule will be deactivated. Date format: `RFC3339`.',
                    }),
                  },
                  {
                    title: 'dateRange',
                    description: 'The rule will be active during this time range.',
                  },
                ),
                internalCategories: t.Optional(
                  t.Union([
                    t.Object(
                      {},
                      {
                        example: null,
                        title: 'internalCategories',
                        description: 'Internal Categories.',
                      },
                    ),
                    t.Null(),
                  ]),
                ),
                markupRange: t.Union([
                  t.Object(
                    {
                      from: t.Integer({
                        maximum: 9007199254740991,
                        example: 0,
                        title: 'from',
                        description: 'Item markup should be greater than or equal to this value.',
                      }),
                      to: t.Integer({
                        maximum: 9007199254740991,
                        example: 200,
                        title: 'to',
                        description: 'Item markup should be less than or equal to this value.',
                      }),
                    },
                    {
                      example: null,
                      title: 'markupRange',
                      description:
                        "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                    },
                  ),
                  t.Null(),
                ]),
                stockStatuses: t.Optional(
                  t.Union([
                    t.Object(
                      {},
                      { example: null, title: 'stockStatuses', description: 'Stock statuses.' },
                    ),
                    t.Null(),
                  ]),
                ),
              },
              {
                title: 'context',
                description:
                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
              },
            ),
            id: t.Integer({
              maximum: 9007199254740991,
              example: 0,
              title: 'id',
              description: 'Rule ID.',
            }),
            percentualModifier: t.Number({
              example: 0,
              title: 'percentualModifier',
              description: 'Percentual modifier.',
            }),
          },
          { description: 'Object containing a price table rule.' },
        ),
        { title: 'rules', description: 'Array of rules for the price table.' },
      ),
    },
    {
      example: {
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
    },
  ),
  GetPriceParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991, example: 1 }) }),
  GetPriceHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  CreateUpdatePriceOrFixedPriceParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991, example: 1 }),
  }),
  CreateUpdatePriceOrFixedPriceHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CreateUpdatePriceOrFixedPriceBody: t.Object(
    {
      basePrice: t.Number({
        title: 'basePrice',
        description:
          'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
        default: 100,
      }),
      costPrice: t.Optional(
        t.Number({
          title: 'costPrice',
          description:
            'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          default: 35,
        }),
      ),
      fixedPrices: t.Optional(
        t.Array(
          t.Object(
            {
              dateRange: t.Optional(
                t.Object(
                  {
                    from: t.String({
                      example: '2021-12-30T22:00:00-03:00',
                      title: 'from',
                      description: 'Start date of the price.',
                    }),
                    to: t.String({
                      example: '2021-12-30T22:00:00-03:00',
                      title: 'to',
                      description: 'End date of the price.',
                    }),
                  },
                  {
                    title: 'dateRange',
                    description: 'Period of time when the fixed price will be applied to the SKU.',
                  },
                ),
              ),
              listPrice: t.Optional(
                t.Number({
                  example: 50.5,
                  title: 'listPrice',
                  description: 'SKU List Fixed Price.',
                }),
              ),
              minQuantity: t.Integer({
                maximum: 9007199254740991,
                example: 2,
                title: 'minQuantity',
                description: 'Minimum quantity of the SKU for the fixed price to be applied.',
              }),
              tradePolicyId: t.String({
                example: '1',
                title: 'tradePolicyId',
                description: 'Trade policy name or ID that will have the fixed price configured.',
              }),
              value: t.Number({ example: 50.5, title: 'value', description: 'Fixed price value.' }),
            },
            {
              title: 'fixedPrices',
              description: "Array with general information about the SKU's fixed prices.",
              default: [],
            },
          ),
        ),
      ),
      listPrice: t.Number({
        title: 'listPrice',
        description: "SKU's suggested selling price.",
        default: 50,
      }),
      markup: t.Integer({
        maximum: 9007199254740991,
        title: 'markup',
        description:
          'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
        default: 30,
      }),
    },
    { title: '' },
  ),
  DeletePriceParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991, example: 1 }) }),
  DeletePriceHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetComputedPricebypricetableParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    priceTableId: t.String({ example: 'gold' }),
  }),
  GetComputedPricebypricetableQuery: t.Object({
    categoryIds: t.Integer({ maximum: 9007199254740991, example: 1 }),
    brandId: t.Integer({ maximum: 9007199254740991, example: 3 }),
    quantity: t.Integer({ maximum: 9007199254740991, example: 2 }),
  }),
  GetComputedPricebypricetableHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  GetFixedPricesParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991, example: 1 }) }),
  GetFixedPricesHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  GetFixedPricesonapricetableParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    priceTableId: t.String({ example: 'gold' }),
  }),
  GetFixedPricesonapricetableHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  createorupdatefixedpricesonpricetableortradepolicyParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    priceTableId: t.String({ example: 'priceTableA' }),
  }),
  createorupdatefixedpricesonpricetableortradepolicyHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  createorupdatefixedpricesonpricetableortradepolicyBody: t.Array(
    t.Object({
      dateRange: t.Optional(
        t.Object(
          {
            from: t.String({
              example: '2021-12-30T22:00:00-03:00',
              title: 'from',
              description: 'Start date of the price.',
            }),
            to: t.String({
              example: '2021-12-30T22:00:00-04:00',
              title: 'to',
              description: 'End date of the price.',
            }),
          },
          {
            title: 'dateRange',
            description: 'Period of time when the fixed price will be applied to the SKU.',
          },
        ),
      ),
      listPrice: t.Optional(
        t.Number({ example: 50.5, title: 'listPrice', description: 'SKU List Fixed Price.' }),
      ),
      minQuantity: t.Integer({
        maximum: 9007199254740991,
        example: 2,
        title: 'minQuantity',
        description: 'The minimum SKU quantity for the fixed price to be applied.',
      }),
      value: t.Number({ example: 50.5, title: 'value', description: 'Fixed price value.' }),
    }),
    { title: '' },
  ),
  DeletefixedpricesonapricetableortradepolicyParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991, example: 1 }),
    priceTableId: t.String({ example: 'gold' }),
  }),
  DeletefixedpricesonapricetableortradepolicyHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  ListpricetablesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  ListpricetablesResponse200: t.Array(t.String({ description: 'Price table name.' }), {
    description: 'Array of price tables.',
  }),
} as const

export type PricingModel = {
  [k in keyof typeof PricingModel]: UnwrapSchema<(typeof PricingModel)[k]>
}
