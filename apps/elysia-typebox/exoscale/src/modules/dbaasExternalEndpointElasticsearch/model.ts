import { t, type UnwrapSchema } from 'elysia'

export const DbaasExternalEndpointElasticsearchModel = {
  getDbaasExternalEndpointElasticsearchParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  updateDbaasExternalEndpointElasticsearchParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  deleteDbaasExternalEndpointElasticsearchParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  createDbaasExternalEndpointElasticsearchParams: t.Object({ name: t.String() }),
} as const

export type DbaasExternalEndpointElasticsearchModel = {
  [k in keyof typeof DbaasExternalEndpointElasticsearchModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointElasticsearchModel)[k]
  >
}
