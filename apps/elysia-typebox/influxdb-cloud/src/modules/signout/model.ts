import { t, type UnwrapSchema } from 'elysia'

export const SignoutModel = {
  PostSignoutHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type SignoutModel = {
  [k in keyof typeof SignoutModel]: UnwrapSchema<(typeof SignoutModel)[k]>
}
