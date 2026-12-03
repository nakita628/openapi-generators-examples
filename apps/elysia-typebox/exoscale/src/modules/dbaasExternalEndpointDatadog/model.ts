import { t, type UnwrapSchema } from 'elysia'

export const DbaasExternalEndpointDatadogModel = {
  createDbaasExternalEndpointDatadogParams: t.Object({ name: t.String() }),
  getDbaasExternalEndpointDatadogParams: t.Object({ 'endpoint-id': t.String({ format: 'uuid' }) }),
  updateDbaasExternalEndpointDatadogParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  deleteDbaasExternalEndpointDatadogParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
} as const

export type DbaasExternalEndpointDatadogModel = {
  [k in keyof typeof DbaasExternalEndpointDatadogModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointDatadogModel)[k]
  >
}
