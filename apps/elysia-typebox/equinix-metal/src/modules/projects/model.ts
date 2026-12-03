import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  findProjectsQuery: t.Object({
    name: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createProjectQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findProjectByIdParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  updateProjectQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectAPIKeysParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectAPIKeysQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  createProjectAPIKeyParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createProjectAPIKeyQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findBatchesByProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findBatchesByProjectQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findBgpConfigByProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findBgpConfigByProjectQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  requestBgpConfigParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  requestBgpConfigQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findProjectBgpSessionsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectCustomdataParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectDevicesParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectDevicesQuery: t.Object({
    search: t.Optional(t.String()),
    categories: t.Optional(
      t.Array(
        t.UnionEnum(['compute', 'storage', 'vmce', 'legacy_gen', 'current_gen'], {
          example: 'compute',
          default: undefined,
        }),
      ),
    ),
    facility: t.Optional(t.String()),
    metro: t.Optional(t.String()),
    hostname: t.Optional(t.String()),
    reserved: t.Optional(t.Boolean()),
    tag: t.Optional(t.String()),
    type: t.Optional(t.String()),
    has_termination_time: t.Optional(t.Boolean()),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createDeviceParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createDeviceQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createDeviceBatchParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectEventsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findFacilitiesByProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findFacilitiesByProjectQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  getProjectFirmwareSetsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  getProjectFirmwareSetsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  findGlobalBgpRangesParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectHardwareReservationsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectHardwareReservationsQuery: t.Object({
    query: t.Optional(t.String()),
    state: t.Optional(t.UnionEnum(['active', 'spare', 'need_of_service'], { default: undefined })),
    provisionable: t.Optional(t.Literal('only')),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findIPReservationsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findIPReservationsQuery: t.Object({
    types: t.Optional(
      t.Array(
        t.UnionEnum(['global_ipv4', 'private_ipv4', 'public_ipv4', 'public_ipv6', 'vrf'], {
          default: undefined,
        }),
      ),
    ),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 250 })),
  }),
  requestIPReservationParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  requestIPReservationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findProjectLicensesParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectLicensesQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createLicenseParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createLicenseQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findPlansByProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findPlansByProjectQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  listSpotMarketRequestsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createSpotMarketRequestParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectSSHKeysParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectSSHKeysQuery: t.Object({
    query: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
  }),
  createProjectSSHKeyParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createProjectSSHKeyQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  createTransferRequestParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createTransferRequestQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findProjectUsageParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectUsageQuery: t.Object({
    'created[after]': t.Optional(t.String()),
    'created[before]': t.Optional(t.String()),
  }),
  findVirtualNetworksParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findVirtualNetworksQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    facility: t.Optional(t.String()),
    metro: t.Optional(t.String()),
  }),
  createVirtualNetworkParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createVirtualNetworkQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findVrfsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findVrfsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    metro: t.Optional(t.String()),
  }),
  createVrfParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createVrfQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  projectListInterconnectionsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  projectListInterconnectionsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createProjectInterconnectionParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createProjectInterconnectionQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findProjectInvitationsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectInvitationsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createProjectInvitationParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createProjectInvitationQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findIPReservationCustomdataParams: t.Object({
    project_id: t.String({ format: 'uuid' }),
    id: t.String({ format: 'uuid' }),
  }),
  findProjectMembershipsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findProjectMembershipsQuery: t.Object({
    search: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findMetalGatewaysByProjectParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findMetalGatewaysByProjectQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createMetalGatewayParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  createMetalGatewayQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findSelfServiceReservationsParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findSelfServiceReservationsQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
    categories: t.Optional(
      t.Array(
        t.UnionEnum(['compute', 'storage', 'vmce', 'legacy_gen', 'current_gen'], {
          example: 'compute',
          default: undefined,
        }),
      ),
    ),
  }),
  createSelfServiceReservationParams: t.Object({ project_id: t.String({ format: 'uuid' }) }),
  findSelfServiceReservationParams: t.Object({
    id: t.String({ format: 'uuid' }),
    project_id: t.String({ format: 'uuid' }),
  }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
