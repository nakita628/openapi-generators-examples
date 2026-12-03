import { t, type UnwrapSchema } from 'elysia'

export const BackdropsModel = { getBackdropsResponse200: t.Array(t.String()) } as const

export type BackdropsModel = {
  [k in keyof typeof BackdropsModel]: UnwrapSchema<(typeof BackdropsModel)[k]>
}
