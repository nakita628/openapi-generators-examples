import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  itemsReturned: Schema.Array(
                    Schema.Struct({
                      criteria: Schema.NullOr(Schema.String).annotate({
                        description: 'Item criteria.',
                        jsonSchemaExamples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
                      }),
                      href: Schema.String.annotate({
                        description: 'Item URL.',
                        jsonSchemaExamples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                      }),
                      items: Schema.Struct({
                        imageUrl: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Product image URL.',
                            jsonSchemaExamples: [
                              'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                            ],
                          }),
                        ),
                        itemId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Item ID.',
                            jsonSchemaExamples: ['3'],
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Product name.',
                            jsonSchemaExamples: ['Llf'],
                          }),
                        ),
                        nameComplete: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Complete product name.',
                            jsonSchemaExamples: ['Cacilds Llf'],
                          }),
                        ),
                        productId: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Product ID.',
                            jsonSchemaExamples: ['1'],
                          }),
                        ),
                      }).annotate({
                        description: 'Array of products.',
                        jsonSchemaExamples: [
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
                      name: Schema.String.annotate({
                        description: 'Item name.',
                        jsonSchemaExamples: ['cacilds - llf'],
                      }),
                      thumb: Schema.String.annotate({
                        description: 'Item thumbnail.',
                        jsonSchemaExamples: [
                          '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                        ],
                      }),
                      thumbUrl: Schema.NullOr(Schema.String).annotate({
                        description: 'Item thumbnail URL.',
                        jsonSchemaExamples: [
                          'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                        ],
                      }),
                    }).annotate({
                      jsonSchemaExamples: [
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
                  ).annotate({
                    description: 'Autocomplete returned items.',
                    jsonSchemaExamples: [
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
                }).annotate({
                  description: 'The root schema comprises the entire JSON document.',
                  jsonSchemaExamples: [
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        productNameContains: Schema.String.annotate({ jsonSchemaExamples: ['jeans'] }),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
