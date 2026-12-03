import { t, type UnwrapSchema } from 'elysia'
import { ProductReviewSchema } from '../../components/schemas'

export const ProductReviewListJsonModel = {
  ProductReviewListQuery: t.Object({
    start: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    page_cursor: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    product_id: t.String(),
    ids: t.Optional(t.String()),
    store_id: t.Optional(t.String()),
    status: t.Optional(t.String()),
    params: t.Optional(
      t.String({
        default:
          'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
      }),
    ),
    exclude: t.Optional(t.String()),
    response_fields: t.Optional(t.String()),
  }),
  ProductReviewListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        reviews: t.Optional(t.Array(ProductReviewSchema)),
        total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type ProductReviewListJsonModel = {
  [k in keyof typeof ProductReviewListJsonModel]: UnwrapSchema<
    (typeof ProductReviewListJsonModel)[k]
  >
}
