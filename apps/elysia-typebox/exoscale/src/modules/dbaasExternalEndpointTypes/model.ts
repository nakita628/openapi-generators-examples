import { t, type UnwrapSchema } from 'elysia'
import { EnumExternalEndpointTypesSchema } from '../../components/schemas'

export const DbaasExternalEndpointTypesModel = {
  listDbaasExternalEndpointTypesResponse200: t.Object({
    'endpoint-types': t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(EnumExternalEndpointTypesSchema),
          'service-types': t.Optional(t.Array(t.String())),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
} as const

export type DbaasExternalEndpointTypesModel = {
  [k in keyof typeof DbaasExternalEndpointTypesModel]: UnwrapSchema<
    (typeof DbaasExternalEndpointTypesModel)[k]
  >
}
