import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  RetrieveTheEntryPointOnVersionParams: t.Object({ version: t.String() }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
