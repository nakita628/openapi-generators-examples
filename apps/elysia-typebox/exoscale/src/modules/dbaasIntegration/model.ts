import { t, type UnwrapSchema } from 'elysia'
import { DbaasServiceNameSchema, EnumIntegrationTypesSchema } from '../../components/schemas'

export const DbaasIntegrationModel = {
  getDbaasIntegrationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateDbaasIntegrationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateDbaasIntegrationBody: t.Object({
    settings: t.Object({}, { description: 'Integration settings' }),
  }),
  deleteDbaasIntegrationParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  createDbaasIntegrationBody: t.Object({
    'integration-type': EnumIntegrationTypesSchema,
    'source-service': DbaasServiceNameSchema,
    'dest-service': DbaasServiceNameSchema,
    settings: t.Optional(t.Object({}, { description: 'Integration settings' })),
  }),
} as const

export type DbaasIntegrationModel = {
  [k in keyof typeof DbaasIntegrationModel]: UnwrapSchema<(typeof DbaasIntegrationModel)[k]>
}
