import { t, type UnwrapSchema } from 'elysia'

export const InputsModel = {
  getAllInputsQuery: t.Object({ name: t.Optional(t.String()) }),
} as const

export type InputsModel = { [k in keyof typeof InputsModel]: UnwrapSchema<(typeof InputsModel)[k]> }
