import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/catalog_system/pub/facets/category/:categoryId',
    describeRoute({
      description:
        'Retrieves the names and IDs of the categories facets. \r\n>⚠️ This endpoint returns a maximum of 50 items per response, so the difference between `_from` and `_to` should not exceed this number. The result order is descending, from the highest product ID to the lowest.\r\n\r\n## Response body example:\r\n\r\n```json\r\n[\r\n\t[\r\n    {\r\n      "Name":"Tamanho Global",\r\n      "Id":45\r\n\t\t},\r\n\t\t{\r\n      "Name":"Percentuals",\r\n      "Id":25\r\n\t\t}\r\n\t]\r\n]\r\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { Id: 45, Name: 'Tamanho Global' },
                { Id: 25, Name: 'Percentuals' },
              ],
              schema: resolver(
                type(
                  type({
                    Id: type('number.integer').describe("Category's facet ID."),
                    Name: type('string').describe("Category's facet name."),
                  }).describe("Object with name and ID of the category's facet."),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get Category Facets',
      tags: ['Facets'],
    }),
    validator('param', type({ categoryId: 'string' })),
    validator('query', type({ '_from?': 'string', '_to?': 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/facets/search/:term',
    describeRoute({
      description:
        'Retrieves products by store facets. \r\n>⚠️ This endpoint returns a maximum of 50 items per response, so the difference between `_from` and `_to` should not exceed this number. The result order is descending, from the highest product ID to the lowest.\r\n\r\n## Response body example:\r\n\r\n```json\r\n{\r\n\t"Departments": [\r\n  \t{\r\n    \t"Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Beers Beers Mesmo",\r\n      "Link": "/Beers-Beers-Mesmo/1?map=c,b",\r\n      "LinkEncoded": "/Beers-Beers-Mesmo/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Beers-Beers-Mesmo"\r\n     },\r\n     {\r\n     \t"Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Merch Integration Category ||",\r\n      "Link": "/Merch-Integration-Category-||/1?map=c,b",\r\n      "LinkEncoded": "/Merch-Integration-Category-%7C%7C/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Merch-Integration-Category-||"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Jogos",\r\n      "Link": "/Jogos/1?map=c,b",\r\n      "LinkEncoded": "/Jogos/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Jogos"\r\n     },\r\n     {\r\n      "Quantity": 3,\r\n      "Position": null,\r\n      "Name": "189",\r\n      "Link": "/189/1?map=c,b",\r\n      "LinkEncoded": "/189/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "189"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Tests",\r\n      "Link": "/Tests/1?map=c,b",\r\n      "LinkEncoded": "/Tests/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Tests"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Accessories",\r\n      "Link": "/Accessories/1?map=c,b",\r\n      "LinkEncoded": "/Accessories/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Accessories"\r\n     },\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Bars",\r\n      "Link": "/Bars/1?map=c,b",\r\n      "LinkEncoded": "/Bars/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Bars"\r\n     },\r\n     {\r\n      "Quantity": 5,\r\n      "Position": null,\r\n      "Name": "Categoria Teste Timeout",\r\n      "Link": "/Categoria-Teste-Timeout/1?map=c,b",\r\n      "LinkEncoded": "/Categoria-Teste-Timeout/1?map=c,b",\r\n      "Map": "c",\r\n      "Value": "Categoria-Teste-Timeout"\r\n     }\r\n    ],\r\n    "Brands": [\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Merch XP",\r\n      "Link": "/1/1234600/1/Merch-XP?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Merch-XP?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Merch-XP"\r\n     },\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Zé",\r\n      "Link": "/1/1234600/1/Ze?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Ze?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Ze"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Odin",\r\n      "Link": "/1/1234600/1/Odin?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Odin?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Odin"\r\n     },\r\n     {\r\n      "Quantity": 2,\r\n      "Position": null,\r\n      "Name": "Hoegaarden",\r\n      "Link": "/1/1234600/1/Hoegaarden?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Hoegaarden?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Hoegaarden"\r\n     },\r\n     {\r\n      "Quantity": 1,\r\n      "Position": null,\r\n      "Name": "Teste marcas",\r\n      "Link": "/1/1234600/1/Teste-marcas?map=c,c,b,b",\r\n      "LinkEncoded": "/1/1234600/1/Teste-marcas?map=c,c,b,b",\r\n      "Map": "b",\r\n      "Value": "Teste-marcas"\r\n     },\r\n     {\r\n       "Quantity": 1,\r\n       "Position": null,\r\n       "Name": "Bitmap Bureau",\r\n       "Link": "/1/1234600/1/Bitmap-Bureau?map=c,c,b,b",\r\n       "LinkEncoded": "/1/1234600/1/Bitmap-Bureau?map=c,c,b,b",\r\n       "Map": "b",\r\n       "Value": "Bitmap-Bureau"\r\n     },\r\n      {\r\n        "Quantity": 1,\r\n        "Position": null,\r\n        "Name": "Sega",\r\n        "Link": "/1/1234600/1/Sega?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Sega?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Sega"\r\n      },\r\n      {\r\n        "Quantity": 3,\r\n        "Position": null,\r\n        "Name": "Technogym",\r\n        "Link": "/1/1234600/1/Technogym?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Technogym?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Technogym"\r\n      },\r\n      {\r\n        "Quantity": 3,\r\n        "Position": null,\r\n        "Name": "Aptany",\r\n        "Link": "/1/1234600/1/Aptany?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Aptany?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Aptany"\r\n      },\r\n      {\r\n        "Quantity": 1,\r\n        "Position": null,\r\n        "Name": "Tectoy",\r\n        "Link": "/1/1234600/1/Tectoy?map=c,c,b,b",\r\n        "LinkEncoded": "/1/1234600/1/Tectoy?map=c,c,b,b",\r\n        "Map": "b",\r\n        "Value": "Tectoy"\r\n      }\r\n    ],\r\n      "SpecificationFilters": {},\r\n        "CategoriesTrees": [\r\n          {\r\n            "Id": 1,\r\n            "Quantity": 4,\r\n            "Position": null,\r\n            "Name": "Beers Beers Mesmo",\r\n            "Link": "/Beers-Beers-Mesmo/1?map=c,b",\r\n            "LinkEncoded": "/Beers-Beers-Mesmo/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Beers-Beers-Mesmo",\r\n            "Children": [\r\n              {\r\n                "Id": 2,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Lager Beers",\r\n                "Link": "/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b",\r\n                "LinkEncoded": "/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Lager-Beers",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 1234571,\r\n            "Quantity": 2,\r\n            "Position": null,\r\n            "Name": "Jogos",\r\n            "Link": "/Jogos/1?map=c,b",\r\n            "LinkEncoded": "/Jogos/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Jogos",\r\n            "Children": []\r\n          },\r\n          {\r\n            "Id": 1234579,\r\n            "Quantity": 3,\r\n            "Position": null,\r\n            "Name": "189",\r\n            "Link": "/189/1?map=c,b",\r\n            "LinkEncoded": "/189/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "189",\r\n            "Children": []\r\n          },\r\n          {\r\n            "Id": 1234587,\r\n            "Quantity": 1,\r\n            "Position": null,\r\n            "Name": "Tests",\r\n            "Link": "/Tests/1?map=c,b",\r\n            "LinkEncoded": "/Tests/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Tests",\r\n            "Children": []\r\n          },\r\n          {\r\n            "Id": 1234595,\r\n            "Quantity": 1,\r\n            "Position": null,\r\n            "Name": "Accessories",\r\n            "Link": "/Accessories/1?map=c,b",\r\n            "LinkEncoded": "/Accessories/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Accessories",\r\n            "Children": [\r\n              {\r\n                "Id": 1234596,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Foam rollers",\r\n                "Link": "/Accessories/Foam-rollers/1?map=c,c,b",\r\n                "LinkEncoded": "/Accessories/Foam-rollers/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Foam-rollers",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 1234597,\r\n            "Quantity": 2,\r\n            "Position": null,\r\n            "Name": "Bars",\r\n            "Link": "/Bars/1?map=c,b",\r\n            "LinkEncoded": "/Bars/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Bars",\r\n            "Children": [\r\n              {\r\n                "Id": 1234598,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Training Bars",\r\n                "Link": "/Bars/Training-Bars/1?map=c,c,b",\r\n                "LinkEncoded": "/Bars/Training-Bars/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Training-Bars",\r\n                "Children": []\r\n              },\r\n              {\r\n                "Id": 1234599,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "Curl Bars",\r\n                "Link": "/Bars/Curl-Bars/1?map=c,c,b",\r\n                "LinkEncoded": "/Bars/Curl-Bars/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "Curl-Bars",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 15,\r\n            "Quantity": 1,\r\n            "Position": null,\r\n            "Name": "Coronas",\r\n            "Link": "/Coronas/1?map=c,b",\r\n            "LinkEncoded": "/Coronas/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Coronas",\r\n            "Children": [\r\n              {\r\n                "Id": 13,\r\n                "Quantity": 1,\r\n                "Position": null,\r\n                "Name": "não tem limite!",\r\n                "Link": "/Coronas/nao-tem-limite-/1?map=c,c,b",\r\n                "LinkEncoded": "/Coronas/nao-tem-limite-/1?map=c,c,b",\r\n                "Map": "c",\r\n                "Value": "nao-tem-limite-",\r\n                "Children": []\r\n              }\r\n            ]\r\n          },\r\n          {\r\n            "Id": 4,\r\n            "Quantity": 4,\r\n            "Position": null,\r\n            "Name": "Merch Integration Category ||",\r\n            "Link": "/Merch-Integration-Category-||/1?map=c,b",\r\n            "LinkEncoded": "/Merch-Integration-Category-%7C%7C/1?map=c,b",\r\n            "Map": "c",\r\n            "Value": "Merch-Integration-Category-||",\r\n            "Children": []\r\n          }\r\n        ],\r\n          "PriceRanges": [],\r\n            "Summary": {\r\n              "Departments": {\r\n                "DisplayedItems": 8,\r\n                  "TotalItems": 8\r\n              },\r\n                "CategoriesTrees": {\r\n                  "DisplayedItems": 13,\r\n                    "TotalItems": 13\r\n                },\r\n                  "Brands": {\r\n                    "DisplayedItems": 10,\r\n                      "TotalItems": 10\r\n                  },\r\n                    "PriceRanges": {\r\n                      "DisplayedItems": 0,\r\n                        "TotalItems": 0\r\n                    },\r\n                      "SpecificationFilters": {}\r\n            }\r\n}\r\n```',
      operationId: 'Facetscategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                Brands: [
                  {
                    Link: '/1/1234600/1/Merch-XP?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Merch-XP?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Merch XP',
                    Position: null,
                    Quantity: 2,
                    Value: 'Merch-XP',
                  },
                  {
                    Link: '/1/1234600/1/Ze?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Ze?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Zé',
                    Position: null,
                    Quantity: 2,
                    Value: 'Ze',
                  },
                  {
                    Link: '/1/1234600/1/Odin?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Odin?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Odin',
                    Position: null,
                    Quantity: 1,
                    Value: 'Odin',
                  },
                  {
                    Link: '/1/1234600/1/Hoegaarden?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Hoegaarden?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Hoegaarden',
                    Position: null,
                    Quantity: 2,
                    Value: 'Hoegaarden',
                  },
                  {
                    Link: '/1/1234600/1/Teste-marcas?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Teste-marcas?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Teste marcas',
                    Position: null,
                    Quantity: 1,
                    Value: 'Teste-marcas',
                  },
                  {
                    Link: '/1/1234600/1/Bitmap-Bureau?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Bitmap-Bureau?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Bitmap Bureau',
                    Position: null,
                    Quantity: 1,
                    Value: 'Bitmap-Bureau',
                  },
                  {
                    Link: '/1/1234600/1/Sega?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Sega?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Sega',
                    Position: null,
                    Quantity: 1,
                    Value: 'Sega',
                  },
                  {
                    Link: '/1/1234600/1/Technogym?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Technogym?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Technogym',
                    Position: null,
                    Quantity: 3,
                    Value: 'Technogym',
                  },
                  {
                    Link: '/1/1234600/1/Aptany?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Aptany?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Aptany',
                    Position: null,
                    Quantity: 3,
                    Value: 'Aptany',
                  },
                  {
                    Link: '/1/1234600/1/Tectoy?map=c,c,b,b',
                    LinkEncoded: '/1/1234600/1/Tectoy?map=c,c,b,b',
                    Map: 'b',
                    Name: 'Tectoy',
                    Position: null,
                    Quantity: 1,
                    Value: 'Tectoy',
                  },
                ],
                CategoriesTrees: [
                  {
                    Children: [
                      {
                        Children: [],
                        Id: 2,
                        Link: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                        LinkEncoded: '/Beers-Beers-Mesmo/Lager-Beers/1?map=c,c,b',
                        Map: 'c',
                        Name: 'Lager Beers',
                        Position: null,
                        Quantity: 1,
                        Value: 'Lager-Beers',
                      },
                    ],
                    Id: 1,
                    Link: '/Beers-Beers-Mesmo/1?map=c,b',
                    LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
                    Map: 'c',
                    Name: 'Beers Beers Mesmo',
                    Position: null,
                    Quantity: 4,
                    Value: 'Beers-Beers-Mesmo',
                  },
                  {
                    Children: [],
                    Id: 1234571,
                    Link: '/Jogos/1?map=c,b',
                    LinkEncoded: '/Jogos/1?map=c,b',
                    Map: 'c',
                    Name: 'Jogos',
                    Position: null,
                    Quantity: 2,
                    Value: 'Jogos',
                  },
                  {
                    Children: [],
                    Id: 1234579,
                    Link: '/189/1?map=c,b',
                    LinkEncoded: '/189/1?map=c,b',
                    Map: 'c',
                    Name: '189',
                    Position: null,
                    Quantity: 3,
                    Value: '189',
                  },
                  {
                    Children: [],
                    Id: 1234587,
                    Link: '/Tests/1?map=c,b',
                    LinkEncoded: '/Tests/1?map=c,b',
                    Map: 'c',
                    Name: 'Tests',
                    Position: null,
                    Quantity: 1,
                    Value: 'Tests',
                  },
                  {
                    Children: [
                      {
                        Children: [],
                        Id: 1234596,
                        Link: '/Accessories/Foam-rollers/1?map=c,c,b',
                        LinkEncoded: '/Accessories/Foam-rollers/1?map=c,c,b',
                        Map: 'c',
                        Name: 'Foam rollers',
                        Position: null,
                        Quantity: 1,
                        Value: 'Foam-rollers',
                      },
                    ],
                    Id: 1234595,
                    Link: '/Accessories/1?map=c,b',
                    LinkEncoded: '/Accessories/1?map=c,b',
                    Map: 'c',
                    Name: 'Accessories',
                    Position: null,
                    Quantity: 1,
                    Value: 'Accessories',
                  },
                  {
                    Children: [
                      {
                        Children: [],
                        Id: 1234598,
                        Link: '/Bars/Training-Bars/1?map=c,c,b',
                        LinkEncoded: '/Bars/Training-Bars/1?map=c,c,b',
                        Map: 'c',
                        Name: 'Training Bars',
                        Position: null,
                        Quantity: 1,
                        Value: 'Training-Bars',
                      },
                      {
                        Children: [],
                        Id: 1234599,
                        Link: '/Bars/Curl-Bars/1?map=c,c,b',
                        LinkEncoded: '/Bars/Curl-Bars/1?map=c,c,b',
                        Map: 'c',
                        Name: 'Curl Bars',
                        Position: null,
                        Quantity: 1,
                        Value: 'Curl-Bars',
                      },
                    ],
                    Id: 1234597,
                    Link: '/Bars/1?map=c,b',
                    LinkEncoded: '/Bars/1?map=c,b',
                    Map: 'c',
                    Name: 'Bars',
                    Position: null,
                    Quantity: 2,
                    Value: 'Bars',
                  },
                  {
                    Children: [
                      {
                        Children: [],
                        Id: 13,
                        Link: '/Coronas/nao-tem-limite-/1?map=c,c,b',
                        LinkEncoded: '/Coronas/nao-tem-limite-/1?map=c,c,b',
                        Map: 'c',
                        Name: 'não tem limite!',
                        Position: null,
                        Quantity: 1,
                        Value: 'nao-tem-limite-',
                      },
                    ],
                    Id: 15,
                    Link: '/Coronas/1?map=c,b',
                    LinkEncoded: '/Coronas/1?map=c,b',
                    Map: 'c',
                    Name: 'Coronas',
                    Position: null,
                    Quantity: 1,
                    Value: 'Coronas',
                  },
                  {
                    Children: [],
                    Id: 4,
                    Link: '/Merch-Integration-Category-||/1?map=c,b',
                    LinkEncoded: '/Merch-Integration-Category-%7C%7C/1?map=c,b',
                    Map: 'c',
                    Name: 'Merch Integration Category ||',
                    Position: null,
                    Quantity: 4,
                    Value: 'Merch-Integration-Category-||',
                  },
                ],
                Departments: [
                  {
                    Link: '/Beers-Beers-Mesmo/1?map=c,b',
                    LinkEncoded: '/Beers-Beers-Mesmo/1?map=c,b',
                    Map: 'c',
                    Name: 'Beers Beers Mesmo',
                    Position: null,
                    Quantity: 2,
                    Value: 'Beers-Beers-Mesmo',
                  },
                  {
                    Link: '/Merch-Integration-Category-||/1?map=c,b',
                    LinkEncoded: '/Merch-Integration-Category-%7C%7C/1?map=c,b',
                    Map: 'c',
                    Name: 'Merch Integration Category ||',
                    Position: null,
                    Quantity: 2,
                    Value: 'Merch-Integration-Category-||',
                  },
                  {
                    Link: '/Jogos/1?map=c,b',
                    LinkEncoded: '/Jogos/1?map=c,b',
                    Map: 'c',
                    Name: 'Jogos',
                    Position: null,
                    Quantity: 1,
                    Value: 'Jogos',
                  },
                  {
                    Link: '/189/1?map=c,b',
                    LinkEncoded: '/189/1?map=c,b',
                    Map: 'c',
                    Name: '189',
                    Position: null,
                    Quantity: 3,
                    Value: '189',
                  },
                  {
                    Link: '/Tests/1?map=c,b',
                    LinkEncoded: '/Tests/1?map=c,b',
                    Map: 'c',
                    Name: 'Tests',
                    Position: null,
                    Quantity: 1,
                    Value: 'Tests',
                  },
                  {
                    Link: '/Accessories/1?map=c,b',
                    LinkEncoded: '/Accessories/1?map=c,b',
                    Map: 'c',
                    Name: 'Accessories',
                    Position: null,
                    Quantity: 1,
                    Value: 'Accessories',
                  },
                  {
                    Link: '/Bars/1?map=c,b',
                    LinkEncoded: '/Bars/1?map=c,b',
                    Map: 'c',
                    Name: 'Bars',
                    Position: null,
                    Quantity: 2,
                    Value: 'Bars',
                  },
                  {
                    Link: '/Categoria-Teste-Timeout/1?map=c,b',
                    LinkEncoded: '/Categoria-Teste-Timeout/1?map=c,b',
                    Map: 'c',
                    Name: 'Categoria Teste Timeout',
                    Position: null,
                    Quantity: 5,
                    Value: 'Categoria-Teste-Timeout',
                  },
                ],
                PriceRanges: [],
                SpecificationFilters: {},
                Summary: {
                  Brands: { DisplayedItems: 10, TotalItems: 10 },
                  CategoriesTrees: { DisplayedItems: 13, TotalItems: 13 },
                  Departments: { DisplayedItems: 8, TotalItems: 8 },
                  PriceRanges: { DisplayedItems: 0, TotalItems: 0 },
                  SpecificationFilters: {},
                },
              },
              schema: resolver(
                type({
                  Brands: type(
                    type({
                      Link: type('string').describe('Link of the facet.'),
                      LinkEncoded: type('string').describe('Enconded link of the facet.'),
                      Map: type('string').describe('Mapping of the facet.'),
                      Name: type('string').describe('Brand name.'),
                      Position: type('number.integer | null').describe('Position of the facet.'),
                      Quantity: type('number.integer').describe('Quantity of facets.'),
                      Value: type('string').describe('Value of the facet.'),
                    }),
                  )
                    .array()
                    .describe('Array of general information about the brands.'),
                  CategoriesTrees: type(
                    type({
                      Children: type(
                        type({
                          Children: type('unknown[]').describe('Category children.'),
                          Id: type('number.integer').describe('Category ID.'),
                          Link: type('string').describe('Link of the facet.'),
                          LinkEncoded: type('string').describe('Encoded link of the facet.'),
                          Map: type('string').describe('Mapping of the facet.'),
                          Name: type('string').describe('Category name.'),
                          Position:
                            type('number.integer | null').describe('Position of the facet.'),
                          Quantity: type('number.integer').describe('Quantity of the facets.'),
                          Value: type('string').describe('Value of the facet.'),
                        }),
                      )
                        .array()
                        .describe('Category children.'),
                      Id: type('number.integer').describe('Category ID.'),
                      Link: type('string').describe('Link of the facet.'),
                      LinkEncoded: type('string').describe('Encoded link of the facet.'),
                      Map: type('string').describe('Mapping of the facet.'),
                      Name: type('string').describe('Category name.'),
                      Position: type('number.integer | null').describe('Position of the facet.'),
                      Quantity: type('number.integer').describe('Quantity of the facets.'),
                      Value: type('string').describe('Value of the facet.'),
                    }),
                  )
                    .array()
                    .describe('Array of the category tree.'),
                  Departments: type(
                    type({
                      Link: type('string').describe('Link of the facet.'),
                      LinkEncoded: type('string').describe('Encoded link of the facet.'),
                      Map: type('string').describe('Mapping of the facet.'),
                      Name: type('string').describe('Category name.'),
                      Position: type('number.integer | null').describe('Position of the facets.'),
                      Quantity: type('number.integer').describe('Quantity of facets.'),
                      Value: type('string').describe('Value of the facet.'),
                    }),
                  )
                    .array()
                    .describe('Array of general information about the categories.'),
                  PriceRanges: type('unknown[]').describe(
                    'Array with general information of the price ranges.',
                  ),
                  SpecificationFilters: type({}).describe(
                    'Object with general information of specifications.',
                  ),
                  Summary: type({
                    Brands: type({
                      DisplayedItems: type('number.integer').describe(
                        'Quantity of displayed items.',
                      ),
                      TotalItems: type('number.integer').describe('Quantity of total items.'),
                    }).describe("Brands' quantity of displayed and total items."),
                    CategoriesTrees: type({
                      DisplayedItems: type('number.integer').describe(
                        'Quantity of displayed items.',
                      ),
                      TotalItems: type('number.integer').describe('Quantity of total items.'),
                    }).describe("Category tree's quantity of displayed and total items."),
                    Departments: type({
                      DisplayedItems: type('number.integer').describe(
                        'Quantity of displayed items.',
                      ),
                      TotalItems: type('number.integer').describe('Quantity of total items.'),
                    }).describe("Departments' quantity of displayed and total items."),
                    PriceRanges: type({
                      DisplayedItems: type('number.integer').describe(
                        'Quantity of displayed items.',
                      ),
                      TotalItems: type('number.integer').describe('Quantity of total items.'),
                    }).describe("Price ranges' quantity of displayed and total items."),
                    SpecificationFilters: type({}).describe(
                      "Specification filters' quantity of displayed and total items.",
                    ),
                  }).describe('Summary of the facets.'),
                }),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search by Store Facets',
      tags: ['Facets'],
    }),
    validator('param', type({ term: 'string' })),
    validator('query', type({ map: 'string', '_from?': 'string', '_to?': 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/accessories/:productId',
    describeRoute({
      deprecated: false,
      description: "Retrieves general information about the product's accessories.",
      operationId: 'ProductSearchAccessories',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://entelperu.{environment}.com.br/api/catalog_system/pub/products/crossselling/accessories',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Accessories',
      tags: ['CrossSelling'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/showtogether/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about the products that are show together with the product in question.',
      operationId: 'ProductSearchShowTogether',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'https://entelperu.{environment}.com.br/api/catalog_system/pub/products/crossselling/accessories',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Show Together',
      tags: ['CrossSelling'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/similars/:productId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves general information about related product searches.',
      operationId: 'ProductSearchSimilars',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Similars',
      tags: ['CrossSelling'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/suggestions/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about other product suggestions related to the product.',
      operationId: 'ProductSearchSuggestions',
      responses: { '200': { description: 'OK' } },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Suggestions',
      tags: ['CrossSelling'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about other related products that the user also bought.',
      operationId: 'ProductSearchWhoBoughtAlsoBought',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  Alcool: ['Percentual'],
                  Ale: ['1'],
                  Percentual: ['4,9'],
                  Percentuals: ['4,9'],
                  'Teste da Api2': ['Teste de Api', 'Ale'],
                  'Teste de Api': ['a'],
                  Total: ['Percentuals', 'Percentual'],
                  allSpecifications: ['Percentuals', 'Percentual', 'Teste de Api', 'Ale'],
                  allSpecificationsGroups: ['Total', 'Teste da Api2'],
                  brand: 'Hoegaarden',
                  brandId: 2000004,
                  brandImageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
                  categories: ['/Beers Beers Mesmo/'],
                  categoriesIds: ['/1/'],
                  categoryId: '1',
                  clusterHighlights: { '138': 'teste2' },
                  description: '',
                  items: [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                  link: 'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
                  linkText: 'kit-6-cerveja-hoegaarden',
                  metaTagDescription: '',
                  productClusters: {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                  productId: '35',
                  productName: 'Kit de Hoegaarden',
                  productReference: '000806',
                  productReferenceCode: null,
                  productTitle: '',
                  releaseDate: '2020-10-07T00:00:00',
                  searchableClusters: { '138': 'teste2' },
                },
              ],
              schema: resolver(
                type(
                  type({
                    allSpecifications: type(type('string').describe('Product specification.'))
                      .array()
                      .describe("Array of the product's specifications."),
                    allSpecificationsGroups: type(
                      type('string').describe('Product specification group'),
                    )
                      .array()
                      .describe("Array of the product's specifications groups."),
                    brand: type('string').describe('Brand name.'),
                    brandId: type('number.integer').describe('Product brand ID.'),
                    brandImageUrl: type('string').describe("Product's brand image URL."),
                    categories: type('unknown[]').describe(
                      "Array of the product's categories URLs.",
                    ),
                    categoriesIds: type('unknown[]').describe(
                      "Array of the product's categories IDs.",
                    ),
                    categoryId: type('string').describe('Product category ID.'),
                    clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
                    description: type('string | null').describe(
                      'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                    ),
                    items: type(
                      type({
                        Videos: type('unknown[]').describe('Videos.'),
                        complementName: type('string').describe('SKU complement name.'),
                        ean: type('string').describe(
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        ),
                        estimatedDateArrival:
                          type('string | null').describe('Estimated date arrival.'),
                        images: type(
                          type({
                            imageId: type('string').describe('Image ID.'),
                            imageLabel: type('string').describe('Image label.'),
                            imageLastModified: type('string').describe(
                              'Date and time of the last update of the image.',
                            ),
                            imageTag: type('string').describe('Image tag.'),
                            imageText: type('string | null').describe('Image text.'),
                            imageUrl: type('string').describe('Image URL.'),
                          }),
                        )
                          .array()
                          .describe('Array of information about the SKU image.'),
                        isKit: type('boolean').describe('If the SKU is part of a kit.'),
                        itemId: type('string').describe('SKU ID.'),
                        kitItems: type(
                          type({
                            amount: type('number.integer').describe(
                              'Amount of the SKU component in the kit.',
                            ),
                            itemId: type('string').describe('SKU kit component ID.'),
                          }),
                        )
                          .array()
                          .describe('Array with information of SKUs components from a Kit.'),
                        measurementUnit: type('string').describe(
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        ),
                        modalType: type('string | null').describe('Modal Type.'),
                        name: type('string').describe('SKU name.'),
                        nameComplete: type('string').describe('SKU complete name.'),
                        referenceId: type(
                          type({
                            Key: type('string').describe('Reference Code.'),
                            Value: type('string').describe(
                              'Unique reference code used internally for organizational purposes.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Reference code ID.'),
                        sellers: type(
                          type({
                            addToCartLink: type('string').describe(
                              'URL to add the product to the cart.',
                            ),
                            commertialOffer: type({
                              AvailableQuantity: type('number.integer').describe(
                                'Use the `IsAvailable` field instead.',
                              ),
                              BuyTogether: type('unknown[]').describe(
                                'Array of other products that can be bought together with the product in question.',
                              ),
                              CacheVersionUsedToCallCheckout: type('string').describe(
                                'Cache version used to call checkout.',
                              ),
                              DeliverySlaSamples: type(
                                type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }),
                              )
                                .array()
                                .describe('Delivery SLA samples.'),
                              DeliverySlaSamplesPerRegion: type({
                                '0?': type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }).describe('Delivery SLA ID.'),
                              }).describe('Delivery SLA samples per region.'),
                              DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                              GetInfoErrorMessage:
                                type('string | null').describe('Get info error message.'),
                              GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                              Installments: type(
                                type({
                                  InterestRate: type('number').describe(
                                    'Interest rate of the installment.',
                                  ),
                                  Name: type('string').describe('Name of the installment.'),
                                  NumberOfInstallments: type('number.integer').describe(
                                    'Number of the installment.',
                                  ),
                                  PaymentSystemGroupName: type('string').describe(
                                    'Payment system group name of the installment.',
                                  ),
                                  PaymentSystemName: type('string').describe(
                                    'Payment system name of the installment.',
                                  ),
                                  TotalValuePlusInterestRate: type('number').describe(
                                    'Total value plus interest rate of the installment.',
                                  ),
                                  Value: type('number').describe('Value of the installment.'),
                                }),
                              )
                                .array()
                                .describe('Installments options.'),
                              IsAvailable: type('boolean').describe(
                                'If the product is available or not.',
                              ),
                              ItemMetadataAttachment: type('unknown[]').describe(
                                'Item metadata attachment.',
                              ),
                              ListPrice: type('number').describe('List price of the product.'),
                              PaymentOptions: type({
                                availableAccounts:
                                  type('unknown[]').describe('Available accounts.'),
                                availableTokens: type('unknown[]').describe('Available tokens.'),
                                giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                                giftCards: type('unknown[]').describe('GiftCards.'),
                                installmentOptions: type(
                                  type({
                                    bin: type('string | null').describe('Bin.'),
                                    installments: type(
                                      type({
                                        count: type('number.integer').describe('Count.'),
                                        hasInterestRate:
                                          type('boolean').describe('Has interest rate.'),
                                        interestRate:
                                          type('number.integer').describe('Interest rate.'),
                                        sellerMerchantInstallments: type(
                                          type({
                                            count: type('number.integer').describe('Count.'),
                                            hasInterestRate:
                                              type('boolean').describe('Has interest rate.'),
                                            id: type('string').describe('ID.'),
                                            interestRate:
                                              type('number.integer').describe('Interest rate.'),
                                            total: type('number.integer').describe('Total.'),
                                            value: type('number.integer').describe('Value.'),
                                          }),
                                        )
                                          .array()
                                          .describe('Seller merchant installments.'),
                                        total: type('number.integer').describe('Total.'),
                                        value: type('number.integer').describe('Value.'),
                                      }),
                                    )
                                      .array()
                                      .describe('Installments.'),
                                    paymentGroupName:
                                      type('string').describe('Payment group name.'),
                                    paymentName: type('string').describe('Payment name.'),
                                    paymentSystem: type('string').describe('Payment system.'),
                                    value: type('number.integer').describe('Value.'),
                                  }),
                                )
                                  .array()
                                  .describe('installment options.'),
                                paymentSystems: type(
                                  type({
                                    availablePayments:
                                      type('string | null').describe('Available payments.'),
                                    description: type('string | null').describe('Description.'),
                                    dueDate: type('string').describe('Due date.'),
                                    groupName: type('string').describe('Group name.'),
                                    id: type('number.integer').describe('ID.'),
                                    isCustom: type('boolean').describe('If is custom or not.'),
                                    name: type('string').describe('Name.'),
                                    requiresAuthentication: type('boolean').describe(
                                      'If requires authentication.',
                                    ),
                                    requiresDocument: type('boolean').describe(
                                      'If requires document or not.',
                                    ),
                                    stringId: type('string').describe('String ID.'),
                                    template: type('string').describe('Template.'),
                                    validator: type('string | null').describe('Validator.'),
                                  }),
                                )
                                  .array()
                                  .describe('Payment systems.'),
                                payments: type('unknown[]').describe('Payments.'),
                              }).describe('Payment options.'),
                              Price: type('number').describe('Price of the product.'),
                              PriceValidUntil: type('string').describe(
                                'Price of the product valid until a certain date.',
                              ),
                              PriceWithoutDiscount: type('number').describe(
                                'Price of the product without discount.',
                              ),
                              RewardValue: type('number').describe('Reward value of the product.'),
                              SaleChannel: type('number.integer').describe(
                                'Trade policy which the product is contained.',
                              ),
                              Tax: type('number').describe('Tax of the product.'),
                              Teasers: type('unknown[]').describe('Teasers.'),
                            }).describe('AKA Commertial Condition.'),
                            sellerDefault: type('boolean').describe(
                              'If the seller is default or not.',
                            ),
                            sellerId: type('string').describe('SKU seller ID.'),
                            sellerName: type('string').describe('SKU seller name.'),
                          }),
                        )
                          .array()
                          .describe('Array of SKU sellers.'),
                        unitMultiplier: type('number').describe(
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array containing the product SKU general information.'),
                    link: type('string').describe('Product URL.'),
                    linkText: type('string').describe('Product URL.'),
                    metaTagDescription: type('string').describe(
                      "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                    ),
                    productClusters: type({}).describe("Product clusters' IDs and names."),
                    productId: type('string').describe('Product unique identifier.'),
                    productName: type('string').describe('Product name.'),
                    productReference: type('string').describe('Product reference.'),
                    productReferenceCode:
                      type('number.integer | null').describe('Product reference ID.'),
                    productTitle: type('string').describe(
                      'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                    ),
                    releaseDate: type('string').describe('Product release date.'),
                    searchableClusters: type({}).describe('Searchable clusters IDs and names'),
                    Percentuals: 'unknown',
                    Percentual: 'unknown',
                    Total: 'unknown',
                    'Teste de Api': 'unknown',
                    Ale: 'unknown',
                    'Teste da Api2': 'unknown',
                    Alcool: 'unknown',
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Who Bought Also Bought',
      tags: ['CrossSelling'],
    }),
    validator('param', type({ productId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about other related products that the users saw and also bought.',
      operationId: 'ProductSearchWhoSawAlsoBought',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  Alcool: ['Percentual'],
                  Ale: ['1'],
                  Percentual: ['4,9'],
                  Percentuals: ['4,9'],
                  'Teste da Api2': ['Teste de Api', 'Ale'],
                  'Teste de Api': ['a'],
                  Total: ['Percentuals', 'Percentual'],
                  allSpecifications: ['Percentuals', 'Percentual', 'Teste de Api', 'Ale'],
                  allSpecificationsGroups: ['Total', 'Teste da Api2'],
                  brand: 'Hoegaarden',
                  brandId: 2000004,
                  brandImageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
                  categories: ['/Beers Beers Mesmo/'],
                  categoriesIds: ['/1/'],
                  categoryId: '1',
                  clusterHighlights: { '138': 'teste2' },
                  description: '',
                  items: [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                  link: 'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
                  linkText: 'kit-6-cerveja-hoegaarden',
                  metaTagDescription: '',
                  productClusters: {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                  productId: '35',
                  productName: 'Kit de Hoegaarden',
                  productReference: '000806',
                  productReferenceCode: null,
                  productTitle: '',
                  releaseDate: '2020-10-07T00:00:00',
                  searchableClusters: { '138': 'teste2' },
                },
              ],
              schema: resolver(
                type(
                  type({
                    allSpecifications: type(type('string').describe('Product specification.'))
                      .array()
                      .describe("Array of the product's specifications."),
                    allSpecificationsGroups: type(
                      type('string').describe('Product specification group'),
                    )
                      .array()
                      .describe("Array of the product's specifications groups."),
                    brand: type('string').describe('Brand name.'),
                    brandId: type('number.integer').describe('Product brand ID.'),
                    brandImageUrl: type('string').describe("Product's brand image URL."),
                    categories: type('unknown[]').describe(
                      "Array of the product's categories URLs.",
                    ),
                    categoriesIds: type('unknown[]').describe(
                      "Array of the product's categories IDs.",
                    ),
                    categoryId: type('string').describe('Product category ID.'),
                    clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
                    description: type('string | null').describe(
                      'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                    ),
                    items: type(
                      type({
                        Videos: type('unknown[]').describe('Videos.'),
                        complementName: type('string').describe('SKU complement name.'),
                        ean: type('string').describe(
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        ),
                        estimatedDateArrival:
                          type('string | null').describe('Estimated date arrival.'),
                        images: type(
                          type({
                            imageId: type('string').describe('Image ID.'),
                            imageLabel: type('string').describe('Image label.'),
                            imageLastModified: type('string').describe(
                              'Date and time of the last update of the image.',
                            ),
                            imageTag: type('string').describe('Image tag.'),
                            imageText: type('string | null').describe('Image text.'),
                            imageUrl: type('string').describe('Image URL.'),
                          }),
                        )
                          .array()
                          .describe('Array of information about the SKU image.'),
                        isKit: type('boolean').describe('If the SKU is part of a kit.'),
                        itemId: type('string').describe('SKU ID.'),
                        kitItems: type(
                          type({
                            amount: type('number.integer').describe(
                              'Amount of the SKU component in the kit.',
                            ),
                            itemId: type('string').describe('SKU kit component ID.'),
                          }),
                        )
                          .array()
                          .describe('Array with information of SKUs components from a Kit.'),
                        measurementUnit: type('string').describe(
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        ),
                        modalType: type('string | null').describe('Modal Type.'),
                        name: type('string').describe('SKU name.'),
                        nameComplete: type('string').describe('SKU complete name.'),
                        referenceId: type(
                          type({
                            Key: type('string').describe('Reference Code.'),
                            Value: type('string').describe(
                              'Unique reference code used internally for organizational purposes.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Reference code ID.'),
                        sellers: type(
                          type({
                            addToCartLink: type('string').describe(
                              'URL to add the product to the cart.',
                            ),
                            commertialOffer: type({
                              AvailableQuantity: type('number.integer').describe(
                                'Use the `IsAvailable` field instead.',
                              ),
                              BuyTogether: type('unknown[]').describe(
                                'Array of other products that can be bought together with the product in question.',
                              ),
                              CacheVersionUsedToCallCheckout: type('string').describe(
                                'Cache version used to call checkout.',
                              ),
                              DeliverySlaSamples: type(
                                type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }),
                              )
                                .array()
                                .describe('Delivery SLA samples.'),
                              DeliverySlaSamplesPerRegion: type({
                                '0?': type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }).describe('Delivery SLA ID.'),
                              }).describe('Delivery SLA samples per region.'),
                              DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                              GetInfoErrorMessage:
                                type('string | null').describe('Get info error message.'),
                              GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                              Installments: type(
                                type({
                                  InterestRate: type('number').describe(
                                    'Interest rate of the installment.',
                                  ),
                                  Name: type('string').describe('Name of the installment.'),
                                  NumberOfInstallments: type('number.integer').describe(
                                    'Number of the installment.',
                                  ),
                                  PaymentSystemGroupName: type('string').describe(
                                    'Payment system group name of the installment.',
                                  ),
                                  PaymentSystemName: type('string').describe(
                                    'Payment system name of the installment.',
                                  ),
                                  TotalValuePlusInterestRate: type('number').describe(
                                    'Total value plus interest rate of the installment.',
                                  ),
                                  Value: type('number').describe('Value of the installment.'),
                                }),
                              )
                                .array()
                                .describe('Installments options.'),
                              IsAvailable: type('boolean').describe(
                                'If the product is available or not.',
                              ),
                              ItemMetadataAttachment: type('unknown[]').describe(
                                'Item metadata attachment.',
                              ),
                              ListPrice: type('number').describe('List price of the product.'),
                              PaymentOptions: type({
                                availableAccounts:
                                  type('unknown[]').describe('Available accounts.'),
                                availableTokens: type('unknown[]').describe('Available tokens.'),
                                giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                                giftCards: type('unknown[]').describe('GiftCards.'),
                                installmentOptions: type(
                                  type({
                                    bin: type('string | null').describe('Bin.'),
                                    installments: type(
                                      type({
                                        count: type('number.integer').describe('Count.'),
                                        hasInterestRate:
                                          type('boolean').describe('Has interest rate.'),
                                        interestRate:
                                          type('number.integer').describe('Interest rate.'),
                                        sellerMerchantInstallments: type(
                                          type({
                                            count: type('number.integer').describe('Count.'),
                                            hasInterestRate:
                                              type('boolean').describe('Has interest rate.'),
                                            id: type('string').describe('ID.'),
                                            interestRate:
                                              type('number.integer').describe('Interest rate.'),
                                            total: type('number.integer').describe('Total.'),
                                            value: type('number.integer').describe('Value.'),
                                          }),
                                        )
                                          .array()
                                          .describe('Seller merchant installments.'),
                                        total: type('number.integer').describe('Total.'),
                                        value: type('number.integer').describe('Value.'),
                                      }),
                                    )
                                      .array()
                                      .describe('Installments.'),
                                    paymentGroupName:
                                      type('string').describe('Payment group name.'),
                                    paymentName: type('string').describe('Payment name.'),
                                    paymentSystem: type('string').describe('Payment system.'),
                                    value: type('number.integer').describe('Value.'),
                                  }),
                                )
                                  .array()
                                  .describe('installment options.'),
                                paymentSystems: type(
                                  type({
                                    availablePayments:
                                      type('string | null').describe('Available payments.'),
                                    description: type('string | null').describe('Description.'),
                                    dueDate: type('string').describe('Due date.'),
                                    groupName: type('string').describe('Group name.'),
                                    id: type('number.integer').describe('ID.'),
                                    isCustom: type('boolean').describe('If is custom or not.'),
                                    name: type('string').describe('Name.'),
                                    requiresAuthentication: type('boolean').describe(
                                      'If requires authentication.',
                                    ),
                                    requiresDocument: type('boolean').describe(
                                      'If requires document or not.',
                                    ),
                                    stringId: type('string').describe('String ID.'),
                                    template: type('string').describe('Template.'),
                                    validator: type('string | null').describe('Validator.'),
                                  }),
                                )
                                  .array()
                                  .describe('Payment systems.'),
                                payments: type('unknown[]').describe('Payments.'),
                              }).describe('Payment options.'),
                              Price: type('number').describe('Price of the product.'),
                              PriceValidUntil: type('string').describe(
                                'Price of the product valid until a certain date.',
                              ),
                              PriceWithoutDiscount: type('number').describe(
                                'Price of the product without discount.',
                              ),
                              RewardValue: type('number').describe('Reward value of the product.'),
                              SaleChannel: type('number.integer').describe(
                                'Trade policy which the product is contained.',
                              ),
                              Tax: type('number').describe('Tax of the product.'),
                              Teasers: type('unknown[]').describe('Teasers.'),
                            }).describe('AKA Commertial Condition.'),
                            sellerDefault: type('boolean').describe(
                              'If the seller is default or not.',
                            ),
                            sellerId: type('string').describe('SKU seller ID.'),
                            sellerName: type('string').describe('SKU seller name.'),
                          }),
                        )
                          .array()
                          .describe('Array of SKU sellers.'),
                        unitMultiplier: type('number').describe(
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array containing the product SKU general information.'),
                    link: type('string').describe('Product URL.'),
                    linkText: type('string').describe('Product URL.'),
                    metaTagDescription: type('string').describe(
                      "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                    ),
                    productClusters: type({}).describe("Product clusters' IDs and names."),
                    productId: type('string').describe('Product unique identifier.'),
                    productName: type('string').describe('Product name.'),
                    productReference: type('string').describe('Product reference.'),
                    productReferenceCode:
                      type('number.integer | null').describe('Product reference ID.'),
                    productTitle: type('string').describe(
                      'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                    ),
                    releaseDate: type('string').describe('Product release date.'),
                    searchableClusters: type({}).describe('Searchable clusters IDs and names'),
                    Percentuals: 'unknown',
                    Percentual: 'unknown',
                    Total: 'unknown',
                    'Teste de Api': 'unknown',
                    Ale: 'unknown',
                    'Teste da Api2': 'unknown',
                    Alcool: 'unknown',
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Who Saw Also Bought',
      tags: ['CrossSelling'],
    }),
    validator('param', type({ productId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/:productId',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about other related products that the users also saw.',
      operationId: 'ProductSearchWhoSawAlsoSaw',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  Alcool: ['Percentual'],
                  Ale: ['1'],
                  Percentual: ['4,9'],
                  Percentuals: ['4,9'],
                  'Teste da Api2': ['Teste de Api', 'Ale'],
                  'Teste de Api': ['a'],
                  Total: ['Percentuals', 'Percentual'],
                  allSpecifications: ['Percentuals', 'Percentual', 'Teste de Api', 'Ale'],
                  allSpecificationsGroups: ['Total', 'Teste da Api2'],
                  brand: 'Hoegaarden',
                  brandId: 2000004,
                  brandImageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
                  categories: ['/Beers Beers Mesmo/'],
                  categoriesIds: ['/1/'],
                  categoryId: '1',
                  clusterHighlights: { '138': 'teste2' },
                  description: '',
                  items: [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                  link: 'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
                  linkText: 'kit-6-cerveja-hoegaarden',
                  metaTagDescription: '',
                  productClusters: {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                  productId: '35',
                  productName: 'Kit de Hoegaarden',
                  productReference: '000806',
                  productReferenceCode: null,
                  productTitle: '',
                  releaseDate: '2020-10-07T00:00:00',
                  searchableClusters: { '138': 'teste2' },
                },
              ],
              schema: resolver(
                type(
                  type({
                    allSpecifications: type(type('string').describe('Product specification.'))
                      .array()
                      .describe("Array of the product's specifications."),
                    allSpecificationsGroups: type(
                      type('string').describe('Product specification group'),
                    )
                      .array()
                      .describe("Array of the product's specifications groups."),
                    brand: type('string').describe('Brand name.'),
                    brandId: type('number.integer').describe('Product brand ID.'),
                    brandImageUrl: type('string').describe("Product's brand image URL."),
                    categories: type('unknown[]').describe(
                      "Array of the product's categories URLs.",
                    ),
                    categoriesIds: type('unknown[]').describe(
                      "Array of the product's categories IDs.",
                    ),
                    categoryId: type('string').describe('Product category ID.'),
                    clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
                    description: type('string | null').describe(
                      'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                    ),
                    items: type(
                      type({
                        Videos: type('unknown[]').describe('Videos.'),
                        complementName: type('string').describe('SKU complement name.'),
                        ean: type('string').describe(
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        ),
                        estimatedDateArrival:
                          type('string | null').describe('Estimated date arrival.'),
                        images: type(
                          type({
                            imageId: type('string').describe('Image ID.'),
                            imageLabel: type('string').describe('Image label.'),
                            imageLastModified: type('string').describe(
                              'Date and time of the last update of the image.',
                            ),
                            imageTag: type('string').describe('Image tag.'),
                            imageText: type('string | null').describe('Image text.'),
                            imageUrl: type('string').describe('Image URL.'),
                          }),
                        )
                          .array()
                          .describe('Array of information about the SKU image.'),
                        isKit: type('boolean').describe('If the SKU is part of a kit.'),
                        itemId: type('string').describe('SKU ID.'),
                        kitItems: type(
                          type({
                            amount: type('number.integer').describe(
                              'Amount of the SKU component in the kit.',
                            ),
                            itemId: type('string').describe('SKU kit component ID.'),
                          }),
                        )
                          .array()
                          .describe('Array with information of SKUs components from a Kit.'),
                        measurementUnit: type('string').describe(
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        ),
                        modalType: type('string | null').describe('Modal Type.'),
                        name: type('string').describe('SKU name.'),
                        nameComplete: type('string').describe('SKU complete name.'),
                        referenceId: type(
                          type({
                            Key: type('string').describe('Reference Code.'),
                            Value: type('string').describe(
                              'Unique reference code used internally for organizational purposes.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Reference code ID.'),
                        sellers: type(
                          type({
                            addToCartLink: type('string').describe(
                              'URL to add the product to the cart.',
                            ),
                            commertialOffer: type({
                              AvailableQuantity: type('number.integer').describe(
                                'Use the `IsAvailable` field instead.',
                              ),
                              BuyTogether: type('unknown[]').describe(
                                'Array of other products that can be bought together with the product in question.',
                              ),
                              CacheVersionUsedToCallCheckout: type('string').describe(
                                'Cache version used to call checkout.',
                              ),
                              DeliverySlaSamples: type(
                                type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }),
                              )
                                .array()
                                .describe('Delivery SLA samples.'),
                              DeliverySlaSamplesPerRegion: type({
                                '0?': type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }).describe('Delivery SLA ID.'),
                              }).describe('Delivery SLA samples per region.'),
                              DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                              GetInfoErrorMessage:
                                type('string | null').describe('Get info error message.'),
                              GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                              Installments: type(
                                type({
                                  InterestRate: type('number').describe(
                                    'Interest rate of the installment.',
                                  ),
                                  Name: type('string').describe('Name of the installment.'),
                                  NumberOfInstallments: type('number.integer').describe(
                                    'Number of the installment.',
                                  ),
                                  PaymentSystemGroupName: type('string').describe(
                                    'Payment system group name of the installment.',
                                  ),
                                  PaymentSystemName: type('string').describe(
                                    'Payment system name of the installment.',
                                  ),
                                  TotalValuePlusInterestRate: type('number').describe(
                                    'Total value plus interest rate of the installment.',
                                  ),
                                  Value: type('number').describe('Value of the installment.'),
                                }),
                              )
                                .array()
                                .describe('Installments options.'),
                              IsAvailable: type('boolean').describe(
                                'If the product is available or not.',
                              ),
                              ItemMetadataAttachment: type('unknown[]').describe(
                                'Item metadata attachment.',
                              ),
                              ListPrice: type('number').describe('List price of the product.'),
                              PaymentOptions: type({
                                availableAccounts:
                                  type('unknown[]').describe('Available accounts.'),
                                availableTokens: type('unknown[]').describe('Available tokens.'),
                                giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                                giftCards: type('unknown[]').describe('GiftCards.'),
                                installmentOptions: type(
                                  type({
                                    bin: type('string | null').describe('Bin.'),
                                    installments: type(
                                      type({
                                        count: type('number.integer').describe('Count.'),
                                        hasInterestRate:
                                          type('boolean').describe('Has interest rate.'),
                                        interestRate:
                                          type('number.integer').describe('Interest rate.'),
                                        sellerMerchantInstallments: type(
                                          type({
                                            count: type('number.integer').describe('Count.'),
                                            hasInterestRate:
                                              type('boolean').describe('Has interest rate.'),
                                            id: type('string').describe('ID.'),
                                            interestRate:
                                              type('number.integer').describe('Interest rate.'),
                                            total: type('number.integer').describe('Total.'),
                                            value: type('number.integer').describe('Value.'),
                                          }),
                                        )
                                          .array()
                                          .describe('Seller merchant installments.'),
                                        total: type('number.integer').describe('Total.'),
                                        value: type('number.integer').describe('Value.'),
                                      }),
                                    )
                                      .array()
                                      .describe('Installments.'),
                                    paymentGroupName:
                                      type('string').describe('Payment group name.'),
                                    paymentName: type('string').describe('Payment name.'),
                                    paymentSystem: type('string').describe('Payment system.'),
                                    value: type('number.integer').describe('Value.'),
                                  }),
                                )
                                  .array()
                                  .describe('installment options.'),
                                paymentSystems: type(
                                  type({
                                    availablePayments:
                                      type('string | null').describe('Available payments.'),
                                    description: type('string | null').describe('Description.'),
                                    dueDate: type('string').describe('Due date.'),
                                    groupName: type('string').describe('Group name.'),
                                    id: type('number.integer').describe('ID.'),
                                    isCustom: type('boolean').describe('If is custom or not.'),
                                    name: type('string').describe('Name.'),
                                    requiresAuthentication: type('boolean').describe(
                                      'If requires authentication.',
                                    ),
                                    requiresDocument: type('boolean').describe(
                                      'If requires document or not.',
                                    ),
                                    stringId: type('string').describe('String ID.'),
                                    template: type('string').describe('Template.'),
                                    validator: type('string | null').describe('Validator.'),
                                  }),
                                )
                                  .array()
                                  .describe('Payment systems.'),
                                payments: type('unknown[]').describe('Payments.'),
                              }).describe('Payment options.'),
                              Price: type('number').describe('Price of the product.'),
                              PriceValidUntil: type('string').describe(
                                'Price of the product valid until a certain date.',
                              ),
                              PriceWithoutDiscount: type('number').describe(
                                'Price of the product without discount.',
                              ),
                              RewardValue: type('number').describe('Reward value of the product.'),
                              SaleChannel: type('number.integer').describe(
                                'Trade policy which the product is contained.',
                              ),
                              Tax: type('number').describe('Tax of the product.'),
                              Teasers: type('unknown[]').describe('Teasers.'),
                            }).describe('AKA Commertial Condition.'),
                            sellerDefault: type('boolean').describe(
                              'If the seller is default or not.',
                            ),
                            sellerId: type('string').describe('SKU seller ID.'),
                            sellerName: type('string').describe('SKU seller name.'),
                          }),
                        )
                          .array()
                          .describe('Array of SKU sellers.'),
                        unitMultiplier: type('number').describe(
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array containing the product SKU general information.'),
                    link: type('string').describe('Product URL.'),
                    linkText: type('string').describe('Product URL.'),
                    metaTagDescription: type('string').describe(
                      "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                    ),
                    productClusters: type({}).describe("Product clusters' IDs and names."),
                    productId: type('string').describe('Product unique identifier.'),
                    productName: type('string').describe('Product name.'),
                    productReference: type('string').describe('Product reference.'),
                    productReferenceCode:
                      type('number.integer | null').describe('Product reference ID.'),
                    productTitle: type('string').describe(
                      'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                    ),
                    releaseDate: type('string').describe('Product release date.'),
                    searchableClusters: type({}).describe('Searchable clusters IDs and names'),
                    Percentuals: 'unknown',
                    Percentual: 'unknown',
                    Total: 'unknown',
                    'Teste de Api': 'unknown',
                    Ale: 'unknown',
                    'Teste da Api2': 'unknown',
                    Alcool: 'unknown',
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Get Product Search of Who Saw Also Saw',
      tags: ['CrossSelling'],
    }),
    validator(
      'param',
      type({
        productId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId',
    describeRoute({
      description: 'Retrieves existing offers of a specific product.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  EanId: '272727',
                  IsActive: true,
                  LastModified: '2021-07-06T19:13:45.831483',
                  MainImage: {
                    ImageId: '172754',
                    ImageLabel: null,
                    ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                    ImageTag:
                      '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                    ImageText: null,
                    IsMain: true,
                    IsZoomSize: false,
                    LastModified: '2021-03-24T15:37:24.877',
                  },
                  Name: 'Llf',
                  NameComplete: 'Cacilds Llf',
                  Offers: [
                    {
                      AvailableSalesChannels: null,
                      OffersPerSalesChannel: [
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 1,
                        },
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 2,
                        },
                      ],
                      SellerId: '1',
                      SellerSkuId: '5',
                    },
                  ],
                  ProductId: '3',
                  RefId: 'BIGHEROBML',
                  SkuId: '5',
                },
              ],
              schema: resolver(
                type(
                  type({
                    EanId: type('string').describe(
                      'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                    ),
                    IsActive: type('boolean').describe('If the SKU is active or not.'),
                    LastModified: type('string').describe('Time that the offer was last modified.'),
                    MainImage: type({
                      ImageId: type('string').describe(
                        'Unique identifier of the association of the Image to the SKU.',
                      ),
                      ImageLabel: type('string | null').describe('Image Label.'),
                      ImagePath: type('string').describe('Image file path.'),
                      ImageTag: type('string').describe('Image HTML tag.'),
                      ImageText: type('string | null').describe('General text of the image.'),
                      IsMain: type('boolean').describe(
                        'If the image is the main image of the SKU or not.',
                      ),
                      IsZoomSize: type('boolean').describe('If the image has zoom applied.'),
                      LastModified: type('string').describe(
                        'Time that the image was last modified.',
                      ),
                    }).describe('General information of the main image of the SKU.'),
                    Name: type('string').describe('SKU name.'),
                    NameComplete: type('string').describe('SKU complete name.'),
                    Offers: type(
                      type({
                        AvailableSalesChannels: type('string | null').describe(
                          'Trade policy that the SKU in contained.',
                        ),
                        OffersPerSalesChannel: type(
                          type({
                            AvailableQuantity:
                              type('number.integer').describe('SKU available quantity.'),
                            IsAvailable: type('boolean').describe(
                              'If the SKU is available or not.',
                            ),
                            ListPrice: type('number').describe('SKU list price.'),
                            Price: type('number').describe('SKU price.'),
                            PriceWithoutDiscount: type('number').describe(
                              'SKU precie without discount.',
                            ),
                            SaleChannel: type('number.integer').describe('SKU trade policy.'),
                          }),
                        )
                          .array()
                          .describe('Offers per trade policy.'),
                        SellerId: type('string').describe('Seller ID.'),
                        SellerSkuId: type('string').describe(
                          'ID of the association of the SKU with the seller.',
                        ),
                      }),
                    )
                      .array()
                      .describe('AKA Commertial Condition.'),
                    ProductId: type('string').describe('Product ID.'),
                    RefId: type('string').describe(
                      'Unique reference code used internally for organizational purposes.',
                    ),
                    SkuId: type('string').describe('SKU ID.'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search Product offers',
      tags: ['Offers'],
    }),
    validator('param', type({ productId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/offers/:productId/sku/:skuId',
    describeRoute({
      description: 'Retrieves existing offers of a specific SKU.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  EanId: '272727',
                  IsActive: true,
                  LastModified: '2021-07-06T19:13:45.831483',
                  MainImage: {
                    ImageId: '172754',
                    ImageLabel: null,
                    ImagePath: '~/arquivos/ids/172754-#width#-#height#/Diablo.jpg',
                    ImageTag:
                      '<img src="~/arquivos/ids/172754-#width#-#height#/Diablo.jpg" width="#width#" height="#height#" alt="" id="" />',
                    ImageText: null,
                    IsMain: true,
                    IsZoomSize: false,
                    LastModified: '2021-03-24T15:37:24.877',
                  },
                  Name: 'Llf',
                  NameComplete: 'Cacilds Llf',
                  Offers: [
                    {
                      AvailableSalesChannels: null,
                      OffersPerSalesChannel: [
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 1,
                        },
                        {
                          AvailableQuantity: 0,
                          IsAvailable: false,
                          ListPrice: 200,
                          Price: 200,
                          PriceWithoutDiscount: 200,
                          SaleChannel: 2,
                        },
                      ],
                      SellerId: '1',
                      SellerSkuId: '5',
                    },
                  ],
                  ProductId: '3',
                  RefId: 'BIGHEROBML',
                  SkuId: '5',
                },
              ],
              schema: resolver(
                type(
                  type({
                    EanId: type('string').describe(
                      'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                    ),
                    IsActive: type('boolean').describe('If the SKU is active or not.'),
                    LastModified: type('string').describe('Time that the offer was last modified.'),
                    MainImage: type({
                      ImageId: type('string').describe(
                        'Unique identifier of the association of the Image to the SKU.',
                      ),
                      ImageLabel: type('string | null').describe('Image Label.'),
                      ImagePath: type('string').describe('Image file path.'),
                      ImageTag: type('string').describe('Image HTML tag.'),
                      ImageText: type('string | null').describe('General text of the image.'),
                      IsMain: type('boolean').describe(
                        'If the image is the main image of the SKU or not.',
                      ),
                      IsZoomSize: type('boolean').describe('If the image has zoom applied.'),
                      LastModified: type('string').describe(
                        'Time that the image was last modified.',
                      ),
                    }).describe('General information of the main image of the SKU.'),
                    Name: type('string').describe('SKU name.'),
                    NameComplete: type('string').describe('SKU complete name.'),
                    Offers: type(
                      type({
                        AvailableSalesChannels: type('string | null').describe(
                          'Trade policy that the SKU in contained.',
                        ),
                        OffersPerSalesChannel: type(
                          type({
                            AvailableQuantity:
                              type('number.integer').describe('SKU available quantity.'),
                            IsAvailable: type('boolean').describe(
                              'If the SKU is available or not.',
                            ),
                            ListPrice: type('number').describe('SKU list price.'),
                            Price: type('number').describe('SKU price.'),
                            PriceWithoutDiscount: type('number').describe(
                              'SKU precie without discount.',
                            ),
                            SaleChannel: type('number.integer').describe('SKU trade policy.'),
                          }),
                        )
                          .array()
                          .describe('Offers per trade policy.'),
                        SellerId: type('string').describe('Seller ID.'),
                        SellerSkuId: type('string').describe(
                          'ID of the association of the SKU with the seller.',
                        ),
                      }),
                    )
                      .array()
                      .describe('AKA Commertial Condition.'),
                    ProductId: type('string').describe('Product ID.'),
                    RefId: type('string').describe(
                      'Unique reference code used internally for organizational purposes.',
                    ),
                    SkuId: type('string').describe('SKU ID.'),
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search SKU offers',
      tags: ['Offers'],
    }),
    validator('param', type({ productId: 'string', skuId: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about the store products. This information can be filtered and ordered by a number of options. It also can be paginated, filtered and ordered. \r\n\r\n## Filters  \r\n\r\n- **Filter by full text** - `ft={searchWord}`  \r\nE.g.: `ft=television`\r\n\r\n- **Filter by category** - `fq=C:/{a}/{b}`  \r\n`{a}` and `{b}` are Category IDs   \r\nE.g.: `fq=C:/1000041/1000049/`\r\n\r\n- **Filter by brand** - `fq=B:/{a}/{b}`  \r\n`{a}` and `{b}` are Brand IDs\r\nE.g.: `fq=B:/189385/189387/`\r\n\r\n- **Filter by specification** - `fq=specificationFilter_{a}:{b}`  \r\n`{a}` is the specification ID\r\n`{b}` is the specification value\r\nE.g.: To filter products where the color is Blue, find the specification ID for color. Suppose it is 123, then the query will be: `fq=specificationFilter_123:Blue`\r\n\r\n- **Filter by price range** - `fq=P:[{a} TO {b}]`  \r\n`{a}`  is the minimum price "from"\r\n`{b}` is the highest price "to"  \r\nE.g.: `fq=P:[0 TO 20]` will search products between 0.00 and 20.00.  \r\n\r\n- **Filter by collection** - `fq=productClusterIds:{{productClusterId}}` \r\n`productClusterId` is the same as `collectionId`  \r\nFor more information about collections, read [Creating a product collection](https://help.vtex.com/en/tutorial/creating-a-product-collection).\r\n\r\n- **Filter by product ID** - `fq=productId:{{productId}}`\r\n\r\n- **Filter by SKU ID** - `fq=skuId:{{skuId}}`\r\n\r\n- **Filter by referenceId** - `fq=alternateIds_RefId:{{referenceId}}`\r\n\r\n- **Filter by EAN13** - `fq=alternateIds_Ean:{{ean13}}`\r\n\r\n- **Filter by availability at a specific sales channel** - `fq=isAvailablePerSalesChannel_{{sc}}:{{bool}}`  \r\n`{{sc}}` is the desired sales channel  \r\n`{{bool}}` is true ou false, 1 or 0.  \r\nE.g.: seaching available products for the sales channel 4 would be `fq=isAvailablePerSalesChannel_4:1`\r\n\r\n- **Filter by available at a specific seller** - `fq=sellerId:{{sellerId}}`\r\nThe search does not include White Label Sellers.\r\n\r\n## Pagination\r\n\r\n- **Initial item number** - `_from={{first}}`\r\n- **Final item number** - `_to={{last}}`\r\n\r\n>⚠️ This endpoint returns a maximum of 50 items per response, so the difference between `_from` and `_to` should not exceed this number. The result order is descending, from the highest product ID to the lowest.\r\n\r\n## Sorting\r\n\r\n- **Price**  \r\n`O=OrderByPriceDESC`  \r\n`O=OrderByPriceASC`\r\n\r\n- **Top Selling Products**  \r\n`O=OrderByTopSaleDESC`\r\n\r\n- **Best Reviews**  \r\n`O=OrderByReviewRateDESC`\r\n\r\n- **Name**  \r\n`O=OrderByNameASC`  \r\n`O=OrderByNameDESC`\r\n\r\n- **Release Date**  \r\n`O=OrderByReleaseDateDESC`\r\n\r\n- **Best Discounts**  \r\n`O=OrderByBestDiscountDESC`\r\n\r\n- **Score**  \r\n`O=OrderByScoreDESC`',
      operationId: 'ProductSearchFilteredandOrdered',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  Alcool: ['Percentual'],
                  Ale: ['1'],
                  Percentual: ['4,9'],
                  Percentuals: ['4,9'],
                  'Teste da Api2': ['Teste de Api', 'Ale'],
                  'Teste de Api': ['a'],
                  Total: ['Percentuals', 'Percentual'],
                  allSpecifications: ['Percentuals', 'Percentual', 'Teste de Api', 'Ale'],
                  allSpecificationsGroups: ['Total', 'Teste da Api2'],
                  brand: 'Hoegaarden',
                  brandId: 2000004,
                  brandImageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
                  categories: ['/Beers Beers Mesmo/'],
                  categoriesIds: ['/1/'],
                  categoryId: '1',
                  clusterHighlights: { '138': 'teste2' },
                  description: '',
                  items: [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                  link: 'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
                  linkText: 'kit-6-cerveja-hoegaarden',
                  metaTagDescription: '',
                  productClusters: {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                  productId: '35',
                  productName: 'Kit de Hoegaarden',
                  productReference: '000806',
                  productReferenceCode: null,
                  productTitle: '',
                  releaseDate: '2020-10-07T00:00:00',
                  searchableClusters: { '138': 'teste2' },
                },
              ],
              schema: resolver(
                type(
                  type({
                    allSpecifications: type(type('string').describe('Product specification.'))
                      .array()
                      .describe("Array of the product's specifications."),
                    allSpecificationsGroups: type(
                      type('string').describe('Product specification group'),
                    )
                      .array()
                      .describe("Array of the product's specifications groups."),
                    brand: type('string').describe('Brand name.'),
                    brandId: type('number.integer').describe('Product brand ID.'),
                    brandImageUrl: type('string').describe("Product's brand image URL."),
                    categories: type('unknown[]').describe(
                      "Array of the product's categories URLs.",
                    ),
                    categoriesIds: type('unknown[]').describe(
                      "Array of the product's categories IDs.",
                    ),
                    categoryId: type('string').describe('Product category ID.'),
                    clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
                    description: type('string | null').describe(
                      'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                    ),
                    items: type(
                      type({
                        Videos: type('unknown[]').describe('Videos.'),
                        complementName: type('string').describe('SKU complement name.'),
                        ean: type('string').describe(
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        ),
                        estimatedDateArrival:
                          type('string | null').describe('Estimated date arrival.'),
                        images: type(
                          type({
                            imageId: type('string').describe('Image ID.'),
                            imageLabel: type('string').describe('Image label.'),
                            imageLastModified: type('string').describe(
                              'Date and time of the last update of the image.',
                            ),
                            imageTag: type('string').describe('Image tag.'),
                            imageText: type('string | null').describe('Image text.'),
                            imageUrl: type('string').describe('Image URL.'),
                          }),
                        )
                          .array()
                          .describe('Array of information about the SKU image.'),
                        isKit: type('boolean').describe('If the SKU is part of a kit.'),
                        itemId: type('string').describe('SKU ID.'),
                        kitItems: type(
                          type({
                            amount: type('number.integer').describe(
                              'Amount of the SKU component in the kit.',
                            ),
                            itemId: type('string').describe('SKU kit component ID.'),
                          }),
                        )
                          .array()
                          .describe('Array with information of SKUs components from a Kit.'),
                        measurementUnit: type('string').describe(
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        ),
                        modalType: type('string | null').describe('Modal Type.'),
                        name: type('string').describe('SKU name.'),
                        nameComplete: type('string').describe('SKU complete name.'),
                        referenceId: type(
                          type({
                            Key: type('string').describe('Reference Code.'),
                            Value: type('string').describe(
                              'Unique reference code used internally for organizational purposes.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Reference code ID.'),
                        sellers: type(
                          type({
                            addToCartLink: type('string').describe(
                              'URL to add the product to the cart.',
                            ),
                            commertialOffer: type({
                              AvailableQuantity: type('number.integer').describe(
                                'Use the `IsAvailable` field instead.',
                              ),
                              BuyTogether: type('unknown[]').describe(
                                'Array of other products that can be bought together with the product in question.',
                              ),
                              CacheVersionUsedToCallCheckout: type('string').describe(
                                'Cache version used to call checkout.',
                              ),
                              DeliverySlaSamples: type(
                                type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }),
                              )
                                .array()
                                .describe('Delivery SLA samples.'),
                              DeliverySlaSamplesPerRegion: type({
                                '0?': type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }).describe('Delivery SLA ID.'),
                              }).describe('Delivery SLA samples per region.'),
                              DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                              GetInfoErrorMessage:
                                type('string | null').describe('Get info error message.'),
                              GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                              Installments: type(
                                type({
                                  InterestRate: type('number').describe(
                                    'Interest rate of the installment.',
                                  ),
                                  Name: type('string').describe('Name of the installment.'),
                                  NumberOfInstallments: type('number.integer').describe(
                                    'Number of the installment.',
                                  ),
                                  PaymentSystemGroupName: type('string').describe(
                                    'Payment system group name of the installment.',
                                  ),
                                  PaymentSystemName: type('string').describe(
                                    'Payment system name of the installment.',
                                  ),
                                  TotalValuePlusInterestRate: type('number').describe(
                                    'Total value plus interest rate of the installment.',
                                  ),
                                  Value: type('number').describe('Value of the installment.'),
                                }),
                              )
                                .array()
                                .describe('Installments options.'),
                              IsAvailable: type('boolean').describe(
                                'If the product is available or not.',
                              ),
                              ItemMetadataAttachment: type('unknown[]').describe(
                                'Item metadata attachment.',
                              ),
                              ListPrice: type('number').describe('List price of the product.'),
                              PaymentOptions: type({
                                availableAccounts:
                                  type('unknown[]').describe('Available accounts.'),
                                availableTokens: type('unknown[]').describe('Available tokens.'),
                                giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                                giftCards: type('unknown[]').describe('GiftCards.'),
                                installmentOptions: type(
                                  type({
                                    bin: type('string | null').describe('Bin.'),
                                    installments: type(
                                      type({
                                        count: type('number.integer').describe('Count.'),
                                        hasInterestRate:
                                          type('boolean').describe('Has interest rate.'),
                                        interestRate:
                                          type('number.integer').describe('Interest rate.'),
                                        sellerMerchantInstallments: type(
                                          type({
                                            count: type('number.integer').describe('Count.'),
                                            hasInterestRate:
                                              type('boolean').describe('Has interest rate.'),
                                            id: type('string').describe('ID.'),
                                            interestRate:
                                              type('number.integer').describe('Interest rate.'),
                                            total: type('number.integer').describe('Total.'),
                                            value: type('number.integer').describe('Value.'),
                                          }),
                                        )
                                          .array()
                                          .describe('Seller merchant installments.'),
                                        total: type('number.integer').describe('Total.'),
                                        value: type('number.integer').describe('Value.'),
                                      }),
                                    )
                                      .array()
                                      .describe('Installments.'),
                                    paymentGroupName:
                                      type('string').describe('Payment group name.'),
                                    paymentName: type('string').describe('Payment name.'),
                                    paymentSystem: type('string').describe('Payment system.'),
                                    value: type('number.integer').describe('Value.'),
                                  }),
                                )
                                  .array()
                                  .describe('installment options.'),
                                paymentSystems: type(
                                  type({
                                    availablePayments:
                                      type('string | null').describe('Available payments.'),
                                    description: type('string | null').describe('Description.'),
                                    dueDate: type('string').describe('Due date.'),
                                    groupName: type('string').describe('Group name.'),
                                    id: type('number.integer').describe('ID.'),
                                    isCustom: type('boolean').describe('If is custom or not.'),
                                    name: type('string').describe('Name.'),
                                    requiresAuthentication: type('boolean').describe(
                                      'If requires authentication.',
                                    ),
                                    requiresDocument: type('boolean').describe(
                                      'If requires document or not.',
                                    ),
                                    stringId: type('string').describe('String ID.'),
                                    template: type('string').describe('Template.'),
                                    validator: type('string | null').describe('Validator.'),
                                  }),
                                )
                                  .array()
                                  .describe('Payment systems.'),
                                payments: type('unknown[]').describe('Payments.'),
                              }).describe('Payment options.'),
                              Price: type('number').describe('Price of the product.'),
                              PriceValidUntil: type('string').describe(
                                'Price of the product valid until a certain date.',
                              ),
                              PriceWithoutDiscount: type('number').describe(
                                'Price of the product without discount.',
                              ),
                              RewardValue: type('number').describe('Reward value of the product.'),
                              SaleChannel: type('number.integer').describe(
                                'Trade policy which the product is contained.',
                              ),
                              Tax: type('number').describe('Tax of the product.'),
                              Teasers: type('unknown[]').describe('Teasers.'),
                            }).describe('AKA Commertial Condition.'),
                            sellerDefault: type('boolean').describe(
                              'If the seller is default or not.',
                            ),
                            sellerId: type('string').describe('SKU seller ID.'),
                            sellerName: type('string').describe('SKU seller name.'),
                          }),
                        )
                          .array()
                          .describe('Array of SKU sellers.'),
                        unitMultiplier: type('number').describe(
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array containing the product SKU general information.'),
                    link: type('string').describe('Product URL.'),
                    linkText: type('string').describe('Product URL.'),
                    metaTagDescription: type('string').describe(
                      "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                    ),
                    productClusters: type({}).describe("Product clusters' IDs and names."),
                    productId: type('string').describe('Product unique identifier.'),
                    productName: type('string').describe('Product name.'),
                    productReference: type('string').describe('Product reference.'),
                    productReferenceCode:
                      type('number.integer | null').describe('Product reference ID.'),
                    productTitle: type('string').describe(
                      'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                    ),
                    releaseDate: type('string').describe('Product release date.'),
                    searchableClusters: type({}).describe('Searchable clusters IDs and names'),
                    Percentuals: 'unknown',
                    Percentual: 'unknown',
                    Total: 'unknown',
                    'Teste de Api': 'unknown',
                    Ale: 'unknown',
                    'Teste da Api2': 'unknown',
                    Alcool: 'unknown',
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Search for Products with Filter, Order and Pagination',
      tags: ['Search'],
    }),
    validator(
      'query',
      type({
        '_from?': 'string',
        '_to?': 'string',
        'ft?': 'string',
        'fq?': 'string',
        'O?': 'string',
      }),
    ),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:product-text-link/p',
    describeRoute({
      deprecated: false,
      description: 'Retrieves general information about the product of the URL you searched for.',
      operationId: 'Searchbyproducturl',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  Alcool: ['Percentual'],
                  Ale: ['1'],
                  Percentual: ['4,9'],
                  Percentuals: ['4,9'],
                  'Teste da Api2': ['Teste de Api', 'Ale'],
                  'Teste de Api': ['a'],
                  Total: ['Percentuals', 'Percentual'],
                  allSpecifications: ['Percentuals', 'Percentual', 'Teste de Api', 'Ale'],
                  allSpecificationsGroups: ['Total', 'Teste da Api2'],
                  brand: 'Hoegaarden',
                  brandId: 2000004,
                  brandImageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
                  categories: ['/Beers Beers Mesmo/'],
                  categoriesIds: ['/1/'],
                  categoryId: '1',
                  clusterHighlights: { '138': 'teste2' },
                  description: '',
                  items: [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                  link: 'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
                  linkText: 'kit-6-cerveja-hoegaarden',
                  metaTagDescription: '',
                  productClusters: {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                  productId: '35',
                  productName: 'Kit de Hoegaarden',
                  productReference: '000806',
                  productReferenceCode: null,
                  productTitle: '',
                  releaseDate: '2020-10-07T00:00:00',
                  searchableClusters: { '138': 'teste2' },
                },
              ],
              schema: resolver(
                type(
                  type({
                    allSpecifications: type(type('string').describe('Product specification.'))
                      .array()
                      .describe("Array of the product's specifications."),
                    allSpecificationsGroups: type(
                      type('string').describe('Product specification group'),
                    )
                      .array()
                      .describe("Array of the product's specifications groups."),
                    brand: type('string').describe('Brand name.'),
                    brandId: type('number.integer').describe('Product brand ID.'),
                    brandImageUrl: type('string').describe("Product's brand image URL."),
                    categories: type('unknown[]').describe(
                      "Array of the product's categories URLs.",
                    ),
                    categoriesIds: type('unknown[]').describe(
                      "Array of the product's categories IDs.",
                    ),
                    categoryId: type('string').describe('Product category ID.'),
                    clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
                    description: type('string | null').describe(
                      'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                    ),
                    items: type(
                      type({
                        Videos: type('unknown[]').describe('Videos.'),
                        complementName: type('string').describe('SKU complement name.'),
                        ean: type('string').describe(
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        ),
                        estimatedDateArrival:
                          type('string | null').describe('Estimated date arrival.'),
                        images: type(
                          type({
                            imageId: type('string').describe('Image ID.'),
                            imageLabel: type('string').describe('Image label.'),
                            imageLastModified: type('string').describe(
                              'Date and time of the last update of the image.',
                            ),
                            imageTag: type('string').describe('Image tag.'),
                            imageText: type('string | null').describe('Image text.'),
                            imageUrl: type('string').describe('Image URL.'),
                          }),
                        )
                          .array()
                          .describe('Array of information about the SKU image.'),
                        isKit: type('boolean').describe('If the SKU is part of a kit.'),
                        itemId: type('string').describe('SKU ID.'),
                        kitItems: type(
                          type({
                            amount: type('number.integer').describe(
                              'Amount of the SKU component in the kit.',
                            ),
                            itemId: type('string').describe('SKU kit component ID.'),
                          }),
                        )
                          .array()
                          .describe('Array with information of SKUs components from a Kit.'),
                        measurementUnit: type('string').describe(
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        ),
                        modalType: type('string | null').describe('Modal Type.'),
                        name: type('string').describe('SKU name.'),
                        nameComplete: type('string').describe('SKU complete name.'),
                        referenceId: type(
                          type({
                            Key: type('string').describe('Reference Code.'),
                            Value: type('string').describe(
                              'Unique reference code used internally for organizational purposes.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Reference code ID.'),
                        sellers: type(
                          type({
                            addToCartLink: type('string').describe(
                              'URL to add the product to the cart.',
                            ),
                            commertialOffer: type({
                              AvailableQuantity: type('number.integer').describe(
                                'Use the `IsAvailable` field instead.',
                              ),
                              BuyTogether: type('unknown[]').describe(
                                'Array of other products that can be bought together with the product in question.',
                              ),
                              CacheVersionUsedToCallCheckout: type('string').describe(
                                'Cache version used to call checkout.',
                              ),
                              DeliverySlaSamples: type(
                                type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }),
                              )
                                .array()
                                .describe('Delivery SLA samples.'),
                              DeliverySlaSamplesPerRegion: type({
                                '0?': type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }).describe('Delivery SLA ID.'),
                              }).describe('Delivery SLA samples per region.'),
                              DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                              GetInfoErrorMessage:
                                type('string | null').describe('Get info error message.'),
                              GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                              Installments: type(
                                type({
                                  InterestRate: type('number').describe(
                                    'Interest rate of the installment.',
                                  ),
                                  Name: type('string').describe('Name of the installment.'),
                                  NumberOfInstallments: type('number.integer').describe(
                                    'Number of the installment.',
                                  ),
                                  PaymentSystemGroupName: type('string').describe(
                                    'Payment system group name of the installment.',
                                  ),
                                  PaymentSystemName: type('string').describe(
                                    'Payment system name of the installment.',
                                  ),
                                  TotalValuePlusInterestRate: type('number').describe(
                                    'Total value plus interest rate of the installment.',
                                  ),
                                  Value: type('number').describe('Value of the installment.'),
                                }),
                              )
                                .array()
                                .describe('Installments options.'),
                              IsAvailable: type('boolean').describe(
                                'If the product is available or not.',
                              ),
                              ItemMetadataAttachment: type('unknown[]').describe(
                                'Item metadata attachment.',
                              ),
                              ListPrice: type('number').describe('List price of the product.'),
                              PaymentOptions: type({
                                availableAccounts:
                                  type('unknown[]').describe('Available accounts.'),
                                availableTokens: type('unknown[]').describe('Available tokens.'),
                                giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                                giftCards: type('unknown[]').describe('GiftCards.'),
                                installmentOptions: type(
                                  type({
                                    bin: type('string | null').describe('Bin.'),
                                    installments: type(
                                      type({
                                        count: type('number.integer').describe('Count.'),
                                        hasInterestRate:
                                          type('boolean').describe('Has interest rate.'),
                                        interestRate:
                                          type('number.integer').describe('Interest rate.'),
                                        sellerMerchantInstallments: type(
                                          type({
                                            count: type('number.integer').describe('Count.'),
                                            hasInterestRate:
                                              type('boolean').describe('Has interest rate.'),
                                            id: type('string').describe('ID.'),
                                            interestRate:
                                              type('number.integer').describe('Interest rate.'),
                                            total: type('number.integer').describe('Total.'),
                                            value: type('number.integer').describe('Value.'),
                                          }),
                                        )
                                          .array()
                                          .describe('Seller merchant installments.'),
                                        total: type('number.integer').describe('Total.'),
                                        value: type('number.integer').describe('Value.'),
                                      }),
                                    )
                                      .array()
                                      .describe('Installments.'),
                                    paymentGroupName:
                                      type('string').describe('Payment group name.'),
                                    paymentName: type('string').describe('Payment name.'),
                                    paymentSystem: type('string').describe('Payment system.'),
                                    value: type('number.integer').describe('Value.'),
                                  }),
                                )
                                  .array()
                                  .describe('installment options.'),
                                paymentSystems: type(
                                  type({
                                    availablePayments:
                                      type('string | null').describe('Available payments.'),
                                    description: type('string | null').describe('Description.'),
                                    dueDate: type('string').describe('Due date.'),
                                    groupName: type('string').describe('Group name.'),
                                    id: type('number.integer').describe('ID.'),
                                    isCustom: type('boolean').describe('If is custom or not.'),
                                    name: type('string').describe('Name.'),
                                    requiresAuthentication: type('boolean').describe(
                                      'If requires authentication.',
                                    ),
                                    requiresDocument: type('boolean').describe(
                                      'If requires document or not.',
                                    ),
                                    stringId: type('string').describe('String ID.'),
                                    template: type('string').describe('Template.'),
                                    validator: type('string | null').describe('Validator.'),
                                  }),
                                )
                                  .array()
                                  .describe('Payment systems.'),
                                payments: type('unknown[]').describe('Payments.'),
                              }).describe('Payment options.'),
                              Price: type('number').describe('Price of the product.'),
                              PriceValidUntil: type('string').describe(
                                'Price of the product valid until a certain date.',
                              ),
                              PriceWithoutDiscount: type('number').describe(
                                'Price of the product without discount.',
                              ),
                              RewardValue: type('number').describe('Reward value of the product.'),
                              SaleChannel: type('number.integer').describe(
                                'Trade policy which the product is contained.',
                              ),
                              Tax: type('number').describe('Tax of the product.'),
                              Teasers: type('unknown[]').describe('Teasers.'),
                            }).describe('AKA Commertial Condition.'),
                            sellerDefault: type('boolean').describe(
                              'If the seller is default or not.',
                            ),
                            sellerId: type('string').describe('SKU seller ID.'),
                            sellerName: type('string').describe('SKU seller name.'),
                          }),
                        )
                          .array()
                          .describe('Array of SKU sellers.'),
                        unitMultiplier: type('number').describe(
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array containing the product SKU general information.'),
                    link: type('string').describe('Product URL.'),
                    linkText: type('string').describe('Product URL.'),
                    metaTagDescription: type('string').describe(
                      "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                    ),
                    productClusters: type({}).describe("Product clusters' IDs and names."),
                    productId: type('string').describe('Product unique identifier.'),
                    productName: type('string').describe('Product name.'),
                    productReference: type('string').describe('Product reference.'),
                    productReferenceCode:
                      type('number.integer | null').describe('Product reference ID.'),
                    productTitle: type('string').describe(
                      'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                    ),
                    releaseDate: type('string').describe('Product release date.'),
                    searchableClusters: type({}).describe('Searchable clusters IDs and names'),
                    Percentuals: 'unknown',
                    Percentual: 'unknown',
                    Total: 'unknown',
                    'Teste de Api': 'unknown',
                    Ale: 'unknown',
                    'Teste da Api2': 'unknown',
                    Alcool: 'unknown',
                  }),
                ).array(),
              ),
            },
          },
          description: '',
          headers: {},
        },
      },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Search Product by Product URL',
      tags: ['Search'],
    }),
    validator('param', type({ 'product-text-link': 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/catalog_system/pub/products/search/:search',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves general information about the products related to the term searched. \r\nThis is the main search used by the store. The user can type anything to be searched.  \r\n\r\nFor example, if they search for a "decanter", this is the URL: `https://{{accountName}}.{{environment}}.com.br/api/catalog_system/pub/products/search/decanter`. \r\n\r\nNote that maybe the response can be HTTP 200 or 206, 206 means that it\'s a partial content response.\r\n\r\nIf it is a 206 take a look at the Headers, will be an entry called resources. E.g.: resources → 0-9/19. This means that the response is showing items from 0 to 9, 10 items, but there were 19 items found. See more information at the paging route example.',
      operationId: 'ProductSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  Alcool: ['Percentual'],
                  Ale: ['1'],
                  Percentual: ['4,9'],
                  Percentuals: ['4,9'],
                  'Teste da Api2': ['Teste de Api', 'Ale'],
                  'Teste de Api': ['a'],
                  Total: ['Percentuals', 'Percentual'],
                  allSpecifications: ['Percentuals', 'Percentual', 'Teste de Api', 'Ale'],
                  allSpecificationsGroups: ['Total', 'Teste da Api2'],
                  brand: 'Hoegaarden',
                  brandId: 2000004,
                  brandImageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/155532/hoegardden-logo.jpg',
                  categories: ['/Beers Beers Mesmo/'],
                  categoriesIds: ['/1/'],
                  categoryId: '1',
                  clusterHighlights: { '138': 'teste2' },
                  description: '',
                  items: [
                    {
                      Videos: [],
                      complementName: '',
                      ean: '',
                      estimatedDateArrival: null,
                      images: [
                        {
                          imageId: '155489',
                          imageLabel: '',
                          imageLastModified: '2020-10-07T12:49:27.5800000Z',
                          imageTag:
                            '<img src="~/arquivos/ids/155489-#width#-#height#/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000" width="#width#" height="#height#" alt="hoegaarden-kit" id="" />',
                          imageText: 'hoegaarden-kit',
                          imageUrl:
                            'https://merch.vteximg.com.br/arquivos/ids/155489/99B14097-BFEA-4C0E-899E-35C95A2E1509_4_5005_c.jpg?v=637376717675800000',
                        },
                      ],
                      isKit: true,
                      itemId: '310118469',
                      kitItems: [{ amount: 6, itemId: '310118466' }],
                      measurementUnit: 'un',
                      modalType: null,
                      name: 'Kit com 6',
                      nameComplete: 'Kit de Hoegaarden Kit com 6',
                      referenceId: [{ Key: 'RefId', Value: '000806' }],
                      sellers: [
                        {
                          addToCartLink:
                            'https://merch.vtexcommercestable.com.br/checkout/cart/add?sku=310118469&qty=1&seller=1&sc=1&price=4200&cv=95EF7E5476DF276E679167A399FE3103_&sc=1',
                          commertialOffer: {
                            AvailableQuantity: 16,
                            BuyTogether: [],
                            CacheVersionUsedToCallCheckout: '95EF7E5476DF276E679167A399FE3103_',
                            DeliverySlaSamples: [{ DeliverySlaPerTypes: [], Region: null }],
                            DeliverySlaSamplesPerRegion: {
                              '0': { DeliverySlaPerTypes: [], Region: null },
                            },
                            DiscountHighLight: [],
                            GetInfoErrorMessage: null,
                            GiftSkuIds: [],
                            Installments: [
                              {
                                InterestRate: 0,
                                Name: 'Visa à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 2 vezes sem juros',
                                NumberOfInstallments: 2,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 21,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 3 vezes sem juros',
                                NumberOfInstallments: 3,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 14,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Visa 4 vezes sem juros',
                                NumberOfInstallments: 4,
                                PaymentSystemGroupName: 'creditCardPaymentGroup',
                                PaymentSystemName: 'Visa',
                                TotalValuePlusInterestRate: 42,
                                Value: 10.5,
                              },
                              {
                                InterestRate: 0,
                                Name: 'Promissory à vista',
                                NumberOfInstallments: 1,
                                PaymentSystemGroupName: 'promissoryPaymentGroup',
                                PaymentSystemName: 'Promissory',
                                TotalValuePlusInterestRate: 42,
                                Value: 42,
                              },
                            ],
                            IsAvailable: true,
                            ItemMetadataAttachment: [],
                            ListPrice: 42,
                            PaymentOptions: {
                              availableAccounts: [],
                              availableTokens: [],
                              giftCardMessages: [],
                              giftCards: [],
                              installmentOptions: [
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                    {
                                      count: 2,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 2,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 2100,
                                        },
                                      ],
                                      total: 4200,
                                      value: 2100,
                                    },
                                    {
                                      count: 3,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 3,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1400,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1400,
                                    },
                                    {
                                      count: 4,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 4,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 1050,
                                        },
                                      ],
                                      total: 4200,
                                      value: 1050,
                                    },
                                  ],
                                  paymentGroupName: 'creditCardPaymentGroup',
                                  paymentName: 'Visa',
                                  paymentSystem: '2',
                                  value: 4200,
                                },
                                {
                                  bin: null,
                                  installments: [
                                    {
                                      count: 1,
                                      hasInterestRate: false,
                                      interestRate: 0,
                                      sellerMerchantInstallments: [
                                        {
                                          count: 1,
                                          hasInterestRate: false,
                                          id: 'MERCH',
                                          interestRate: 0,
                                          total: 4200,
                                          value: 4200,
                                        },
                                      ],
                                      total: 4200,
                                      value: 4200,
                                    },
                                  ],
                                  paymentGroupName: 'promissoryPaymentGroup',
                                  paymentName: 'Promissory',
                                  paymentSystem: '17',
                                  value: 4200,
                                },
                              ],
                              paymentSystems: [
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'promissoryPaymentGroup',
                                  id: 17,
                                  isCustom: false,
                                  name: 'Promissory',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '17',
                                  template: 'promissoryPaymentGroup-template',
                                  validator: null,
                                },
                                {
                                  availablePayments: null,
                                  description: null,
                                  dueDate: '2021-07-01T18:43:00.0264384Z',
                                  groupName: 'creditCardPaymentGroup',
                                  id: 2,
                                  isCustom: false,
                                  name: 'Visa',
                                  requiresAuthentication: false,
                                  requiresDocument: false,
                                  stringId: '2',
                                  template: 'creditCardPaymentGroup-template',
                                  validator: null,
                                },
                              ],
                              payments: [],
                            },
                            Price: 42,
                            PriceValidUntil: '4000-01-01T03:00:00Z',
                            PriceWithoutDiscount: 42,
                            RewardValue: 0,
                            SaleChannel: 0,
                            Tax: 0,
                            Teasers: [],
                          },
                          sellerDefault: true,
                          sellerId: '1',
                          sellerName: 'COMPANHIA BRASILEIRA DE TECNOLOGIA PARA E-COMMERCE',
                        },
                      ],
                      unitMultiplier: 1,
                    },
                  ],
                  link: 'https://merch.vtexcommercestable.com.br/kit-6-cerveja-hoegaarden/p',
                  linkText: 'kit-6-cerveja-hoegaarden',
                  metaTagDescription: '',
                  productClusters: {
                    '138': 'teste2',
                    '143': 'NaoPesquisavel',
                    '146': 'colecaotestesubcategoria',
                    '161': 'merch_import_test1',
                  },
                  productId: '35',
                  productName: 'Kit de Hoegaarden',
                  productReference: '000806',
                  productReferenceCode: null,
                  productTitle: '',
                  releaseDate: '2020-10-07T00:00:00',
                  searchableClusters: { '138': 'teste2' },
                },
              ],
              schema: resolver(
                type(
                  type({
                    allSpecifications: type(type('string').describe('Product specification.'))
                      .array()
                      .describe("Array of the product's specifications."),
                    allSpecificationsGroups: type(
                      type('string').describe('Product specification group'),
                    )
                      .array()
                      .describe("Array of the product's specifications groups."),
                    brand: type('string').describe('Brand name.'),
                    brandId: type('number.integer').describe('Product brand ID.'),
                    brandImageUrl: type('string').describe("Product's brand image URL."),
                    categories: type('unknown[]').describe(
                      "Array of the product's categories URLs.",
                    ),
                    categoriesIds: type('unknown[]').describe(
                      "Array of the product's categories IDs.",
                    ),
                    categoryId: type('string').describe('Product category ID.'),
                    clusterHighlights: type({}).describe('Cluster highlight ID and name.'),
                    description: type('string | null').describe(
                      'Description of the main information related to the product. A simple and easy to understand summary for the customer.',
                    ),
                    items: type(
                      type({
                        Videos: type('unknown[]').describe('Videos.'),
                        complementName: type('string').describe('SKU complement name.'),
                        ean: type('string').describe(
                          'SKU unique identification code (barcode), accepts up to 13 numerical characters.',
                        ),
                        estimatedDateArrival:
                          type('string | null').describe('Estimated date arrival.'),
                        images: type(
                          type({
                            imageId: type('string').describe('Image ID.'),
                            imageLabel: type('string').describe('Image label.'),
                            imageLastModified: type('string').describe(
                              'Date and time of the last update of the image.',
                            ),
                            imageTag: type('string').describe('Image tag.'),
                            imageText: type('string | null').describe('Image text.'),
                            imageUrl: type('string').describe('Image URL.'),
                          }),
                        )
                          .array()
                          .describe('Array of information about the SKU image.'),
                        isKit: type('boolean').describe('If the SKU is part of a kit.'),
                        itemId: type('string').describe('SKU ID.'),
                        kitItems: type(
                          type({
                            amount: type('number.integer').describe(
                              'Amount of the SKU component in the kit.',
                            ),
                            itemId: type('string').describe('SKU kit component ID.'),
                          }),
                        )
                          .array()
                          .describe('Array with information of SKUs components from a Kit.'),
                        measurementUnit: type('string').describe(
                          "Used only in cases when you need to convert the unit of measure for sale. In common cases, use 'un'.",
                        ),
                        modalType: type('string | null').describe('Modal Type.'),
                        name: type('string').describe('SKU name.'),
                        nameComplete: type('string').describe('SKU complete name.'),
                        referenceId: type(
                          type({
                            Key: type('string').describe('Reference Code.'),
                            Value: type('string').describe(
                              'Unique reference code used internally for organizational purposes.',
                            ),
                          }),
                        )
                          .array()
                          .describe('Reference code ID.'),
                        sellers: type(
                          type({
                            addToCartLink: type('string').describe(
                              'URL to add the product to the cart.',
                            ),
                            commertialOffer: type({
                              AvailableQuantity: type('number.integer').describe(
                                'Use the `IsAvailable` field instead.',
                              ),
                              BuyTogether: type('unknown[]').describe(
                                'Array of other products that can be bought together with the product in question.',
                              ),
                              CacheVersionUsedToCallCheckout: type('string').describe(
                                'Cache version used to call checkout.',
                              ),
                              DeliverySlaSamples: type(
                                type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }),
                              )
                                .array()
                                .describe('Delivery SLA samples.'),
                              DeliverySlaSamplesPerRegion: type({
                                '0?': type({
                                  DeliverySlaPerTypes:
                                    type('unknown[]').describe('Delivery SLA per types.'),
                                  Region: type('string | null').describe('Region.'),
                                }).describe('Delivery SLA ID.'),
                              }).describe('Delivery SLA samples per region.'),
                              DiscountHighLight: type('unknown[]').describe('Discount hightlight.'),
                              GetInfoErrorMessage:
                                type('string | null').describe('Get info error message.'),
                              GiftSkuIds: type('unknown[]').describe('Array of SKU gifts IDs.'),
                              Installments: type(
                                type({
                                  InterestRate: type('number').describe(
                                    'Interest rate of the installment.',
                                  ),
                                  Name: type('string').describe('Name of the installment.'),
                                  NumberOfInstallments: type('number.integer').describe(
                                    'Number of the installment.',
                                  ),
                                  PaymentSystemGroupName: type('string').describe(
                                    'Payment system group name of the installment.',
                                  ),
                                  PaymentSystemName: type('string').describe(
                                    'Payment system name of the installment.',
                                  ),
                                  TotalValuePlusInterestRate: type('number').describe(
                                    'Total value plus interest rate of the installment.',
                                  ),
                                  Value: type('number').describe('Value of the installment.'),
                                }),
                              )
                                .array()
                                .describe('Installments options.'),
                              IsAvailable: type('boolean').describe(
                                'If the product is available or not.',
                              ),
                              ItemMetadataAttachment: type('unknown[]').describe(
                                'Item metadata attachment.',
                              ),
                              ListPrice: type('number').describe('List price of the product.'),
                              PaymentOptions: type({
                                availableAccounts:
                                  type('unknown[]').describe('Available accounts.'),
                                availableTokens: type('unknown[]').describe('Available tokens.'),
                                giftCardMessages: type('unknown[]').describe('GiftCardMessages.'),
                                giftCards: type('unknown[]').describe('GiftCards.'),
                                installmentOptions: type(
                                  type({
                                    bin: type('string | null').describe('Bin.'),
                                    installments: type(
                                      type({
                                        count: type('number.integer').describe('Count.'),
                                        hasInterestRate:
                                          type('boolean').describe('Has interest rate.'),
                                        interestRate:
                                          type('number.integer').describe('Interest rate.'),
                                        sellerMerchantInstallments: type(
                                          type({
                                            count: type('number.integer').describe('Count.'),
                                            hasInterestRate:
                                              type('boolean').describe('Has interest rate.'),
                                            id: type('string').describe('ID.'),
                                            interestRate:
                                              type('number.integer').describe('Interest rate.'),
                                            total: type('number.integer').describe('Total.'),
                                            value: type('number.integer').describe('Value.'),
                                          }),
                                        )
                                          .array()
                                          .describe('Seller merchant installments.'),
                                        total: type('number.integer').describe('Total.'),
                                        value: type('number.integer').describe('Value.'),
                                      }),
                                    )
                                      .array()
                                      .describe('Installments.'),
                                    paymentGroupName:
                                      type('string').describe('Payment group name.'),
                                    paymentName: type('string').describe('Payment name.'),
                                    paymentSystem: type('string').describe('Payment system.'),
                                    value: type('number.integer').describe('Value.'),
                                  }),
                                )
                                  .array()
                                  .describe('installment options.'),
                                paymentSystems: type(
                                  type({
                                    availablePayments:
                                      type('string | null').describe('Available payments.'),
                                    description: type('string | null').describe('Description.'),
                                    dueDate: type('string').describe('Due date.'),
                                    groupName: type('string').describe('Group name.'),
                                    id: type('number.integer').describe('ID.'),
                                    isCustom: type('boolean').describe('If is custom or not.'),
                                    name: type('string').describe('Name.'),
                                    requiresAuthentication: type('boolean').describe(
                                      'If requires authentication.',
                                    ),
                                    requiresDocument: type('boolean').describe(
                                      'If requires document or not.',
                                    ),
                                    stringId: type('string').describe('String ID.'),
                                    template: type('string').describe('Template.'),
                                    validator: type('string | null').describe('Validator.'),
                                  }),
                                )
                                  .array()
                                  .describe('Payment systems.'),
                                payments: type('unknown[]').describe('Payments.'),
                              }).describe('Payment options.'),
                              Price: type('number').describe('Price of the product.'),
                              PriceValidUntil: type('string').describe(
                                'Price of the product valid until a certain date.',
                              ),
                              PriceWithoutDiscount: type('number').describe(
                                'Price of the product without discount.',
                              ),
                              RewardValue: type('number').describe('Reward value of the product.'),
                              SaleChannel: type('number.integer').describe(
                                'Trade policy which the product is contained.',
                              ),
                              Tax: type('number').describe('Tax of the product.'),
                              Teasers: type('unknown[]').describe('Teasers.'),
                            }).describe('AKA Commertial Condition.'),
                            sellerDefault: type('boolean').describe(
                              'If the seller is default or not.',
                            ),
                            sellerId: type('string').describe('SKU seller ID.'),
                            sellerName: type('string').describe('SKU seller name.'),
                          }),
                        )
                          .array()
                          .describe('Array of SKU sellers.'),
                        unitMultiplier: type('number').describe(
                          'numerical unit that multiplies the selected quantity of the product when it is inserted in the cart.',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array containing the product SKU general information.'),
                    link: type('string').describe('Product URL.'),
                    linkText: type('string').describe('Product URL.'),
                    metaTagDescription: type('string').describe(
                      "Brief description of the category. It's recommended that you don't exceed 150 characters so that the search engines can display it correctly in the results page.",
                    ),
                    productClusters: type({}).describe("Product clusters' IDs and names."),
                    productId: type('string').describe('Product unique identifier.'),
                    productName: type('string').describe('Product name.'),
                    productReference: type('string').describe('Product reference.'),
                    productReferenceCode:
                      type('number.integer | null').describe('Product reference ID.'),
                    productTitle: type('string').describe(
                      'Text that is in the browser tab and corresponds to the title of the product page. This field is important for SEO.',
                    ),
                    releaseDate: type('string').describe('Product release date.'),
                    searchableClusters: type({}).describe('Searchable clusters IDs and names'),
                    Percentuals: 'unknown',
                    Percentual: 'unknown',
                    Total: 'unknown',
                    'Teste de Api': 'unknown',
                    Ale: 'unknown',
                    'Teste da Api2': 'unknown',
                    Alcool: 'unknown',
                  }),
                ).array(),
              ),
            },
          },
          description: 'OK',
        },
      },
      servers: [
        {
          url: 'http://example.com/.{environment}.com.br',
          variables: { environment: { default: 'DefaultParameterValue' } },
        },
      ],
      summary: 'Search for Products',
      tags: ['Search'],
    }),
    validator('param', type({ search: 'string' })),
    validator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
