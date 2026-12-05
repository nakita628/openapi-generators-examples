import { t, type UnwrapSchema } from 'elysia'

export const ConformanceModel = {
  getRequirementsClassesResponse200: t.Object({ conformsTo: t.Array(t.String()) }),
} as const

export type ConformanceModel = {
  [k in keyof typeof ConformanceModel]: UnwrapSchema<(typeof ConformanceModel)[k]>
}
