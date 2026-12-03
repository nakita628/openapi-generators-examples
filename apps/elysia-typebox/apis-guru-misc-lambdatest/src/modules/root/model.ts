import { t, type UnwrapSchema } from 'elysia'

export const RootModel = { screenshotsParams: t.Object({ test_id: t.String() }) } as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
