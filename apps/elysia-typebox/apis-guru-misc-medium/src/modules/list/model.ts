import { t, type UnwrapSchema } from 'elysia'

export const ListModel = {
  getListByList_idParams: t.Object({ list_id: t.String({ example: '38f9e0f9bea6' }) }),
  getListByList_idResponse200: t.Object({
    author: t.Optional(
      t.String({ example: '1985b61817c3', description: '`user_id` of the author' }),
    ),
    claps: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 48 }),
    ),
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 18,
        description: 'Number of articles in the list',
      }),
    ),
    created_at: t.Optional(t.String({ example: '2023-03-12 06:46:46' })),
    description: t.Optional(
      t.String({ example: 'Collections of all the articles and resources related to Medium API' }),
    ),
    id: t.Optional(t.String({ example: '38f9e0f9bea6' })),
    last_item_inserted_at: t.Optional(t.String({ example: '2023-03-12 06:53:02' })),
    name: t.Optional(t.String({ example: 'Medium API' })),
    responses_count: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    thumbnail: t.Optional(
      t.String({
        example: 'https://miro.medium.com/0*8f634a2860234802375db89fbfcccb5cc717f3fd.jpeg',
        description: 'Image URL',
      }),
    ),
    voters: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
  }),
  getListByList_idArticlesParams: t.Object({ list_id: t.String({ example: '38f9e0f9bea6' }) }),
  getListByList_idArticlesResponse200: t.Object({
    id: t.Optional(t.String({ example: '38f9e0f9bea6' })),
    list_articles: t.Optional(t.Array(t.String({ example: '90a01549d8db' }))),
  }),
  getListByList_idResponsesParams: t.Object({ list_id: t.String({ example: '38f9e0f9bea6' }) }),
  getListByList_idResponsesResponse200: t.Object({
    id: t.Optional(t.String({ example: '38f9e0f9bea6' })),
    responses: t.Optional(t.Array(t.String({ example: 'f31a257b42e8' }))),
  }),
} as const

export type ListModel = { [k in keyof typeof ListModel]: UnwrapSchema<(typeof ListModel)[k]> }
