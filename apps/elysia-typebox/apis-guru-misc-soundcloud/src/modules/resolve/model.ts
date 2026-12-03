import { t, type UnwrapSchema } from 'elysia'

export const ResolveModel = { getResolveQuery: t.Object({ url: t.String() }) } as const

export type ResolveModel = {
  [k in keyof typeof ResolveModel]: UnwrapSchema<(typeof ResolveModel)[k]>
}
