import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  BaseEntitySchema,
  BaseEventSchema,
  BaseFirewallRuleSchema,
  BaseIPSetSchema,
  BaseL2NetworkSchema,
  BaseManagerSchema,
  BaseNSXManagerSchema,
  BaseSecurityGroupSchema,
  BaseServiceSchema,
  BaseServiceGroupSchema,
  BaseVirtualMachineSchema,
  BaseVnicSchema,
  ClusterSchema,
  DatastoreSchema,
  DistributedVirtualPortgroupSchema,
  DistributedVirtualSwitchSchema,
  EntityIdWithTimeSchema,
  EntityNameSchema,
  EntityTypeSchema,
  ErrorDetailSchema,
  FirewallActionSchema,
  FlowSchema,
  FlowTagSchema,
  FlowTrafficTypeSchema,
  FolderSchema,
  GroupSchema,
  HostSchema,
  IpAddressRangeSchema,
  IpNumericRangeSchema,
  IpV4AddressSchema,
  NameRequestParamSchema,
  NamesRequestSchema,
  NamesResponseSchema,
  PagedListResponseWithTimeSchema,
  PortRangeSchema,
  ProblemEventSchema,
  ProtocolSchema,
  ReferenceSchema,
  RuleSetSchema,
  SecurityTagSchema,
  VCDatacenterSchema,
  VCenterManagerSchema,
  VlanSchema,
  VmknicSchema,
} from '../../components/schemas'
import { EntitiesModel } from './model'

