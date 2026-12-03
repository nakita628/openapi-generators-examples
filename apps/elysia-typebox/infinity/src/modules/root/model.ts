import { t, type UnwrapSchema } from 'elysia'

export const RootModel = { redirect__getResponse200: t.Unknown() } as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
