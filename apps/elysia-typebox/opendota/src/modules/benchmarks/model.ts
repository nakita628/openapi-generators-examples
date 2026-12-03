import { t, type UnwrapSchema } from 'elysia'

export const BenchmarksModel = {
  get_benchmarksQuery: t.Object({
    hero_id: t.String(),
    bracket: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    role: t.Optional(t.UnionEnum(['core', 'support'], { default: undefined })),
  }),
} as const

export type BenchmarksModel = {
  [k in keyof typeof BenchmarksModel]: UnwrapSchema<(typeof BenchmarksModel)[k]>
}
