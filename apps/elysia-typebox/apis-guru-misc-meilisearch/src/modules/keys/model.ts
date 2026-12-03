import { t, type UnwrapSchema } from 'elysia'

export const KeysModel = {
  getKeysQuery: t.Object({
    offset: t.Optional(t.String({ example: '0' })),
    limit: t.Optional(t.String({ example: '10' })),
  }),
  createAKeyBody: t.Object({
    actions: t.Optional(
      t.Array(t.String({ example: 'documents.add' }), {
        example: ['documents.add', 'documents.delete'],
      }),
    ),
    description: t.Optional(
      t.String({ example: 'Key to add and delete documents, in `books` index.' }),
    ),
    expiresAt: t.Optional(t.Unknown()),
    indexes: t.Optional(t.Array(t.String({ example: 'books' }), { example: ['books'] })),
    name: t.Optional(t.String({ example: 'docs-key' })),
  }),
  updateAKeyBody: t.Object({
    description: t.Optional(
      t.String({
        example: 'Key to add and delete documents, but also to create indexes, in `book` index.',
      }),
    ),
  }),
} as const

export type KeysModel = { [k in keyof typeof KeysModel]: UnwrapSchema<(typeof KeysModel)[k]> }
