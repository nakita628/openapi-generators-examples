import { t, type UnwrapSchema } from 'elysia'

export const DtmfModel = { startDTMFParams: t.Object({ uuid: t.String() }) } as const

export type DtmfModel = { [k in keyof typeof DtmfModel]: UnwrapSchema<(typeof DtmfModel)[k]> }
