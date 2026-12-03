import { t, type UnwrapSchema } from 'elysia'

export const UtilityModel = { getUtilityV1HealthHeartbeatResponse200: t.String() } as const

export type UtilityModel = {
  [k in keyof typeof UtilityModel]: UnwrapSchema<(typeof UtilityModel)[k]>
}
