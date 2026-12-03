import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.object({
                  _metadata: v.pipe(
                    v.object({
                      from: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The first page of the interval of the brand list.'),
                        v.metadata({ examples: [1] }),
                      ),
                      orderBy: v.pipe(
                        v.string(),
                        v.description(
                          'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
                        ),
                        v.metadata({ examples: ['name,desc'] }),
                      ),
                      to: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The last page of the interval of the brand list.'),
                        v.metadata({ examples: [10] }),
                      ),
                      total: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total of brands on the list.'),
                        v.metadata({ examples: [1399] }),
                      ),
                    }),
                    v.description(
                      'Information about the organization and exhibition of the brand list.',
                    ),
                    v.metadata({
                      examples: [{ from: 1, orderBy: 'name,desc', to: 10, total: 1399 }],
                    }),
                  ),
                  data: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          createdAt: v.pipe(
                            v.string(),
                            v.description('Date when the brand was created.'),
                            v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description('Brand unique identifier number.'),
                            v.metadata({ examples: ['863'] }),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description(
                              'The condition defines if the brand is active (`true`) or inactive (`false`).',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Brand Name.'),
                            v.metadata({ examples: ['Zwilling'] }),
                          ),
                          updatedAt: v.pipe(
                            v.string(),
                            v.description('Last date when the brand was updated.'),
                            v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                          ),
                        }),
                        v.metadata({
                          examples: [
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
                      ),
                    ),
                    v.description("List with information about the store's brands."),
                  ),
                }),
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
      v.partial(
        v.object({
          q: v.pipe(v.string(), v.metadata({ examples: ['tshirt'] })),
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          orderBy: v.pipe(v.string(), v.metadata({ examples: ['status,asc;name,asc'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Zwilling'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.partial(
                  v.object({
                    createdAt: v.pipe(
                      v.string(),
                      v.description('Date when the brand was created.'),
                      v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                    ),
                    id: v.pipe(
                      v.string(),
                      v.description('Brand unique identifier number.'),
                      v.metadata({ examples: ['863'] }),
                    ),
                    isActive: v.pipe(
                      v.boolean(),
                      v.description(
                        'The condition defines if the brand is active (`true`) or inactive (`false`).',
                      ),
                      v.metadata({ examples: [true] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Brand Name.'),
                      v.metadata({ examples: ['Zwilling'] }),
                    ),
                    updatedAt: v.pipe(
                      v.string(),
                      v.description('Last date when the brand was updated.'),
                      v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        isActive: v.pipe(
          v.boolean(),
          v.description(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Brand Name.'),
          v.metadata({ examples: ['Zwilling'] }),
        ),
      }),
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
                v.pipe(
                  v.partial(
                    v.object({
                      createdAt: v.pipe(
                        v.string(),
                        v.description('Date when the brand was created.'),
                        v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Brand unique identifier number.'),
                        v.metadata({ examples: ['863'] }),
                      ),
                      isActive: v.pipe(
                        v.boolean(),
                        v.description(
                          'The condition defines if the brand is active (`true`) or inactive (`false`).',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Brand Name.'),
                        v.metadata({ examples: ['Zwilling'] }),
                      ),
                      updatedAt: v.pipe(
                        v.string(),
                        v.description('Last date when the brand was updated.'),
                        v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                      ),
                    }),
                  ),
                  v.metadata({
                    examples: [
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
      v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['863'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ brandId: v.pipe(v.string(), v.metadata({ examples: ['20'] })) })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.string(),
          v.description('Brand unique identifier number.'),
          v.metadata({ examples: ['20'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description(
            'The condition defines if the brand is active (`true`) or inactive (`false`).',
          ),
          v.metadata({ examples: [true] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Brand Name.'),
          v.metadata({ examples: ['Zwilling'] }),
        ),
      }),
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
                v.object({
                  createdAt: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Date when the category tree was created.'),
                      v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                    ),
                  ),
                  roots: v.pipe(
                    v.array(
                      v.object({
                        children: v.pipe(
                          v.array(
                            v.pipe(
                              v.object({
                                value: v.pipe(
                                  v.object({
                                    id: v.pipe(
                                      v.string(),
                                      v.description('Children category unique identifier number.'),
                                    ),
                                    isActive: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'The condition defines if the children category is active (`true`) or inactive (`false`).',
                                      ),
                                      v.metadata({ examples: [false] }),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('Children category Name.'),
                                      v.metadata({ examples: ['Perfumes'] }),
                                    ),
                                  }),
                                  v.description('Object with values of a children category.'),
                                  v.metadata({
                                    examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                                  }),
                                ),
                              }),
                              v.metadata({
                                examples: [
                                  { value: { id: '2', isActive: false, name: 'Perfumes' } },
                                ],
                              }),
                            ),
                          ),
                          v.description('List of all children categories of the parent category.'),
                          v.metadata({
                            examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                          }),
                        ),
                        value: v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('Category unique identifier number.'),
                              v.metadata({ examples: ['1'] }),
                            ),
                            isActive: v.pipe(
                              v.boolean(),
                              v.description(
                                'The condition defines if the category is active (`true`) or inactive (`false`).',
                              ),
                              v.metadata({ examples: [false] }),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Category Name.'),
                              v.metadata({ examples: ['sandboxintegracao'] }),
                            ),
                          }),
                          v.description('Object with values of a category.'),
                          v.metadata({
                            examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                          }),
                        ),
                      }),
                    ),
                    v.description('List of all categories of the store.'),
                    v.metadata({
                      examples: [
                        [
                          {
                            children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                            value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                          },
                        ],
                      ],
                    }),
                  ),
                  updatedAt: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Last date when the category tree was updated.'),
                      v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                    ),
                  ),
                }),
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
      v.partial(
        v.object({
          depth: v.pipe(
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
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        roots: v.pipe(
          v.array(
            v.object({
              children: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      value: v.pipe(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('Children category unique identifier number.'),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description(
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Children category Name.'),
                            v.metadata({ examples: ['Perfumes'] }),
                          ),
                        }),
                        v.description('Object with values of a children category.'),
                        v.metadata({ examples: [{ id: '2', isActive: false, name: 'Perfumes' }] }),
                      ),
                    }),
                    v.metadata({
                      examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                    }),
                  ),
                ),
                v.description('List of all children categories of the parent category.'),
                v.metadata({
                  examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                }),
              ),
              value: v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('Category unique identifier number.'),
                    v.metadata({ examples: ['1'] }),
                  ),
                  isActive: v.pipe(
                    v.boolean(),
                    v.description(
                      'The condition defines if the category is active (`true`) or inactive (`false`).',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Category Name.'),
                    v.metadata({ examples: ['sandboxintegracao'] }),
                  ),
                }),
                v.description('Object with values of a category.'),
                v.metadata({ examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }] }),
              ),
            }),
          ),
          v.description('List of all categories of the store.'),
          v.metadata({
            examples: [
              [
                {
                  children: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                  value: { id: '1', isActive: false, name: 'sandboxintegracao' },
                },
              ],
            ],
          }),
        ),
      }),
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
                v.object({
                  children: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          value: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Children category unique identifier number.'),
                              ),
                              isActive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'The condition defines if the children category is active (`true`) or inactive (`false`).',
                                ),
                                v.metadata({ examples: [false] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Children category Name.'),
                                v.metadata({ examples: ['Perfumes'] }),
                              ),
                            }),
                            v.description('Object with values of a children category.'),
                            v.metadata({
                              examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                            }),
                          ),
                        }),
                        v.metadata({
                          examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                        }),
                      ),
                    ),
                    v.description('List of all children categories of the parent category.'),
                    v.metadata({
                      examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                    }),
                  ),
                  value: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Category unique identifier number.'),
                        v.metadata({ examples: ['1'] }),
                      ),
                      isActive: v.pipe(
                        v.boolean(),
                        v.description(
                          'The condition defines if the category is active (`true`) or inactive (`false`).',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Category Name.'),
                        v.metadata({ examples: ['sandboxintegracao'] }),
                      ),
                    }),
                    v.description('Object with values of a category.'),
                    v.metadata({
                      examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                    }),
                  ),
                }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        Name: v.pipe(
          v.string(),
          v.description('Category name.'),
          v.metadata({ examples: ['Beauty'] }),
        ),
        parentId: v.pipe(
          v.string(),
          v.description('Parent category unique identifier number.'),
          v.metadata({ examples: ['567'] }),
        ),
      }),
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
                v.object({
                  children: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          value: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Children category unique identifier number.'),
                                v.metadata({ examples: ['234'] }),
                              ),
                              isActive: v.pipe(
                                v.boolean(),
                                v.description(
                                  'The condition defines if the children category is active (`true`) or inactive (`false`).',
                                ),
                                v.metadata({ examples: [false] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Children category Name.'),
                                v.metadata({ examples: ['Perfumes'] }),
                              ),
                            }),
                            v.description('Object with values of a children category.'),
                            v.metadata({
                              examples: [{ id: '2', isActive: false, name: 'Perfumes' }],
                            }),
                          ),
                        }),
                        v.metadata({
                          examples: [{ value: { id: '2', isActive: false, name: 'Perfumes' } }],
                        }),
                      ),
                    ),
                    v.description('List of all children categories of the parent category.'),
                    v.metadata({
                      examples: [[{ value: { id: '2', isActive: false, name: 'Perfumes' } }]],
                    }),
                  ),
                  value: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Category unique identifier number.'),
                        v.metadata({ examples: ['1'] }),
                      ),
                      isActive: v.pipe(
                        v.boolean(),
                        v.description(
                          'The condition defines if the category is active (`true`) or inactive (`false`).',
                        ),
                        v.metadata({ examples: [false] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Category Name.'),
                        v.metadata({ examples: ['sandboxintegracao'] }),
                      ),
                    }),
                    v.description('Object with values of a category.'),
                    v.metadata({
                      examples: [{ id: '1', isActive: false, name: 'sandboxintegracao' }],
                    }),
                  ),
                }),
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
      v.object({ categoryId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.object({
                  attributes: v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Attribute name.'),
                          v.metadata({ examples: ['Fabric'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Attribute value.'),
                          v.metadata({ examples: ['Cotton'] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { name: 'Fabric', value: 'Cotton' },
                          { name: 'Gender', value: 'Feminine' },
                        ],
                      ],
                    }),
                  ),
                  brandId: v.pipe(
                    v.string(),
                    v.description("Product's Brand unique identifier number."),
                    v.metadata({ examples: ['1'] }),
                  ),
                  brandName: v.pipe(
                    v.string(),
                    v.description('Name of the Brand associated with the product.'),
                    v.metadata({ examples: ['AOC'] }),
                  ),
                  categoryIds: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                    ),
                    v.metadata({ examples: [['732']] }),
                  ),
                  categoryNames: v.pipe(
                    v.array(v.string()),
                    v.description("Names of the product's categories, displayed in a path format."),
                    v.metadata({ examples: [['/Men/Acessories/']] }),
                  ),
                  createdAt: v.pipe(
                    v.string(),
                    v.description('Date when the product was created.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Product reference unique identifier number in the store.'),
                      v.metadata({ examples: ['sandboxintegracao-310117347'] }),
                    ),
                  ),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description("Product's unique identifier number."),
                      v.metadata({ examples: ['189371'] }),
                    ),
                  ),
                  images: v.pipe(
                    v.array(
                      v.object({
                        alt: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Image alternative description.'),
                            v.metadata({ examples: ['imagem'] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('Image ID.'),
                          v.metadata({ examples: ['vtex_logo.jpg'] }),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.description(
                            'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                          ),
                          v.metadata({
                            examples: [
                              'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                            ],
                          }),
                        ),
                      }),
                    ),
                    v.description('Information of the images of the product.'),
                    v.metadata({
                      examples: [
                        [
                          {
                            alt: 'imagem',
                            id: 'vtex_logo.jpg',
                            url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          },
                        ],
                      ],
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                    ),
                    v.metadata({ examples: ['VTEX 10 Shirt'] }),
                  ),
                  origin: v.pipe(
                    v.string(),
                    v.description(
                      'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                    ),
                    v.metadata({ examples: ['vtxleo7778'] }),
                  ),
                  skus: v.pipe(
                    v.array(
                      v.object({
                        dimensions: v.pipe(
                          v.object({
                            height: v.pipe(
                              v.number(),
                              v.description('SKU height.'),
                              v.metadata({ examples: [2.1] }),
                            ),
                            length: v.pipe(
                              v.number(),
                              v.description('SKU length.'),
                              v.metadata({ examples: [1.6] }),
                            ),
                            width: v.pipe(
                              v.number(),
                              v.description('SKU width.'),
                              v.metadata({ examples: [1.5] }),
                            ),
                          }),
                          v.description('SKU dimensions.'),
                          v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
                        ),
                        ean: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                            ),
                            v.metadata({ examples: ['978-1909621862'] }),
                          ),
                        ),
                        externalId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Unique reference code created to improve the store's organization. This is not a required field.",
                            ),
                            v.metadata({ examples: ['1909621862'] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('SKU unique identifier number.'),
                          v.metadata({ examples: ['182907'] }),
                        ),
                        images: v.pipe(
                          v.array(v.any()),
                          v.description("SKU's images IDs."),
                          v.metadata({ examples: [['vtex_logo.jpg']] }),
                        ),
                        isActive: v.pipe(
                          v.boolean(),
                          v.description('If the SKU is active (`true`) or inactive (`false`).'),
                          v.metadata({ examples: [false] }),
                        ),
                        manufacturerCode: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('SKU reference code in the store.'),
                            v.metadata({ examples: ['1234567'] }),
                          ),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                            ),
                            v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
                          ),
                        ),
                        specs: v.pipe(
                          v.nullable(
                            v.array(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description("SKU's specification name."),
                                  v.metadata({ examples: ['Color'] }),
                                ),
                                value: v.pipe(
                                  v.string(),
                                  v.description("SKU's specification values."),
                                  v.metadata({ examples: ['Black'] }),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                          ),
                          v.metadata({
                            examples: [
                              [
                                { name: 'Color', value: 'Black' },
                                { name: 'Size', value: 'S' },
                              ],
                            ],
                          }),
                        ),
                        weight: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('SKU weight.'),
                          v.metadata({ examples: [300] }),
                        ),
                      }),
                    ),
                    v.description('SKUs of the product.'),
                    v.metadata({
                      examples: [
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
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Reference of the product in the URL of the store.'),
                    v.metadata({ examples: ['/vtex-shirt'] }),
                  ),
                  specs: v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Specification name.'),
                          v.metadata({ examples: ['Color'] }),
                        ),
                        values: v.pipe(
                          v.array(v.string()),
                          v.description('Specification values.'),
                          v.metadata({ examples: [['Black', 'White']] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Specifications that will differentiate the possible product SKUs.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { name: 'Color', values: ['Black', 'White'] },
                          { name: 'Size', values: ['S', 'M', 'L'] },
                        ],
                      ],
                    }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description(
                      'Status of the product. Its values can be `active` or `inactive`.',
                    ),
                    v.metadata({ examples: ['active'] }),
                  ),
                  taxCode: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Product tax code.'),
                      v.metadata({ examples: ['123'] }),
                    ),
                  ),
                  transportModal: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Transport modal of the product.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                  ),
                  updatedAt: v.pipe(
                    v.string(),
                    v.description('Last date when the product was updated.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
            ),
            v.metadata({ examples: ['Descrição camiseta VTEX'] }),
          ),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['VTEX Shirt'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('If the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                ),
                v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
            examples: [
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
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
                v.object({
                  attributes: v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Attribute name.'),
                          v.metadata({ examples: ['Fabric'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Attribute value.'),
                          v.metadata({ examples: ['Cotton'] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { name: 'Fabric', value: 'Cotton' },
                          { name: 'Gender', value: 'Feminine' },
                        ],
                      ],
                    }),
                  ),
                  brandId: v.pipe(
                    v.string(),
                    v.description("Product's Brand unique identifier number."),
                    v.metadata({ examples: ['1'] }),
                  ),
                  brandName: v.pipe(
                    v.string(),
                    v.description('Name of the Brand associated with the product.'),
                    v.metadata({ examples: ['AOC'] }),
                  ),
                  categoryIds: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                    ),
                    v.metadata({ examples: [['732']] }),
                  ),
                  categoryNames: v.pipe(
                    v.array(v.string()),
                    v.description("Names of the product's categories, displayed in a path format."),
                    v.metadata({ examples: [['/Men/Acessories/']] }),
                  ),
                  createdAt: v.pipe(
                    v.string(),
                    v.description('Date when the product was created.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Product reference unique identifier number in the store.'),
                      v.metadata({ examples: ['sandboxintegracao-310117347'] }),
                    ),
                  ),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description("Product's unique identifier number."),
                      v.metadata({ examples: ['189371'] }),
                    ),
                  ),
                  images: v.pipe(
                    v.array(
                      v.object({
                        alt: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Image alternative description.'),
                            v.metadata({ examples: ['imagem'] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('Image ID.'),
                          v.metadata({ examples: ['vtex_logo.jpg'] }),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.description(
                            'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                          ),
                          v.metadata({
                            examples: [
                              'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                            ],
                          }),
                        ),
                      }),
                    ),
                    v.description('Information of the images of the product.'),
                    v.metadata({
                      examples: [
                        [
                          {
                            alt: 'imagem',
                            id: 'vtex_logo.jpg',
                            url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          },
                        ],
                      ],
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                    ),
                    v.metadata({ examples: ['Camiseta VTEX 10'] }),
                  ),
                  origin: v.pipe(
                    v.string(),
                    v.description(
                      'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                    ),
                    v.metadata({ examples: ['vtxleo7778'] }),
                  ),
                  skus: v.pipe(
                    v.array(
                      v.object({
                        dimensions: v.pipe(
                          v.object({
                            height: v.pipe(
                              v.number(),
                              v.description('SKU height.'),
                              v.metadata({ examples: [2.1] }),
                            ),
                            length: v.pipe(
                              v.number(),
                              v.description('SKU length.'),
                              v.metadata({ examples: [1.6] }),
                            ),
                            width: v.pipe(
                              v.number(),
                              v.description('SKU width.'),
                              v.metadata({ examples: [1.5] }),
                            ),
                          }),
                          v.description('SKU dimensions.'),
                          v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
                        ),
                        ean: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                            ),
                            v.metadata({ examples: ['978-1909621862'] }),
                          ),
                        ),
                        externalId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Unique reference code created to improve the store's organization. This is not a required field.",
                            ),
                            v.metadata({ examples: ['1909621862'] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('SKU unique identifier number.'),
                          v.metadata({ examples: ['182907'] }),
                        ),
                        images: v.pipe(
                          v.array(v.any()),
                          v.description("SKU's images IDs."),
                          v.metadata({ examples: [['vtex_logo.jpg']] }),
                        ),
                        isActive: v.pipe(
                          v.boolean(),
                          v.description('If the SKU is active (`true`) or inactive (`false`).'),
                          v.metadata({ examples: [false] }),
                        ),
                        manufacturerCode: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('SKU reference code in the store.'),
                            v.metadata({ examples: ['1234567'] }),
                          ),
                        ),
                        specs: v.pipe(
                          v.nullable(
                            v.array(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description("SKU's specification name."),
                                  v.metadata({ examples: ['Color'] }),
                                ),
                                value: v.pipe(
                                  v.string(),
                                  v.description("SKU's specification values."),
                                  v.metadata({ examples: ['Black'] }),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                          ),
                          v.metadata({
                            examples: [
                              [
                                { name: 'Color', value: 'Black' },
                                { name: 'Size', value: 'S' },
                              ],
                            ],
                          }),
                        ),
                        weight: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('SKU weight.'),
                          v.metadata({ examples: [300] }),
                        ),
                      }),
                    ),
                    v.description('SKUs of the product.'),
                    v.metadata({
                      examples: [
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
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Reference of the product in the URL of the store.'),
                    v.metadata({ examples: ['/vtex-shirt'] }),
                  ),
                  specs: v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Specification name.'),
                          v.metadata({ examples: ['Color'] }),
                        ),
                        values: v.pipe(
                          v.array(v.string()),
                          v.description('Specification values.'),
                          v.metadata({ examples: [['Black', 'White']] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Specifications that will differentiate the possible product SKUs.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { name: 'Color', values: ['Black', 'White'] },
                          { name: 'Size', values: ['S', 'M', 'L'] },
                        ],
                      ],
                    }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description(
                      'Status of the product. Its values can be `active` or `inactive`.',
                    ),
                    v.metadata({ examples: ['active'] }),
                  ),
                  taxCode: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Product tax code.'),
                      v.metadata({ examples: ['123'] }),
                    ),
                  ),
                  transportModal: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Transport modal of the product.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                  ),
                  updatedAt: v.pipe(
                    v.string(),
                    v.description('Last date when the product was updated.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                }),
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
      v.object({ param: v.pipe(v.string(), v.metadata({ examples: ['external-id=189371'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.object({
                  attributes: v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Attribute name.'),
                          v.metadata({ examples: ['Fabric'] }),
                        ),
                        value: v.pipe(
                          v.string(),
                          v.description('Attribute value.'),
                          v.metadata({ examples: ['Cotton'] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { name: 'Fabric', value: 'Cotton' },
                          { name: 'Gender', value: 'Feminine' },
                        ],
                      ],
                    }),
                  ),
                  brandId: v.pipe(
                    v.string(),
                    v.description("Product's Brand unique identifier number."),
                    v.metadata({ examples: ['1'] }),
                  ),
                  brandName: v.pipe(
                    v.string(),
                    v.description('Name of the Brand associated with the product.'),
                    v.metadata({ examples: ['AOC'] }),
                  ),
                  categoryIds: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                    ),
                    v.metadata({ examples: [['732']] }),
                  ),
                  categoryNames: v.pipe(
                    v.array(v.string()),
                    v.description("Names of the product's categories, displayed in a path format."),
                    v.metadata({ examples: [['/Men/Acessories/']] }),
                  ),
                  createdAt: v.pipe(
                    v.string(),
                    v.description('Date when the product was created.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                  externalId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Product reference unique identifier number in the store.'),
                      v.metadata({ examples: ['sandboxintegracao-310117347'] }),
                    ),
                  ),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description("Product's unique identifier number."),
                      v.metadata({ examples: ['189371'] }),
                    ),
                  ),
                  images: v.pipe(
                    v.array(
                      v.object({
                        alt: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Image alternative description.'),
                            v.metadata({ examples: ['imagem'] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('Image ID.'),
                          v.metadata({ examples: ['vtex_logo.jpg'] }),
                        ),
                        url: v.pipe(
                          v.string(),
                          v.description(
                            'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                          ),
                          v.metadata({
                            examples: [
                              'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                            ],
                          }),
                        ),
                      }),
                    ),
                    v.description('Information of the images of the product.'),
                    v.metadata({
                      examples: [
                        [
                          {
                            alt: 'imagem',
                            id: 'vtex_logo.jpg',
                            url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                          },
                        ],
                      ],
                    }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                    ),
                    v.metadata({ examples: ['Camiseta VTEX 10'] }),
                  ),
                  origin: v.pipe(
                    v.string(),
                    v.description(
                      'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                    ),
                    v.metadata({ examples: ['vtxleo7778'] }),
                  ),
                  skus: v.pipe(
                    v.array(
                      v.object({
                        dimensions: v.pipe(
                          v.object({
                            height: v.pipe(
                              v.number(),
                              v.description('SKU height.'),
                              v.metadata({ examples: [2.1] }),
                            ),
                            length: v.pipe(
                              v.number(),
                              v.description('SKU length.'),
                              v.metadata({ examples: [1.6] }),
                            ),
                            width: v.pipe(
                              v.number(),
                              v.description('SKU width.'),
                              v.metadata({ examples: [1.5] }),
                            ),
                          }),
                          v.description('SKU dimensions.'),
                          v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
                        ),
                        ean: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                            ),
                            v.metadata({ examples: ['978-1909621862'] }),
                          ),
                        ),
                        externalId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              "Unique reference code created to improve the store's organization. This is not a required field.",
                            ),
                            v.metadata({ examples: ['1909621862'] }),
                          ),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.description('SKU unique identifier number.'),
                          v.metadata({ examples: ['182907'] }),
                        ),
                        images: v.pipe(
                          v.array(v.any()),
                          v.description("SKU's images IDs."),
                          v.metadata({ examples: [['vtex_logo.jpg']] }),
                        ),
                        isActive: v.pipe(
                          v.boolean(),
                          v.description('If the SKU is active (`true`) or inactive (`false`).'),
                          v.metadata({ examples: [false] }),
                        ),
                        manufacturerCode: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('SKU reference code in the store.'),
                            v.metadata({ examples: ['1234567'] }),
                          ),
                        ),
                        specs: v.pipe(
                          v.nullable(
                            v.array(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description("SKU's specification name."),
                                  v.metadata({ examples: ['Color'] }),
                                ),
                                value: v.pipe(
                                  v.string(),
                                  v.description("SKU's specification values."),
                                  v.metadata({ examples: ['Black'] }),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                          ),
                          v.metadata({
                            examples: [
                              [
                                { name: 'Color', value: 'Black' },
                                { name: 'Size', value: 'S' },
                              ],
                            ],
                          }),
                        ),
                        weight: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('SKU weight.'),
                          v.metadata({ examples: [300] }),
                        ),
                      }),
                    ),
                    v.description('SKUs of the product.'),
                    v.metadata({
                      examples: [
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
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Reference of the product in the URL of the store.'),
                    v.metadata({ examples: ['/vtex-shirt'] }),
                  ),
                  specs: v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description('Specification name.'),
                          v.metadata({ examples: ['Color'] }),
                        ),
                        values: v.pipe(
                          v.array(v.string()),
                          v.description('Specification values.'),
                          v.metadata({ examples: [['Black', 'White']] }),
                        ),
                      }),
                    ),
                    v.description(
                      'Specifications that will differentiate the possible product SKUs.',
                    ),
                    v.metadata({
                      examples: [
                        [
                          { name: 'Color', values: ['Black', 'White'] },
                          { name: 'Size', values: ['S', 'M', 'L'] },
                        ],
                      ],
                    }),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description(
                      'Status of the product. Its values can be `active` or `inactive`.',
                    ),
                    v.metadata({ examples: ['active'] }),
                  ),
                  taxCode: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Product tax code.'),
                      v.metadata({ examples: ['123'] }),
                    ),
                  ),
                  transportModal: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Transport modal of the product.'),
                      v.metadata({ examples: ['1'] }),
                    ),
                  ),
                  updatedAt: v.pipe(
                    v.string(),
                    v.description('Last date when the product was updated.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                }),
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
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Attribute name.'),
                v.metadata({ examples: ['Fabric'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('Attribute value.'),
                v.metadata({ examples: ['Cotton'] }),
              ),
            }),
          ),
          v.description(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
          v.metadata({
            examples: [
              [
                { name: 'Fabric', value: 'Cotton' },
                { name: 'Gender', value: 'Feminine' },
              ],
            ],
          }),
        ),
        brandId: v.pipe(
          v.string(),
          v.description("Product's Brand unique identifier number."),
          v.metadata({ examples: ['1'] }),
        ),
        categoryIds: v.pipe(
          v.array(v.string()),
          v.description(
            "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
          ),
          v.metadata({ examples: [['732']] }),
        ),
        externalId: v.optional(
          v.pipe(
            v.string(),
            v.description('Product reference unique identifier number in the store.'),
            v.metadata({ examples: ['sandboxintegracao-310117347'] }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description("Product's unique identifier number."),
            v.metadata({ examples: ['189371'] }),
          ),
        ),
        images: v.pipe(
          v.array(
            v.object({
              alt: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Image alternative description.'),
                  v.metadata({ examples: ['imagem'] }),
                ),
              ),
              id: v.pipe(
                v.string(),
                v.description('Image ID.'),
                v.metadata({ examples: ['vtex_logo.jpg'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                ),
                v.metadata({
                  examples: [
                    'https://mystore.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                  ],
                }),
              ),
            }),
          ),
          v.description('Information of the images of the product.'),
          v.metadata({
            examples: [
              [
                {
                  alt: 'imagem',
                  id: 'vtex_logo.jpg',
                  url: 'https://vtxleo7778.vtexassets.com/assets/vtex.catalog-images/products/vtex_logo.jpg',
                },
              ],
            ],
          }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
          ),
          v.metadata({ examples: ['Camiseta VTEX 10'] }),
        ),
        origin: v.pipe(
          v.string(),
          v.description(
            'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
          ),
          v.metadata({ examples: ['vtxleo7778'] }),
        ),
        skus: v.pipe(
          v.array(
            v.object({
              dimensions: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.description('SKU height.'),
                    v.metadata({ examples: [2.1] }),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.description('SKU length.'),
                    v.metadata({ examples: [1.6] }),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.description('SKU width.'),
                    v.metadata({ examples: [1.5] }),
                  ),
                }),
                v.description('SKU dimensions.'),
                v.metadata({ examples: [{ height: 2.1, length: 1.6, width: 1.5 }] }),
              ),
              ean: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                  ),
                  v.metadata({ examples: ['978-1909621862'] }),
                ),
              ),
              externalId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "Unique reference code created to improve the store's organization. This is not a required field.",
                  ),
                  v.metadata({ examples: ['1909621862'] }),
                ),
              ),
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
                  ),
                  v.metadata({ examples: ['182907'] }),
                ),
              ),
              images: v.pipe(
                v.array(v.any()),
                v.description("SKU's images IDs."),
                v.metadata({ examples: [['vtex_logo.jpg']] }),
              ),
              isActive: v.pipe(
                v.boolean(),
                v.description('Defines if the SKU is active (`true`) or inactive (`false`).'),
                v.metadata({ examples: [false] }),
              ),
              manufacturerCode: v.optional(
                v.pipe(
                  v.string(),
                  v.description('SKU reference code in the store.'),
                  v.metadata({ examples: ['1234567'] }),
                ),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  v.metadata({ examples: ['VTEX Shirt Black Size S'] }),
                ),
              ),
              specs: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description("SKU's specification name."),
                        v.metadata({ examples: ['Color'] }),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description("SKU's specification values."),
                        v.metadata({ examples: ['Black'] }),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                ),
                v.metadata({
                  examples: [
                    [
                      { name: 'Color', value: 'Black' },
                      { name: 'Size', value: 'S' },
                    ],
                  ],
                }),
              ),
              weight: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('SKU weight.'),
                v.metadata({ examples: [300] }),
              ),
            }),
          ),
          v.description('SKUs of the product.'),
          v.metadata({
            examples: [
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
        ),
        slug: v.pipe(
          v.string(),
          v.description('Reference of the product in the URL of the store.'),
          v.metadata({ examples: ['/vtex-shirt'] }),
        ),
        specs: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Specification name.'),
                v.metadata({ examples: ['Color'] }),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('Specification values.'),
                v.metadata({ examples: [['Black', 'White']] }),
              ),
            }),
          ),
          v.description('Specifications that will differentiate the possible product SKUs.'),
          v.metadata({
            examples: [
              [
                { name: 'Color', values: ['Black', 'White'] },
                { name: 'Size', values: ['S', 'M', 'L'] },
              ],
            ],
          }),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the product. Its values can be `active` or `inactive`.'),
          v.metadata({ examples: ['active'] }),
        ),
        taxCode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Product tax code.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        transportModal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Transport modal of the product.'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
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
                v.object({
                  createdAt: v.pipe(
                    v.string(),
                    v.description('Date when the brand was created.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                  productId: v.pipe(
                    v.string(),
                    v.description("Product's unique identifier number."),
                    v.metadata({ examples: ['61'] }),
                  ),
                  updatedAt: v.pipe(
                    v.string(),
                    v.description('Last date when the brand was updated.'),
                    v.metadata({ examples: ['2021-01-18T14:41:45.696488+00:00'] }),
                  ),
                }),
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
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['189371'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['71'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Product description.'),
          v.metadata({ examples: ['White shirt.'] }),
        ),
        productId: v.pipe(
          v.string(),
          v.description("Product's unique identifier number."),
          v.metadata({ examples: ['71'] }),
        ),
      }),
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
                v.partial(
                  v.object({
                    _metadata: v.pipe(
                      v.partial(
                        v.object({
                          from: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The first page of the interval of the SKU list.'),
                          ),
                          to: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The last page of the interval of the SKU list.'),
                          ),
                          total: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total of SKUs on the list.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Information about the organization and exhibition of the SKU list.',
                      ),
                    ),
                    data: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            externalId: v.pipe(
                              v.string(),
                              v.description(
                                'Unique identifier number of the association of the SKU with a Franchise Account.',
                              ),
                            ),
                            id: v.pipe(v.string(), v.description('SKU unique identifier number.')),
                            productId: v.pipe(
                              v.string(),
                              v.description('Product unique identifier number.'),
                            ),
                          }),
                        ),
                      ),
                      v.description('List with information about the SKU.'),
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
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
          id: v.pipe(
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
          externalid: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [123456789] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.partial(
                  v.object({
                    _metadata: v.pipe(
                      v.partial(
                        v.object({
                          from: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The first page of the interval of the SKU list.'),
                          ),
                          to: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The last page of the interval of the SKU list.'),
                          ),
                          total: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total of SKUs on the list.'),
                          ),
                        }),
                      ),
                      v.description(
                        'Information about the organization and exhibition of the SKU list.',
                      ),
                    ),
                    data: v.pipe(
                      v.array(v.pipe(v.string(), v.description('SKU unique identifier number.'))),
                      v.description('List with information about the SKU.'),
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
      v.partial(
        v.object({
          from: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          to: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
