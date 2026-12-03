import { Elysia, t } from 'elysia'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  FHRPGroupSchema,
  FHRPGroupAssignmentSchema,
  IPAddressSchema,
  IPRangeSchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  NestedDeviceSchema,
  NestedFHRPGroupSchema,
  NestedIPAddressSchema,
  NestedL2VPNSchema,
  NestedL2VPNTerminationSchema,
  NestedRIRSchema,
  NestedRoleSchema,
  NestedRouteTargetSchema,
  NestedSiteSchema,
  NestedTagSchema,
  NestedTenantSchema,
  NestedVLANSchema,
  NestedVLANGroupSchema,
  NestedVRFSchema,
  NestedVirtualMachineSchema,
  PrefixSchema,
  PrefixLengthSchema,
  RIRSchema,
  RoleSchema,
  RouteTargetSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  VLANSchema,
  VLANGroupSchema,
  VRFSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableAvailableIPSchema,
  WritableCreateAvailableVLANSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../../components/schemas'
import { IpamModel } from './model'

export const ipam = new Elysia()
  .model({
    ASN: ASNSchema,
    Aggregate: AggregateSchema,
    AvailableIP: AvailableIPSchema,
    AvailablePrefix: AvailablePrefixSchema,
    AvailableVLAN: AvailableVLANSchema,
    FHRPGroup: FHRPGroupSchema,
    FHRPGroupAssignment: FHRPGroupAssignmentSchema,
    IPAddress: IPAddressSchema,
    IPRange: IPRangeSchema,
    L2VPN: L2VPNSchema,
    L2VPNTermination: L2VPNTerminationSchema,
    NestedDevice: NestedDeviceSchema,
    NestedFHRPGroup: NestedFHRPGroupSchema,
    NestedIPAddress: NestedIPAddressSchema,
    NestedL2VPN: NestedL2VPNSchema,
    NestedL2VPNTermination: NestedL2VPNTerminationSchema,
    NestedRIR: NestedRIRSchema,
    NestedRole: NestedRoleSchema,
    NestedRouteTarget: NestedRouteTargetSchema,
    NestedSite: NestedSiteSchema,
    NestedTag: NestedTagSchema,
    NestedTenant: NestedTenantSchema,
    NestedVLAN: NestedVLANSchema,
    NestedVLANGroup: NestedVLANGroupSchema,
    NestedVRF: NestedVRFSchema,
    NestedVirtualMachine: NestedVirtualMachineSchema,
    Prefix: PrefixSchema,
    PrefixLength: PrefixLengthSchema,
    RIR: RIRSchema,
    Role: RoleSchema,
    RouteTarget: RouteTargetSchema,
    Service: ServiceSchema,
    ServiceTemplate: ServiceTemplateSchema,
    VLAN: VLANSchema,
    VLANGroup: VLANGroupSchema,
    VRF: VRFSchema,
    WritableASN: WritableASNSchema,
    WritableAggregate: WritableAggregateSchema,
    WritableAvailableIP: WritableAvailableIPSchema,
    WritableCreateAvailableVLAN: WritableCreateAvailableVLANSchema,
    WritableFHRPGroupAssignment: WritableFHRPGroupAssignmentSchema,
    WritableIPAddress: WritableIPAddressSchema,
    WritableIPRange: WritableIPRangeSchema,
    WritableL2VPN: WritableL2VPNSchema,
    WritableL2VPNTermination: WritableL2VPNTerminationSchema,
    WritablePrefix: WritablePrefixSchema,
    WritableRouteTarget: WritableRouteTargetSchema,
    WritableService: WritableServiceSchema,
    WritableServiceTemplate: WritableServiceTemplateSchema,
    WritableVLAN: WritableVLANSchema,
    WritableVRF: WritableVRFSchema,
  })
  .get('/ipam/aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_aggregates_listQuery,
    response: { 200: IpamModel.ipam_aggregates_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_list' },
  })
  .put('/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableAggregate',
    response: { 200: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_bulk_update' },
  })
  .post('/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableAggregate',
    response: { 201: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_create' },
  })
  .delete('/ipam/aggregates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_bulk_delete' },
  })
  .patch('/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableAggregate',
    response: { 200: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_bulk_partial_update' },
  })
  .get('/ipam/aggregates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_aggregates_readParams,
    response: { 200: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_read' },
  })
  .put('/ipam/aggregates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_aggregates_updateParams,
    body: 'WritableAggregate',
    response: { 200: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_update' },
  })
  .delete('/ipam/aggregates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_aggregates_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_delete' },
  })
  .patch('/ipam/aggregates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_aggregates_partial_updateParams,
    body: 'WritableAggregate',
    response: { 200: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_partial_update' },
  })
  .get('/ipam/asns', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_asns_listQuery,
    response: { 200: IpamModel.ipam_asns_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_list' },
  })
  .put('/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableASN',
    response: { 200: 'ASN' },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_bulk_update' },
  })
  .post('/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableASN',
    response: { 201: 'ASN' },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_create' },
  })
  .delete('/ipam/asns', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_bulk_delete' },
  })
  .patch('/ipam/asns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableASN',
    response: { 200: 'ASN' },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_bulk_partial_update' },
  })
  .get('/ipam/asns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_asns_readParams,
    response: { 200: 'ASN' },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_read' },
  })
  .put('/ipam/asns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_asns_updateParams,
    body: 'WritableASN',
    response: { 200: 'ASN' },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_update' },
  })
  .delete('/ipam/asns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_asns_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_delete' },
  })
  .patch('/ipam/asns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_asns_partial_updateParams,
    body: 'WritableASN',
    response: { 200: 'ASN' },
    detail: { tags: ['ipam'], operationId: 'ipam_asns_partial_update' },
  })
  .get('/ipam/fhrp-group-assignments', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamFhrpGroupAssignmentsListQuery,
    response: { 200: IpamModel.ipamFhrpGroupAssignmentsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_list' },
  })
  .put('/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFHRPGroupAssignment',
    response: { 200: 'FHRPGroupAssignment' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_bulk_update' },
  })
  .post('/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFHRPGroupAssignment',
    response: { 201: 'FHRPGroupAssignment' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_create' },
  })
  .delete('/ipam/fhrp-group-assignments', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_bulk_delete' },
  })
  .patch('/ipam/fhrp-group-assignments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableFHRPGroupAssignment',
    response: { 200: 'FHRPGroupAssignment' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_bulk_partial_update' },
  })
  .get('/ipam/fhrp-group-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupAssignmentsReadParams,
    response: { 200: 'FHRPGroupAssignment' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_read' },
  })
  .put('/ipam/fhrp-group-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupAssignmentsUpdateParams,
    body: 'WritableFHRPGroupAssignment',
    response: { 200: 'FHRPGroupAssignment' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_update' },
  })
  .delete('/ipam/fhrp-group-assignments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupAssignmentsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_delete' },
  })
  .patch('/ipam/fhrp-group-assignments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupAssignmentsPartialUpdateParams,
    body: 'WritableFHRPGroupAssignment',
    response: { 200: 'FHRPGroupAssignment' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-group-assignments_partial_update' },
  })
  .get('/ipam/fhrp-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamFhrpGroupsListQuery,
    response: { 200: IpamModel.ipamFhrpGroupsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_list' },
  })
  .put('/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FHRPGroup',
    response: { 200: 'FHRPGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_bulk_update' },
  })
  .post('/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FHRPGroup',
    response: { 201: 'FHRPGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_create' },
  })
  .delete('/ipam/fhrp-groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_bulk_delete' },
  })
  .patch('/ipam/fhrp-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FHRPGroup',
    response: { 200: 'FHRPGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_bulk_partial_update' },
  })
  .get('/ipam/fhrp-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupsReadParams,
    response: { 200: 'FHRPGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_read' },
  })
  .put('/ipam/fhrp-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupsUpdateParams,
    body: 'FHRPGroup',
    response: { 200: 'FHRPGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_update' },
  })
  .delete('/ipam/fhrp-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_delete' },
  })
  .patch('/ipam/fhrp-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamFhrpGroupsPartialUpdateParams,
    body: 'FHRPGroup',
    response: { 200: 'FHRPGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_fhrp-groups_partial_update' },
  })
  .get('/ipam/ip-addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamIpAddressesListQuery,
    response: { 200: IpamModel.ipamIpAddressesListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_list' },
  })
  .put('/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPAddress',
    response: { 200: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_bulk_update' },
  })
  .post('/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPAddress',
    response: { 201: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_create' },
  })
  .delete('/ipam/ip-addresses', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_bulk_delete' },
  })
  .patch('/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPAddress',
    response: { 200: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_bulk_partial_update' },
  })
  .get('/ipam/ip-addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpAddressesReadParams,
    response: { 200: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_read' },
  })
  .put('/ipam/ip-addresses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpAddressesUpdateParams,
    body: 'WritableIPAddress',
    response: { 200: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_update' },
  })
  .delete('/ipam/ip-addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpAddressesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_delete' },
  })
  .patch('/ipam/ip-addresses/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpAddressesPartialUpdateParams,
    body: 'WritableIPAddress',
    response: { 200: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_partial_update' },
  })
  .get('/ipam/ip-ranges', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamIpRangesListQuery,
    response: { 200: IpamModel.ipamIpRangesListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_list' },
  })
  .put('/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPRange',
    response: { 200: 'IPRange' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_bulk_update' },
  })
  .post('/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPRange',
    response: { 201: 'IPRange' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_create' },
  })
  .delete('/ipam/ip-ranges', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_bulk_delete' },
  })
  .patch('/ipam/ip-ranges', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPRange',
    response: { 200: 'IPRange' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_bulk_partial_update' },
  })
  .get('/ipam/ip-ranges/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpRangesReadParams,
    response: { 200: 'IPRange' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_read' },
  })
  .put('/ipam/ip-ranges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpRangesUpdateParams,
    body: 'WritableIPRange',
    response: { 200: 'IPRange' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_update' },
  })
  .delete('/ipam/ip-ranges/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpRangesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_delete' },
  })
  .patch('/ipam/ip-ranges/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpRangesPartialUpdateParams,
    body: 'WritableIPRange',
    response: { 200: 'IPRange' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_partial_update' },
  })
  .get('/ipam/ip-ranges/:id/available-ips', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpRangesAvailableIpsListParams,
    response: { 200: IpamModel.ipamIpRangesAvailableIpsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_available-ips_list' },
  })
  .post('/ipam/ip-ranges/:id/available-ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpRangesAvailableIpsCreateParams,
    body: 'WritableAvailableIP',
    response: { 201: IpamModel.ipamIpRangesAvailableIpsCreateResponse201 },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-ranges_available-ips_create' },
  })
  .get('/ipam/l2vpn-terminations', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamL2vpnTerminationsListQuery,
    response: { 200: IpamModel.ipamL2vpnTerminationsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_list' },
  })
  .put('/ipam/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableL2VPNTermination',
    response: { 200: 'L2VPNTermination' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_bulk_update' },
  })
  .post('/ipam/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableL2VPNTermination',
    response: { 201: 'L2VPNTermination' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_create' },
  })
  .delete('/ipam/l2vpn-terminations', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_bulk_delete' },
  })
  .patch('/ipam/l2vpn-terminations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableL2VPNTermination',
    response: { 200: 'L2VPNTermination' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_bulk_partial_update' },
  })
  .get('/ipam/l2vpn-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamL2vpnTerminationsReadParams,
    response: { 200: 'L2VPNTermination' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_read' },
  })
  .put('/ipam/l2vpn-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamL2vpnTerminationsUpdateParams,
    body: 'WritableL2VPNTermination',
    response: { 200: 'L2VPNTermination' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_update' },
  })
  .delete('/ipam/l2vpn-terminations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamL2vpnTerminationsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_delete' },
  })
  .patch('/ipam/l2vpn-terminations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamL2vpnTerminationsPartialUpdateParams,
    body: 'WritableL2VPNTermination',
    response: { 200: 'L2VPNTermination' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpn-terminations_partial_update' },
  })
  .get('/ipam/l2vpns', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_l2vpns_listQuery,
    response: { 200: IpamModel.ipam_l2vpns_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_list' },
  })
  .put('/ipam/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableL2VPN',
    response: { 200: 'L2VPN' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_bulk_update' },
  })
  .post('/ipam/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableL2VPN',
    response: { 201: 'L2VPN' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_create' },
  })
  .delete('/ipam/l2vpns', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_bulk_delete' },
  })
  .patch('/ipam/l2vpns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableL2VPN',
    response: { 200: 'L2VPN' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_bulk_partial_update' },
  })
  .get('/ipam/l2vpns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_l2vpns_readParams,
    response: { 200: 'L2VPN' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_read' },
  })
  .put('/ipam/l2vpns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_l2vpns_updateParams,
    body: 'WritableL2VPN',
    response: { 200: 'L2VPN' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_update' },
  })
  .delete('/ipam/l2vpns/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_l2vpns_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_delete' },
  })
  .patch('/ipam/l2vpns/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_l2vpns_partial_updateParams,
    body: 'WritableL2VPN',
    response: { 200: 'L2VPN' },
    detail: { tags: ['ipam'], operationId: 'ipam_l2vpns_partial_update' },
  })
  .get('/ipam/prefixes', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_prefixes_listQuery,
    response: { 200: IpamModel.ipam_prefixes_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_list' },
  })
  .put('/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePrefix',
    response: { 200: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_bulk_update' },
  })
  .post('/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePrefix',
    response: { 201: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_create' },
  })
  .delete('/ipam/prefixes', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_bulk_delete' },
  })
  .patch('/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePrefix',
    response: { 200: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_bulk_partial_update' },
  })
  .get('/ipam/prefixes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_prefixes_readParams,
    response: { 200: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_read' },
  })
  .put('/ipam/prefixes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_prefixes_updateParams,
    body: 'WritablePrefix',
    response: { 200: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_update' },
  })
  .delete('/ipam/prefixes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_prefixes_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_delete' },
  })
  .patch('/ipam/prefixes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_prefixes_partial_updateParams,
    body: 'WritablePrefix',
    response: { 200: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_partial_update' },
  })
  .get('/ipam/prefixes/:id/available-ips', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailableIpsListParams,
    response: { 200: IpamModel.ipamPrefixesAvailableIpsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_available-ips_list' },
  })
  .post('/ipam/prefixes/:id/available-ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailableIpsCreateParams,
    body: 'WritableAvailableIP',
    response: { 201: IpamModel.ipamPrefixesAvailableIpsCreateResponse201 },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_available-ips_create' },
  })
  .get('/ipam/prefixes/:id/available-prefixes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailablePrefixesListParams,
    response: { 200: IpamModel.ipamPrefixesAvailablePrefixesListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_available-prefixes_list' },
  })
  .post('/ipam/prefixes/:id/available-prefixes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailablePrefixesCreateParams,
    body: 'PrefixLength',
    response: { 201: IpamModel.ipamPrefixesAvailablePrefixesCreateResponse201 },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_available-prefixes_create' },
  })
  .get('/ipam/rirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_rirs_listQuery,
    response: { 200: IpamModel.ipam_rirs_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_list' },
  })
  .put('/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RIR',
    response: { 200: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_bulk_update' },
  })
  .post('/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RIR',
    response: { 201: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_create' },
  })
  .delete('/ipam/rirs', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_bulk_delete' },
  })
  .patch('/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RIR',
    response: { 200: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_bulk_partial_update' },
  })
  .get('/ipam/rirs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_rirs_readParams,
    response: { 200: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_read' },
  })
  .put('/ipam/rirs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_rirs_updateParams,
    body: 'RIR',
    response: { 200: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_update' },
  })
  .delete('/ipam/rirs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_rirs_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_delete' },
  })
  .patch('/ipam/rirs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_rirs_partial_updateParams,
    body: 'RIR',
    response: { 200: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_partial_update' },
  })
  .get('/ipam/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_roles_listQuery,
    response: { 200: IpamModel.ipam_roles_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_list' },
  })
  .put('/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Role',
    response: { 200: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_bulk_update' },
  })
  .post('/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Role',
    response: { 201: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_create' },
  })
  .delete('/ipam/roles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_bulk_delete' },
  })
  .patch('/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Role',
    response: { 200: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_bulk_partial_update' },
  })
  .get('/ipam/roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_roles_readParams,
    response: { 200: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_read' },
  })
  .put('/ipam/roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_roles_updateParams,
    body: 'Role',
    response: { 200: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_update' },
  })
  .delete('/ipam/roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_roles_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_delete' },
  })
  .patch('/ipam/roles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_roles_partial_updateParams,
    body: 'Role',
    response: { 200: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_partial_update' },
  })
  .get('/ipam/route-targets', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamRouteTargetsListQuery,
    response: { 200: IpamModel.ipamRouteTargetsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_list' },
  })
  .put('/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRouteTarget',
    response: { 200: 'RouteTarget' },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_bulk_update' },
  })
  .post('/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRouteTarget',
    response: { 201: 'RouteTarget' },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_create' },
  })
  .delete('/ipam/route-targets', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_bulk_delete' },
  })
  .patch('/ipam/route-targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableRouteTarget',
    response: { 200: 'RouteTarget' },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_bulk_partial_update' },
  })
  .get('/ipam/route-targets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamRouteTargetsReadParams,
    response: { 200: 'RouteTarget' },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_read' },
  })
  .put('/ipam/route-targets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamRouteTargetsUpdateParams,
    body: 'WritableRouteTarget',
    response: { 200: 'RouteTarget' },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_update' },
  })
  .delete('/ipam/route-targets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamRouteTargetsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_delete' },
  })
  .patch('/ipam/route-targets/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamRouteTargetsPartialUpdateParams,
    body: 'WritableRouteTarget',
    response: { 200: 'RouteTarget' },
    detail: { tags: ['ipam'], operationId: 'ipam_route-targets_partial_update' },
  })
  .get('/ipam/service-templates', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamServiceTemplatesListQuery,
    response: { 200: IpamModel.ipamServiceTemplatesListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_list' },
  })
  .put('/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableServiceTemplate',
    response: { 200: 'ServiceTemplate' },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_bulk_update' },
  })
  .post('/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableServiceTemplate',
    response: { 201: 'ServiceTemplate' },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_create' },
  })
  .delete('/ipam/service-templates', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_bulk_delete' },
  })
  .patch('/ipam/service-templates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableServiceTemplate',
    response: { 200: 'ServiceTemplate' },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_bulk_partial_update' },
  })
  .get('/ipam/service-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamServiceTemplatesReadParams,
    response: { 200: 'ServiceTemplate' },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_read' },
  })
  .put('/ipam/service-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamServiceTemplatesUpdateParams,
    body: 'WritableServiceTemplate',
    response: { 200: 'ServiceTemplate' },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_update' },
  })
  .delete('/ipam/service-templates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamServiceTemplatesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_delete' },
  })
  .patch('/ipam/service-templates/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamServiceTemplatesPartialUpdateParams,
    body: 'WritableServiceTemplate',
    response: { 200: 'ServiceTemplate' },
    detail: { tags: ['ipam'], operationId: 'ipam_service-templates_partial_update' },
  })
  .get('/ipam/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_services_listQuery,
    response: { 200: IpamModel.ipam_services_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_services_list' },
  })
  .put('/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableService',
    response: { 200: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_bulk_update' },
  })
  .post('/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableService',
    response: { 201: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_create' },
  })
  .delete('/ipam/services', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_services_bulk_delete' },
  })
  .patch('/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableService',
    response: { 200: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_bulk_partial_update' },
  })
  .get('/ipam/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_services_readParams,
    response: { 200: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_read' },
  })
  .put('/ipam/services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_services_updateParams,
    body: 'WritableService',
    response: { 200: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_update' },
  })
  .delete('/ipam/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_services_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_services_delete' },
  })
  .patch('/ipam/services/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_services_partial_updateParams,
    body: 'WritableService',
    response: { 200: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_partial_update' },
  })
  .get('/ipam/vlan-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamVlanGroupsListQuery,
    response: { 200: IpamModel.ipamVlanGroupsListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_list' },
  })
  .put('/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VLANGroup',
    response: { 200: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_bulk_update' },
  })
  .post('/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VLANGroup',
    response: { 201: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_create' },
  })
  .delete('/ipam/vlan-groups', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_bulk_delete' },
  })
  .patch('/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VLANGroup',
    response: { 200: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_bulk_partial_update' },
  })
  .get('/ipam/vlan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsReadParams,
    response: { 200: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_read' },
  })
  .put('/ipam/vlan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsUpdateParams,
    body: 'VLANGroup',
    response: { 200: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_update' },
  })
  .delete('/ipam/vlan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_delete' },
  })
  .patch('/ipam/vlan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsPartialUpdateParams,
    body: 'VLANGroup',
    response: { 200: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_partial_update' },
  })
  .get('/ipam/vlan-groups/:id/available-vlans', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsAvailableVlansListParams,
    response: { 200: IpamModel.ipamVlanGroupsAvailableVlansListResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_available-vlans_list' },
  })
  .post('/ipam/vlan-groups/:id/available-vlans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsAvailableVlansCreateParams,
    body: 'WritableCreateAvailableVLAN',
    response: { 201: IpamModel.ipamVlanGroupsAvailableVlansCreateResponse201 },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_available-vlans_create' },
  })
  .get('/ipam/vlans', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_vlans_listQuery,
    response: { 200: IpamModel.ipam_vlans_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_list' },
  })
  .put('/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVLAN',
    response: { 200: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_bulk_update' },
  })
  .post('/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVLAN',
    response: { 201: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_create' },
  })
  .delete('/ipam/vlans', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_bulk_delete' },
  })
  .patch('/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVLAN',
    response: { 200: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_bulk_partial_update' },
  })
  .get('/ipam/vlans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vlans_readParams,
    response: { 200: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_read' },
  })
  .put('/ipam/vlans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vlans_updateParams,
    body: 'WritableVLAN',
    response: { 200: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_update' },
  })
  .delete('/ipam/vlans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vlans_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_delete' },
  })
  .patch('/ipam/vlans/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vlans_partial_updateParams,
    body: 'WritableVLAN',
    response: { 200: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_partial_update' },
  })
  .get('/ipam/vrfs', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_vrfs_listQuery,
    response: { 200: IpamModel.ipam_vrfs_listResponse200 },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_list' },
  })
  .put('/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVRF',
    response: { 200: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_bulk_update' },
  })
  .post('/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVRF',
    response: { 201: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_create' },
  })
  .delete('/ipam/vrfs', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_bulk_delete' },
  })
  .patch('/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVRF',
    response: { 200: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_bulk_partial_update' },
  })
  .get('/ipam/vrfs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vrfs_readParams,
    response: { 200: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_read' },
  })
  .put('/ipam/vrfs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vrfs_updateParams,
    body: 'WritableVRF',
    response: { 200: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_update' },
  })
  .delete('/ipam/vrfs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vrfs_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_delete' },
  })
  .patch('/ipam/vrfs/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vrfs_partial_updateParams,
    body: 'WritableVRF',
    response: { 200: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_partial_update' },
  })
