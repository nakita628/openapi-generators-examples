import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DescribeNamespaceResponseSchema,
  EndpointSpecSchema,
  GetClusterInfoResponseSchema,
  GetNexusEndpointResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListSearchAttributesResponseSchema,
  NamespaceConfigSchema,
  NamespaceReplicationConfigSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  getCluster: t.procedure.output(GetClusterInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getClusterNamespaces: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'namespaceFilter.includeDeleted?': 'boolean',
      }),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespaces: t.procedure
    .input(RegisterNamespaceRequestSchema)
    .output(RegisterNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespace: t.procedure
    .input(type({ namespace: 'string', 'id?': 'string', 'weakConsistency?': 'boolean' }))
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNamespacesNamespaceSearchAttributes: t.procedure
    .input(type({ namespace: 'string' }))
    .output(ListSearchAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNamespacesNamespaceUpdate: t.procedure
    .input(
      type({
        namespace: 'string',
        'updateInfo?': UpdateNamespaceInfoSchema,
        'config?': NamespaceConfigSchema,
        'replicationConfig?': NamespaceReplicationConfigSchema,
        'securityToken?': 'string',
        'deleteBadBinary?': 'string',
        'promoteNamespace?': type('boolean').describe(
          'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
        ),
      }),
    )
    .output(UpdateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpoints: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'name?': 'string',
      }),
    )
    .output(ListNexusEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpoints: t.procedure
    .input(CreateNexusEndpointRequestSchema)
    .output(CreateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterNexusEndpointsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetNexusEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClusterNexusEndpointsId: t.procedure
    .input(type({ id: 'string', 'version?': 'string' }))
    .output(DeleteNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterNexusEndpointsIdUpdate: t.procedure
    .input(
      type({
        id: 'string',
        'version?': type('string').describe(
          'Data version for this endpoint. Must match current version.',
        ),
        'spec?': EndpointSpecSchema,
      }),
    )
    .output(UpdateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
