import { t, type UnwrapSchema } from 'elysia'

export const InfraModel = { getNodeParams: t.Object({ id: t.String() }) } as const

export type InfraModel = { [k in keyof typeof InfraModel]: UnwrapSchema<(typeof InfraModel)[k]> }
