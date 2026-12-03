import { t, type UnwrapSchema } from 'elysia'

export const ExportsModel = {
  getExportsQuery: t.Object({ limit: t.Optional(t.Number()), since: t.Optional(t.Number()) }),
  getExportsResponse200: t.Unknown(),
} as const

export type ExportsModel = {
  [k in keyof typeof ExportsModel]: UnwrapSchema<(typeof ExportsModel)[k]>
}
