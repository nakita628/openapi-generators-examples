import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  describeRoute({
    deprecated: false,
    description:
      "Retrieves product's information related to the searched string.\r\n`{{searchString}} is the part of string the user is looking for.\r\nE.g.: `ref` | `refrig` | `refrigerator`",
    operationId: 'AutoComplete',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              itemsReturned: [
                {
                  criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                  href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                  items: [],
                  name: 'Cacilds in Coronas',
                  thumb: '',
                  thumbUrl: null,
                },
                {
                  criteria: null,
                  href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
                  items: [
                    {
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      itemId: '5',
                      name: 'Llf',
                      nameComplete: 'Cacilds Llf',
                      productId: '3',
                    },
                  ],
                  name: 'cacilds - llf',
                  thumb:
                    '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                  thumbUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                },
              ],
            },
            schema: resolver(
              type({
                itemsReturned: type(
                  type({
                    criteria: type('string | null').describe('Item criteria.'),
                    href: type('string').describe('Item URL.'),
                    items: type({
                      'imageUrl?': type('string').describe('Product image URL.'),
                      'itemId?': type('string').describe('Item ID.'),
                      'name?': type('string').describe('Product name.'),
                      'nameComplete?': type('string').describe('Complete product name.'),
                      'productId?': type('string').describe('Product ID.'),
                    }).describe('Array of products.'),
                    name: type('string').describe('Item name.'),
                    thumb: type('string').describe('Item thumbnail.'),
                    thumbUrl: type('string | null').describe('Item thumbnail URL.'),
                  }),
                )
                  .array()
                  .describe('Autocomplete returned items.'),
              }).describe('The root schema comprises the entire JSON document.'),
            ),
          },
        },
        description: '',
      },
    },
    servers: [
      {
        url: 'http://example.com/.{environment}.com.br',
        variables: { environment: { default: 'DefaultParameterValue' } },
      },
    ],
    summary: 'Product Search Autocomplete',
    tags: ['Autocomplete'],
  }),
  validator('query', type({ productNameContains: 'string' })),
  validator('header', type({ 'content-type': 'string', accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
