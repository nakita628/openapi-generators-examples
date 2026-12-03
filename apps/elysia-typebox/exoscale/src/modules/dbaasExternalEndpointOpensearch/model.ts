import { t, type UnwrapSchema } from 'elysia'

export const DbaasExternalEndpointOpensearchModel = {
  getDbaasExternalEndpointOpensearchParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  updateDbaasExternalEndpointOpensearchParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  deleteDbaasExternalEndpointOpensearchParams: t.Object({
    'endpoint-id': t.String({ format: 'uuid' }),
  }),
  createDbaasExternalEndpointOpensearchParams: t.Object({ name: t.String() }),
} as const

export type DbaasExternalEndpointOpensearchModel = {
  [k in keyof typeof DbaasExternalEndpointOpensearchModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointOpensearchModel)[k]
  >
}
