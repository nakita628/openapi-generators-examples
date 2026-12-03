import { t, type UnwrapSchema } from 'elysia'

export const ScriptsUModel = {
  rawScriptByPathTokenedParams: t.Object({
    workspace: t.String(),
    token: t.String(),
    path: t.String(),
  }),
} as const

export type ScriptsUModel = {
  [k in keyof typeof ScriptsUModel]: UnwrapSchema<(typeof ScriptsUModel)[k]>
}
