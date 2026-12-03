import { t, type UnwrapSchema } from 'elysia'

export const IpModel = { getIpByIpv4Params: t.Object({ ipv4: t.String() }) } as const

export type IpModel = { [k in keyof typeof IpModel]: UnwrapSchema<(typeof IpModel)[k]> }
