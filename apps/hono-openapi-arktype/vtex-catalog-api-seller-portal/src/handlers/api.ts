import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  _metadata: type({
                    from: type('number.integer').describe(
                      'The first page of the interval of the brand list.',
                    ),
                    orderBy: type('string').describe(
                      'The order that the list is displayed. You can select `name`, or `updated_at` to select the order criteria. Then you can add `,` , `asc` or `desc` to define the brands order.',
                    ),
                    to: type('number.integer').describe(
                      'The last page of the interval of the brand list.',
                    ),
                    total: type('number.integer').describe('Total of brands on the list.'),
                  }).describe(
                    'Information about the organization and exhibition of the brand list.',
                  ),
                  data: type(
                    type({
                      createdAt: type('string').describe('Date when the brand was created.'),
                      id: type('string').describe('Brand unique identifier number.'),
                      isActive: type('boolean').describe(
                        'The condition defines if the brand is active (`true`) or inactive (`false`).',
                      ),
                      name: type('string').describe('Brand Name.'),
                      updatedAt: type('string').describe('Last date when the brand was updated.'),
                    }),
                  )
                    .array()
                    .describe("List with information about the store's brands."),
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
      type({
        'q?': 'string',
        'from?': 'string',
        'to?': 'string',
        'orderBy?': 'string',
        'name?': 'string',
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  'createdAt?': type('string').describe('Date when the brand was created.'),
                  'id?': type('string').describe('Brand unique identifier number.'),
                  'isActive?': type('boolean').describe(
                    'The condition defines if the brand is active (`true`) or inactive (`false`).',
                  ),
                  'name?': type('string').describe('Brand Name.'),
                  'updatedAt?': type('string').describe('Last date when the brand was updated.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create Brand',
      tags: ['Brand'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        isActive: type('boolean').describe(
          'The condition defines if the brand is active (`true`) or inactive (`false`).',
        ),
        name: type('string').describe('Brand Name.'),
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
                type({
                  'createdAt?': type('string').describe('Date when the brand was created.'),
                  'id?': type('string').describe('Brand unique identifier number.'),
                  'isActive?': type('boolean').describe(
                    'The condition defines if the brand is active (`true`) or inactive (`false`).',
                  ),
                  'name?': type('string').describe('Brand Name.'),
                  'updatedAt?': type('string').describe('Last date when the brand was updated.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Brand by ID',
      tags: ['Brand'],
    }),
    validator('param', type({ brandId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ brandId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        id: type('string').describe('Brand unique identifier number.'),
        isActive: type('boolean').describe(
          'The condition defines if the brand is active (`true`) or inactive (`false`).',
        ),
        name: type('string').describe('Brand Name.'),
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
                type({
                  'createdAt?': type('string').describe('Date when the category tree was created.'),
                  roots: type(
                    type({
                      children: type(
                        type({
                          value: type({
                            id: type('string').describe(
                              'Children category unique identifier number.',
                            ),
                            isActive: type('boolean').describe(
                              'The condition defines if the children category is active (`true`) or inactive (`false`).',
                            ),
                            name: type('string').describe('Children category Name.'),
                          }).describe('Object with values of a children category.'),
                        }),
                      )
                        .array()
                        .describe('List of all children categories of the parent category.'),
                      value: type({
                        id: type('string').describe('Category unique identifier number.'),
                        isActive: type('boolean').describe(
                          'The condition defines if the category is active (`true`) or inactive (`false`).',
                        ),
                        name: type('string').describe('Category Name.'),
                      }).describe('Object with values of a category.'),
                    }),
                  )
                    .array()
                    .describe('List of all categories of the store.'),
                  'updatedAt?': type('string').describe(
                    'Last date when the category tree was updated.',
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
      type({
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        roots: type(
          type({
            children: type(
              type({
                value: type({
                  id: type('string').describe('Children category unique identifier number.'),
                  isActive: type('boolean').describe(
                    'The condition defines if the children category is active (`true`) or inactive (`false`).',
                  ),
                  name: type('string').describe('Children category Name.'),
                }).describe('Object with values of a children category.'),
              }),
            )
              .array()
              .describe('List of all children categories of the parent category.'),
            value: type({
              id: type('string').describe('Category unique identifier number.'),
              isActive: type('boolean').describe(
                'The condition defines if the category is active (`true`) or inactive (`false`).',
              ),
              name: type('string').describe('Category Name.'),
            }).describe('Object with values of a category.'),
          }),
        )
          .array()
          .describe('List of all categories of the store.'),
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
                type({
                  children: type(
                    type({
                      value: type({
                        id: type('string').describe('Children category unique identifier number.'),
                        isActive: type('boolean').describe(
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                        ),
                        name: type('string').describe('Children category Name.'),
                      }).describe('Object with values of a children category.'),
                    }),
                  )
                    .array()
                    .describe('List of all children categories of the parent category.'),
                  value: type({
                    id: type('string').describe('Category unique identifier number.'),
                    isActive: type('boolean').describe(
                      'The condition defines if the category is active (`true`) or inactive (`false`).',
                    ),
                    name: type('string').describe('Category Name.'),
                  }).describe('Object with values of a category.'),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        Name: type('string').describe('Category name.'),
        parentId: type('string').describe('Parent category unique identifier number.'),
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
                type({
                  children: type(
                    type({
                      value: type({
                        id: type('string').describe('Children category unique identifier number.'),
                        isActive: type('boolean').describe(
                          'The condition defines if the children category is active (`true`) or inactive (`false`).',
                        ),
                        name: type('string').describe('Children category Name.'),
                      }).describe('Object with values of a children category.'),
                    }),
                  )
                    .array()
                    .describe('List of all children categories of the parent category.'),
                  value: type({
                    id: type('string').describe('Category unique identifier number.'),
                    isActive: type('boolean').describe(
                      'The condition defines if the category is active (`true`) or inactive (`false`).',
                    ),
                    name: type('string').describe('Category Name.'),
                  }).describe('Object with values of a category.'),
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
    validator('param', type({ categoryId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  attributes: type(
                    type({
                      name: type('string').describe('Attribute name.'),
                      value: type('string').describe('Attribute value.'),
                    }),
                  )
                    .array()
                    .describe(
                      'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                    ),
                  brandId: type('string').describe("Product's Brand unique identifier number."),
                  brandName: type('string').describe(
                    'Name of the Brand associated with the product.',
                  ),
                  categoryIds: type('string[]').describe(
                    "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                  ),
                  categoryNames: type('string[]').describe(
                    "Names of the product's categories, displayed in a path format.",
                  ),
                  createdAt: type('string').describe('Date when the product was created.'),
                  'externalId?': type('string').describe(
                    'Product reference unique identifier number in the store.',
                  ),
                  'id?': type('string').describe("Product's unique identifier number."),
                  images: type(
                    type({
                      'alt?': type('string').describe('Image alternative description.'),
                      id: type('string').describe('Image ID.'),
                      url: type('string').describe(
                        'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                      ),
                    }),
                  )
                    .array()
                    .describe('Information of the images of the product.'),
                  name: type('string').describe(
                    'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  origin: type('string').describe(
                    'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                  ),
                  skus: type(
                    type({
                      dimensions: type({
                        height: type('number').describe('SKU height.'),
                        length: type('number').describe('SKU length.'),
                        width: type('number').describe('SKU width.'),
                      }).describe('SKU dimensions.'),
                      'ean?': type('string').describe(
                        'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                      ),
                      'externalId?': type('string').describe(
                        "Unique reference code created to improve the store's organization. This is not a required field.",
                      ),
                      id: type('string').describe('SKU unique identifier number.'),
                      images: type('unknown[]').describe("SKU's images IDs."),
                      isActive: type('boolean').describe(
                        'If the SKU is active (`true`) or inactive (`false`).',
                      ),
                      'manufacturerCode?': type('string').describe(
                        'SKU reference code in the store.',
                      ),
                      'name?': type('string').describe(
                        'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                      ),
                      specs: type(
                        type(
                          type({
                            name: type('string').describe("SKU's specification name."),
                            value: type('string').describe("SKU's specification values."),
                          }),
                        ).array(),
                      )
                        .or('null')
                        .describe(
                          'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                        ),
                      weight: type('number.integer').describe('SKU weight.'),
                    }),
                  )
                    .array()
                    .describe('SKUs of the product.'),
                  slug: type('string').describe(
                    'Reference of the product in the URL of the store.',
                  ),
                  specs: type(
                    type({
                      name: type('string').describe('Specification name.'),
                      values: type('string[]').describe('Specification values.'),
                    }),
                  )
                    .array()
                    .describe('Specifications that will differentiate the possible product SKUs.'),
                  status: type('string').describe(
                    'Status of the product. Its values can be `active` or `inactive`.',
                  ),
                  'taxCode?': type('string | null').describe('Product tax code.'),
                  'transportModal?': type('string | null').describe(
                    'Transport modal of the product.',
                  ),
                  updatedAt: type('string').describe('Last date when the product was updated.'),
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
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        attributes: type(
          type({
            name: type('string').describe('Attribute name.'),
            value: type('string').describe('Attribute value.'),
          }),
        )
          .array()
          .describe(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
        brandId: type('string').describe("Product's Brand unique identifier number."),
        categoryIds: type('string[]').describe(
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
        ),
        'description?': type('string').describe(
          'Description of the primary information related to the product. A simple and easy-to-understand summary for the customer.',
        ),
        'externalId?': type('string').describe(
          'Product reference unique identifier number in the store.',
        ),
        images: type(
          type({
            'alt?': type('string').describe('Image alternative description.'),
            id: type('string').describe('Image ID.'),
            url: type('string').describe(
              'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            ),
          }),
        )
          .array()
          .describe('Information of the images of the product.'),
        name: type('string').describe(
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
        ),
        origin: type('string').describe(
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
        ),
        skus: type(
          type({
            dimensions: type({
              height: type('number').describe('SKU height.'),
              length: type('number').describe('SKU length.'),
              width: type('number').describe('SKU width.'),
            }).describe('SKU dimensions.'),
            'ean?': type('string').describe(
              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
            ),
            'externalId?': type('string').describe(
              "Unique reference code created to improve the store's organization. This is not a required field.",
            ),
            images: type('unknown[]').describe("SKU's images IDs."),
            isActive: type('boolean').describe(
              'If the SKU is active (`true`) or inactive (`false`).',
            ),
            'manufacturerCode?': type('string').describe('SKU reference code in the store.'),
            name: type('string').describe(
              'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            ),
            specs: type(
              type(
                type({
                  name: type('string').describe("SKU's specification name."),
                  value: type('string').describe("SKU's specification values."),
                }),
              ).array(),
            )
              .or('null')
              .describe(
                'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
              ),
            weight: type('number.integer').describe('SKU weight.'),
          }),
        )
          .array()
          .describe('SKUs of the product.'),
        slug: type('string').describe('Reference of the product in the URL of the store.'),
        specs: type(
          type({
            name: type('string').describe('Specification name.'),
            values: type('string[]').describe('Specification values.'),
          }),
        )
          .array()
          .describe('Specifications that will differentiate the possible product SKUs.'),
        status: type('string').describe(
          'Status of the product. Its values can be `active` or `inactive`.',
        ),
        'taxCode?': type('string | null').describe('Product tax code.'),
        'transportModal?': type('string | null').describe('Transport modal of the product.'),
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
                type({
                  attributes: type(
                    type({
                      name: type('string').describe('Attribute name.'),
                      value: type('string').describe('Attribute value.'),
                    }),
                  )
                    .array()
                    .describe(
                      'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                    ),
                  brandId: type('string').describe("Product's Brand unique identifier number."),
                  brandName: type('string').describe(
                    'Name of the Brand associated with the product.',
                  ),
                  categoryIds: type('string[]').describe(
                    "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                  ),
                  categoryNames: type('string[]').describe(
                    "Names of the product's categories, displayed in a path format.",
                  ),
                  createdAt: type('string').describe('Date when the product was created.'),
                  'externalId?': type('string').describe(
                    'Product reference unique identifier number in the store.',
                  ),
                  'id?': type('string').describe("Product's unique identifier number."),
                  images: type(
                    type({
                      'alt?': type('string').describe('Image alternative description.'),
                      id: type('string').describe('Image ID.'),
                      url: type('string').describe(
                        'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                      ),
                    }),
                  )
                    .array()
                    .describe('Information of the images of the product.'),
                  name: type('string').describe(
                    'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  origin: type('string').describe(
                    'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                  ),
                  skus: type(
                    type({
                      dimensions: type({
                        height: type('number').describe('SKU height.'),
                        length: type('number').describe('SKU length.'),
                        width: type('number').describe('SKU width.'),
                      }).describe('SKU dimensions.'),
                      'ean?': type('string').describe(
                        'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                      ),
                      'externalId?': type('string').describe(
                        "Unique reference code created to improve the store's organization. This is not a required field.",
                      ),
                      id: type('string').describe('SKU unique identifier number.'),
                      images: type('unknown[]').describe("SKU's images IDs."),
                      isActive: type('boolean').describe(
                        'If the SKU is active (`true`) or inactive (`false`).',
                      ),
                      'manufacturerCode?': type('string').describe(
                        'SKU reference code in the store.',
                      ),
                      specs: type(
                        type(
                          type({
                            name: type('string').describe("SKU's specification name."),
                            value: type('string').describe("SKU's specification values."),
                          }),
                        ).array(),
                      )
                        .or('null')
                        .describe(
                          'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                        ),
                      weight: type('number.integer').describe('SKU weight.'),
                    }),
                  )
                    .array()
                    .describe('SKUs of the product.'),
                  slug: type('string').describe(
                    'Reference of the product in the URL of the store.',
                  ),
                  specs: type(
                    type({
                      name: type('string').describe('Specification name.'),
                      values: type('string[]').describe('Specification values.'),
                    }),
                  )
                    .array()
                    .describe('Specifications that will differentiate the possible product SKUs.'),
                  status: type('string').describe(
                    'Status of the product. Its values can be `active` or `inactive`.',
                  ),
                  'taxCode?': type('string').describe('Product tax code.'),
                  'transportModal?': type('string').describe('Transport modal of the product.'),
                  updatedAt: type('string').describe('Last date when the product was updated.'),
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
    validator('param', type({ param: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  attributes: type(
                    type({
                      name: type('string').describe('Attribute name.'),
                      value: type('string').describe('Attribute value.'),
                    }),
                  )
                    .array()
                    .describe(
                      'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
                    ),
                  brandId: type('string').describe("Product's Brand unique identifier number."),
                  brandName: type('string').describe(
                    'Name of the Brand associated with the product.',
                  ),
                  categoryIds: type('string[]').describe(
                    "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
                  ),
                  categoryNames: type('string[]').describe(
                    "Names of the product's categories, displayed in a path format.",
                  ),
                  createdAt: type('string').describe('Date when the product was created.'),
                  'externalId?': type('string').describe(
                    'Product reference unique identifier number in the store.',
                  ),
                  'id?': type('string').describe("Product's unique identifier number."),
                  images: type(
                    type({
                      'alt?': type('string').describe('Image alternative description.'),
                      id: type('string').describe('Image ID.'),
                      url: type('string').describe(
                        'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
                      ),
                    }),
                  )
                    .array()
                    .describe('Information of the images of the product.'),
                  name: type('string').describe(
                    'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
                  ),
                  origin: type('string').describe(
                    'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
                  ),
                  skus: type(
                    type({
                      dimensions: type({
                        height: type('number').describe('SKU height.'),
                        length: type('number').describe('SKU length.'),
                        width: type('number').describe('SKU width.'),
                      }).describe('SKU dimensions.'),
                      'ean?': type('string').describe(
                        'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
                      ),
                      'externalId?': type('string').describe(
                        "Unique reference code created to improve the store's organization. This is not a required field.",
                      ),
                      id: type('string').describe('SKU unique identifier number.'),
                      images: type('unknown[]').describe("SKU's images IDs."),
                      isActive: type('boolean').describe(
                        'If the SKU is active (`true`) or inactive (`false`).',
                      ),
                      'manufacturerCode?': type('string').describe(
                        'SKU reference code in the store.',
                      ),
                      specs: type(
                        type(
                          type({
                            name: type('string').describe("SKU's specification name."),
                            value: type('string').describe("SKU's specification values."),
                          }),
                        ).array(),
                      )
                        .or('null')
                        .describe(
                          'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
                        ),
                      weight: type('number.integer').describe('SKU weight.'),
                    }),
                  )
                    .array()
                    .describe('SKUs of the product.'),
                  slug: type('string').describe(
                    'Reference of the product in the URL of the store.',
                  ),
                  specs: type(
                    type({
                      name: type('string').describe('Specification name.'),
                      values: type('string[]').describe('Specification values.'),
                    }),
                  )
                    .array()
                    .describe('Specifications that will differentiate the possible product SKUs.'),
                  status: type('string').describe(
                    'Status of the product. Its values can be `active` or `inactive`.',
                  ),
                  'taxCode?': type('string | null').describe('Product tax code.'),
                  'transportModal?': type('string | null').describe(
                    'Transport modal of the product.',
                  ),
                  updatedAt: type('string').describe('Last date when the product was updated.'),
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
    validator('param', type({ productId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ productId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        attributes: type(
          type({
            name: type('string').describe('Attribute name.'),
            value: type('string').describe('Attribute value.'),
          }),
        )
          .array()
          .describe(
            'Attributes of the product. Attributes are additional properties used to create site browsing filters.',
          ),
        brandId: type('string').describe("Product's Brand unique identifier number."),
        categoryIds: type('string[]').describe(
          "Product's Categories unique identifier numbers. It can have multiples IDs for each Category and Subcategories.",
        ),
        'externalId?': type('string').describe(
          'Product reference unique identifier number in the store.',
        ),
        'id?': type('string').describe("Product's unique identifier number."),
        images: type(
          type({
            'alt?': type('string').describe('Image alternative description.'),
            id: type('string').describe('Image ID.'),
            url: type('string').describe(
              'Image URL, which must be in the following format: `https://{accountName}.vtexassets.com/assets/{path}`, saved using the [Catalog Images app](https://developers.vtex.com/vtex-developer-docs/docs/vtex-catalog-images).',
            ),
          }),
        )
          .array()
          .describe('Information of the images of the product.'),
        name: type('string').describe(
          'Product Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
        ),
        origin: type('string').describe(
          'Origin account of the product. It is not possible to alter products where the origin is `marketplace`.',
        ),
        skus: type(
          type({
            dimensions: type({
              height: type('number').describe('SKU height.'),
              length: type('number').describe('SKU length.'),
              width: type('number').describe('SKU width.'),
            }).describe('SKU dimensions.'),
            'ean?': type('string').describe(
              'Unique SKU identification code (barcode), composed of up to 13 numeric characters.',
            ),
            'externalId?': type('string').describe(
              "Unique reference code created to improve the store's organization. This is not a required field.",
            ),
            'id?': type('string').describe(
              'SKU unique identifier number. Do not include this field when adding a new SKU, only when editing existing SKUs.',
            ),
            images: type('unknown[]').describe("SKU's images IDs."),
            isActive: type('boolean').describe(
              'Defines if the SKU is active (`true`) or inactive (`false`).',
            ),
            'manufacturerCode?': type('string').describe('SKU reference code in the store.'),
            'name?': type('string').describe(
              'SKU Name. Use simple words and avoid other languages or complex writing. This field is essential for SEO and must respect the 150 character limit.',
            ),
            specs: type(
              type(
                type({
                  name: type('string').describe("SKU's specification name."),
                  value: type('string').describe("SKU's specification values."),
                }),
              ).array(),
            )
              .or('null')
              .describe(
                'SKU specifications. This field is mandatory, but nullable if there is only one SKU.',
              ),
            weight: type('number.integer').describe('SKU weight.'),
          }),
        )
          .array()
          .describe('SKUs of the product.'),
        slug: type('string').describe('Reference of the product in the URL of the store.'),
        specs: type(
          type({
            name: type('string').describe('Specification name.'),
            values: type('string[]').describe('Specification values.'),
          }),
        )
          .array()
          .describe('Specifications that will differentiate the possible product SKUs.'),
        status: type('string').describe(
          'Status of the product. Its values can be `active` or `inactive`.',
        ),
        'taxCode?': type('string | null').describe('Product tax code.'),
        'transportModal?': type('string | null').describe('Transport modal of the product.'),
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
                type({
                  createdAt: type('string').describe('Date when the brand was created.'),
                  productId: type('string').describe("Product's unique identifier number."),
                  updatedAt: type('string').describe('Last date when the brand was updated.'),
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
    validator('param', type({ productId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
    validator('param', type({ productId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator(
      'json',
      type({
        description: type('string').describe('Product description.'),
        productId: type('string').describe("Product's unique identifier number."),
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
                type({
                  '_metadata?': type({
                    'from?': type('number.integer').describe(
                      'The first page of the interval of the SKU list.',
                    ),
                    'to?': type('number.integer').describe(
                      'The last page of the interval of the SKU list.',
                    ),
                    'total?': type('number.integer').describe('Total of SKUs on the list.'),
                  }).describe('Information about the organization and exhibition of the SKU list.'),
                  'data?': type(
                    type({
                      'externalId?': type('string').describe(
                        'Unique identifier number of the association of the SKU with a Franchise Account.',
                      ),
                      'id?': type('string').describe('SKU unique identifier number.'),
                      'productId?': type('string').describe('Product unique identifier number.'),
                    }),
                  )
                    .array()
                    .describe('List with information about the SKU.'),
                }),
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
      type({
        'from?': 'string',
        'to?': 'string',
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'externalid?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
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
                type({
                  '_metadata?': type({
                    'from?': type('number.integer').describe(
                      'The first page of the interval of the SKU list.',
                    ),
                    'to?': type('number.integer').describe(
                      'The last page of the interval of the SKU list.',
                    ),
                    'total?': type('number.integer').describe('Total of SKUs on the list.'),
                  }).describe('Information about the organization and exhibition of the SKU list.'),
                  'data?': type(type('string').describe('SKU unique identifier number.'))
                    .array()
                    .describe('List with information about the SKU.'),
                }),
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
    validator('query', type({ 'from?': 'string', 'to?': 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
