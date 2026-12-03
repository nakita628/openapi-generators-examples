import { t, type UnwrapSchema } from 'elysia'

export const IpProbeModel = { IPProbeQuery: t.Object({ ip: t.String() }) } as const

export type IpProbeModel = {
  [k in keyof typeof IpProbeModel]: UnwrapSchema<(typeof IpProbeModel)[k]>
}
