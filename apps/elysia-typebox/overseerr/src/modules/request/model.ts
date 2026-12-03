import { t, type UnwrapSchema } from 'elysia'
import { MediaRequestSchema, PageInfoSchema } from '../../components/schemas'

export const RequestModel = {
  getRequestQuery: t.Object({
    take: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 20 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    skip: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 0 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    filter: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'all',
            'approved',
            'available',
            'pending',
            'processing',
            'unavailable',
            'failed',
            'deleted',
            'completed',
          ],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    sort: t.Optional(t.UnionEnum(['added', 'modified'], { default: 'added' })),
    requestedBy: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number({ example: 1 }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getRequestResponse200: t.Object({
    pageInfo: t.Optional(PageInfoSchema),
    results: t.Optional(t.Array(MediaRequestSchema)),
  }),
  postRequestBody: t.Object({
    mediaType: t.UnionEnum(['movie', 'tv'], { example: 'movie', default: undefined }),
    mediaId: t.Number({ example: 123 }),
    tvdbId: t.Optional(t.Number({ example: 123 })),
    seasons: t.Optional(t.Union([t.Array(t.Number({ minimum: 0 })), t.Literal('all')])),
    is4k: t.Optional(t.Boolean({ example: false })),
    serverId: t.Optional(t.Number()),
    profileId: t.Optional(t.Number()),
    rootFolder: t.Optional(t.String()),
    languageProfileId: t.Optional(t.Number()),
    userId: t.Optional(t.Union([t.Number(), t.Null()])),
  }),
  getRequestCountResponse200: t.Object({
    total: t.Optional(t.Number()),
    movie: t.Optional(t.Number()),
    tv: t.Optional(t.Number()),
    pending: t.Optional(t.Number()),
    approved: t.Optional(t.Number()),
    declined: t.Optional(t.Number()),
    processing: t.Optional(t.Number()),
    available: t.Optional(t.Number()),
  }),
  getRequestByRequestIdParams: t.Object({ requestId: t.String() }),
  putRequestByRequestIdParams: t.Object({ requestId: t.String() }),
  putRequestByRequestIdBody: t.Object({
    mediaType: t.UnionEnum(['movie', 'tv'], { default: undefined }),
    seasons: t.Optional(t.Array(t.Number({ minimum: 0 }))),
    is4k: t.Optional(t.Boolean({ example: false })),
    serverId: t.Optional(t.Number()),
    profileId: t.Optional(t.Number()),
    rootFolder: t.Optional(t.String()),
    languageProfileId: t.Optional(t.Number()),
    userId: t.Optional(t.Union([t.Number(), t.Null()])),
  }),
  deleteRequestByRequestIdParams: t.Object({ requestId: t.String() }),
  postRequestByRequestIdRetryParams: t.Object({ requestId: t.String({ example: '1' }) }),
  postRequestByRequestIdByStatusParams: t.Object({
    requestId: t.String({ example: '1' }),
    status: t.UnionEnum(['approve', 'decline'], { default: undefined }),
  }),
} as const

export type RequestModel = {
  [k in keyof typeof RequestModel]: UnwrapSchema<(typeof RequestModel)[k]>
}
