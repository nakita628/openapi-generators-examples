import { t, type UnwrapSchema } from 'elysia'

export const CasetracksModel = {
  getCaseTracksQuery: t.Object({
    lastFetchDate: t.Optional(t.Date({ example: '2022-03-08T10:17:56+00:00' })),
    lastFetchDateWithUpdates: t.Optional(t.Date({ example: '2022-03-08T10:17:56+00:00' })),
    pageNumber: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 1 })),
  }),
} as const

export type CasetracksModel = {
  [k in keyof typeof CasetracksModel]: UnwrapSchema<(typeof CasetracksModel)[k]>
}
