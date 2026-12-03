import { t, type UnwrapSchema } from 'elysia'

export const ClusterModel = {
  ListNamespacesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    'namespaceFilter.includeDeleted': t.Optional(t.Boolean()),
  }),
  DescribeNamespaceParams: t.Object({ namespace: t.String() }),
  DescribeNamespaceQuery: t.Object({
    id: t.Optional(t.String()),
    weakConsistency: t.Optional(t.Boolean()),
  }),
  ListSearchAttributesParams: t.Object({ namespace: t.String() }),
  UpdateNamespaceParams: t.Object({ namespace: t.String() }),
  ListNexusEndpointsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  GetNexusEndpointParams: t.Object({ id: t.String() }),
  DeleteNexusEndpointParams: t.Object({ id: t.String() }),
  DeleteNexusEndpointQuery: t.Object({ version: t.Optional(t.String()) }),
  UpdateNexusEndpointParams: t.Object({ id: t.String() }),
} as const

export type ClusterModel = {
  [k in keyof typeof ClusterModel]: UnwrapSchema<(typeof ClusterModel)[k]>
}
