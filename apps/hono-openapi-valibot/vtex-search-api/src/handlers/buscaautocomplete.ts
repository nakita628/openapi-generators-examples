import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.object({
                  itemsReturned: v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          criteria: v.pipe(
                            v.nullable(v.string()),
                            v.description('Item criteria.'),
                            v.metadata({ examples: ['£Cacilds in Coronas¢/coronas/Cacilds'] }),
                          ),
                          href: v.pipe(
                            v.string(),
                            v.description('Item URL.'),
                            v.metadata({
                              examples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                            }),
                          ),
                          items: v.pipe(
                            v.partial(
                              v.object({
                                imageUrl: v.pipe(
                                  v.string(),
                                  v.description('Product image URL.'),
                                  v.metadata({
                                    examples: [
                                      'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                                    ],
                                  }),
                                ),
                                itemId: v.pipe(
                                  v.string(),
                                  v.description('Item ID.'),
                                  v.metadata({ examples: ['3'] }),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Product name.'),
                                  v.metadata({ examples: ['Llf'] }),
                                ),
                                nameComplete: v.pipe(
                                  v.string(),
                                  v.description('Complete product name.'),
                                  v.metadata({ examples: ['Cacilds Llf'] }),
                                ),
                                productId: v.pipe(
                                  v.string(),
                                  v.description('Product ID.'),
                                  v.metadata({ examples: ['1'] }),
                                ),
                              }),
                            ),
                            v.description('Array of products.'),
                            v.metadata({
                              examples: [
                                [
                                  {
                                    imageUrl:
                                      'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                                    itemId: '5',
                                    name: 'Llf',
                                    nameComplete: 'Cacilds Llf',
                                    productId: '3',
                                  },
                                ],
                              ],
                            }),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Item name.'),
                            v.metadata({ examples: ['cacilds - llf'] }),
                          ),
                          thumb: v.pipe(
                            v.string(),
                            v.description('Item thumbnail.'),
                            v.metadata({
                              examples: [
                                '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                              ],
                            }),
                          ),
                          thumbUrl: v.pipe(
                            v.nullable(v.string()),
                            v.description('Item thumbnail URL.'),
                            v.metadata({
                              examples: [
                                'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                              ],
                            }),
                          ),
                        }),
                        v.metadata({
                          examples: [
                            {
                              criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                              href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                              items: [],
                              name: 'Cacilds in Coronas',
                              thumb: '',
                              thumbUrl: null,
                            },
                          ],
                        }),
                      ),
                    ),
                    v.description('Autocomplete returned items.'),
                    v.metadata({
                      examples: [
                        [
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
                      ],
                    }),
                  ),
                }),
                v.description('The root schema comprises the entire JSON document.'),
                v.metadata({
                  examples: [
                    {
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
                  ],
                }),
              ),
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
  validator(
    'query',
    v.object({ productNameContains: v.pipe(v.string(), v.metadata({ examples: ['jeans'] })) }),
  ),
  validator(
    'header',
    v.object({
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
