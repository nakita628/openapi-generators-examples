import { t, type UnwrapSchema } from 'elysia'

export const TopplayersModel = {
  get_top_playersQuery: t.Object({ turbo: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
} as const

export type TopplayersModel = {
  [k in keyof typeof TopplayersModel]: UnwrapSchema<(typeof TopplayersModel)[k]>
}
