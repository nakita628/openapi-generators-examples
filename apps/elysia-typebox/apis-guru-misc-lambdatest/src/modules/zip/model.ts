import { t, type UnwrapSchema } from 'elysia'

export const ZipModel = { ZippedScreenshotsParams: t.Object({ test_id: t.String() }) } as const

export type ZipModel = { [k in keyof typeof ZipModel]: UnwrapSchema<(typeof ZipModel)[k]> }
