import { t, type UnwrapSchema } from 'elysia'

export const AssetsModel = { getAssetsQuery: t.Object({ window: t.String() }) } as const

export type AssetsModel = { [k in keyof typeof AssetsModel]: UnwrapSchema<(typeof AssetsModel)[k]> }
