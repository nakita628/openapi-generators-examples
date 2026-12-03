import { t, type UnwrapSchema } from 'elysia'
import { ServiceSchema, ServiceViewSchema } from '../../components/schemas'

export const ServicesModel = {
  GetServicesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  SearchServicesQuery: t.Object({ queryMap: t.Record(t.String(), t.String()) }),
  SearchServicesResponse200: t.Array(ServiceSchema),
  GetServiceParams: t.Object({ id: t.String() }),
  GetServiceQuery: t.Object({ messages: t.Optional(t.Boolean()) }),
  GetServiceResponse200: t.Union([ServiceSchema, ServiceViewSchema]),
  DeleteServiceParams: t.Object({ id: t.String() }),
  UpdateServiceMetadataParams: t.Object({ id: t.String() }),
  OverrideServiceOperationParams: t.Object({ id: t.String() }),
  OverrideServiceOperationQuery: t.Object({ operationName: t.String() }),
} as const

export type ServicesModel = {
  [k in keyof typeof ServicesModel]: UnwrapSchema<(typeof ServicesModel)[k]>
}
