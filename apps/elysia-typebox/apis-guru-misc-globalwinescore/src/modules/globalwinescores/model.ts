import { t, type UnwrapSchema } from 'elysia'

export const GlobalwinescoresModel = {
  listHistoricalGWSQuery: t.Object({
    wine_id: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    vintage: t.Optional(t.String()),
    color: t.Optional(t.UnionEnum(['red', 'white', 'pink'], { default: undefined })),
    is_primeurs: t.Optional(t.Boolean({ default: false })),
    lwin: t.Optional(t.String()),
    lwin_11: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    ordering: t.Optional(t.UnionEnum(['date', '-date', 'score', '-score'], { default: '-date' })),
  }),
  listHistoricalGWSHeaders: t.Object({ authorization: t.Optional(t.String()) }),
  getGlobalwinescoresLatestQuery: t.Object({
    wine_id: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    vintage: t.Optional(t.String()),
    color: t.Optional(t.UnionEnum(['red', 'white', 'pink'], { default: undefined })),
    is_primeurs: t.Optional(t.Boolean({ default: false })),
    lwin: t.Optional(t.String()),
    lwin_11: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    ordering: t.Optional(t.UnionEnum(['date', '-date', 'score', '-score'], { default: '-date' })),
  }),
  getGlobalwinescoresLatestHeaders: t.Object({ authorization: t.Optional(t.String()) }),
} as const

export type GlobalwinescoresModel = {
  [k in keyof typeof GlobalwinescoresModel]: UnwrapSchema<(typeof GlobalwinescoresModel)[k]>
}
