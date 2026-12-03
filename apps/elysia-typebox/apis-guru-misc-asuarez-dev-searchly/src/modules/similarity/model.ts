import { t, type UnwrapSchema } from 'elysia'

export const SimilarityModel = {
  srcSearchlyApiV1ControllersSimilarityByContentBody: t.Object({
    content: t.Optional(t.String({ description: 'Content for searching similarity.' })),
  }),
  srcSearchlyApiV1ControllersSimilarityBySongQuery: t.Object({
    song_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type SimilarityModel = {
  [k in keyof typeof SimilarityModel]: UnwrapSchema<(typeof SimilarityModel)[k]>
}
