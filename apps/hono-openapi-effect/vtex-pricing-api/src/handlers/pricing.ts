import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FixedPriceSchema,
  GetcomputedpriceSchema,
  GetpriceSchema,
  PricingConfigurationSchema,
} from '../components'

export const pricingHandler = new Hono()
  .get(
    '/pricing/config',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves Pricing Configuration.\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "hasMigrated": true,\r\n    "migrationStatus": "Completed",\r\n    "defaultMarkup": 100,\r\n    "priceVariation": {\r\n        "upperLimit": null,\r\n        "lowerLimit": null\r\n    },\r\n    "minimumMarkups": {\r\n        "1": 100,\r\n        "2": 90\r\n    },\r\n    "tradePolicyConfigs": [],\r\n    "sellersToOverride": [],\r\n    "hasPriceInheritance": false,\r\n    "priceInheritance": "never",\r\n    "hasOptionalBasePrice": false,\r\n    "blockAccount": false,\r\n    "blockedRoutes": null,\r\n    "priceTableSelectionStrategy": "first",\r\n    "priceTableLimit": null\r\n}\r\n```',
      operationId: 'GetPricingConfig',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: {
                blockAccount: false,
                blockedRoutes: null,
                defaultMarkup: 100,
                hasMigrated: true,
                hasOptionalBasePrice: false,
                hasPriceInheritance: false,
                migrationStatus: 'Completed',
                minimumMarkups: { '1': 100, '2': 90 },
                priceInheritance: 'never',
                priceTableLimit: null,
                priceTableSelectionStrategy: 'first',
                priceVariation: { lowerLimit: null, upperLimit: null },
                sellersToOverride: [],
                tradePolicyConfigs: [],
              },
              schema: resolver(Schema.toStandardSchemaV1(PricingConfigurationSchema)),
            },
          },
          description: 'OK',
          headers: {
            'Access-Control-Allow-Credentials': {
              content: { 'text/plain': { example: 'true', schema: { type: 'string' } } },
            },
            'Access-Control-Allow-Origin': {
              content: { 'text/plain': { example: '*', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '118', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Tue, 21 Feb 2017 16:11:39 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.35.3', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'pricing-v3.21.12', schema: { type: 'string' } },
              },
            },
          },
        },
      },
      servers: [
        {
          url: 'https://api.vtex.com/{account}/pricing',
          variables: { account: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Pricing Configuration',
      tags: ['Pricing Configuration'],
    }),
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Retrieves Pricing v2 Status. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "isActive": true,\r\n    "hasMigrated": true\r\n}\r\n```',
      operationId: 'GetPricingv2Status',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: { hasMigrated: true, isActive: true },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    hasMigrated: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the account has migrated to Pricing V2.',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Defines if the account is active.',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Access-Control-Allow-Credentials': {
              content: { 'text/plain': { example: 'true', schema: { type: 'string' } } },
            },
            'Access-Control-Allow-Origin': {
              content: { 'text/plain': { example: '*', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '52', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Tue, 21 Feb 2017 16:13:39 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.35.3', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'pricing-v3.21.12', schema: { type: 'string' } },
              },
            },
          },
        },
      },
      servers: [
        {
          url: 'https://api.vtex.com/{account}/pricing',
          variables: { account: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Pricing v2 Status',
      tags: ['Pricing Configuration'],
    }),
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'This method will retrieve all price tables and their rules.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "tradePolicyId": "2",\r\n        "rules": [\r\n            {\r\n                "id": 0,\r\n                "context": {\r\n                    "categories": {},\r\n                    "brands": {},\r\n                    "stockStatuses": null,\r\n                    "internalCategories": null,\r\n                    "markupRange": null,\r\n                    "dateRange": null\r\n                },\r\n                "percentualModifier": 20\r\n            }\r\n        ]\r\n    },\r\n    {\r\n        "tradePolicyId": "b2c",\r\n        "rules": [\r\n            {\r\n                "id": 0,\r\n                "context": {\r\n                    "categories": {},\r\n                    "brands": {\r\n                        "2000009": "Whiskas"\r\n                    },\r\n                    "stockStatuses": null,\r\n                    "internalCategories": null,\r\n                    "markupRange": null,\r\n                    "dateRange": null\r\n                },\r\n                "percentualModifier": 15\r\n            }\r\n        ]\r\n    }\r\n]\r\n```',
      operationId: 'getallpricetablesandrules',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  rules: [
                    {
                      context: {
                        brands: {},
                        categories: {},
                        dateRange: null,
                        internalCategories: null,
                        markupRange: null,
                        stockStatuses: null,
                      },
                      id: 0,
                      percentualModifier: 20,
                    },
                  ],
                  tradePolicyId: '2',
                },
                {
                  rules: [
                    {
                      context: {
                        brands: { '2000009': 'Whiskas' },
                        categories: {},
                        dateRange: null,
                        internalCategories: null,
                        markupRange: null,
                        stockStatuses: null,
                      },
                      id: 0,
                      percentualModifier: 15,
                    },
                  ],
                  tradePolicyId: 'b2c',
                },
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      percentualModifier: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Percentual modifier.',
                        }),
                      ),
                      rules: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            context: Schema.optionalKey(
                              Schema.Struct({
                                brands: Schema.optionalKey(
                                  Schema.Record(
                                    Schema.String,
                                    Schema.String.annotate({ description: 'Brand ID.' }),
                                  ).annotate({
                                    description:
                                      'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                                  }),
                                ),
                                categories: Schema.optionalKey(
                                  Schema.Record(
                                    Schema.String,
                                    Schema.String.annotate({ description: 'Category ID.' }),
                                  ).annotate({
                                    description:
                                      'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                                  }),
                                ),
                                dateRange: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Struct({
                                      from: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'Date when rule will be activated. Date format: `RFC3339`.',
                                        }),
                                      ),
                                      to: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                        }),
                                      ),
                                    }),
                                  ).annotate({
                                    description: 'The rule will be active during this time range.',
                                  }),
                                ),
                                internalCategories: Schema.optionalKey(
                                  Schema.NullOr(Schema.Struct({})).annotate({
                                    description: 'Internal Categories.',
                                  }),
                                ),
                                markupRange: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.Struct({
                                      from: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Item markup should be greater than or equal to this value.',
                                        }),
                                      ),
                                      to: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Item markup should be less than or equal to this value.',
                                        }),
                                      ),
                                    }),
                                  ).annotate({
                                    description:
                                      "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                                  }),
                                ),
                                stockStatuses: Schema.optionalKey(
                                  Schema.NullOr(Schema.Struct({})).annotate({
                                    description: 'Stock statuses.',
                                  }),
                                ),
                              }).annotate({
                                description:
                                  'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.Number.annotate({ description: 'Rule ID.' }),
                            ),
                          }).annotate({ description: 'Object containing a price table rule.' }),
                        ).annotate({ description: 'Array of rules for the price table.' }),
                      ),
                      tradePolicyId: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Trade Policy ID (Price Table ID).',
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'https://api.vtex.com/{account}/pricing',
          variables: { account: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get all price tables and their rules',
      tags: ['Price Tables'],
    }),
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'This method will retrieve the rules from a specific Price Table.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "tradePolicyId": "b2c",\r\n    "rules": [{\r\n        "id": 0,\r\n        "context": {\r\n            "categories": {},\r\n            "brands": {\r\n                "2000009": "Whiskas"\r\n            },\r\n            "stockStatuses": null,\r\n            "internalCategories": null,\r\n            "markupRange": null,\r\n            "dateRange": null\r\n        },\r\n        "percentualModifier": 15\r\n    }]\r\n}\r\n```',
      operationId: 'Getrulesforapricetable',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                rules: [
                  {
                    context: {
                      brands: { '2000009': 'Whiskas' },
                      categories: {},
                      dateRange: null,
                      internalCategories: null,
                      markupRange: null,
                      stockStatuses: null,
                    },
                    id: 0,
                    percentualModifier: 15,
                  },
                ],
                tradePolicyId: 'b2c',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    percentualModifier: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Percentual modifier.',
                      }),
                    ),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          context: Schema.optionalKey(
                            Schema.Struct({
                              brands: Schema.optionalKey(
                                Schema.Record(
                                  Schema.String,
                                  Schema.String.annotate({ description: 'Brand ID.' }),
                                ).annotate({
                                  description:
                                    'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                                }),
                              ),
                              categories: Schema.optionalKey(
                                Schema.Record(
                                  Schema.String,
                                  Schema.String.annotate({ description: 'Category ID.' }),
                                ).annotate({
                                  description:
                                    'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                                }),
                              ),
                              dateRange: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Struct({
                                    from: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Date when rule will be activated. Date format: `RFC3339`.',
                                      }),
                                    ),
                                    to: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                      }),
                                    ),
                                  }),
                                ).annotate({
                                  description: 'The rule will be active during this time range.',
                                }),
                              ),
                              internalCategories: Schema.optionalKey(
                                Schema.NullOr(Schema.Struct({})).annotate({
                                  description: 'Internal Categories.',
                                }),
                              ),
                              markupRange: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Struct({
                                    from: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Item markup should be greater than or equal to this value.',
                                      }),
                                    ),
                                    to: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Item markup should be less than or equal to this value.',
                                      }),
                                    ),
                                  }),
                                ).annotate({
                                  description:
                                    "For an item to be eligible to the rule, it's markup should be in this Markup Range.",
                                }),
                              ),
                              stockStatuses: Schema.optionalKey(
                                Schema.NullOr(Schema.Struct({})).annotate({
                                  description: 'Stock statuses.',
                                }),
                              ),
                            }).annotate({
                              description:
                                'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.Number.annotate({ description: 'Rule ID.' }),
                          ),
                        }).annotate({ description: 'Object containing a price table rule.' }),
                      ).annotate({ description: 'Array of rules for the price table.' }),
                    ),
                    tradePolicyId: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Trade Policy ID (Price Table ID).' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '429': { description: 'Too many requests' },
      },
      servers: [
        {
          url: 'https://api.vtex.com/{account}/pricing',
          variables: { account: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get rules for a price table',
      tags: ['Price Tables'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ priceTableId: Schema.String.annotate({ jsonSchemaExamples: ['b2c'] }) }),
      ),
    ),
    validator(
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
    describeRoute({
      description:
        'This method will update the rules from a specific Price Table. It will delete all the rules from the requested Price Table and create new rules based on the content of the request.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "rules": [\r\n          {\r\n               "id": 1,\r\n               "context": {\r\n                    "categories": {\r\n                         "Category ID": "1",\r\n                         "Category Name": "Alimentação"\r\n                    },\r\n                    "brands": {\r\n                         "Brand ID": "2000002",\r\n                         "Brand Name": "Whiskas"\r\n                    },\r\n                    "markupRange": {\r\n                         "from": 0,\r\n                         "to": 200\r\n                    },\r\n                    "dateRange": {\r\n                         "from": "2022-01-23T19:00:00.000Z",\r\n                         "to": "2023-10-26T00:00:00.000Z"\r\n                    }\r\n               },\r\n               "percentualModifier": 0\r\n          }\r\n    ]\r\n}\r\n```',
      responses: { '201': { description: 'Created' } },
      summary: 'Update rules for a price table',
      tags: ['Price Tables'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ priceTableId: Schema.String }))),
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Retrieves price data given a specific SKU ID. Within the `fixedPrices` object, there might be a list of prices for specific Trade Policies and Minimium Quantities of the SKU. Fixed Prices may also be scheduled.\r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n    "itemId": "1",\r\n    "listPrice": 50,\r\n    "costPrice": 90,\r\n    "markup": 30,\r\n    "basePrice": 117,\r\n    "fixedPrices": [\r\n        {\r\n            "tradePolicyId": "1",\r\n            "value": 50.5,\r\n            "listPrice": 50.5,\r\n            "minQuantity": 2,\r\n            "dateRange": {\r\n                "from": "2021-12-31T01:00:00Z",\r\n                "to": "2022-12-31T01:00:00Z"\r\n            }\r\n        },\r\n        {\r\n            "tradePolicyId": "2",\r\n            "value": 30,\r\n            "listPrice": 50,\r\n            "minQuantity": 2\r\n        }\r\n    ]\r\n}\r\n```',
      operationId: 'GetPrice',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                basePrice: 117,
                costPrice: 90,
                fixedPrices: [
                  {
                    dateRange: { from: '2021-12-31T01:00:00Z', to: '2022-12-31T01:00:00Z' },
                    listPrice: 50.5,
                    minQuantity: 2,
                    tradePolicyId: '1',
                    value: 50.5,
                  },
                  { listPrice: 50, minQuantity: 2, tradePolicyId: '2', value: 30 },
                ],
                itemId: '1',
                listPrice: 50,
                markup: 30,
              },
              schema: resolver(Schema.toStandardSchemaV1(GetpriceSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Price',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Creates or updates an SKU Base Price or Fixed Prices. The **base price** is the basic selling price of a product, it comprises the cost price and the markup wanted in the sale of the product. The **fixed price** is an optional price of the SKU for a specific trade policy with a specific minimum quantity to be activated.\r\n\r\n <p> You may optionally set a list price. Additionally, you may set either a cost price or a markup value. By defining either one of them, the other will be calculated to conform to the formula <code>costPrice * (1 + markup) = basePrice</code>.</p> <h2>Request body example</h2>\r\n\r\n```json\r\n{\r\n    "markup": 30,\r\n    "basePrice": 100,\r\n    "listPrice": 35,\r\n    "fixedPrices": [\r\n        {\r\n            "tradePolicyId": "1",\r\n            "value": 31,\r\n            "listPrice": 32,\r\n            "minQuantity": 1,\r\n            "dateRange": {\r\n                "from": "2022-05-21T22:00:00Z",\r\n                "to": "2023-05-28T22:00:00Z"\r\n            }\r\n        },\r\n        {\r\n            "tradePolicyId": "1",\r\n            "value": 31.5,\r\n            "listPrice": 33,\r\n            "minQuantity": 2\r\n        }\r\n    ]\r\n}\r\n```',
      operationId: 'CreateUpdatePriceOrFixedPrice',
      responses: { '200': { description: 'OK' } },
      summary: 'Create or Update Base Price or Fixed Prices',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Deletes the Base Price and all available Fixed Prices for an SKU in all trade policies.',
      operationId: 'DeletePrice',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Price',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Gets the Computed Price, which is the price after all the steps in the Pricing pipeline, for an SKU in a specific price table or trade policy. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "tradePolicyId": "1",\r\n    "listPrice": 30,\r\n    "costPrice": 76.92,\r\n    "sellingPrice": 18.9,\r\n    "priceValidUntil": "2018-12-20T18:12:14Z"\r\n}\r\n```',
      operationId: 'GetComputedPricebypricetable',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: {
                costPrice: 76.92,
                listPrice: 30,
                priceValidUntil: '2018-12-20T18:12:14Z',
                sellingPrice: 18.9,
                tradePolicyId: '1',
              },
              schema: resolver(Schema.toStandardSchemaV1(GetcomputedpriceSchema)),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'https://api.vtex.com/{account}/pricing',
          variables: { account: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Computed Price by price table or trade policy',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'The **fixed price** is an optional price of the SKU for a specific trade policy with a specific minimum quantity to be activated. This method retrieves an array of Fixed Prices for an SKU in a Trade Policy with Minimum Quantities.\r\n\r\n The default value for a Minimum Quantity is `1`. This means a Fixed Price will be valid for a SKU in a Trade Policy for orders containing the specified number of Minimum Quantity or above, unless a higher Minimum Quantity is specified.\r\n\r\n Fixed prices may, optionally, be scheduled. If so, these objects will contain the `dateRange` object with `from` and `to` properties, indicating the start and end time of the scheduled fixed price in the RFC3339 timestamp format (`YYYY-MM-DDT23:59:60Z`).\r\n\r\n Note that the \'Z\', at the end, represents the UTC time (GMT+00:00). If it was in GMT-03:00, for example, it would be (`YYYY-MM-DDT23:59:60-03:00`).\r\n\r\n ## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "tradePolicyId": "6",\r\n        "value": 20.9,\r\n        "listPrice": 22.9,\r\n        "minQuantity": 1,\r\n        "dateRange": {\r\n            "from": "2021-12-30T22:00:00-03:00",\r\n            "to": "2021-12-30T22:00:00-03:00"\r\n        }\r\n    },\r\n    {\r\n        "tradePolicyId": "1",\r\n        "value": 18.9,\r\n        "listPrice": null,\r\n        "minQuantity": 1,\r\n        "dateRange": {\r\n            "from": "2021-12-30T22:00:00-03:00",\r\n            "to": "2021-12-30T22:00:00-03:00"\r\n        }\r\n    }\r\n]\r\n```',
      operationId: 'GetFixedPrices',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  dateRange: { from: '2021-12-30T22:00:00-03:00', to: '2021-12-30T22:00:00-03:00' },
                  listPrice: 22.9,
                  minQuantity: 1,
                  tradePolicyId: '6',
                  value: 20.9,
                },
                {
                  dateRange: { from: '2021-12-30T22:00:00-03:00', to: '2021-12-30T22:00:00-03:00' },
                  listPrice: null,
                  minQuantity: 1,
                  tradePolicyId: '1',
                  value: 18.9,
                },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FixedPriceSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Fixed Prices',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Retrieves all Fixed Prices on a price table or trade policy. \r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "tradePolicyId": "6",\r\n        "value": 20.9,\r\n        "listPrice": 22.9,\r\n        "minQuantity": 1,\r\n        "dateRange": {\r\n            "from": "2021-12-30T22:00:00-03:00",\r\n            "to": "2021-12-30T22:00:00-04:00"\r\n        }\r\n    },\r\n    {\r\n        "tradePolicyId": "1",\r\n        "value": 18.9,\r\n        "listPrice": null,\r\n        "minQuantity": 1\r\n    }\r\n]\r\n```',
      operationId: 'GetFixedPricesonapricetable',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  dateRange: { from: '2021-12-30T22:00:00-03:00', to: '2021-12-30T22:00:00-04:00' },
                  listPrice: 22.9,
                  minQuantity: 1,
                  tradePolicyId: '6',
                  value: 20.9,
                },
                { listPrice: null, minQuantity: 1, tradePolicyId: '1', value: 18.9 },
              ],
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FixedPriceSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Fixed Prices on a price table or trade policy',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'Creates or updates the fixed prices of an SKU for a specific price table or trade policy. You can add one or multiple fixed prices per SKU.\r\n\r\n ## Request body example\r\n\r\n```json\r\n[\r\n  {\r\n    "value": 50.5,\r\n    "listPrice": 50.5,\r\n    "minQuantity": 2,\r\n    "dateRange": {\r\n      "from": "2021-12-30T22:00:00-03:00",\r\n      "to": "2021-12-30T22:00:00-04:00"\r\n    }\r\n  }\r\n]\r\n```',
      operationId: 'createorupdatefixedpricesonpricetableortradepolicy',
      responses: { '200': { description: 'OK' } },
      summary: 'Create or Update Fixed Prices on a price table or trade policy',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description: 'Deletes all Fixed Prices of an SKU in a specific Price Table or Trade Policy.',
      operationId: 'Deletefixedpricesonapricetableortradepolicy',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete Fixed Prices on a price table or trade policy',
      tags: ['Prices and Fixed Prices'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      deprecated: false,
      description:
        'This method will list all price tables.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    "1",\r\n    "2",\r\n    "3",\r\n    "b2c",\r\n    "b2b",\r\n    "gold"\r\n]\r\n```',
      operationId: 'Listpricetables',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: ['1', '2', '3', 'b2c', 'b2b', 'gold'],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.String.annotate({ description: 'Price table name.' }),
                  ).annotate({ description: 'Array of price tables.' }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'https://api.vtex.com/{account}/pricing',
          variables: { account: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'List price tables',
      tags: ['Price Tables'],
    }),
    validator(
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
