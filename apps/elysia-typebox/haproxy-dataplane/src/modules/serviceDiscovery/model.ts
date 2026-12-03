import { t, type UnwrapSchema } from 'elysia'

export const ServiceDiscoveryModel = {
  getAWSRegionParams: t.Object({ id: t.String() }),
  replaceAWSRegionParams: t.Object({ id: t.String() }),
  deleteAWSRegionParams: t.Object({ id: t.String() }),
  getConsulParams: t.Object({ id: t.String() }),
  replaceConsulParams: t.Object({ id: t.String() }),
  deleteConsulParams: t.Object({ id: t.String() }),
} as const

export type ServiceDiscoveryModel = {
  [k in keyof typeof ServiceDiscoveryModel]: UnwrapSchema<(typeof ServiceDiscoveryModel)[k]>
}
