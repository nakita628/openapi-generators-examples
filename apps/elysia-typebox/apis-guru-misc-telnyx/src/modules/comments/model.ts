import { t, type UnwrapSchema } from 'elysia'
import { CommentSchema, PaginationMetaSchema, ReadCommentSchema } from '../../components/schemas'

export const CommentsModel = {
  listCommentsQuery: t.Object({
    'filter[comment_record_type]': t.String({ example: 'sub_number_order' }),
    'filter[comment_record_id]': t.String({ example: '8ffb3622-7c6b-4ccc-b65f-7a3dc0099576' }),
  }),
  listCommentsResponse200: t.Object({
    data: t.Optional(t.Array(CommentSchema)),
    meta: t.Optional(PaginationMetaSchema),
  }),
  createCommentResponse200: t.Object({
    data: t.Optional(t.Intersect([CommentSchema, t.Object({})])),
  }),
  retrieveCommentParams: t.Object({ id: t.String() }),
  retrieveCommentResponse200: t.Object({
    data: t.Optional(t.Intersect([CommentSchema, t.Object({})])),
  }),
  markCommentReadParams: t.Object({ id: t.String() }),
  markCommentReadResponse200: t.Object({
    data: t.Optional(t.Intersect([ReadCommentSchema, t.Object({})])),
  }),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
