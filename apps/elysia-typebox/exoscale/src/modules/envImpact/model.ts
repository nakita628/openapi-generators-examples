import { t, type UnwrapSchema } from 'elysia'

export const EnvImpactModel = { getEnvImpactParams: t.Object({ period: t.String() }) } as const

export type EnvImpactModel = {
  [k in keyof typeof EnvImpactModel]: UnwrapSchema<(typeof EnvImpactModel)[k]>
}
