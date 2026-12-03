import { t, type UnwrapSchema } from 'elysia'

export const LiveStreamsModel = {
  GETLiveStreamsQuery: t.Object({
    streamKey: t.Optional(t.String()),
    name: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
    sortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    currentPage: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, default: 25 })),
  }),
  GETLiveStreamsLiveStreamIdParams: t.Object({ liveStreamId: t.String() }),
  DELETELiveStreamsLiveStreamIdParams: t.Object({ liveStreamId: t.String() }),
  PATCHLiveStreamsLiveStreamIdParams: t.Object({ liveStreamId: t.String() }),
  POSTLiveStreamsLiveStreamIdThumbnailParams: t.Object({ liveStreamId: t.String() }),
  POSTLiveStreamsLiveStreamIdThumbnailBody: t.Form({
    file: t.File({ description: 'The image to be added as a thumbnail.' }),
  }),
  DELETELiveStreamsLiveStreamIdThumbnailParams: t.Object({ liveStreamId: t.String() }),
} as const

export type LiveStreamsModel = {
  [k in keyof typeof LiveStreamsModel]: UnwrapSchema<(typeof LiveStreamsModel)[k]>
}
