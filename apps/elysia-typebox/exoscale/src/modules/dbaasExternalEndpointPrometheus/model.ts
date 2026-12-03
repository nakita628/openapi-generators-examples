import { t, type UnwrapSchema } from 'elysia'

export const DbaasExternalEndpointPrometheusModel = {
  getDbaasExternalEndpointPrometheusParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  updateDbaasExternalEndpointPrometheusParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  deleteDbaasExternalEndpointPrometheusParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  createDbaasExternalEndpointPrometheusParams: t.Object({ name: t.String() }),
} as const

export type DbaasExternalEndpointPrometheusModel = {
  [k in keyof typeof DbaasExternalEndpointPrometheusModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointPrometheusModel)[k]
  >
}
