import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/migration',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['b2c'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/pipeline/catalog/:priceTableId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ priceTableId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.Array(
            Schema.Struct({
              context: Schema.Struct({
                brands: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({ description: 'Brand ID.', jsonSchemaExamples: ['421'] }),
                ).annotate({
                  description:
                    'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                }),
                categories: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({
                    description: 'Category ID.',
                    jsonSchemaExamples: ['209'],
                  }),
                ).annotate({
                  description:
                    'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                }),
                dateRange: Schema.Struct({
                  from: Schema.String.annotate({
                    description: 'Date when rule will be activated. Date format: `RFC3339`.',
                    jsonSchemaExamples: ['2019-10-23T19:00:00.000Z'],
                  }),
                  to: Schema.String.annotate({
                    description: 'Date when the rule will be deactivated. Date format: `RFC3339`.',
                    jsonSchemaExamples: ['2019-10-26T00:00:00.000Z'],
                  }),
                }).annotate({ description: 'The rule will be active during this time range.' }),
                internalCategories: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Internal Categories.',
                    jsonSchemaExamples: [null],
                  }),
                ),
                markupRange: Schema.NullOr(
                  Schema.Struct({
                    from: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Item markup should be greater than or equal to this value.',
                      jsonSchemaExamples: [0],
                    }),
                    to: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Item markup should be less than or equal to this value.',
                      jsonSchemaExamples: [200],
                    }),
                  }),
                ).annotate({
                  description:
                    "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                  jsonSchemaExamples: [null],
                }),
                stockStatuses: Schema.optionalKey(
                  Schema.NullOr(Schema.Struct({})).annotate({
                    description: 'Stock statuses.',
                    jsonSchemaExamples: [null],
                  }),
                ),
              }).annotate({
                description:
                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
              }),
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Rule ID.',
                jsonSchemaExamples: [0],
              }),
              percentualModifier: Schema.Number.annotate({
                description: 'Percentual modifier.',
                jsonSchemaExamples: [0],
              }),
            }).annotate({ description: 'Object containing a price table rule.' }),
          ).annotate({ description: 'Array of rules for the price table.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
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
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          basePrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))).annotate({
            description:
              'SKU selling base price. If you decide to fill only the `basePrice` item, the `markup` and `costPrice` will be automatically generated to adapt to the number inserted in `basePrice`.',
          }),
          costPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(35))).annotate({
            description:
              'SKU selling cost price. If you decide to fill the `costPrice` item, you must also fill the `markup` and `basePrice` will be automatically generated based on both values.',
          }),
          fixedPrices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                dateRange: Schema.optionalKey(
                  Schema.Struct({
                    from: Schema.String.annotate({
                      description: 'Start date of the price.',
                      jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                    }),
                    to: Schema.String.annotate({
                      description: 'End date of the price.',
                      jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                    }),
                  }).annotate({
                    description: 'Period of time when the fixed price will be applied to the SKU.',
                  }),
                ),
                listPrice: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'SKU List Fixed Price.',
                    jsonSchemaExamples: [50.5],
                  }),
                ),
                minQuantity: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Minimum quantity of the SKU for the fixed price to be applied.',
                  jsonSchemaExamples: [2],
                }),
                tradePolicyId: Schema.String.annotate({
                  description: 'Trade policy name or ID that will have the fixed price configured.',
                  jsonSchemaExamples: ['1'],
                }),
                value: Schema.Number.annotate({
                  description: 'Fixed price value.',
                  jsonSchemaExamples: [50.5],
                }),
              }).annotate({
                description: "Array with general information about the SKU's fixed prices.",
              }),
            ),
          ),
          listPrice: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(50))).annotate({
            description: "SKU's suggested selling price.",
          }),
          markup: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({
              description:
                'The profit percentage that is to be obtained from the sale of that SKU. If you decide to fill the `markup` item, you must also fill the `costPrice`. The `basePrice` will be automatically generated based on both values.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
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
    '/pricing/prices/:itemId/computed/:priceTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryIds: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
          brandId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [3] }),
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
            .annotate({ jsonSchemaExamples: [2] }),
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
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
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
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['priceTableA'] }),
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
        Schema.Array(
          Schema.Struct({
            dateRange: Schema.optionalKey(
              Schema.Struct({
                from: Schema.String.annotate({
                  description: 'Start date of the price.',
                  jsonSchemaExamples: ['2021-12-30T22:00:00-03:00'],
                }),
                to: Schema.String.annotate({
                  description: 'End date of the price.',
                  jsonSchemaExamples: ['2021-12-30T22:00:00-04:00'],
                }),
              }).annotate({
                description: 'Period of time when the fixed price will be applied to the SKU.',
              }),
            ),
            listPrice: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'SKU List Fixed Price.',
                jsonSchemaExamples: [50.5],
              }),
            ),
            minQuantity: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The minimum SKU quantity for the fixed price to be applied.',
              jsonSchemaExamples: [2],
            }),
            value: Schema.Number.annotate({
              description: 'Fixed price value.',
              jsonSchemaExamples: [50.5],
            }),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pricing/prices/:itemId/fixed/:priceTableId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [1] }),
          priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['gold'] }),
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
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pricing/tables',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
