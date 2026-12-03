import { t, type UnwrapSchema } from 'elysia'

export const DbaasExternalEndpointRsyslogModel = {
  createDbaasExternalEndpointRsyslogParams: t.Object({ name: t.String() }),
  getDbaasExternalEndpointRsyslogParams: t.Object({ 'endpoint-id': t.String({ format: 'uuid' }) }),
  updateDbaasExternalEndpointRsyslogParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  deleteDbaasExternalEndpointRsyslogParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
} as const

export type DbaasExternalEndpointRsyslogModel = {
  [k in keyof typeof DbaasExternalEndpointRsyslogModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointRsyslogModel)[k]
  >
}
