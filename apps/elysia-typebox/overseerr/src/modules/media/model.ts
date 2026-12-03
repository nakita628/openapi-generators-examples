import { t, type UnwrapSchema } from 'elysia'
import { MediaInfoSchema, PageInfoSchema, UserSchema } from '../../components/schemas'

export const MediaModel = {
  getMediaQuery: t.Object({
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
          ['all', 'available', 'partial', 'allavailable', 'processing', 'pending', 'deleted'],
          { default: undefined },
        ),
        t.Null(),
      ]),
    ),
    sort: t.Optional(t.UnionEnum(['added', 'modified', 'mediaAdded'], { default: 'added' })),
  }),
  getMediaResponse200: t.Object({
    pageInfo: t.Optional(PageInfoSchema),
    results: t.Optional(t.Array(MediaInfoSchema)),
  }),
  deleteMediaByMediaIdParams: t.Object({ mediaId: t.String() }),
  postMediaByMediaIdByStatusParams: t.Object({
    mediaId: t.String(),
    status: t.UnionEnum(['available', 'partial', 'processing', 'pending', 'unknown', 'deleted'], {
      default: undefined,
    }),
  }),
  postMediaByMediaIdByStatusBody: t.Object({ is4k: t.Optional(t.Boolean({ example: false })) }),
  getMediaByMediaIdWatch_dataParams: t.Object({ mediaId: t.String() }),
  getMediaByMediaIdWatch_dataResponse200: t.Object({
    data: t.Optional(
      t.Object({
        playCount7Days: t.Optional(t.Number()),
        playCount30Days: t.Optional(t.Number()),
        playCount: t.Optional(t.Number()),
        users: t.Optional(t.Array(UserSchema)),
      }),
    ),
    data4k: t.Optional(
      t.Object({
        playCount7Days: t.Optional(t.Number()),
        playCount30Days: t.Optional(t.Number()),
        playCount: t.Optional(t.Number()),
        users: t.Optional(t.Array(UserSchema)),
      }),
    ),
  }),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }
