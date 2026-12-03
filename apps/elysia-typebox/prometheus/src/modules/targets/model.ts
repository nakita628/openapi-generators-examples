import { t, type UnwrapSchema } from 'elysia'

export const TargetsModel = {
  getTargetsQuery: t.Object({ scrapePool: t.Optional(t.String()), state: t.Optional(t.String()) }),
  getTargetsMetadataQuery: t.Object({
    match_target: t.Optional(t.String()),
    metric: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getTargetsRelabelStepsQuery: t.Object({ scrapePool: t.String(), labels: t.String() }),
} as const

export type TargetsModel = {
  [k in keyof typeof TargetsModel]: UnwrapSchema<(typeof TargetsModel)[k]>
}
