import { t, type UnwrapSchema } from 'elysia'
import { EndpointgroupsEndpointGroupResponseSchema } from '../../components/schemas'

export const EndpointGroupsModel = {
  EndpointGroupListQuery: t.Object({ size: t.Optional(t.Boolean()) }),
  EndpointGroupListResponse200: t.Array(EndpointgroupsEndpointGroupResponseSchema),
  getEndpoint_groupsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getEndpoint_groupsByIdQuery: t.Object({ size: t.Optional(t.Boolean()) }),
  EndpointGroupUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EndpointGroupDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EndpointGroupAddEndpointParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
  EndpointGroupDeleteEndpointParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
    endpointId: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type EndpointGroupsModel = {
  [k in keyof typeof EndpointGroupsModel]: UnwrapSchema<(typeof EndpointGroupsModel)[k]>
}
