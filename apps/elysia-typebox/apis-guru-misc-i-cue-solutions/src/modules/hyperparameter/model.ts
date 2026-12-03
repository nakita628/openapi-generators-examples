import { t, type UnwrapSchema } from 'elysia'

export const HyperparameterModel = {
  getHyperparameterHeaders: t.Object({ token: t.Optional(t.String()) }),
  postHyperparameterHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type HyperparameterModel = {
  [k in keyof typeof HyperparameterModel]: UnwrapSchema<(typeof HyperparameterModel)[k]>
}
