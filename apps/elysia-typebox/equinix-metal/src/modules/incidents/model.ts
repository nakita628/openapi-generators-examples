import { t, type UnwrapSchema } from 'elysia'

export const IncidentsModel = {
  findIncidentsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type IncidentsModel = {
  [k in keyof typeof IncidentsModel]: UnwrapSchema<(typeof IncidentsModel)[k]>
}
