import { t, type UnwrapSchema } from 'elysia'
import { DbaasIntegrationTypeSchema } from '../../components/schemas'

export const DbaasIntegrationTypesModel = {
  listDbaasIntegrationTypesResponse200: t.Object({
    'dbaas-integration-types': t.Optional(t.Array(DbaasIntegrationTypeSchema)),
  }),
} as const

export type DbaasIntegrationTypesModel = {
  [k in keyof typeof DbaasIntegrationTypesModel]: UnwrapSchema<
    (typeof DbaasIntegrationTypesModel)[k]
  >
}