export const entities = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    BaseEntity: BaseEntitySchema,
    BaseEvent: BaseEventSchema,
    BaseFirewallRule: BaseFirewallRuleSchema,
    BaseIPSet: BaseIPSetSchema,
    BaseL2Network: BaseL2NetworkSchema,
    BaseManager: BaseManagerSchema,
    BaseNSXManager: BaseNSXManagerSchema,
    BaseSecurityGroup: BaseSecurityGroupSchema,
    BaseService: BaseServiceSchema,
    BaseServiceGroup: BaseServiceGroupSchema,
    BaseVirtualMachine: BaseVirtualMachineSchema,
    BaseVnic: BaseVnicSchema,
    Cluster: ClusterSchema,
    Datastore: DatastoreSchema,
    DistributedVirtualPortgroup: DistributedVirtualPortgroupSchema,
    DistributedVirtualSwitch: DistributedVirtualSwitchSchema,
    EntityIdWithTime: EntityIdWithTimeSchema,
    EntityName: EntityNameSchema,
    EntityType: EntityTypeSchema,
    ErrorDetail: ErrorDetailSchema,
    FirewallAction: FirewallActionSchema,
    Flow: FlowSchema,
    FlowTag: FlowTagSchema,
    FlowTrafficType: FlowTrafficTypeSchema,
    Folder: FolderSchema,
    Group: GroupSchema,
    Host: HostSchema,
    IpAddressRange: IpAddressRangeSchema,
    IpNumericRange: IpNumericRangeSchema,
    IpV4Address: IpV4AddressSchema,
    NameRequestParam: NameRequestParamSchema,
    NamesRequest: NamesRequestSchema,
    NamesResponse: NamesResponseSchema,
    PagedListResponseWithTime: PagedListResponseWithTimeSchema,
    PortRange: PortRangeSchema,
    ProblemEvent: ProblemEventSchema,
    Protocol: ProtocolSchema,
    Reference: ReferenceSchema,
    RuleSet: RuleSetSchema,
    SecurityTag: SecurityTagSchema,
    VCDatacenter: VCDatacenterSchema,
    VCenterManager: VCenterManagerSchema,
    Vlan: VlanSchema,
    Vmknic: VmknicSchema,
  })
  .get('/entities/clusters', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listClustersQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List clusters',
      description: 'List clusters',
      operationId: 'listClusters',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/clusters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getClusterParams,
    query: EntitiesModel.getClusterQuery,
    response: { 200: 'Cluster', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show cluster details',
      description: 'Show cluster details',
      operationId: 'getCluster',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/datastores', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listDatastoresQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List datastores',
      description: 'List datastores',
      operationId: 'listDatastores',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/datastores/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getDatastoreParams,
    query: EntitiesModel.getDatastoreQuery,
    response: { 200: 'Datastore', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show datastore details',
      description: 'Show datastore details',
      operationId: 'getDatastore',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/distributed-virtual-portgroups', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listDistributedVirtualPortgroupsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List distributed virtual portgroups',
      description: 'List distributed virtual portgroups',
      operationId: 'listDistributedVirtualPortgroups',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/distributed-virtual-portgroups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getDistributedVirtualPortgroupParams,
    query: EntitiesModel.getDistributedVirtualPortgroupQuery,
    response: {
      200: 'DistributedVirtualPortgroup',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show distributed virtual portgroup details',
      description: 'Show distributed virtual portgroup details',
      operationId: 'getDistributedVirtualPortgroup',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/distributed-virtual-switches', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listDistributedVirtualSwitchesQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List distributed virtual switches',
      description: 'List distributed virtual switches',
      operationId: 'listDistributedVirtualSwitches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/distributed-virtual-switches/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getDistributedVirtualSwitchParams,
    query: EntitiesModel.getDistributedVirtualSwitchQuery,
    response: {
      200: 'DistributedVirtualSwitch',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show distributed virtual switch details',
      description: 'Show distributed virtual switch details',
      operationId: 'getDistributedVirtualSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/firewall-rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listFirewallRulesQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List firewall rules',
      description: 'List firewall rules',
      operationId: 'listFirewallRules',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/firewall-rules/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getFirewallRuleParams,
    query: EntitiesModel.getFirewallRuleQuery,
    response: {
      200: 'BaseFirewallRule',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show firewall rule details',
      description: 'Show firewall rule details',
      operationId: 'getFirewallRule',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/firewalls', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listFirewallsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List firewalls',
      description: 'List firewalls',
      operationId: 'listFirewalls',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/firewalls/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getFirewallParams,
    query: EntitiesModel.getFirewallQuery,
    response: {
      200: 'BaseFirewallRule',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show firewall details',
      description: 'Show firewall details',
      operationId: 'getFirewall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/flows', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.getFlowsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List flows',
      description: 'List flows',
      operationId: 'getFlows',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/flows/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getFlowParams,
    query: EntitiesModel.getFlowQuery,
    response: { 200: 'Flow', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show flow details',
      description: 'Show flow details',
      operationId: 'getFlow',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/folders', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listFoldersQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List folders',
      description: 'List folders',
      operationId: 'listFolders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/folders/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getFolderParams,
    query: EntitiesModel.getFolderQuery,
    response: { 200: 'Folder', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show folder details',
      description: 'Show folder details',
      operationId: 'getFolder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/hosts', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listHostsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List hosts',
      description: 'List hosts',
      operationId: 'listHosts',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/hosts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getHostParams,
    query: EntitiesModel.getHostQuery,
    response: { 200: 'Host', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show host details',
      description: 'Show host details',
      operationId: 'getHost',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/ip-sets', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listIPSetsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List ip sets',
      description: 'List ip sets',
      operationId: 'listIPSets',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/ip-sets/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getIPSetParams,
    query: EntitiesModel.getIPSetQuery,
    response: { 200: 'BaseIPSet', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show ip set details',
      description: 'Show ip set details',
      operationId: 'getIPSet',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/layer2-networks', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listLayer2NetworksQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List layer2 networks',
      description: 'List layer2 networks',
      operationId: 'listLayer2Networks',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/layer2-networks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getLayer2NetworkParams,
    query: EntitiesModel.getLayer2NetworkQuery,
    response: {
      200: 'BaseL2Network',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show layer2 network details',
      description: 'Show layer2 network details',
      operationId: 'getLayer2Network',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/entities/names', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NamesRequest',
    response: { 200: 'NamesResponse', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Get names for entities',
      description: 'Get names for entities.Limit of 1000 entities in a single request.',
      operationId: 'getNames',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/names/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getNameParams,
    query: EntitiesModel.getNameQuery,
    response: { 200: 'EntityName', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Get name of an entity',
      description: 'Get name of an entity',
      operationId: 'getName',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/nsx-managers', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listNSXManagersQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List nsx managers',
      description: 'List nsx managers',
      operationId: 'listNSXManagers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/nsx-managers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getNSXManagerParams,
    query: EntitiesModel.getNSXManagerQuery,
    response: {
      200: 'BaseNSXManager',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show nsx manager details',
      description: 'Show nsx manager details',
      operationId: 'getNSXManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/problems', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listProblemEventsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List problems',
      description: 'List problem events.',
      operationId: 'listProblemEvents',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/problems/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getProblemEventParams,
    query: EntitiesModel.getProblemEventQuery,
    response: { 200: 'ProblemEvent', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show problem details',
      description: 'Show problem event details.',
      operationId: 'getProblemEvent',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/security-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listSecurityGroupsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List security groups',
      description: 'List security groups',
      operationId: 'listSecurityGroups',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/security-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getSecurityGroupParams,
    query: EntitiesModel.getSecurityGroupQuery,
    response: {
      200: 'BaseSecurityGroup',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show security group details',
      description: 'Show security group details',
      operationId: 'getSecurityGroup',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/security-tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listSecurityTagsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List security tags',
      description: 'List security tags',
      operationId: 'listSecurityTags',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/security-tags/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getSecurityTagParams,
    query: EntitiesModel.getSecurityTagQuery,
    response: { 200: 'SecurityTag', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show security tag details',
      description: 'Show security tag details',
      operationId: 'getSecurityTag',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/service-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listServiceGroupsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List service groups',
      description: 'List service groups',
      operationId: 'listServiceGroups',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/service-groups/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getServiceGroupParams,
    query: EntitiesModel.getServiceGroupQuery,
    response: {
      200: 'BaseServiceGroup',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show service group details',
      description: 'Show service group details',
      operationId: 'getServiceGroup',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/services', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listServicesQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List services',
      description: 'List services',
      operationId: 'listServices',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/services/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getServiceParams,
    query: EntitiesModel.getServiceQuery,
    response: { 200: 'BaseService', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show service details',
      description: 'Show service details',
      operationId: 'getService',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vc-datacenters', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listDatacentersQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List vCenter datacenters',
      description: 'List vCenter datacenters',
      operationId: 'listDatacenters',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vc-datacenters/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getDatacenterParams,
    query: EntitiesModel.getDatacenterQuery,
    response: { 200: 'VCDatacenter', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show vCenter datacenter details',
      description: 'Show vCenter datacenter details',
      operationId: 'getDatacenter',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vcenter-managers', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listVcenterManagersQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List vCenter managers',
      description: 'List vCenter managers',
      operationId: 'listVcenterManagers',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vcenter-managers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getVcenterManagerParams,
    query: EntitiesModel.getVcenterManagerQuery,
    response: {
      200: 'VCenterManager',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show vCenter manager details',
      description: 'Show vCenter manager details',
      operationId: 'getVcenterManager',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vmknics', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listVmknicsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List vmknics',
      description: 'List vmknics',
      operationId: 'listVmknics',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vmknics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getVmknicParams,
    query: EntitiesModel.getVmknicQuery,
    response: { 200: 'Vmknic', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show vmknic details',
      description: 'Show vmknic details',
      operationId: 'getVmknic',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vms', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listVmsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List vms',
      description: 'List vms',
      operationId: 'listVms',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vms/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getVmParams,
    query: EntitiesModel.getVmQuery,
    response: {
      200: 'BaseVirtualMachine',
      400: 'ApiError',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Entities'],
      summary: 'Show vm details',
      description: 'Show vm details',
      operationId: 'getVm',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vnics', ({ query }) => { throw new Error('Not implemented') }, {
    query: EntitiesModel.listVnicsQuery,
    response: { 200: 'PagedListResponseWithTime', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'List vnics',
      description: 'List vnics',
      operationId: 'listVnics',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/entities/vnics/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EntitiesModel.getVnicParams,
    query: EntitiesModel.getVnicQuery,
    response: { 200: 'BaseVnic', 400: 'ApiError', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Entities'],
      summary: 'Show vnic details',
      description: 'Show vnic details',
      operationId: 'getVnic',
      security: [{ ApiKeyAuth: [] }],
    },
  })
