import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/catalog-seller-portal/brands',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about all brands of the store. It is mandatory to use at least one query parameter. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "data": [\r\n        {\r\n            "id": "7",\r\n            "name": "All For Paws",\r\n            "isActive": true,\r\n            "createdAt": "2022-01-17T19:43:14.18678Z",\r\n            "updatedAt": "2022-01-17T19:43:14.18678Z"\r\n        },\r\n        {\r\n            "id": "1",\r\n            "name": "AOC",\r\n            "isActive": true,\r\n            "createdAt": "2021-08-16T21:13:40.55189Z",\r\n            "updatedAt": "2021-08-16T21:13:40.55189Z"\r\n        }\r\n    ],\r\n    "_metadata": {\r\n        "total": 18,\r\n        "from": 1,\r\n        "to": 2,\r\n        "orderBy": "name,asc"\r\n    }\r\n}\r\n```',
      operationId: 'ListBrand',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                _metadata: { from: 1, orderBy: 'name,desc', to: 10, total: 1399 },
                data: [
                  {
                    createdAt: '2021-01-18T14:41:45.696488+00:00',
                    id: '863',
                    isActive: false,
                    name: 'Zwilling',
                    updatedAt: '2021-01-18T14:41:45.696488+00:00',
                  },
                  {
                    createdAt: '2021-01-18T14:45:32.900176+00:00',
                    id: '1298',
                    isActive: false,
                    name: 'Zooz Pets',
                    updatedAt: '2021-01-18T14:45:32.900176+00:00',
                  },
                ],
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _metadata: Schema.Struct({
                      from: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The first page of the interval of the brand list.',
                        jsonSchemaExamples: [1],
                      }),
                      orderBy: Schema.String.annotate({
                        description:
                          'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
                        jsonSchemaExamples: ['name,desc'],
                      }),
                      to: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The last page of the interval of the brand list.',
                        jsonSchemaExamples: [10],
                      }),
                      total: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total of brands on the list.',
                        jsonSchemaExamples: [1399],
                      }),
                    }).annotate({
                      description:
                        'Information about the organization and exhibition of the brand list.',
                      jsonSchemaExamples: [{ from: 1, orderBy: 'name,desc', to: 10, total: 1399 }],
                    }),
                    data: Schema.Array(
                      Schema.Struct({
                        createdAt: Schema.String.annotate({
                          description: 'Date when the brand was created.',
                          jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                        }),
                        id: Schema.String.annotate({
                          description: 'Brand unique identifier number.',
                          jsonSchemaExamples: ['863'],
                        }),
                        isActive: Schema.Boolean.annotate({
                          description:
                            'The condition defines if the brand is active (`true`) or inactive (`false`).',
                          jsonSchemaExamples: [false],
                        }),
                        name: Schema.String.annotate({
                          description: 'Brand Name.',
                          jsonSchemaExamples: ['Zwilling'],
                        }),
                        updatedAt: Schema.String.annotate({
                          description: 'Last date when the brand was updated.',
                          jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [
                          {
                            createdAt: '2021-01-18T14:41:45.696488+00:00',
                            displayOnMenu: false,
                            id: '863',
                            isActive: false,
                            name: 'Zwilling',
                            score: 0,
                            updatedAt: '2021-01-18T14:41:45.696488+00:00',
                          },
                        ],
                      }),
                    ).annotate({ description: "List with information about the store's brands." }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get List of Brands',
      tags: ['Brand'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['tshirt'] })),
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          orderBy: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['status,asc;name,asc'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Zwilling'] })),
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
  .post(
    '/api/catalog-seller-portal/brands',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Creates a new brand.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n  "name": "Zwilling",\r\n  "isActive": true\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "id": "20",\r\n  "name": "Zwilling",\r\n  "isActive": true,\r\n  "createdAt": "2021-05-17T15:20:36.077253+00:00",\r\n  "updatedAt": "2021-01-18T14:41:45.696488+00:00"\r\n}\r\n```',
      operationId: 'PostBrand',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                createdAt: '2021-05-17T15:20:36.077253+00:00',
                id: '863',
                isActive: true,
                name: 'Zwilling',
                updatedAt: '2021-01-18T14:41:45.696488+00:00',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    createdAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Date when the brand was created.',
                        jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Brand unique identifier number.',
                        jsonSchemaExamples: ['863'],
                      }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'The condition defines if the brand is active (`true`) or inactive (`false`).',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Brand Name.',
                        jsonSchemaExamples: ['Zwilling'],
                      }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Last date when the brand was updated.',
                        jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Brand',
      tags: ['Brand'],
    }),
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
        Schema.Struct({
          isActive: Schema.Boolean.annotate({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'Brand Name.',
            jsonSchemaExamples: ['Zwilling'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/brands/:brandId',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about a brand by its ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "id": "863",\r\n  "name": "Zwilling",\r\n  "isActive": false,\r\n  "createdAt": "2021-01-18T14:41:45.696488+00:00",\r\n  "updatedAt": "2021-01-18T14:41:45.696488+00:00"\r\n}\r\n```',
      operationId: 'GetBrand',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                createdAt: '2021-01-18T14:41:45.696488+00:00',
                id: '863',
                isActive: false,
                name: 'Zwilling',
                updatedAt: '2021-01-18T14:41:45.696488+00:00',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    createdAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Date when the brand was created.',
                        jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Brand unique identifier number.',
                        jsonSchemaExamples: ['863'],
                      }),
                    ),
                    isActive: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'The condition defines if the brand is active (`true`) or inactive (`false`).',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Brand Name.',
                        jsonSchemaExamples: ['Zwilling'],
                      }),
                    ),
                    updatedAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Last date when the brand was updated.',
                        jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                      }),
                    ),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        createdAt: '2021-01-18T14:41:45.696488+00:00',
                        id: '863',
                        isActive: false,
                        name: 'Zwilling',
                        updatedAt: '2021-01-18T14:41:45.696488+00:00',
                      },
                    ],
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Brand by ID',
      tags: ['Brand'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['863'] }) }),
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
  .put(
    '/api/catalog-seller-portal/brands/:brandId',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Updates an existing brand. \r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n  "id": "20",\r\n  "name": "Zwilling",\r\n  "isActive": true\r\n}\r\n```',
      operationId: 'PutBrand',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update Brand',
      tags: ['Brand'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ brandId: Schema.String.annotate({ jsonSchemaExamples: ['20'] }) }),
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
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'Brand unique identifier number.',
            jsonSchemaExamples: ['20'],
          }),
          isActive: Schema.Boolean.annotate({
            description:
              'The condition defines if the brand is active (`true`) or inactive (`false`).',
            jsonSchemaExamples: [true],
          }),
          name: Schema.String.annotate({
            description: 'Brand Name.',
            jsonSchemaExamples: ['Zwilling'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about the category tree from the store.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "roots": [\r\n        {\r\n            "value": {\r\n                "id": "2",\r\n                "name": "Departamento Artesanato",\r\n                "isActive": true\r\n            },\r\n            "children": [\r\n                {\r\n                    "value": {\r\n                        "id": "3",\r\n                        "name": "Artesanato de Barro",\r\n                        "isActive": false\r\n                    },\r\n                    "children": [\r\n                        {\r\n                            "value": {\r\n                                "id": "4",\r\n                                "name": "Artesanato de Barro Vermelho",\r\n                                "isActive": false\r\n                            },\r\n                            "children": []\r\n                        }\r\n                    ]\r\n                }\r\n            ]\r\n        },\r\n        {\r\n            "value": {\r\n                "id": "5",\r\n                "name": "Perfumes",\r\n                "isActive": false\r\n            },\r\n            "children": [\r\n                {\r\n                    "value": {\r\n                        "id": "6",\r\n                        "name": "Perfume Feminino",\r\n                        "isActive": false\r\n                    },\r\n                    "children": []\r\n                },\r\n                {\r\n                    "value": {\r\n                        "id": "7",\r\n                        "name": "Perfume Masculino",\r\n                        "isActive": false,\r\n                        "displayOnMenu": false,\r\n                        "score": 0,\r\n                        "filterByBrand": false,\r\n                        "isClickable": false\r\n                    },\r\n                    "children": []\r\n                }\r\n            ]\r\n        }\r\n    ],\r\n    "createdAt": "2021-08-16T20:57:13.070813Z",\r\n    "updatedAt": "2022-07-07T14:24:56.416337Z"\r\n}\r\n```',
      operationId: 'GetCategoryTree',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                createdAt: '2021-08-16T20:57:13.070813Z',
                roots: [
                  {
                    children: [
                      {
                        children: [
                          {
                            children: [],
                            value: {
                              id: '4',
                              isActive: false,
                              name: 'Artesanato de Barro Vermelho',
                            },
                          },
                        ],
                        value: { id: '3', isActive: false, name: 'Artesanato de Barro' },
                      },
                    ],
                    value: { id: '2', isActive: true, name: 'Departamento Artesanato' },
                  },
                  {
                    children: [
                      {
                        children: [],
                        value: { id: '6', isActive: false, name: 'Perfume Feminino' },
                      },
                      {
                        children: [],
                        value: {
                          displayOnMenu: false,
                          filterByBrand: false,
                          id: '7',
                          isActive: false,
                          isClickable: false,
                          name: 'Perfume Masculino',
                          score: 0,
                        },
                      },
                    ],
                    value: { id: '5', isActive: false, name: 'Perfumes' },
                  },
                ],
                updatedAt: '2022-07-07T14:24:56.416337Z',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    createdAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Date when the category tree was created.',
                        jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                      }),
                    ),
                    roots: Schema.Array(
                      Schema.Struct({
                        children: Schema.Array(
                          Schema.Struct({
                            value: Schema.Struct({
                              id: Schema.String.annotate({
                                description: 'Children category unique identifier number.',
                              }),
                              isActive: Schema.Boolean.annotate({
                                description:
                                  'The condition defines if the children category is active (`true`) or inactive (`false`).',
                                jsonSchemaExamples: [false],
                              }),
                              name: Schema.String.annotate({
                                description: 'Children category Name.',
                                jsonSchemaExamples: ['Perfumes'],
                              }),
                            }).annotate({
                              description: 'Object with values of a children category.',
                              jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [
                              { value: { id: '2', isActive: false, name: 'Perfumes' } },
                            ],
                          }),
                        ).annotate({
                          description: 'List of all children categories of the parent category.',
                          jsonSchemaExamples: [
                            [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                          ],
                        }),
                        value: Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Category unique identifier number.',
                            jsonSchemaExamples: ['1'],
                          }),
                          isActive: Schema.Boolean.annotate({
                            description:
                              'The condition defines if the category is active (`true`) or inactive (`false`).',
                            jsonSchemaExamples: [false],
                          }),
                          name: Schema.String.annotate({
                            description: 'Category Name.',
                            jsonSchemaExamples: ['sandboxintegracao'],
                          }),
                        }).annotate({
                          description: 'Object with values of a category.',
                          jsonSchemaExamples: [
                            { id: '1', isActive: false, name: 'sandboxintegracao' },
                          ],
                        }),
                      }),
                    ).annotate({
                      description: 'List of all categories of the store.',
                      jsonSchemaExamples: [
                        [
                          {
                            children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                            value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                          },
                        ],
                      ],
                    }),
                    updatedAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Last date when the category tree was updated.',
                        jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Category Tree',
      tags: ['Category'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          depth: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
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
  .put(
    '/api/catalog-seller-portal/category-tree',
    describeRoute({
      deprecated: false,
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Updates the existing categories in the category tree.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n  "roots": [\r\n    {\r\n      "value": {\r\n        "id": "2",\r\n        "name": "Departamento Artesanato",\r\n        "isActive": true\r\n      },\r\n      "children": [\r\n        {\r\n          "value": {\r\n            "id": "3",\r\n            "name": "Artesanato de Barro",\r\n            "isActive": false\r\n          },\r\n          "children": [\r\n            {\r\n              "value": {\r\n                "id": "4",\r\n                "name": "Artesanato de Barro Vermelho",\r\n                "isActive": false\r\n              },\r\n              "children": []\r\n            }\r\n          ]\r\n        }\r\n      ]\r\n    },\r\n    {\r\n      "value": {\r\n        "id": "5",\r\n        "name": "Perfumes",\r\n        "isActive": false\r\n      },\r\n      "children": [\r\n        {\r\n          "value": {\r\n            "id": "6",\r\n            "name": "Perfume Feminino",\r\n            "isActive": false\r\n          },\r\n          "children": []\r\n        },\r\n        {\r\n          "value": {\r\n            "id": "7",\r\n            "name": "Perfume Masculino",\r\n            "isActive": false,\r\n            "displayOnMenu": false,\r\n            "score": 0,\r\n            "filterByBrand": false,\r\n            "isClickable": false\r\n          },\r\n          "children": []\r\n        }\r\n      ]\r\n    }\r\n  ]\r\n}\r\n```',
      operationId: 'UpdateCategoryTree',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update Category Tree',
      tags: ['Category'],
    }),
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
        Schema.Struct({
          roots: Schema.Array(
            Schema.Struct({
              children: Schema.Array(
                Schema.Struct({
                  value: Schema.Struct({
                    id: Schema.String.annotate({
                      description: 'Children category unique identifier number.',
                    }),
                    isActive: Schema.Boolean.annotate({
                      description:
                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                      jsonSchemaExamples: [false],
                    }),
                    name: Schema.String.annotate({
                      description: 'Children category Name.',
                      jsonSchemaExamples: ['Perfumes'],
                    }),
                  }).annotate({
                    description: 'Object with values of a children category.',
                    jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                  }),
                }).annotate({
                  jsonSchemaExamples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                }),
              ).annotate({
                description: 'List of all children categories of the parent category.',
                jsonSchemaExamples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
              }),
              value: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Category unique identifier number.',
                  jsonSchemaExamples: ['1'],
                }),
                isActive: Schema.Boolean.annotate({
                  description:
                    'The condition defines if the category is active (`true`) or inactive (`false`).',
                  jsonSchemaExamples: [false],
                }),
                name: Schema.String.annotate({
                  description: 'Category Name.',
                  jsonSchemaExamples: ['sandboxintegracao'],
                }),
              }).annotate({
                description: 'Object with values of a category.',
                jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
              }),
            }),
          ).annotate({
            description: 'List of all categories of the store.',
            jsonSchemaExamples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/catalog-seller-portal/category-tree/categories',
    describeRoute({
      deprecated: false,
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Creates a new category.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n  "parentId": "567",\r\n  "Name": "Beauty"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "value": {\r\n    "id": "1",\r\n    "name": "Beauty",\r\n    "isActive": false\r\n  },\r\n  "children": [\r\n    {\r\n      "value": {\r\n        "id": "2",\r\n        "name": "Perfumes",\r\n        "isActive": false\r\n      }\r\n    }\r\n  ]\r\n}\r\n```',
      operationId: 'CreateCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                value: { id: '1', isActive: false, name: 'Beauty' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    children: Schema.Array(
                      Schema.Struct({
                        value: Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Children category unique identifier number.',
                          }),
                          isActive: Schema.Boolean.annotate({
                            description:
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            jsonSchemaExamples: [false],
                          }),
                          name: Schema.String.annotate({
                            description: 'Children category Name.',
                            jsonSchemaExamples: ['Perfumes'],
                          }),
                        }).annotate({
                          description: 'Object with values of a children category.',
                          jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [
                          { value: { id: '2', isActive: false, name: 'Perfumes' } },
                        ],
                      }),
                    ).annotate({
                      description: 'List of all children categories of the parent category.',
                      jsonSchemaExamples: [
                        [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                      ],
                    }),
                    value: Schema.Struct({
                      id: Schema.String.annotate({
                        description: 'Category unique identifier number.',
                        jsonSchemaExamples: ['1'],
                      }),
                      isActive: Schema.Boolean.annotate({
                        description:
                          'The condition defines if the category is active (`true`) or inactive (`false`).',
                        jsonSchemaExamples: [false],
                      }),
                      name: Schema.String.annotate({
                        description: 'Category Name.',
                        jsonSchemaExamples: ['sandboxintegracao'],
                      }),
                    }).annotate({
                      description: 'Object with values of a category.',
                      jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Category',
      tags: ['Category'],
    }),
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
        Schema.Struct({
          Name: Schema.String.annotate({
            description: 'Category name.',
            jsonSchemaExamples: ['Beauty'],
          }),
          parentId: Schema.String.annotate({
            description: 'Parent category unique identifier number.',
            jsonSchemaExamples: ['567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/category-tree/categories/:categoryId',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about a category by its ID. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "value": {\r\n    "id": "1",\r\n    "name": "sandboxintegracao",\r\n    "isActive": false\r\n  },\r\n  "children": [\r\n    {\r\n      "value": {\r\n        "id": "2",\r\n        "name": "Perfumes",\r\n        "isActive": false\r\n      }\r\n    }\r\n  ]\r\n}\r\n```',
      operationId: 'Getbyid',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                value: { id: '1', isActive: false, name: 'sandboxintegracao' },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    children: Schema.Array(
                      Schema.Struct({
                        value: Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Children category unique identifier number.',
                            jsonSchemaExamples: ['234'],
                          }),
                          isActive: Schema.Boolean.annotate({
                            description:
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            jsonSchemaExamples: [false],
                          }),
                          name: Schema.String.annotate({
                            description: 'Children category Name.',
                            jsonSchemaExamples: ['Perfumes'],
                          }),
                        }).annotate({
                          description: 'Object with values of a children category.',
                          jsonSchemaExamples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                        }),
                      }).annotate({
                        jsonSchemaExamples: [
                          { value: { id: '2', isActive: false, name: 'Perfumes' } },
                        ],
                      }),
                    ).annotate({
                      description: 'List of all children categories of the parent category.',
                      jsonSchemaExamples: [
                        [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                      ],
                    }),
                    value: Schema.Struct({
                      id: Schema.String.annotate({
                        description: 'Category unique identifier number.',
                        jsonSchemaExamples: ['1'],
                      }),
                      isActive: Schema.Boolean.annotate({
                        description:
                          'The condition defines if the category is active (`true`) or inactive (`false`).',
                        jsonSchemaExamples: [false],
                      }),
                      name: Schema.String.annotate({
                        description: 'Category Name.',
                        jsonSchemaExamples: ['sandboxintegracao'],
                      }),
                    }).annotate({
                      description: 'Object with values of a category.',
                      jsonSchemaExamples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Category by ID',
      tags: ['Category'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ categoryId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
  .post(
    '/api/catalog-seller-portal/products',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Creates a new product and its SKUs. \r\n\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "status": "active",\r\n    "name": "VTEX 10 Shirt",\r\n    "description": "Shirt number 10 by VTEX.",\r\n    "brandId": "1",\r\n    "categoryIds": [\r\n        "732"\r\n    ],\r\n    "specs": [\r\n        {\r\n            "name": "Color",\r\n            "values": [\r\n                "Black",\r\n                "White"\r\n            ]\r\n        },\r\n        {\r\n            "name": "Size",\r\n            "values": [\r\n                "S",\r\n                "M",\r\n                "L"\r\n            ]\r\n        }\r\n    ],\r\n    "attributes": [\r\n        {\r\n            "name": "Fabric",\r\n            "value": "Cotton"\r\n        },\r\n        {\r\n            "name": "Gender",\r\n            "value": "Feminine"\r\n        }\r\n    ],\r\n    "slug": "/vtex-shirt",\r\n    "images": [\r\n        {\r\n            "id": "vtex_logo.jpg",\r\n            "url": "https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg",\r\n            "alt": "VTEX"\r\n        }\r\n    ],\r\n    "skus": [\r\n        {\r\n            "name": "VTEX Shirt Black Size S",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234567",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "Black"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "S"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        },\r\n        {\r\n            "name": "VTEX Shirt White Size L",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234568",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "White"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "L"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        }\r\n    ],\r\n    "origin": "vtxleo7778",\r\n    "transportModal": "110",\r\n    "taxCode": "234"\r\n}\r\n```\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "id": "189371",\r\n    "status": "active",\r\n    "name": "VTEX 10 Shirt",\r\n    "brandId": "1",\r\n    "brandName": "AOC",\r\n    "categoryIds": [\r\n        "732"\r\n    ],\r\n    "categoryNames": [\r\n        "/Men/Acessories/"\r\n    ],\r\n    "specs": [\r\n        {\r\n            "name": "Color",\r\n            "values": [\r\n                "Black",\r\n                "White"\r\n            ]\r\n        },\r\n        {\r\n            "name": "Size",\r\n            "values": [\r\n                "S",\r\n                "M",\r\n                "L"\r\n            ]\r\n        }\r\n    ],\r\n    "attributes": [\r\n        {\r\n            "name": "Fabric",\r\n            "value": "Cotton"\r\n        },\r\n        {\r\n            "name": "Gender",\r\n            "value": "Feminine"\r\n        }\r\n    ],\r\n    "slug": "/vtex-shirt",\r\n    "images": [\r\n        {\r\n            "id": "vtex_logo.jpg",\r\n            "url": "https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg",\r\n            "alt": "VTEX"\r\n        }\r\n    ],\r\n    "skus": [\r\n        {\r\n            "id": "182907",\r\n            "name": "VTEX Shirt Black Size S",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234567",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "Black"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "S"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        },\r\n        {\r\n            "id": "182908",\r\n            "name": "VTEX Shirt White Size L",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234568",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "White"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "L"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        }\r\n    ],\r\n    "origin": "vtxleo7778",\r\n    "transportModal": "110",\r\n    "taxCode": "234",\r\n    "createdAt": "2022-11-01T14:15:54.262702Z",\r\n    "updatedAt": "2022-11-01T14:15:54.262702Z"\r\n}\r\n```',
      operationId: 'PostProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                attributes: [
                  { name: 'Fabric', value: 'Cotton' },
                  { name: 'Gender', value: 'Feminine' },
                ],
                brandId: '1',
                brandName: 'AOC',
                categoryIds: ['732'],
                categoryNames: ['/sandboxintegracao/Acessórios/'],
                createdAt: '2021-01-18T14:41:45.696488+00:00',
                id: '189371',
                images: [
                  {
                    alt: 'VTEX',
                    id: 'vtex_logo.jpg',
                    url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  },
                ],
                name: 'VTEX 10 Shirt',
                origin: 'vtxleo7778',
                skus: [
                  {
                    dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                    externalId: '1909621862',
                    id: '182907',
                    images: ['vtex_logo.jpg'],
                    isActive: true,
                    manufacturerCode: '1234567',
                    specs: [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                    weight: 300,
                  },
                  {
                    dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                    externalId: '1909621862',
                    id: '182908',
                    images: ['vtex_logo.jpg'],
                    isActive: true,
                    manufacturerCode: '1234568',
                    specs: [
                      { name: 'Color', value: 'White' },
                      { name: 'Size', value: 'L' },
                    ],
                    weight: 300,
                  },
                ],
                slug: '/vtex-shirt',
                specs: [
                  { name: 'Color', values: ['Black', 'White'] },
                  { name: 'Size', values: ['S', 'M', 'L'] },
                ],
                status: 'active',
                taxCode: null,
                transportModal: null,
                updatedAt: '2021-01-18T14:41:45.696488+00:00',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Attribute name.',
                          jsonSchemaExamples: ['Fabric'],
                        }),
                        value: Schema.String.annotate({
                          description: 'Attribute value.',
                          jsonSchemaExamples: ['Cotton'],
                        }),
                      }),
                    ).annotate({
                      description:
                        'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                      jsonSchemaExamples: [
                        [
                          { name: 'Fabric', value: 'Cotton' },
                          { name: 'Gender', value: 'Feminine' },
                        ],
                      ],
                    }),
                    brandId: Schema.String.annotate({
                      description: "Product's Brand unique identifier number.",
                      jsonSchemaExamples: ['1'],
                    }),
                    brandName: Schema.String.annotate({
                      description: 'Name of the Brand associated with the product.',
                      jsonSchemaExamples: ['AOC'],
                    }),
                    categoryIds: Schema.Array(Schema.String).annotate({
                      description:
                        "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                      jsonSchemaExamples: [['732']],
                    }),
                    categoryNames: Schema.Array(Schema.String).annotate({
                      description: "Names of the product's categories, displayed in a path format.",
                      jsonSchemaExamples: [['/Men/Acessories/']],
                    }),
                    createdAt: Schema.String.annotate({
                      description: 'Date when the product was created.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                    externalId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Product reference unique identifier number in the store.',
                        jsonSchemaExamples: ['sandboxintegracao-310117347'],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "Product's unique identifier number.",
                        jsonSchemaExamples: ['189371'],
                      }),
                    ),
                    images: Schema.Array(
                      Schema.Struct({
                        alt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Image alternative description.',
                            jsonSchemaExamples: ['imagem'],
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'Image ID.',
                          jsonSchemaExamples: ['vtex_logo.jpg'],
                        }),
                        url: Schema.String.annotate({
                          description:
                            'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                          jsonSchemaExamples: [
                            'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          ],
                        }),
                      }),
                    ).annotate({
                      description: 'Information of the images of the product.',
                      jsonSchemaExamples: [
                        [
                          {
                            alt: 'imagem',
                            id: 'vtex_logo.jpg',
                            url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          },
                        ],
                      ],
                    }),
                    name: Schema.String.annotate({
                      description:
                        'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                      jsonSchemaExamples: ['VTEX 10 Shirt'],
                    }),
                    origin: Schema.String.annotate({
                      description:
                        'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                      jsonSchemaExamples: ['vtxleo7778'],
                    }),
                    skus: Schema.Array(
                      Schema.Struct({
                        dimensions: Schema.Struct({
                          height: Schema.Number.annotate({
                            description: 'SKU height.',
                            jsonSchemaExamples: [2.1],
                          }),
                          length: Schema.Number.annotate({
                            description: 'SKU length.',
                            jsonSchemaExamples: [1.6],
                          }),
                          width: Schema.Number.annotate({
                            description: 'SKU width.',
                            jsonSchemaExamples: [1.5],
                          }),
                        }).annotate({
                          description: 'SKU dimensions.',
                          jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                        }),
                        ean: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                            jsonSchemaExamples: ['978-1909621862'],
                          }),
                        ),
                        externalId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Unique reference code created to improve the store's organization. This is not a required field.",
                            jsonSchemaExamples: ['1909621862'],
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'SKU unique identifier number.',
                          jsonSchemaExamples: ['182907'],
                        }),
                        images: Schema.Array(Schema.Unknown).annotate({
                          description: "SKU's images IDs.",
                          jsonSchemaExamples: [['vtex_logo.jpg']],
                        }),
                        isActive: Schema.Boolean.annotate({
                          description: 'If the SKU is active (`true`) or inactive (`false`).',
                          jsonSchemaExamples: [false],
                        }),
                        manufacturerCode: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'SKU reference code in the store.',
                            jsonSchemaExamples: ['1234567'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                            jsonSchemaExamples: ['VTEX Shirt Black Size S'],
                          }),
                        ),
                        specs: Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.String.annotate({
                                description: "SKU's specification name.",
                                jsonSchemaExamples: ['Color'],
                              }),
                              value: Schema.String.annotate({
                                description: "SKU's specification values.",
                                jsonSchemaExamples: ['Black'],
                              }),
                            }),
                          ),
                        ).annotate({
                          description:
                            'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                          jsonSchemaExamples: [
                            [
                              { name: 'Color', value: 'Black' },
                              { name: 'Size', value: 'S' },
                            ],
                          ],
                        }),
                        weight: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'SKU weight.',
                          jsonSchemaExamples: [300],
                        }),
                      }),
                    ).annotate({
                      description: 'SKUs of the product.',
                      jsonSchemaExamples: [
                        [
                          {
                            dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                            ean: '978-1909621862',
                            externalId: '1909621862',
                            id: '182907',
                            images: ['vtex_logo.jpg'],
                            isActive: true,
                            manufacturerCode: '1234567',
                            name: 'VTEX Shirt Black Size S',
                            specs: [
                              { name: 'Color', value: 'Black' },
                              { name: 'Size', value: 'S' },
                            ],
                            weight: 300,
                          },
                          {
                            dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                            ean: '978-1909621862',
                            externalId: '1909621862',
                            id: '182908',
                            images: ['vtex_logo.jpg'],
                            isActive: true,
                            manufacturerCode: '1234568',
                            name: 'VTEX Shirt White Size L',
                            specs: [
                              { name: 'Color', value: 'White' },
                              { name: 'Size', value: 'L' },
                            ],
                            weight: 300,
                          },
                        ],
                      ],
                    }),
                    slug: Schema.String.annotate({
                      description: 'Reference of the product in the URL of the store.',
                      jsonSchemaExamples: ['/vtex-shirt'],
                    }),
                    specs: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Specification name.',
                          jsonSchemaExamples: ['Color'],
                        }),
                        values: Schema.Array(Schema.String).annotate({
                          description: 'Specification values.',
                          jsonSchemaExamples: [['Black', 'White']],
                        }),
                      }),
                    ).annotate({
                      description:
                        'Specifications that will differentiate the possible product SKUs.',
                      jsonSchemaExamples: [
                        [
                          { name: 'Color', values: ['Black', 'White'] },
                          { name: 'Size', values: ['S', 'M', 'L'] },
                        ],
                      ],
                    }),
                    status: Schema.String.annotate({
                      description:
                        'Status of the product. Its values can be `active` or `inactive`.',
                      jsonSchemaExamples: ['active'],
                    }),
                    taxCode: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Product tax code.',
                        jsonSchemaExamples: ['123'],
                      }),
                    ),
                    transportModal: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Transport modal of the product.',
                        jsonSchemaExamples: ['1'],
                      }),
                    ),
                    updatedAt: Schema.String.annotate({
                      description: 'Last date when the product was updated.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
        '204': { description: 'No Content' },
      },
      summary: 'Create Product',
      tags: ['Product'],
    }),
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
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
              jsonSchemaExamples: ['Descrição camiseta VTEX'],
            }),
          ),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['VTEX Shirt'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'If the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.String.annotate({
                description:
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                jsonSchemaExamples: ['VTEX Shirt Black Size S'],
              }),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  images: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:param',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about a product by its external ID, SKU ID, SKU external ID or product slug. The response also has information about the product\'s SKUs. \r\n## Response body example\r\n\r\n```json\r\n{\r\n    "id": "189371",\r\n    "status": "active",\r\n    "name": "VTEX 10 Shirt",\r\n    "brandId": "1",\r\n    "brandName": "AOC",\r\n    "categoryIds": [\r\n        "732"\r\n    ],\r\n    "categoryNames": [\r\n        "/sandboxintegracao/Acessórios/"\r\n    ],\r\n    "specs": [\r\n        {\r\n            "name": "Color",\r\n            "values": [\r\n                "Black",\r\n                "White"\r\n            ]\r\n        },\r\n        {\r\n            "name": "Size",\r\n            "values": [\r\n                "S",\r\n                "M",\r\n                "L"\r\n            ]\r\n        }\r\n    ],\r\n    "attributes": [\r\n        {\r\n            "name": "Fabric",\r\n            "value": "Cotton"\r\n        },\r\n        {\r\n            "name": "Gender",\r\n            "value": "Feminine"\r\n        }\r\n    ],\r\n    "slug": "/vtex-shirt",\r\n    "images": [\r\n        {\r\n            "id": "vtex_logo.jpg",\r\n            "url": "https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg",\r\n            "alt": "VTEX"\r\n        }\r\n    ],\r\n    "skus": [\r\n        {\r\n            "id": "182907",\r\n            "name": "VTEX Shirt Black Size S",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234567",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "Black"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "S"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        },\r\n        {\r\n            "id": "182908",\r\n            "name": "VTEX Shirt White Size L",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234568",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "White"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "L"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        }\r\n    ],\r\n    "transportModal": "123",\r\n    "taxCode": "100",\r\n    "origin": "vtxleo7778",\r\n    "createdAt": "2022-10-31T16:28:25.578067Z",\r\n    "updatedAt": "2022-10-31T16:28:25.578067Z"\r\n}\r\n```',
      operationId: 'GetProductQuery',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                attributes: [
                  { name: 'Fabric', value: 'Cotton' },
                  { name: 'Gender', value: 'Feminine' },
                ],
                brandId: '1',
                brandName: 'AOC',
                categoryIds: ['732'],
                categoryNames: ['/Men/Acessories/'],
                createdAt: '2022-10-31T16:28:25.578067Z',
                id: '189371',
                images: [
                  {
                    alt: 'VTEX',
                    id: 'vtex_logo.jpg',
                    url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  },
                ],
                name: 'VTEX 10 Shirt',
                origin: 'vtxleo7778',
                skus: [
                  {
                    dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                    externalId: '1909621862',
                    id: '182907',
                    images: ['vtex_logo.jpg'],
                    isActive: true,
                    manufacturerCode: '1234567',
                    name: 'VTEX Shirt Black Size S',
                    specs: [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                    weight: 300,
                  },
                  {
                    dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                    externalId: '1909621862',
                    id: '182908',
                    images: ['vtex_logo.jpg'],
                    isActive: true,
                    manufacturerCode: '1234568',
                    name: 'VTEX Shirt White Size L',
                    specs: [
                      { name: 'Color', value: 'White' },
                      { name: 'Size', value: 'L' },
                    ],
                    weight: 300,
                  },
                ],
                slug: '/vtex-shirt',
                specs: [
                  { name: 'Color', values: ['Black', 'White'] },
                  { name: 'Size', values: ['S', 'M', 'L'] },
                ],
                status: 'active',
                taxCode: '100',
                transportModal: '123',
                updatedAt: '2022-10-31T16:28:25.578067Z',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Attribute name.',
                          jsonSchemaExamples: ['Fabric'],
                        }),
                        value: Schema.String.annotate({
                          description: 'Attribute value.',
                          jsonSchemaExamples: ['Cotton'],
                        }),
                      }),
                    ).annotate({
                      description:
                        'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                      jsonSchemaExamples: [
                        [
                          { name: 'Fabric', value: 'Cotton' },
                          { name: 'Gender', value: 'Feminine' },
                        ],
                      ],
                    }),
                    brandId: Schema.String.annotate({
                      description: "Product's Brand unique identifier number.",
                      jsonSchemaExamples: ['1'],
                    }),
                    brandName: Schema.String.annotate({
                      description: 'Name of the Brand associated with the product.',
                      jsonSchemaExamples: ['AOC'],
                    }),
                    categoryIds: Schema.Array(Schema.String).annotate({
                      description:
                        "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                      jsonSchemaExamples: [['732']],
                    }),
                    categoryNames: Schema.Array(Schema.String).annotate({
                      description: "Names of the product's categories, displayed in a path format.",
                      jsonSchemaExamples: [['/Men/Acessories/']],
                    }),
                    createdAt: Schema.String.annotate({
                      description: 'Date when the product was created.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                    externalId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Product reference unique identifier number in the store.',
                        jsonSchemaExamples: ['sandboxintegracao-310117347'],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "Product's unique identifier number.",
                        jsonSchemaExamples: ['189371'],
                      }),
                    ),
                    images: Schema.Array(
                      Schema.Struct({
                        alt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Image alternative description.',
                            jsonSchemaExamples: ['imagem'],
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'Image ID.',
                          jsonSchemaExamples: ['vtex_logo.jpg'],
                        }),
                        url: Schema.String.annotate({
                          description:
                            'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                          jsonSchemaExamples: [
                            'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          ],
                        }),
                      }),
                    ).annotate({
                      description: 'Information of the images of the product.',
                      jsonSchemaExamples: [
                        [
                          {
                            alt: 'imagem',
                            id: 'vtex_logo.jpg',
                            url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          },
                        ],
                      ],
                    }),
                    name: Schema.String.annotate({
                      description:
                        'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                      jsonSchemaExamples: ['Camiseta VTEX 10'],
                    }),
                    origin: Schema.String.annotate({
                      description:
                        'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                      jsonSchemaExamples: ['vtxleo7778'],
                    }),
                    skus: Schema.Array(
                      Schema.Struct({
                        dimensions: Schema.Struct({
                          height: Schema.Number.annotate({
                            description: 'SKU height.',
                            jsonSchemaExamples: [2.1],
                          }),
                          length: Schema.Number.annotate({
                            description: 'SKU length.',
                            jsonSchemaExamples: [1.6],
                          }),
                          width: Schema.Number.annotate({
                            description: 'SKU width.',
                            jsonSchemaExamples: [1.5],
                          }),
                        }).annotate({
                          description: 'SKU dimensions.',
                          jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                        }),
                        ean: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                            jsonSchemaExamples: ['978-1909621862'],
                          }),
                        ),
                        externalId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Unique reference code created to improve the store's organization. This is not a required field.",
                            jsonSchemaExamples: ['1909621862'],
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'SKU unique identifier number.',
                          jsonSchemaExamples: ['182907'],
                        }),
                        images: Schema.Array(Schema.Unknown).annotate({
                          description: "SKU's images IDs.",
                          jsonSchemaExamples: [['vtex_logo.jpg']],
                        }),
                        isActive: Schema.Boolean.annotate({
                          description: 'If the SKU is active (`true`) or inactive (`false`).',
                          jsonSchemaExamples: [false],
                        }),
                        manufacturerCode: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'SKU reference code in the store.',
                            jsonSchemaExamples: ['1234567'],
                          }),
                        ),
                        specs: Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.String.annotate({
                                description: "SKU's specification name.",
                                jsonSchemaExamples: ['Color'],
                              }),
                              value: Schema.String.annotate({
                                description: "SKU's specification values.",
                                jsonSchemaExamples: ['Black'],
                              }),
                            }),
                          ),
                        ).annotate({
                          description:
                            'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                          jsonSchemaExamples: [
                            [
                              { name: 'Color', value: 'Black' },
                              { name: 'Size', value: 'S' },
                            ],
                          ],
                        }),
                        weight: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'SKU weight.',
                          jsonSchemaExamples: [300],
                        }),
                      }),
                    ).annotate({
                      description: 'SKUs of the product.',
                      jsonSchemaExamples: [
                        [
                          {
                            dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                            ean: '978-1909621862',
                            externalId: '1909621862',
                            id: '182907',
                            images: ['vtex_logo.jpg'],
                            isActive: true,
                            manufacturerCode: '1234567',
                            specs: [
                              { name: 'Color', value: 'Black' },
                              { name: 'Size', value: 'S' },
                            ],
                            weight: 300,
                          },
                          {
                            dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                            ean: '978-1909621862',
                            externalId: '1909621862',
                            id: '182908',
                            images: ['vtex_logo.jpg'],
                            isActive: true,
                            manufacturerCode: '1234568',
                            specs: [
                              { name: 'Color', value: 'White' },
                              { name: 'Size', value: 'L' },
                            ],
                            weight: 300,
                          },
                        ],
                      ],
                    }),
                    slug: Schema.String.annotate({
                      description: 'Reference of the product in the URL of the store.',
                      jsonSchemaExamples: ['/vtex-shirt'],
                    }),
                    specs: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Specification name.',
                          jsonSchemaExamples: ['Color'],
                        }),
                        values: Schema.Array(Schema.String).annotate({
                          description: 'Specification values.',
                          jsonSchemaExamples: [['Black', 'White']],
                        }),
                      }),
                    ).annotate({
                      description:
                        'Specifications that will differentiate the possible product SKUs.',
                      jsonSchemaExamples: [
                        [
                          { name: 'Color', values: ['Black', 'White'] },
                          { name: 'Size', values: ['S', 'M', 'L'] },
                        ],
                      ],
                    }),
                    status: Schema.String.annotate({
                      description:
                        'Status of the product. Its values can be `active` or `inactive`.',
                      jsonSchemaExamples: ['active'],
                    }),
                    taxCode: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Product tax code.',
                        jsonSchemaExamples: ['123'],
                      }),
                    ),
                    transportModal: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Transport modal of the product.',
                        jsonSchemaExamples: ['1'],
                      }),
                    ),
                    updatedAt: Schema.String.annotate({
                      description: 'Last date when the product was updated.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product by external ID,  SKU ID, SKU external ID or slug',
      tags: ['Product'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          param: Schema.String.annotate({ jsonSchemaExamples: ['external-id=189371'] }),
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
    '/api/catalog-seller-portal/products/:productId',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about a product by its ID. The response also has information about the product\'s SKUs. \r\n\r\n ## Response body example\r\n\r\n```json\r\n{\r\n    "id": "189371",\r\n    "status": "active",\r\n    "name": "VTEX 10 Shirt",\r\n    "brandId": "1",\r\n    "brandName": "AOC",\r\n    "categoryIds": [\r\n        "732"\r\n    ],\r\n    "categoryNames": [\r\n        "/sandboxintegracao/Acessórios/"\r\n    ],\r\n    "specs": [\r\n        {\r\n            "name": "Color",\r\n            "values": [\r\n                "Black",\r\n                "White"\r\n            ]\r\n        },\r\n        {\r\n            "name": "Size",\r\n            "values": [\r\n                "S",\r\n                "M",\r\n                "L"\r\n            ]\r\n        }\r\n    ],\r\n    "attributes": [\r\n        {\r\n            "name": "Fabric",\r\n            "value": "Cotton"\r\n        },\r\n        {\r\n            "name": "Gender",\r\n            "value": "Feminine"\r\n        }\r\n    ],\r\n    "slug": "/vtex-shirt",\r\n    "images": [\r\n        {\r\n            "id": "vtex_logo.jpg",\r\n            "url": "https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg",\r\n            "alt": "VTEX"\r\n        }\r\n    ],\r\n    "skus": [\r\n        {\r\n            "id": "182907",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234567",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "Black"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "S"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        },\r\n        {\r\n            "id": "182908",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234568",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "White"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "L"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        }\r\n    ],\r\n    "transportModal": "123",\r\n    "taxCode": "100",\r\n    "origin": "vtxleo7778",\r\n    "createdAt": "2022-10-31T16:28:25.578067Z",\r\n    "updatedAt": "2022-10-31T17:09:12.639088Z"\r\n}\r\n```',
      operationId: 'GetProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                attributes: [
                  { name: 'Fabric', value: 'Cotton' },
                  { name: 'Gender', value: 'Feminine' },
                ],
                brandId: '1',
                brandName: 'AOC',
                categoryIds: ['732'],
                categoryNames: ['/sandboxintegracao/Acessórios/'],
                createdAt: '2022-10-31T16:28:25.578067Z',
                id: '189371',
                images: [
                  {
                    alt: 'VTEX',
                    id: 'vtex_logo.jpg',
                    url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  },
                ],
                name: 'VTEX 10 Shirt',
                origin: 'vtxleo7778',
                skus: [
                  {
                    dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                    externalId: '1909621862',
                    id: '182907',
                    images: ['vtex_logo.jpg'],
                    isActive: true,
                    manufacturerCode: '1234567',
                    specs: [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                    weight: 300,
                  },
                  {
                    dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                    externalId: '1909621862',
                    id: '182908',
                    images: ['vtex_logo.jpg'],
                    isActive: true,
                    manufacturerCode: '1234568',
                    specs: [
                      { name: 'Color', value: 'White' },
                      { name: 'Size', value: 'L' },
                    ],
                    weight: 300,
                  },
                ],
                slug: '/vtex-shirt',
                specs: [
                  { name: 'Color', values: ['Black', 'White'] },
                  { name: 'Size', values: ['S', 'M', 'L'] },
                ],
                status: 'active',
                taxCode: '100',
                transportModal: '123',
                updatedAt: '2022-10-31T17:09:12.639088Z',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    attributes: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Attribute name.',
                          jsonSchemaExamples: ['Fabric'],
                        }),
                        value: Schema.String.annotate({
                          description: 'Attribute value.',
                          jsonSchemaExamples: ['Cotton'],
                        }),
                      }),
                    ).annotate({
                      description:
                        'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                      jsonSchemaExamples: [
                        [
                          { name: 'Fabric', value: 'Cotton' },
                          { name: 'Gender', value: 'Feminine' },
                        ],
                      ],
                    }),
                    brandId: Schema.String.annotate({
                      description: "Product's Brand unique identifier number.",
                      jsonSchemaExamples: ['1'],
                    }),
                    brandName: Schema.String.annotate({
                      description: 'Name of the Brand associated with the product.',
                      jsonSchemaExamples: ['AOC'],
                    }),
                    categoryIds: Schema.Array(Schema.String).annotate({
                      description:
                        "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                      jsonSchemaExamples: [['732']],
                    }),
                    categoryNames: Schema.Array(Schema.String).annotate({
                      description: "Names of the product's categories, displayed in a path format.",
                      jsonSchemaExamples: [['/Men/Acessories/']],
                    }),
                    createdAt: Schema.String.annotate({
                      description: 'Date when the product was created.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                    externalId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Product reference unique identifier number in the store.',
                        jsonSchemaExamples: ['sandboxintegracao-310117347'],
                      }),
                    ),
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "Product's unique identifier number.",
                        jsonSchemaExamples: ['189371'],
                      }),
                    ),
                    images: Schema.Array(
                      Schema.Struct({
                        alt: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Image alternative description.',
                            jsonSchemaExamples: ['imagem'],
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'Image ID.',
                          jsonSchemaExamples: ['vtex_logo.jpg'],
                        }),
                        url: Schema.String.annotate({
                          description:
                            'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                          jsonSchemaExamples: [
                            'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          ],
                        }),
                      }),
                    ).annotate({
                      description: 'Information of the images of the product.',
                      jsonSchemaExamples: [
                        [
                          {
                            alt: 'imagem',
                            id: 'vtex_logo.jpg',
                            url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          },
                        ],
                      ],
                    }),
                    name: Schema.String.annotate({
                      description:
                        'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                      jsonSchemaExamples: ['Camiseta VTEX 10'],
                    }),
                    origin: Schema.String.annotate({
                      description:
                        'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                      jsonSchemaExamples: ['vtxleo7778'],
                    }),
                    skus: Schema.Array(
                      Schema.Struct({
                        dimensions: Schema.Struct({
                          height: Schema.Number.annotate({
                            description: 'SKU height.',
                            jsonSchemaExamples: [2.1],
                          }),
                          length: Schema.Number.annotate({
                            description: 'SKU length.',
                            jsonSchemaExamples: [1.6],
                          }),
                          width: Schema.Number.annotate({
                            description: 'SKU width.',
                            jsonSchemaExamples: [1.5],
                          }),
                        }).annotate({
                          description: 'SKU dimensions.',
                          jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
                        }),
                        ean: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                            jsonSchemaExamples: ['978-1909621862'],
                          }),
                        ),
                        externalId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              "Unique reference code created to improve the store's organization. This is not a required field.",
                            jsonSchemaExamples: ['1909621862'],
                          }),
                        ),
                        id: Schema.String.annotate({
                          description: 'SKU unique identifier number.',
                          jsonSchemaExamples: ['182907'],
                        }),
                        images: Schema.Array(Schema.Unknown).annotate({
                          description: "SKU's images IDs.",
                          jsonSchemaExamples: [['vtex_logo.jpg']],
                        }),
                        isActive: Schema.Boolean.annotate({
                          description: 'If the SKU is active (`true`) or inactive (`false`).',
                          jsonSchemaExamples: [false],
                        }),
                        manufacturerCode: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'SKU reference code in the store.',
                            jsonSchemaExamples: ['1234567'],
                          }),
                        ),
                        specs: Schema.NullOr(
                          Schema.Array(
                            Schema.Struct({
                              name: Schema.String.annotate({
                                description: "SKU's specification name.",
                                jsonSchemaExamples: ['Color'],
                              }),
                              value: Schema.String.annotate({
                                description: "SKU's specification values.",
                                jsonSchemaExamples: ['Black'],
                              }),
                            }),
                          ),
                        ).annotate({
                          description:
                            'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                          jsonSchemaExamples: [
                            [
                              { name: 'Color', value: 'Black' },
                              { name: 'Size', value: 'S' },
                            ],
                          ],
                        }),
                        weight: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'SKU weight.',
                          jsonSchemaExamples: [300],
                        }),
                      }),
                    ).annotate({
                      description: 'SKUs of the product.',
                      jsonSchemaExamples: [
                        [
                          {
                            dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                            ean: '978-1909621862',
                            externalId: '1909621862',
                            id: '182907',
                            images: ['vtex_logo.jpg'],
                            isActive: true,
                            manufacturerCode: '1234567',
                            specs: [
                              { name: 'Color', value: 'Black' },
                              { name: 'Size', value: 'S' },
                            ],
                            weight: 300,
                          },
                          {
                            dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                            ean: '978-1909621862',
                            externalId: '1909621862',
                            id: '182908',
                            images: ['vtex_logo.jpg'],
                            isActive: true,
                            manufacturerCode: '1234568',
                            specs: [
                              { name: 'Color', value: 'White' },
                              { name: 'Size', value: 'L' },
                            ],
                            weight: 300,
                          },
                        ],
                      ],
                    }),
                    slug: Schema.String.annotate({
                      description: 'Reference of the product in the URL of the store.',
                      jsonSchemaExamples: ['/vtex-shirt'],
                    }),
                    specs: Schema.Array(
                      Schema.Struct({
                        name: Schema.String.annotate({
                          description: 'Specification name.',
                          jsonSchemaExamples: ['Color'],
                        }),
                        values: Schema.Array(Schema.String).annotate({
                          description: 'Specification values.',
                          jsonSchemaExamples: [['Black', 'White']],
                        }),
                      }),
                    ).annotate({
                      description:
                        'Specifications that will differentiate the possible product SKUs.',
                      jsonSchemaExamples: [
                        [
                          { name: 'Color', values: ['Black', 'White'] },
                          { name: 'Size', values: ['S', 'M', 'L'] },
                        ],
                      ],
                    }),
                    status: Schema.String.annotate({
                      description:
                        'Status of the product. Its values can be `active` or `inactive`.',
                      jsonSchemaExamples: ['active'],
                    }),
                    taxCode: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Product tax code.',
                        jsonSchemaExamples: ['123'],
                      }),
                    ),
                    transportModal: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Transport modal of the product.',
                        jsonSchemaExamples: ['1'],
                      }),
                    ),
                    updatedAt: Schema.String.annotate({
                      description: 'Last date when the product was updated.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product by ID',
      tags: ['Product'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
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
  .put(
    '/api/catalog-seller-portal/products/:productId',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Updates an existing product and its SKUs. \r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "id": "189371",\r\n    "status": "active",\r\n    "name": "VTEX 10 Shirt",\r\n    "description": "Shirt number 10 by VTEX.",\r\n    "brandId": "1",\r\n    "categoryIds": [\r\n        "732"\r\n    ],\r\n    "specs": [\r\n        {\r\n            "name": "Color",\r\n            "values": [\r\n                "Black",\r\n                "White"\r\n            ]\r\n        },\r\n        {\r\n            "name": "Size",\r\n            "values": [\r\n                "S",\r\n                "M",\r\n                "L"\r\n            ]\r\n        }\r\n    ],\r\n    "attributes": [\r\n        {\r\n            "name": "Fabric",\r\n            "value": "Cotton"\r\n        },\r\n        {\r\n            "name": "Gender",\r\n            "value": "Feminine"\r\n        }\r\n    ],\r\n    "slug": "/vtex-shirt",\r\n    "transportModal": null,\r\n    "taxCode": null,\r\n    "images": [\r\n        {\r\n            "id": "vtex_logo.jpg",\r\n            "url": "https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg",\r\n            "alt": "VTEX"\r\n        }\r\n    ],\r\n    "skus": [\r\n        {\r\n            "name": "VTEX Shirt Black Size S",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234567",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "Black"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "S"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        },\r\n        {\r\n            "name": "VTEX Shirt White Size L",\r\n            "externalId": "1909621862",\r\n            "manufacturerCode": "1234568",\r\n            "isActive": true,\r\n            "weight": 300,\r\n            "dimensions": {\r\n                "width": 1.5,\r\n                "height": 2.1,\r\n                "length": 1.6\r\n            },\r\n            "specs": [\r\n                {\r\n                    "name": "Color",\r\n                    "value": "White"\r\n                },\r\n                {\r\n                    "name": "Size",\r\n                    "value": "L"\r\n                }\r\n            ],\r\n            "images": [\r\n                "vtex_logo.jpg"\r\n            ]\r\n        }\r\n    ],\r\n    "origin": "vtxleo7778"\r\n}\r\n```',
      operationId: 'PutProduct',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update Product',
      tags: ['Product'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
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
        Schema.Struct({
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Attribute name.',
                jsonSchemaExamples: ['Fabric'],
              }),
              value: Schema.String.annotate({
                description: 'Attribute value.',
                jsonSchemaExamples: ['Cotton'],
              }),
            }),
          ).annotate({
            description:
              'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
            jsonSchemaExamples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
          brandId: Schema.String.annotate({
            description: "Product's Brand unique identifier number.",
            jsonSchemaExamples: ['1'],
          }),
          categoryIds: Schema.Array(Schema.String).annotate({
            description:
              "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
            jsonSchemaExamples: [['732']],
          }),
          externalId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Product reference unique identifier number in the store.',
              jsonSchemaExamples: ['sandboxintegracao-310117347'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "Product's unique identifier number.",
              jsonSchemaExamples: ['189371'],
            }),
          ),
          images: Schema.Array(
            Schema.Struct({
              alt: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Image alternative description.',
                  jsonSchemaExamples: ['imagem'],
                }),
              ),
              id: Schema.String.annotate({
                description: 'Image ID.',
                jsonSchemaExamples: ['vtex_logo.jpg'],
              }),
              url: Schema.String.annotate({
                description:
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                jsonSchemaExamples: [
                  'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                ],
              }),
            }),
          ).annotate({
            description: 'Information of the images of the product.',
            jsonSchemaExamples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
          name: Schema.String.annotate({
            description:
              'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            jsonSchemaExamples: ['Camiseta VTEX 10'],
          }),
          origin: Schema.String.annotate({
            description:
              'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
            jsonSchemaExamples: ['vtxleo7778'],
          }),
          skus: Schema.Array(
            Schema.Struct({
              dimensions: Schema.Struct({
                height: Schema.Number.annotate({
                  description: 'SKU height.',
                  jsonSchemaExamples: [2.1],
                }),
                length: Schema.Number.annotate({
                  description: 'SKU length.',
                  jsonSchemaExamples: [1.6],
                }),
                width: Schema.Number.annotate({
                  description: 'SKU width.',
                  jsonSchemaExamples: [1.5],
                }),
              }).annotate({
                description: 'SKU dimensions.',
                jsonSchemaExamples: [{ height: 2.1, length: 1.6, width: 1.5 }],
              }),
              ean: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  jsonSchemaExamples: ['978-1909621862'],
                }),
              ),
              externalId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  jsonSchemaExamples: ['1909621862'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  jsonSchemaExamples: ['182907'],
                }),
              ),
              images: Schema.Array(Schema.Unknown).annotate({
                description: "SKU's images IDs.",
                jsonSchemaExamples: [['vtex_logo.jpg']],
              }),
              isActive: Schema.Boolean.annotate({
                description: 'Defines if the SKU is active (`true`) or inactive (`false`).',
                jsonSchemaExamples: [false],
              }),
              manufacturerCode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SKU reference code in the store.',
                  jsonSchemaExamples: ['1234567'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  jsonSchemaExamples: ['VTEX Shirt Black Size S'],
                }),
              ),
              specs: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.String.annotate({
                      description: "SKU's specification name.",
                      jsonSchemaExamples: ['Color'],
                    }),
                    value: Schema.String.annotate({
                      description: "SKU's specification values.",
                      jsonSchemaExamples: ['Black'],
                    }),
                  }),
                ),
              ).annotate({
                description:
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                jsonSchemaExamples: [
                  [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                ],
              }),
              weight: Schema.Number.check(Schema.isInt()).annotate({
                description: 'SKU weight.',
                jsonSchemaExamples: [300],
              }),
            }),
          ).annotate({
            description: 'SKUs of the product.',
            jsonSchemaExamples: [
              [
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182907',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234567',
                  name: 'VTEX Shirt Black Size S',
                  specs: [
                    { name: 'Color', value: 'Black' },
                    { name: 'Size', value: 'S' },
                  ],
                  weight: 300,
                },
                {
                  dimensions: { height: 2.1, length: 1.6, width: 1.5 },
                  ean: '978-1909621862',
                  externalId: '1909621862',
                  id: '182908',
                  images: ['vtex_logo.jpg'],
                  isActive: true,
                  manufacturerCode: '1234568',
                  name: 'VTEX Shirt White Size L',
                  specs: [
                    { name: 'Color', value: 'White' },
                    { name: 'Size', value: 'L' },
                  ],
                  weight: 300,
                },
              ],
            ],
          }),
          slug: Schema.String.annotate({
            description: 'Reference of the product in the URL of the store.',
            jsonSchemaExamples: ['/vtex-shirt'],
          }),
          specs: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Specification name.',
                jsonSchemaExamples: ['Color'],
              }),
              values: Schema.Array(Schema.String).annotate({
                description: 'Specification values.',
                jsonSchemaExamples: [['Black', 'White']],
              }),
            }),
          ).annotate({
            description: 'Specifications that will differentiate the possible product SKUs.',
            jsonSchemaExamples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
          status: Schema.String.annotate({
            description: 'Status of the product. Its values can be `active` or `inactive`.',
            jsonSchemaExamples: ['active'],
          }),
          taxCode: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Product tax code.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          transportModal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Transport modal of the product.',
              jsonSchemaExamples: ['1'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/products/:productId/description',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves the description of a product given a Product ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "productId": "61",\r\n    "description": "Beautifully handmade laptop case/sleeve made in the Nepal Himalaya. It can be slipped inside your backpack or carried alone with space for all your work bits and pieces!",\r\n    "createdAt": "2022-10-10T19:18:45.612317Z",\r\n    "updatedAt": "2022-10-11T18:12:58.825544Z"\r\n}\r\n```',
      operationId: 'GetProductDescription',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                createdAt: '2022-10-10T19:18:45.612317Z',
                description:
                  'Beautifully handmade laptop case/sleeve made in the Nepal Himalaya. It can be slipped inside your backpack or carried alone with space for all your work bits and pieces!',
                productId: '61',
                updatedAt: '2022-10-11T18:12:58.825544Z',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    createdAt: Schema.String.annotate({
                      description: 'Date when the brand was created.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                    productId: Schema.String.annotate({
                      description: "Product's unique identifier number.",
                      jsonSchemaExamples: ['61'],
                    }),
                    updatedAt: Schema.String.annotate({
                      description: 'Last date when the brand was updated.',
                      jsonSchemaExamples: ['2021-01-18T14:41:45.696488+00:00'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Product Description by Product ID',
      tags: ['Product'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['189371'] }) }),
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
  .put(
    '/api/catalog-seller-portal/products/:productId/description',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Updates the description of a product given a Product ID.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "productId": "71",\r\n    "description": "White shirt."\r\n}\r\n```',
      operationId: 'PutProductDescription',
      responses: { '204': { description: 'No Content' } },
      summary: 'Update Product Description by Product ID',
      tags: ['Product'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['71'] }) }),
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
        Schema.Struct({
          description: Schema.String.annotate({
            description: 'Product description.',
            jsonSchemaExamples: ['White shirt.'],
          }),
          productId: Schema.String.annotate({
            description: "Product's unique identifier number.",
            jsonSchemaExamples: ['71'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog-seller-portal/skus/_search',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about an SKU taking into consideration the defined search criteria. It is mandatory to use at least one query parameter. \r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n  "data": [\r\n    {\r\n      "id": "2",\r\n      "productId": "2",\r\n      "externalId": "1909621862"\r\n    }\r\n  ],\r\n  "_metadata": {\r\n    "total": 1,\r\n    "from": 1,\r\n    "to": 15\r\n  }\r\n}\r\n```',
      operationId: 'SearchSKU',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                _metadata: { from: 1, to: 15, total: 1 },
                data: [{ externalId: '1909621862', id: '2', productId: '2' }],
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _metadata: Schema.optionalKey(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The first page of the interval of the SKU list.',
                          }),
                        ),
                        to: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The last page of the interval of the SKU list.',
                          }),
                        ),
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Total of SKUs on the list.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Information about the organization and exhibition of the SKU list.',
                      }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          externalId: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Unique identifier number of the association of the SKU with a Franchise Account.',
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'SKU unique identifier number.',
                            }),
                          ),
                          productId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Product unique identifier number.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List with information about the SKU.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Search for SKU',
      tags: ['SKU'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          externalid: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              .annotate({ jsonSchemaExamples: [123456789] }),
          ),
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
    '/api/catalog-seller-portal/skus/ids',
    describeRoute({
      description:
        ' >📘 This API is part of the [Seller Portal Catalog](https://help.vtex.com/en/tutorial/how-the-seller-portal-catalog-works--7pMB6YOt6YQDQQbzFB4Pxp). This functionality is in the Beta stage and can be discontinued at any moment at VTEX\'s discretion. VTEX will not be responsible for any instabilities caused by its use or discontinuity. If you have any questions, please contact [our Support Center](https://support.vtex.com/hc/en-us/requests). \r\n\r\n Retrieves general information about all SKUs.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "data": [\r\n        "1",\r\n        "10",\r\n        "11",\r\n        "12",\r\n        "13",\r\n        "14",\r\n        "15",\r\n        "16",\r\n        "19",\r\n        "2",\r\n        "20",\r\n        "21",\r\n        "22",\r\n        "23",\r\n        "24"\r\n    ],\r\n    "_metadata": {\r\n        "total": 65,\r\n        "from": 1,\r\n        "to": 15\r\n    }\r\n}\r\n```',
      operationId: 'ListSKU',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { _metadata: { from: 1, to: 5, total: 2 }, data: ['1', '2'] },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _metadata: Schema.optionalKey(
                      Schema.Struct({
                        from: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The first page of the interval of the SKU list.',
                          }),
                        ),
                        to: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'The last page of the interval of the SKU list.',
                          }),
                        ),
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Total of SKUs on the list.',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Information about the organization and exhibition of the SKU list.',
                      }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({ description: 'SKU unique identifier number.' }),
                      ).annotate({ description: 'List with information about the SKU.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get List of SKUs',
      tags: ['SKU'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
          to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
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
