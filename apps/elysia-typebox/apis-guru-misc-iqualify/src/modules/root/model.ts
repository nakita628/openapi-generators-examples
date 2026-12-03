import { t, type UnwrapSchema } from 'elysia'

export const RootModel = { getResponse200: t.Object({}) } as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
