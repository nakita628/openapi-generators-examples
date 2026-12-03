import { t, type UnwrapSchema } from 'elysia'
import { ServicepackSchema } from '../../components/schemas'

export const ServicepacksModel = { ServicepacksResponse200: t.Array(ServicepackSchema) } as const

export type ServicepacksModel = {
  [k in keyof typeof ServicepacksModel]: UnwrapSchema<(typeof ServicepacksModel)[k]>
}
