import { t, type UnwrapSchema } from 'elysia'
import { CommentsSchema, ErrorSchema, MetadataSchema } from '../../components/schemas'

export const CommentsModel = {
  getCommentsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getCommentsResponse200: t.Object({
    data: t.Optional(t.Array(CommentsSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getCommentsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createCommentQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  createCommentBody: t.Object({
    collection: t.String({
      example: 'projects',
      description: 'Which collection this collection comment is for.',
    }),
    item: t.String({ example: '81dfa7e0-56d2-471f-b96a-1cf8a62bdf28' }),
    comment: t.String({ example: 'A new comment' }),
  }),
  createCommentResponse200: t.Object({ data: t.Optional(CommentsSchema) }),
  createCommentResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteCommentsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateCommentsQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateCommentsBody: t.Object({
    keys: t.Optional(t.Array(t.String())),
    data: t.Optional(
      t.Object({
        collection: t.String({
          example: 'projects',
          description: 'Which collection this collection comment is for.',
        }),
        item: t.Optional(t.String({ example: '81dfa7e0-56d2-471f-b96a-1cf8a62bdf28' })),
        comment: t.Optional(t.String({ example: 'A new comment' })),
      }),
    ),
  }),
  updateCommentsResponse200: t.Object({ data: t.Optional(t.Array(CommentsSchema)) }),
  updateCommentsResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getCommentParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  getCommentQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getCommentResponse200: t.Object({ data: t.Optional(CommentsSchema) }),
  getCommentResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteCommentParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  deleteCommentResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateCommentParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  updateCommentQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateCommentBody: t.Object({
    collection: t.String({
      example: 'projects',
      description: 'Which collection this comment is for.',
    }),
    item: t.Optional(t.String({ example: '81dfa7e0-56d2-471f-b96a-1cf8a62bdf28' })),
    comment: t.Optional(t.String({ example: 'An updated comment' })),
  }),
  updateCommentResponse200: t.Object({ data: t.Optional(CommentsSchema) }),
  updateCommentResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateCommentResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type CommentsModel = {
  [k in keyof typeof CommentsModel]: UnwrapSchema<(typeof CommentsModel)[k]>
}
