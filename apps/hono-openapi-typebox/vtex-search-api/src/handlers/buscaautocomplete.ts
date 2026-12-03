import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    itemsReturned: Type.Array(
                      Type.Object(
                        {
                          criteria: Type.Union([
                            Type.String({
                              description: 'Item criteria.',
                              examples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
                            }),
                            Type.Null(),
                          ]),
                          href: Type.String({
                            description: 'Item URL.',
                            examples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                          }),
                          items: Type.Object(
                            {
                              imageUrl: Type.Optional(
                                Type.String({
                                  description: 'Product image URL.',
                                  examples: [
                                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                                  ],
                                }),
                              ),
                              itemId: Type.Optional(
                                Type.String({ description: 'Item ID.', examples: ['3'] }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Product name.', examples: ['Llf'] }),
                              ),
                              nameComplete: Type.Optional(
                                Type.String({
                                  description: 'Complete product name.',
                                  examples: ['Cacilds Llf'],
                                }),
                              ),
                              productId: Type.Optional(
                                Type.String({ description: 'Product ID.', examples: ['1'] }),
                              ),
                            },
                            {
                              description: 'Array of products.',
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
                            },
                          ),
                          name: Type.String({
                            description: 'Item name.',
                            examples: ['cacilds - llf'],
                          }),
                          thumb: Type.String({
                            description: 'Item thumbnail.',
                            examples: [
                              '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                            ],
                          }),
                          thumbUrl: Type.Union([
                            Type.String({
                              description: 'Item thumbnail URL.',
                              examples: [
                                'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                              ],
                            }),
                            Type.Null(),
                          ]),
                        },
                        {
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
                        },
                      ),
                      {
                        description: 'Autocomplete returned items.',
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
                      },
                    ),
                  },
                  {
                    description: 'The root schema comprises the entire JSON document.',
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
                  },
                ),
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
    toStandardSchemaV1(Type.Object({ productNameContains: Type.String({ examples: ['jeans'] }) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
