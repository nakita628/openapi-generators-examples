import { t, type UnwrapSchema } from 'elysia'

export const GoalsModel = {
  getCreatorGoalsQuery: t.Object({ broadcaster_id: t.String() }),
} as const

export type GoalsModel = { [k in keyof typeof GoalsModel]: UnwrapSchema<(typeof GoalsModel)[k]> }
