import { t, type UnwrapSchema } from 'elysia'
import { DbaasServiceCommonSchema } from '../../components/schemas'

export const DbaasServiceModel = {
  listDbaasServicesResponse200: t.Object({
    'dbaas-services': t.Optional(t.Array(DbaasServiceCommonSchema)),
  }),
  deleteDbaasServiceParams: t.Object({ name: t.String() }),
} as const

export type DbaasServiceModel = {
  [k in keyof typeof DbaasServiceModel]: UnwrapSchema<(typeof DbaasServiceModel)[k]>
}
