import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthTokenListSchema,
  AuthTokenSchema,
  BatchesListSchema,
  BgpConfigRequestInputDeploymentTypeSchema,
  BgpConfigSchema,
  BgpSessionListSchema,
  CreateDeviceRequestSchema,
  CreateMetalGatewayRequestSchema,
  CreateOrganizationInterconnectionRequestSchema,
  CreateSelfServiceReservationRequestPeriodSchema,
  DeviceListSchema,
  DeviceSchema,
  EventListSchema,
  FacilityListSchema,
  FindIPReservationsTypesParameterInnerSchema,
  FindMetalGatewayById200ResponseSchema,
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindProjectHardwareReservationsProvisionableParameterSchema,
  FindProjectHardwareReservationsStateParameterSchema,
  FirmwareSetListResponseSchema,
  GlobalBgpRangeListSchema,
  HardwareReservationListSchema,
  IPReservationListSchema,
  InstancesBatchCreateInputBatchesInnerSchema,
  InterconnectionListSchema,
  InterconnectionSchema,
  InvitationListSchema,
  InvitationRolesInnerSchema,
  InvitationSchema,
  LicenseListSchema,
  LicenseSchema,
  MembershipListSchema,
  MetalGatewayListSchema,
  PlanListSchema,
  ProjectCreateFromRootInputTypeSchema,
  ProjectListSchema,
  ProjectSchema,
  ProjectUsageListSchema,
  RequestIPReservation201ResponseSchema,
  RequestIPReservationRequestSchema,
  SSHKeyListSchema,
  SSHKeySchema,
  SelfServiceReservationItemRequestSchema,
  SelfServiceReservationListSchema,
  SelfServiceReservationResponseSchema,
  SpotMarketRequestCreateInputInstanceParametersSchema,
  SpotMarketRequestListSchema,
  SpotMarketRequestSchema,
  TransferRequestSchema,
  VirtualNetworkListSchema,
  VirtualNetworkSchema,
  VrfListSchema,
  VrfSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      type({
        'name?': 'string',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(ProjectListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'exclude?': 'string[]',
        'customdata?': type({}),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe(
            'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          ),
        'organization_id?': 'string.uuid',
        'payment_method_id?': 'string.uuid',
        'type?': ProjectCreateFromRootInputTypeSchema,
        'tags?': 'string[]',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'backend_transfer_enabled?': 'boolean',
        'customdata?': type({}),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe(
            'The name of the project. Cannot contain characters encoded in greater than 3 bytes such as emojis.',
          ),
        'payment_method_id?': 'string.uuid',
        'tags?': 'string[]',
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsIdApiKeys: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(AuthTokenListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdApiKeys: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'description?': 'string',
        'read_only?': 'boolean',
      }),
    )
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdBatches: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(BatchesListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdBgpConfig: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(BgpConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdBgpConfigs: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        asn: type('number.integer >= 0 & number.integer <= 4294967295').describe(
          'Autonomous System Number for local BGP deployment.',
        ),
        deployment_type: BgpConfigRequestInputDeploymentTypeSchema,
        'md5?': type('string')
          .and(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{10,20}$/)
          .describe(
            'The plaintext password to share between BGP neighbors as an MD5 checksum:\n* must be 10-20 characters long\n* may not include punctuation\n* must be a combination of numbers and letters\n* must contain at least one lowercase, uppercase, and digit character\n',
          ),
        'use_case?': type('string').describe(
          'A use case explanation (necessary for global BGP request review).',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdBgpSessions: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(BgpSessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdCustomdata: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsIdDevices: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'search?': 'string',
        'categories?': type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
        'facility?': 'string',
        'metro?': 'string',
        'hostname?': 'string',
        'reserved?': 'boolean',
        'tag?': 'string',
        'type?': 'string',
        'has_termination_time?': 'boolean',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(DeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdDevices: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        body: CreateDeviceRequestSchema,
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdDevicesBatch: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'batches?': type(InstancesBatchCreateInputBatchesInnerSchema).array(),
      }),
    )
    .output(BatchesListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdEvents: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdFacilities: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdFirmwareSets: t.procedure
    .input(type({ id: 'string.uuid', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(FirmwareSetListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdGlobalBgpRanges: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(GlobalBgpRangeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdHardwareReservations: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'query?': 'string',
        'state?': FindProjectHardwareReservationsStateParameterSchema,
        'provisionable?': FindProjectHardwareReservationsProvisionableParameterSchema,
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(HardwareReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdIps: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'types?': type(FindIPReservationsTypesParameterInnerSchema).array(),
        'include?': 'string[]',
        'exclude?': 'string[]',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(IPReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdIps: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        body: RequestIPReservationRequestSchema,
      }),
    )
    .output(RequestIPReservation201ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdLicenses: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(LicenseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdLicenses: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'description?': 'string',
        'licensee_product_id?': 'string',
        'size?': 'number',
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdPlans: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdSpotMarketRequests: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SpotMarketRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdSpotMarketRequests: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'devices_max?': 'number.integer',
        'devices_min?': 'number.integer',
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'facilities?': 'string.uuid[]',
        'instance_parameters?': SpotMarketRequestCreateInputInstanceParametersSchema,
        'max_bid_price?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'metro?': type('string').describe(
          'The metro ID or code the spot market request will be created in.',
        ),
      }),
    )
    .output(SpotMarketRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdSshKeys: t.procedure
    .input(type({ id: 'string.uuid', 'query?': 'string', 'include?': 'string[]' }))
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdSshKeys: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'instances_ids?': type('string.uuid[]').describe(
          'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
        ),
        'key?': 'string',
        'label?': 'string',
        'tags?': 'string[]',
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdTransfers: t.procedure
    .input(
      type({ id: 'string.uuid', 'include?': 'string[]', 'target_organization_id?': 'string.uuid' }),
    )
    .output(TransferRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdUsages: t.procedure
    .input(type({ id: 'string.uuid', 'created[after]?': 'string', 'created[before]?': 'string' }))
    .output(ProjectUsageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdVirtualNetworks: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'facility?': 'string',
        'metro?': 'string',
      }),
    )
    .output(VirtualNetworkListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdVirtualNetworks: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'description?': 'string',
        'facility?': type('string').describe(
          'The UUID (or facility code) for the Facility in which to create this Virtual network.',
        ),
        'metro?': type('string').describe(
          'The UUID (or metro code) for the Metro in which to create this Virtual Network.',
        ),
        'vxlan?': type('number.integer').describe(
          'VLAN ID between 2-3999. Must be unique for the project within the Metro in which this Virtual Network is being created. If no value is specified, the next-available VLAN ID in the range 1000-1999 will be automatically selected.',
        ),
        'tags?': 'string[]',
      }),
    )
    .output(VirtualNetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsIdVrfs: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'metro?': 'string',
      }),
    )
    .output(VrfListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsIdVrfs: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'bgp_dynamic_neighbors_enabled?': type('boolean').describe(
          'Toggle to enable the dynamic bgp neighbors feature on the VRF',
        ),
        'bgp_dynamic_neighbors_export_route_map?': type('boolean').describe(
          'Toggle to export the VRF route-map to the dynamic bgp neighbors',
        ),
        'bgp_dynamic_neighbors_bfd_enabled?': type('boolean').describe(
          'Toggle BFD on dynamic bgp neighbors sessions',
        ),
        'description?': 'string',
        'ip_ranges?': type('string[]').describe(
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits.',
        ),
        'local_asn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        metro: type('string').describe(
          'The UUID (or metro code) for the Metro in which to create this VRF.',
        ),
        name: 'string',
        'tags?': 'string[]',
      }),
    )
    .output(VrfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdConnections: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(InterconnectionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdConnections: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        body: CreateOrganizationInterconnectionRequestSchema,
      }),
    )
    .output(InterconnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdInvitations: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        project_id: 'string.uuid',
      }),
    )
    .output(InvitationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdInvitations: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'include?': 'string[]',
        invitee: 'string.email',
        'message?': 'string',
        'organization_id?': 'string.uuid',
        'projects_ids?': 'string.uuid[]',
        'roles?': type(InvitationRolesInnerSchema).array(),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdIpsIdCustomdata: t.procedure
    .input(type({ project_id: 'string.uuid', id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdMemberships: t.procedure
    .input(
      type({
        'search?': 'string',
        'include?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        project_id: 'string.uuid',
      }),
    )
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdMetalGateways: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(MetalGatewayListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdMetalGateways: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        body: CreateMetalGatewayRequestSchema,
      }),
    )
    .output(FindMetalGatewayById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdSelfServiceReservations: t.procedure
    .input(
      type({
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        project_id: 'string.uuid',
        'categories?': type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
      }),
    )
    .output(SelfServiceReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdSelfServiceReservations: t.procedure
    .input(
      type({
        project_id: 'string.uuid',
        'item?': type(SelfServiceReservationItemRequestSchema).array(),
        'notes?': 'string',
        'period?': CreateSelfServiceReservationRequestPeriodSchema,
        'start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(SelfServiceReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdSelfServiceReservationsId: t.procedure
    .input(type({ id: 'string.uuid', project_id: 'string.uuid' }))
    .output(SelfServiceReservationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
