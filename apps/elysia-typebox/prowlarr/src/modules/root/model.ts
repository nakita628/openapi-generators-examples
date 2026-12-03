import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getParams: t.Object({ path: t.String() }),
  getByPathParams: t.Object({ path: t.String({ pattern: '^(?!api/).*' }) }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
