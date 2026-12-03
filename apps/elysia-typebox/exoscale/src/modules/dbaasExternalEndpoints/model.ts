import { t, type UnwrapSchema } from 'elysia'
import { DbaasExternalEndpointSchema } from '../../components/schemas'

export const DbaasExternalEndpointsModel = {
  listDbaasExternalEndpointsResponse200: t.Object({
    'dbaas-endpoints': t.Optional(t.Array(DbaasExternalEndpointSchema)),
  }),
} as const

export type DbaasExternalEndpointsModel = {
  [k in keyof typeof DbaasExternalEndpointsModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointsModel)[k]
  >
}
