import { t, type UnwrapSchema } from 'elysia'
import { ListSchema } from '../../components/schemas'

export const ListsModel = {
  listListsResponse200: t.Object({ lists: t.Array(ListSchema) }),
  createListBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 100 }),
    description: t.Optional(t.String({ minLength: 0, maxLength: 500 })),
    icon: t.String(),
    type: t.Optional(t.UnionEnum(['manual', 'smart'], { default: 'manual' })),
    query: t.Optional(t.String({ minLength: 1 })),
    parentId: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getListParams: t.Object({
    listId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the list.',
    }),
  }),
  deleteListParams: t.Object({
    listId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the list.',
    }),
  }),
  updateListParams: t.Object({
    listId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the list.',
    }),
  }),
  updateListBody: t.Object({
    name: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    description: t.Optional(t.Union([t.String({ minLength: 0, maxLength: 500 }), t.Null()])),
    icon: t.Optional(t.String()),
    parentId: t.Optional(t.Union([t.String(), t.Null()])),
    query: t.Optional(t.String({ minLength: 1 })),
    public: t.Optional(t.Boolean()),
  }),
  getListBookmarksParams: t.Object({
    listId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the list.',
    }),
  }),
  getListBookmarksQuery: t.Object({
    sortOrder: t.Optional(
      t.UnionEnum(['asc', 'desc'], {
        description: "Sort order by creation date. Defaults to 'desc'.",
        default: 'desc',
      }),
    ),
    limit: t.Optional(t.Number({ description: 'Maximum number of items to return per page.' })),
    cursor: t.Optional(
      t.String({ description: 'Cursor from a previous response to fetch the next page.' }),
    ),
    includeContent: t.Optional(
      t.Boolean({
        description:
          "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
        default: false,
      }),
    ),
  }),
  addBookmarkToListParams: t.Object({
    listId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the list.',
    }),
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
  removeBookmarkFromListParams: t.Object({
    listId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the list.',
    }),
    bookmarkId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the bookmark.',
    }),
  }),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
