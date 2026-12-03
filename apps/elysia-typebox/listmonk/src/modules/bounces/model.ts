import { t, type UnwrapSchema } from 'elysia'
import { BounceSchema } from '../../components/schemas'

export const BouncesModel = {
  getBouncesQuery: t.Object({
    campaign_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Number of items to return per page' }),
        t.Literal('all', { description: 'Return all results without pagination' }),
      ]),
    ),
    source: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(['email', 'campaign_name', 'source', 'created_at'], { default: undefined }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
  }),
  getBouncesResponse200: t.Object({
    data: t.Optional(
      t.Object({
        results: t.Optional(t.Array(BounceSchema)),
        query: t.Optional(t.String()),
        total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  deleteBouncesQuery: t.Object({ all: t.Optional(t.Boolean()), id: t.Optional(t.String()) }),
  deleteBouncesResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
  getBounceByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getBounceByIdResponse200: t.Object({ data: t.Optional(BounceSchema) }),
  deleteBounceByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteBounceByIdResponse200: t.Object({ data: t.Optional(t.Boolean()) }),
} as const

export type BouncesModel = {
  [k in keyof typeof BouncesModel]: UnwrapSchema<(typeof BouncesModel)[k]>
}
