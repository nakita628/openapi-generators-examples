import { t, type UnwrapSchema } from 'elysia'

export const OrganizationsModel = {
  findOrganizationsQuery: t.Object({
    personal: t.Optional(t.UnionEnum(['include', 'exclude', 'only'], { default: undefined })),
    without_projects: t.Optional(
      t.UnionEnum(['include', 'exclude', 'only'], { default: undefined }),
    ),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createOrganizationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findOrganizationByIdParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationByIdQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  updateOrganizationParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  updateOrganizationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  deleteOrganizationParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationCapacityPerFacilityParams: t.Object({
    organization_id: t.String({ format: 'uuid' }),
  }),
  findOrganizationCapacityPerMetroParams: t.Object({
    organization_id: t.String({ format: 'uuid' }),
  }),
  findOrganizationCustomdataParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationDevicesParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationDevicesQuery: t.Object({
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
  findOrganizationEventsParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationEventsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  findFacilitiesByOrganizationParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findFacilitiesByOrganizationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  getOrganizationFirmwareSetsParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  getOrganizationFirmwareSetsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  findOrganizationInvitationsParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationInvitationsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createOrganizationInvitationParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  createOrganizationInvitationQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findOrganizationInvoicesParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationInvoicesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
  }),
  findOperatingSystemsByOrganizationParams: t.Object({
    organization_id: t.String({ format: 'uuid' }),
  }),
  findOperatingSystemsByOrganizationQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findOrganizationPaymentMethodsParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationPaymentMethodsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createPaymentMethodParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  createPaymentMethodQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  findPlansByOrganizationParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findPlansByOrganizationQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findOrganizationProjectsParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationProjectsQuery: t.Object({
    name: t.Optional(t.String()),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100000, default: 1 })),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 1000, default: 10 })),
  }),
  createOrganizationProjectParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  createOrganizationProjectQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  findOrganizationTransfersParams: t.Object({ organization_id: t.String({ format: 'uuid' }) }),
  findOrganizationTransfersQuery: t.Object({ include: t.Optional(t.Array(t.String())) }),
  organizationListInterconnectionsParams: t.Object({
    organization_id: t.String({ format: 'uuid' }),
  }),
  organizationListInterconnectionsQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
  createOrganizationInterconnectionParams: t.Object({
    organization_id: t.String({ format: 'uuid' }),
  }),
  createOrganizationInterconnectionQuery: t.Object({
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
  }),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
