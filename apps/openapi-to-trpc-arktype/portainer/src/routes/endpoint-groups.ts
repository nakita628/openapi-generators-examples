import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointgroupsEndpointGroupCreatePayloadSchema,
  EndpointgroupsEndpointGroupResponseSchema,
  PortainerEndpointGroupSchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
} from '../components'

const t = initTRPC.create()

export const endpointGroupsRouter = t.router({
  getEndpointGroups: t.procedure
    .input(type({ 'size?': 'boolean' }))
    .output(type(EndpointgroupsEndpointGroupResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointGroups: t.procedure
    .input(EndpointgroupsEndpointGroupCreatePayloadSchema)
    .output(PortainerEndpointGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointGroupsId: t.procedure
    .input(type({ id: 'number.integer', 'size?': 'boolean' }))
    .output(EndpointgroupsEndpointGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointGroupsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'AssociatedEndpoints?': type('number.integer[]').describe(
          'List of environment(endpoint) identifiers that will be part of this group',
        ),
        'Description?': type('string').describe('Environment(Endpoint) group description'),
        'Name?': type('string').describe('Environment(Endpoint) group name'),
        'TagIDs?': type('number.integer[]').describe(
          'List of tag identifiers associated to the environment(endpoint) group',
        ),
        'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
        'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
      }),
    )
    .output(PortainerEndpointGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(type({ id: 'number.integer', endpointId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointGroupsIdEndpointsEndpointId: t.procedure
    .input(type({ id: 'number.integer', endpointId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
