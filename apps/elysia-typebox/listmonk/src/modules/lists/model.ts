import { t, type UnwrapSchema } from 'elysia'
import { ListSchema } from '../../components/schemas'

export const ListsModel = {
  getListsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of items to return per page' }),
        t.Literal('all', { description: 'Return all results without pagination' }),
      ]),
    ),
    query: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['name', 'status', 'created_at', 'updated_at'], { default: undefined }),
    ),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    minimal: t.Optional(t.Boolean()),
    tag: t.Optional(t.Array(t.String())),
  }),
  getListsResponse200: t.Object({
    data: t.Optional(
      t.Object({
        results: t.Optional(t.Array(ListSchema)),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  createListResponse200: t.Object({ data: t.Optional(ListSchema) }),
  getListByIdParams: t.Object({ list_id: t.Integer({ maximum: 9007199254740991 }) }),
  getListByIdResponse200: t.Object({ data: t.Optional(ListSchema) }),
  updateListByIdParams: t.Object({ list_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateListByIdResponse200: t.Object({ data: t.Optional(ListSchema) }),
  deleteListByIdParams: t.Object({ list_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteListByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
