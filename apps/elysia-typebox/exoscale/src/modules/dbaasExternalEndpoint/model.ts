import { t, type UnwrapSchema } from 'elysia'
import { EnumExternalEndpointTypesSchema } from '../../components/schemas'

export const DbaasExternalEndpointModel = {
  attachDbaasServiceToEndpointParams: t.Object({
    'source-service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  attachDbaasServiceToEndpointBody: t.Object({
    'dest-endpoint-id': t.String({ format: 'uuid', description: 'External endpoint id' }),
    type: EnumExternalEndpointTypesSchema,
  }),
  detachDbaasServiceFromEndpointParams: t.Object({
    'source-service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  detachDbaasServiceFromEndpointBody: t.Object({
    'integration-id': t.String({ format: 'uuid', description: 'External Integration ID' }),
  }),
} as const

export type DbaasExternalEndpointModel = {
  [k in keyof typeof DbaasExternalEndpointModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointModel)[k]
  >
}
