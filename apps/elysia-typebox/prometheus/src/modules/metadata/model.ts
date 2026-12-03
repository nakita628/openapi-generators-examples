import { t, type UnwrapSchema } from 'elysia'

export const MetadataModel = {
  getMetadataQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit_per_metric: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    metric: t.Optional(t.String()),
  }),
} as const

export type MetadataModel = {
  [k in keyof typeof MetadataModel]: UnwrapSchema<(typeof MetadataModel)[k]>
}
