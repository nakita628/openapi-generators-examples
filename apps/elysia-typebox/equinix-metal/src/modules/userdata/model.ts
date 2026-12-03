import { t, type UnwrapSchema } from 'elysia'

export const UserdataModel = {
  validateUserdataQuery: t.Object({ userdata: t.Optional(t.String()) }),
} as const

export type UserdataModel = {
  [k in keyof typeof UserdataModel]: UnwrapSchema<(typeof UserdataModel)[k]>
}
