import { t, type UnwrapSchema } from 'elysia'

export const ApiUsageModel = {
  GetApiUsageQuery: t.Object({
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    timezone: t.Optional(t.String({ default: 'UTC' })),
  }),
} as const

export type ApiUsageModel = {
  [k in keyof typeof ApiUsageModel]: UnwrapSchema<(typeof ApiUsageModel)[k]>
}
