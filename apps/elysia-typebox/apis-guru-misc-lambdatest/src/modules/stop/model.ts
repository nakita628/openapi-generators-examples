import { t, type UnwrapSchema } from 'elysia'

export const StopModel = { stopScreenshotsTestParams: t.Object({ test_id: t.String() }) } as const

export type StopModel = { [k in keyof typeof StopModel]: UnwrapSchema<(typeof StopModel)[k]> }
