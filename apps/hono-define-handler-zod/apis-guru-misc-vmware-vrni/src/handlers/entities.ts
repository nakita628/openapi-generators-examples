import { Hono } from 'hono'
import {
  getEntitiesClustersHandler,
  getEntitiesClustersIdHandler,
  getEntitiesDatastoresHandler,
  getEntitiesDatastoresIdHandler,
  getEntitiesDistributedVirtualPortgroupsHandler,
  getEntitiesDistributedVirtualPortgroupsIdHandler,
  getEntitiesDistributedVirtualSwitchesHandler,
  getEntitiesDistributedVirtualSwitchesIdHandler,
  getEntitiesFirewallRulesHandler,
  getEntitiesFirewallRulesIdHandler,
  getEntitiesFirewallsHandler,
  getEntitiesFirewallsIdHandler,
  getEntitiesFlowsHandler,
  getEntitiesFlowsIdHandler,
  getEntitiesFoldersHandler,
  getEntitiesFoldersIdHandler,
  getEntitiesHostsHandler,
  getEntitiesHostsIdHandler,
  getEntitiesIpSetsHandler,
  getEntitiesIpSetsIdHandler,
  getEntitiesLayer2NetworksHandler,
  getEntitiesLayer2NetworksIdHandler,
  postEntitiesNamesHandler,
  getEntitiesNamesIdHandler,
  getEntitiesNsxManagersHandler,
  getEntitiesNsxManagersIdHandler,
  getEntitiesProblemsHandler,
  getEntitiesProblemsIdHandler,
  getEntitiesSecurityGroupsHandler,
  getEntitiesSecurityGroupsIdHandler,
  getEntitiesSecurityTagsHandler,
  getEntitiesSecurityTagsIdHandler,
  getEntitiesServiceGroupsHandler,
  getEntitiesServiceGroupsIdHandler,
  getEntitiesServicesHandler,
  getEntitiesServicesIdHandler,
  getEntitiesVcDatacentersHandler,
  getEntitiesVcDatacentersIdHandler,
  getEntitiesVcenterManagersHandler,
  getEntitiesVcenterManagersIdHandler,
  getEntitiesVmknicsHandler,
  getEntitiesVmknicsIdHandler,
  getEntitiesVmsHandler,
  getEntitiesVmsIdHandler,
  getEntitiesVnicsHandler,
  getEntitiesVnicsIdHandler,
} from '../routes'

export const entitiesHandler = new Hono()
  .get(
    '/entities/clusters',
    getEntitiesClustersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/clusters/:id',
    getEntitiesClustersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/datastores',
    getEntitiesDatastoresHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/datastores/:id',
    getEntitiesDatastoresIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/distributed-virtual-portgroups',
    getEntitiesDistributedVirtualPortgroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/distributed-virtual-portgroups/:id',
    getEntitiesDistributedVirtualPortgroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/distributed-virtual-switches',
    getEntitiesDistributedVirtualSwitchesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/distributed-virtual-switches/:id',
    getEntitiesDistributedVirtualSwitchesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/firewall-rules',
    getEntitiesFirewallRulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/firewall-rules/:id',
    getEntitiesFirewallRulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/firewalls',
    getEntitiesFirewallsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/firewalls/:id',
    getEntitiesFirewallsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/flows',
    getEntitiesFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/flows/:id',
    getEntitiesFlowsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/folders',
    getEntitiesFoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/folders/:id',
    getEntitiesFoldersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/hosts',
    getEntitiesHostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/hosts/:id',
    getEntitiesHostsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/ip-sets',
    getEntitiesIpSetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/ip-sets/:id',
    getEntitiesIpSetsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/layer2-networks',
    getEntitiesLayer2NetworksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/layer2-networks/:id',
    getEntitiesLayer2NetworksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/entities/names',
    postEntitiesNamesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/names/:id',
    getEntitiesNamesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/nsx-managers',
    getEntitiesNsxManagersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/nsx-managers/:id',
    getEntitiesNsxManagersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/problems',
    getEntitiesProblemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/problems/:id',
    getEntitiesProblemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/security-groups',
    getEntitiesSecurityGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/security-groups/:id',
    getEntitiesSecurityGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/security-tags',
    getEntitiesSecurityTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/security-tags/:id',
    getEntitiesSecurityTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/service-groups',
    getEntitiesServiceGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/service-groups/:id',
    getEntitiesServiceGroupsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/services',
    getEntitiesServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/services/:id',
    getEntitiesServicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vc-datacenters',
    getEntitiesVcDatacentersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vc-datacenters/:id',
    getEntitiesVcDatacentersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vcenter-managers',
    getEntitiesVcenterManagersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vcenter-managers/:id',
    getEntitiesVcenterManagersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vmknics',
    getEntitiesVmknicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vmknics/:id',
    getEntitiesVmknicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vms',
    getEntitiesVmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vms/:id',
    getEntitiesVmsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vnics',
    getEntitiesVnicsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entities/vnics/:id',
    getEntitiesVnicsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
