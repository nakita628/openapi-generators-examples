import { Elysia, t } from 'elysia'
import {
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  IPAddressSchema,
  IPAddressInterfaceSchema,
  NestedDeviceSchema,
  NestedIPAddressSchema,
  NestedRIRSchema,
  NestedRoleSchema,
  NestedSiteSchema,
  NestedTenantSchema,
  NestedVLANSchema,
  NestedVLANGroupSchema,
  NestedVRFSchema,
  NestedVirtualMachineSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  ServiceSchema,
  VLANSchema,
  VLANGroupSchema,
  VRFSchema,
  WritableAggregateSchema,
  WritableAvailableIPSchema,
  WritableIPAddressSchema,
  WritablePrefixSchema,
  WritableServiceSchema,
  WritableVLANSchema,
  WritableVLANGroupSchema,
  WritableVRFSchema,
} from '../../components/schemas'
import { IpamModel } from './model'

export const ipam = new Elysia()
  .model({
    Aggregate: AggregateSchema,
    AvailableIP: AvailableIPSchema,
    AvailablePrefix: AvailablePrefixSchema,
    IPAddress: IPAddressSchema,
    IPAddressInterface: IPAddressInterfaceSchema,
    NestedDevice: NestedDeviceSchema,
    NestedIPAddress: NestedIPAddressSchema,
    NestedRIR: NestedRIRSchema,
    NestedRole: NestedRoleSchema,
    NestedSite: NestedSiteSchema,
    NestedTenant: NestedTenantSchema,
    NestedVLAN: NestedVLANSchema,
    NestedVLANGroup: NestedVLANGroupSchema,
    NestedVRF: NestedVRFSchema,
    NestedVirtualMachine: NestedVirtualMachineSchema,
    Prefix: PrefixSchema,
    RIR: RIRSchema,
    Role: RoleSchema,
    Service: ServiceSchema,
    VLAN: VLANSchema,
    VLANGroup: VLANGroupSchema,
    VRF: VRFSchema,
    WritableAggregate: WritableAggregateSchema,
    WritableAvailableIP: WritableAvailableIPSchema,
    WritableIPAddress: WritableIPAddressSchema,
    WritablePrefix: WritablePrefixSchema,
    WritableService: WritableServiceSchema,
    WritableVLAN: WritableVLANSchema,
    WritableVLANGroup: WritableVLANGroupSchema,
    WritableVRF: WritableVRFSchema,
  })
  .get('/ipam/aggregates', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_aggregates_listQuery,
    response: { 200: IpamModel.ipam_aggregates_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_aggregates_list',
    },
  })
  .post('/ipam/aggregates', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableAggregate',
    response: { 201: 'Aggregate' },
    detail: { tags: ['ipam'], operationId: 'ipam_aggregates_create' },
  })
  .get('/ipam/aggregates/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_aggregates_readParams,
    response: { 200: 'Aggregate' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_aggregates_read',
    },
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
  .get('/ipam/ip-addresses', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipamIpAddressesListQuery,
    response: { 200: IpamModel.ipamIpAddressesListResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_ip-addresses_list',
    },
  })
  .post('/ipam/ip-addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableIPAddress',
    response: { 201: 'IPAddress' },
    detail: { tags: ['ipam'], operationId: 'ipam_ip-addresses_create' },
  })
  .get('/ipam/ip-addresses/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamIpAddressesReadParams,
    response: { 200: 'IPAddress' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_ip-addresses_read',
    },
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
  .get('/ipam/prefixes', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_prefixes_listQuery,
    response: { 200: IpamModel.ipam_prefixes_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_prefixes_list',
    },
  })
  .post('/ipam/prefixes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritablePrefix',
    response: { 201: 'Prefix' },
    detail: { tags: ['ipam'], operationId: 'ipam_prefixes_create' },
  })
  .get('/ipam/prefixes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_prefixes_readParams,
    response: { 200: 'Prefix' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_prefixes_read',
    },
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
    params: IpamModel.ipamPrefixesAvailableIpsReadParams,
    response: { 200: IpamModel.ipamPrefixesAvailableIpsReadResponse200 },
    detail: {
      tags: ['ipam'],
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-ips_read',
    },
  })
  .post('/ipam/prefixes/:id/available-ips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailableIpsCreateParams,
    body: 'WritableAvailableIP',
    response: { 201: IpamModel.ipamPrefixesAvailableIpsCreateResponse201 },
    detail: {
      tags: ['ipam'],
      description:
        'A convenience method for returning available IP addresses within a prefix. By default, the number of IPs\nreturned will be equivalent to PAGINATE_COUNT. An arbitrary limit (up to MAX_PAGE_SIZE, if set) may be passed,\nhowever results will not be paginated.\n\nThe advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-ips_create',
    },
  })
  .get('/ipam/prefixes/:id/available-prefixes', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailablePrefixesReadParams,
    response: { 200: IpamModel.ipamPrefixesAvailablePrefixesReadResponse200 },
    detail: {
      tags: ['ipam'],
      summary: 'A convenience method for returning available child prefixes within a parent.',
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-prefixes_read',
    },
  })
  .post('/ipam/prefixes/:id/available-prefixes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamPrefixesAvailablePrefixesCreateParams,
    body: 'WritablePrefix',
    response: { 201: IpamModel.ipamPrefixesAvailablePrefixesCreateResponse201 },
    detail: {
      tags: ['ipam'],
      summary: 'A convenience method for returning available child prefixes within a parent.',
      description:
        'The advisory lock decorator uses a PostgreSQL advisory lock to prevent this API from being\ninvoked in parallel, which results in a race condition where multiple insertions can occur.',
      operationId: 'ipam_prefixes_available-prefixes_create',
    },
  })
  .get('/ipam/rirs', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_rirs_listQuery,
    response: { 200: IpamModel.ipam_rirs_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_rirs_list',
    },
  })
  .post('/ipam/rirs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RIR',
    response: { 201: 'RIR' },
    detail: { tags: ['ipam'], operationId: 'ipam_rirs_create' },
  })
  .get('/ipam/rirs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_rirs_readParams,
    response: { 200: 'RIR' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_rirs_read',
    },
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
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_roles_list',
    },
  })
  .post('/ipam/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Role',
    response: { 201: 'Role' },
    detail: { tags: ['ipam'], operationId: 'ipam_roles_create' },
  })
  .get('/ipam/roles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_roles_readParams,
    response: { 200: 'Role' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_roles_read',
    },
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
  .get('/ipam/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_services_listQuery,
    response: { 200: IpamModel.ipam_services_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_services_list',
    },
  })
  .post('/ipam/services', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableService',
    response: { 201: 'Service' },
    detail: { tags: ['ipam'], operationId: 'ipam_services_create' },
  })
  .get('/ipam/services/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_services_readParams,
    response: { 200: 'Service' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_services_read',
    },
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
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlan-groups_list',
    },
  })
  .post('/ipam/vlan-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVLANGroup',
    response: { 201: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_create' },
  })
  .get('/ipam/vlan-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsReadParams,
    response: { 200: 'VLANGroup' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlan-groups_read',
    },
  })
  .put('/ipam/vlan-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipamVlanGroupsUpdateParams,
    body: 'WritableVLANGroup',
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
    body: 'WritableVLANGroup',
    response: { 200: 'VLANGroup' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlan-groups_partial_update' },
  })
  .get('/ipam/vlans', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpamModel.ipam_vlans_listQuery,
    response: { 200: IpamModel.ipam_vlans_listResponse200 },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlans_list',
    },
  })
  .post('/ipam/vlans', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVLAN',
    response: { 201: 'VLAN' },
    detail: { tags: ['ipam'], operationId: 'ipam_vlans_create' },
  })
  .get('/ipam/vlans/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vlans_readParams,
    response: { 200: 'VLAN' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vlans_read',
    },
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
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vrfs_list',
    },
  })
  .post('/ipam/vrfs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVRF',
    response: { 201: 'VRF' },
    detail: { tags: ['ipam'], operationId: 'ipam_vrfs_create' },
  })
  .get('/ipam/vrfs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IpamModel.ipam_vrfs_readParams,
    response: { 200: 'VRF' },
    detail: {
      tags: ['ipam'],
      description: 'Call to super to allow for caching',
      operationId: 'ipam_vrfs_read',
    },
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
