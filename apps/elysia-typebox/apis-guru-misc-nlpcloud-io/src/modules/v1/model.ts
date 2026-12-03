import { t, type UnwrapSchema } from 'elysia'

export const V1Model = { read_root_v1_en_core_web_sm__getResponse200: t.Unknown() } as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
