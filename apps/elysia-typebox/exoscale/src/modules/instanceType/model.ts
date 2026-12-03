import { t, type UnwrapSchema } from 'elysia'
import { InstanceTypeSchema } from '../../components/schemas'

export const InstanceTypeModel = {
  getInstanceTypeParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  listInstanceTypesResponse200: t.Object({
    'instance-types': t.Optional(t.Array(InstanceTypeSchema)),
  }),
} as const

export type InstanceTypeModel = {
  [k in keyof typeof InstanceTypeModel]: UnwrapSchema<(typeof InstanceTypeModel)[k]>
}
