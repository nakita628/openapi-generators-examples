import { t, type UnwrapSchema } from 'elysia'

export const CanceledmembershipsModel = {
  CanceledMembershipsParams: t.Object({
    format: t.UnionEnum(['xml', 'json'], { default: undefined }),
  }),
} as const

export type CanceledmembershipsModel = {
  [k in keyof typeof CanceledmembershipsModel]: UnwrapSchema<(typeof CanceledmembershipsModel)[k]>
}
