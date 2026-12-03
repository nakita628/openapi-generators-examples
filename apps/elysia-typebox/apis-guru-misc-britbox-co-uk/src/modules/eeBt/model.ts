import { t, type UnwrapSchema } from 'elysia'

export const EeBtModel = {
  checkEeBtEligibilityQuery: t.Object({ lang: t.Optional(t.String()) }),
} as const

export type EeBtModel = { [k in keyof typeof EeBtModel]: UnwrapSchema<(typeof EeBtModel)[k]> }
