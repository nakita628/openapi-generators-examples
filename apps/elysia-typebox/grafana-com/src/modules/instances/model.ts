import { t, type UnwrapSchema } from 'elysia'
import { TokenDTOSchema } from '../../components/schemas'

export const InstancesModel = {
  getInstancesQuery: t.Object({
    cluster: t.Optional(t.String()),
    clusterIdIn: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    hosted: t.Optional(t.Boolean()),
    id: t.Optional(t.String()),
    idIn: t.Optional(t.String()),
    idMin: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    includeLabels: t.Optional(t.Boolean()),
    includePromCurrentActiveSeries: t.Optional(t.Boolean()),
    labels: t.Optional(t.Array(t.String())),
    name: t.Optional(t.String()),
    nameIn: t.Optional(t.String()),
    orderBy: t.Optional(
      t.UnionEnum(
        [
          'id',
          'name',
          'version',
          'createdAt',
          'runningVersion',
          'billingActiveUsers',
          'billingGrafanaActiveUsers',
          'billingOnCallActiveUsers',
          'currentActiveUsers',
          'currentActiveAdminUsers',
          'currentActiveEditorUsers',
          'currentActiveViewerUsers',
        ],
        { default: undefined },
      ),
    ),
    orgId: t.Optional(t.String()),
    orgIdIn: t.Optional(t.String()),
    orgSlug: t.Optional(t.String()),
    orgSlugIn: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    plan: t.Optional(t.String()),
    planIn: t.Optional(t.String()),
    planNot: t.Optional(t.String()),
    region: t.Optional(t.String()),
    regionIn: t.Optional(t.Array(t.String())),
    slug: t.Optional(t.String()),
    slugIn: t.Optional(t.String()),
    status: t.Optional(t.String()),
    updatedOrCreatedAtMin: t.Optional(t.Date()),
    url: t.Optional(t.String()),
    version: t.Optional(t.String()),
    versionIn: t.Optional(t.Array(t.String())),
    versionNot: t.Optional(t.String()),
    versionNotIn: t.Optional(t.Array(t.String())),
  }),
  postInstancesHeaders: t.Object({ 'x-request-id': t.String() }),
  getInstanceParams: t.Object({ instanceId: t.String() }),
  getInstanceQuery: t.Object({ config: t.Optional(t.Boolean()) }),
  postInstanceParams: t.Object({ instanceId: t.String() }),
  postInstanceHeaders: t.Object({ 'x-request-id': t.String() }),
  deleteInstanceParams: t.Object({ instanceId: t.String() }),
  deleteInstanceHeaders: t.Object({ 'x-request-id': t.String() }),
  getInstancePluginsParams: t.Object({ instanceId: t.String() }),
  getInstancePluginsQuery: t.Object({
    direction: t.Optional(t.UnionEnum(['asc', 'desc'], { default: undefined })),
    orderBy: t.Optional(
      t.UnionEnum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName'], { default: undefined }),
    ),
  }),
  postInstancePluginsParams: t.Object({ instanceId: t.String() }),
  postInstancePluginsHeaders: t.Object({ 'x-request-id': t.String() }),
  getInstancePluginParams: t.Object({ instanceId: t.String(), pluginSlugOrId: t.String() }),
  postInstancePluginParams: t.Object({ instanceId: t.String(), pluginSlugOrId: t.String() }),
  postInstancePluginHeaders: t.Object({ 'x-request-id': t.String() }),
  deleteInstancePluginParams: t.Object({ instanceId: t.String(), pluginSlugOrId: t.String() }),
  deleteInstancePluginQuery: t.Object({ noRestart: t.Optional(t.Boolean()) }),
  deleteInstancePluginHeaders: t.Object({ 'x-request-id': t.String() }),
  getInstanceReadinessParams: t.Object({ instanceId: t.String() }),
  getConnectionsParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
  }),
  postInstanceServiceAccountsParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
  }),
  postInstanceServiceAccountsHeaders: t.Object({ 'x-request-id': t.Optional(t.String()) }),
  getInstanceServiceAccountsSearchParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
  }),
  getInstanceServiceAccountsSearchQuery: t.Object({
    perpage: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'number of service accounts per page',
      }),
    ),
    page: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'page number to return',
      }),
    ),
    query: t.Optional(t.String({ description: 'filter by service account name or login' })),
  }),
  getInstanceServiceAccountParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
    serviceAccountId: t.String({ description: 'id of the service account' }),
  }),
  deleteInstanceServiceAccountParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
    serviceAccountId: t.String({ description: 'id of the service account' }),
  }),
  deleteInstanceServiceAccountHeaders: t.Object({ 'x-request-id': t.Optional(t.String()) }),
  getInstanceServiceAccountTokensParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
    serviceAccountId: t.String({ description: 'id of the service account' }),
  }),
  getInstanceServiceAccountTokensResponse200: t.Array(TokenDTOSchema),
  postInstanceServiceAccountTokensParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
    serviceAccountId: t.String({ description: 'id of the service account' }),
  }),
  postInstanceServiceAccountTokensHeaders: t.Object({ 'x-request-id': t.Optional(t.String()) }),
  deleteInstanceServiceAccountTokenParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
    serviceAccountId: t.String({ description: 'id of the service account' }),
    tokenId: t.String({ description: 'id of the service account token' }),
  }),
  deleteInstanceServiceAccountTokenHeaders: t.Object({ 'x-request-id': t.Optional(t.String()) }),
  getInstanceUsersParams: t.Object({
    instanceId: t.String({ description: 'id or slug of the instance' }),
  }),
  getInstanceUsersQuery: t.Object({
    active: t.Optional(
      t.String({
        description: 'only return users seen in the last month, ignored when activeSince is set',
      }),
    ),
    activeSince: t.Optional(
      t.String({ description: 'only return users seen since this timestamp' }),
    ),
    includeInternal: t.Optional(t.String({ description: 'include Grafana Labs internal users' })),
  }),
} as const

export type InstancesModel = {
  [k in keyof typeof InstancesModel]: UnwrapSchema<(typeof InstancesModel)[k]>
}
