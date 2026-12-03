import { t, type UnwrapSchema } from 'elysia'

export const BuscaautocompleteModel = {
  AutoCompleteQuery: t.Object({ productNameContains: t.String({ example: 'jeans' }) }),
  AutoCompleteHeaders: t.Object({
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  AutoCompleteResponse200: t.Object(
    {
      itemsReturned: t.Array(
        t.Object(
          {
            criteria: t.Union([
              t.String({
                example: '£Cacilds in Coronas¢/coronas/Cacilds',
                title: 'criteria',
                description: 'Item criteria.',
              }),
              t.Null(),
            ]),
            href: t.String({
              example: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
              title: 'href',
              description: 'Item URL.',
            }),
            items: t.Array(t.Unknown(), {
              example: [
                {
                  imageUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                  itemId: '5',
                  name: 'Llf',
                  nameComplete: 'Cacilds Llf',
                  productId: '3',
                },
              ],
              title: 'items',
              description: 'Array of products.',
            }),
            name: t.String({ example: 'cacilds - llf', title: 'name', description: 'Item name.' }),
            thumb: t.String({
              example:
                '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
              title: 'thumb',
              description: 'Item thumbnail.',
            }),
            thumbUrl: t.Union([
              t.String({
                example:
                  'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                title: 'thumbUrl',
                description: 'Item thumbnail URL.',
              }),
              t.Null(),
            ]),
          },
          {
            example: {
              criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
              href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
              items: [],
              name: 'Cacilds in Coronas',
              thumb: '',
              thumbUrl: null,
            },
          },
        ),
        {
          example: [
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
          title: 'itemsReturned',
          description: 'Autocomplete returned items.',
        },
      ),
    },
    {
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
      title: 'The root schema',
      description: 'The root schema comprises the entire JSON document.',
    },
  ),
} as const

export type BuscaautocompleteModel = {
  [k in keyof typeof BuscaautocompleteModel]: UnwrapSchema<(typeof BuscaautocompleteModel)[k]>
}
