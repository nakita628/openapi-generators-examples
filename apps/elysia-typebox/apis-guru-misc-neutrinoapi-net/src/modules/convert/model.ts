import { t, type UnwrapSchema } from 'elysia'

export const ConvertModel = {
  ConvertQuery: t.Object({
    'from-value': t.String(),
    'from-type': t.String(),
    'to-type': t.String(),
  }),
} as const

export type ConvertModel = {
  [k in keyof typeof ConvertModel]: UnwrapSchema<(typeof ConvertModel)[k]>
}
