import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FixedPriceSchema,
  GetcomputedpriceSchema,
  GetpriceSchema,
  PricingConfigurationSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(PricingConfigurationSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    hasMigrated: Type.Optional(
                      Type.Boolean({
                        description: 'Defines if the account has migrated to Pricing V2.',
                        examples: [true],
                      }),
                    ),
                    isActive: Type.Optional(
                      Type.Boolean({
                        description: 'Defines if the account is active.',
                        examples: [true],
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      percentualModifier: Type.Optional(
                        Type.Integer({ description: 'Percentual modifier.' }),
                      ),
                      rules: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              context: Type.Optional(
                                Type.Object(
                                  {
                                    brands: Type.Optional(
                                      Type.Record(
                                        Type.String(),
                                        Type.String({ description: 'Brand ID.' }),
                                        {
                                          description:
                                            'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                                        },
                                      ),
                                    ),
                                    categories: Type.Optional(
                                      Type.Record(
                                        Type.String(),
                                        Type.String({ description: 'Category ID.' }),
                                        {
                                          description:
                                            'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                                        },
                                      ),
                                    ),
                                    dateRange: Type.Optional(
                                      Type.Union([
                                        Type.Object(
                                          {
                                            from: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Date when rule will be activated. Date format: `RFC3339`.',
                                              }),
                                            ),
                                            to: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                              }),
                                            ),
                                          },
                                          {
                                            description:
                                              'The rule will be active during this time range.',
                                          },
                                        ),
                                        Type.Null(),
                                      ]),
                                    ),
                                    internalCategories: Type.Optional(
                                      Type.Union([
                                        Type.Object({}, { description: 'Internal Categories.' }),
                                        Type.Null(),
                                      ]),
                                    ),
                                    markupRange: Type.Optional(
                                      Type.Union([
                                        Type.Object(
                                          {
                                            from: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Item markup should be greater than or equal to this value.',
                                              }),
                                            ),
                                            to: Type.Optional(
                                              Type.Integer({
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
                                        Type.Null(),
                                      ]),
                                    ),
                                    stockStatuses: Type.Optional(
                                      Type.Union([
                                        Type.Object({}, { description: 'Stock statuses.' }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  {
                                    description:
                                      'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                                  },
                                ),
                              ),
                              id: Type.Optional(Type.Number({ description: 'Rule ID.' })),
                            },
                            { description: 'Object containing a price table rule.' },
                          ),
                          { description: 'Array of rules for the price table.' },
                        ),
                      ),
                      tradePolicyId: Type.Optional(
                        Type.String({ description: 'Trade Policy ID (Price Table ID).' }),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    percentualModifier: Type.Optional(
                      Type.Integer({ description: 'Percentual modifier.' }),
                    ),
                    rules: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            context: Type.Optional(
                              Type.Object(
                                {
                                  brands: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.String({ description: 'Brand ID.' }),
                                      {
                                        description:
                                          'Brands that an item should have to be eligible for the rule. Format: key: `brandId`, value: `brandName`.',
                                      },
                                    ),
                                  ),
                                  categories: Type.Optional(
                                    Type.Record(
                                      Type.String(),
                                      Type.String({ description: 'Category ID.' }),
                                      {
                                        description:
                                          'Categories that an item should have to be eligible for the rule. Format: key: `categoryId`, value: `categoryName`.',
                                      },
                                    ),
                                  ),
                                  dateRange: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          from: Type.Optional(
                                            Type.String({
                                              description:
                                                'Date when rule will be activated. Date format: `RFC3339`.',
                                            }),
                                          ),
                                          to: Type.Optional(
                                            Type.String({
                                              description:
                                                'Date when the rule will be deactivated. Date format: `RFC3339`.',
                                            }),
                                          ),
                                        },
                                        {
                                          description:
                                            'The rule will be active during this time range.',
                                        },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                  internalCategories: Type.Optional(
                                    Type.Union([
                                      Type.Object({}, { description: 'Internal Categories.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  markupRange: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          from: Type.Optional(
                                            Type.Integer({
                                              description:
                                                'Item markup should be greater than or equal to this value.',
                                            }),
                                          ),
                                          to: Type.Optional(
                                            Type.Integer({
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
                                      Type.Null(),
                                    ]),
                                  ),
                                  stockStatuses: Type.Optional(
                                    Type.Union([
                                      Type.Object({}, { description: 'Stock statuses.' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                {
                                  description:
                                    'Rule Context is a group of filters to be checked at an item level when applying the rule. If all those filters check out, the rule will be applied for that item, unless there is a fixed price for that item.',
                                },
                              ),
                            ),
                            id: Type.Optional(Type.Number({ description: 'Rule ID.' })),
                          },
                          { description: 'Object containing a price table rule.' },
                        ),
                        { description: 'Array of rules for the price table.' },
                      ),
                    ),
                    tradePolicyId: Type.Optional(
                      Type.String({ description: 'Trade Policy ID (Price Table ID).' }),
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
      toStandardSchemaV1(Type.Object({ priceTableId: Type.String({ examples: ['b2c'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
    validator('param', toStandardSchemaV1(Type.Object({ priceTableId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                            description:
                              'Date when rule will be activated. Date format: `RFC3339`.',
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
                          Type.Object(
                            {},
                            { description: 'Internal Categories.', examples: [null] },
                          ),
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
                              description:
                                'Item markup should be less than or equal to this value.',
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
                      dateRange: {
                        from: '2022-01-23T19:00:00.000Z',
                        to: '2023-10-26T00:00:00.000Z',
                      },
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
              schema: resolver(toStandardSchemaV1(GetpriceSchema)),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                    description:
                      'Trade policy name or ID that will have the fixed price configured.',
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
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
              schema: resolver(toStandardSchemaV1(GetcomputedpriceSchema)),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FixedPriceSchema))),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FixedPriceSchema))),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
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
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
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
                toStandardSchemaV1(
                  Type.Array(Type.String({ description: 'Price table name.' }), {
                    description: 'Array of price tables.',
                  }),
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
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
