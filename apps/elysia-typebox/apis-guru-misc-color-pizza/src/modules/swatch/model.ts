import { t, type UnwrapSchema } from 'elysia'

export const SwatchModel = {
  getSwatchQuery: t.Object({ color: t.String(), name: t.Optional(t.String()) }),
} as const

export type SwatchModel = { [k in keyof typeof SwatchModel]: UnwrapSchema<(typeof SwatchModel)[k]> }
