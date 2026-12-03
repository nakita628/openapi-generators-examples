import { t, type UnwrapSchema } from 'elysia'
import { DbaasServiceTypeSchema } from '../../components/schemas'

export const DbaasServiceTypeModel = {
  listDbaasServiceTypesResponse200: t.Object({
    'dbaas-service-types': t.Optional(t.Array(DbaasServiceTypeSchema)),
  }),
  getDbaasServiceTypeParams: t.Object({ 'service-type-name': t.String() }),
} as const

export type DbaasServiceTypeModel = {
  [k in keyof typeof DbaasServiceTypeModel]: UnwrapSchema<(typeof DbaasServiceTypeModel)[k]>
}
