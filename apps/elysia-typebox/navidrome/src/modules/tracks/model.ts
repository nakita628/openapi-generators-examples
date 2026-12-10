import { t, type UnwrapSchema } from 'elysia'

export const TracksModel = {
  listTracksQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 2000, default: 100 })),
    sort: t.Optional(t.String({ maxLength: 512 })),
    seed: t.Optional(t.String({ pattern: '^[A-Za-z0-9_-]{1,64}$' })),
    ids: t.Optional(t.Array(t.String({ maxLength: 64 }), { maxItems: 200 })),
    include: t.Optional(t.Array(t.String({ maxLength: 64 }), { maxItems: 32 })),
  }),
  getTrackParams: t.Object({ id: t.String({ maxLength: 64 }) }),
  getTrackQuery: t.Object({
    include: t.Optional(t.Array(t.String({ maxLength: 64 }), { maxItems: 32 })),
  }),
} as const

export type TracksModel = { [k in keyof typeof TracksModel]: UnwrapSchema<(typeof TracksModel)[k]> }
