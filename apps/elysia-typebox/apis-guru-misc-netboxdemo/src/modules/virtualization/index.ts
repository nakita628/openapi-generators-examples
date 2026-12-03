import { Elysia, t } from 'elysia'
import {
  ClusterSchema,
  ClusterGroupSchema,
  ClusterTypeSchema,
  NestedClusterSchema,
  NestedClusterGroupSchema,
  NestedClusterTypeSchema,
  NestedDeviceRoleSchema,
  NestedIPAddressSchema,
  NestedPlatformSchema,
  NestedSiteSchema,
  NestedTenantSchema,
  NestedVLANSchema,
  NestedVirtualMachineSchema,
  VirtualMachineInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVirtualMachineInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../../components/schemas'
import { VirtualizationModel } from './model'

export const virtualization = new Elysia()
  .model({
    Cluster: ClusterSchema,
    ClusterGroup: ClusterGroupSchema,
    ClusterType: ClusterTypeSchema,
    NestedCluster: NestedClusterSchema,
    NestedClusterGroup: NestedClusterGroupSchema,
    NestedClusterType: NestedClusterTypeSchema,
    NestedDeviceRole: NestedDeviceRoleSchema,
    NestedIPAddress: NestedIPAddressSchema,
    NestedPlatform: NestedPlatformSchema,
    NestedSite: NestedSiteSchema,
    NestedTenant: NestedTenantSchema,
    NestedVLAN: NestedVLANSchema,
    NestedVirtualMachine: NestedVirtualMachineSchema,
    VirtualMachineInterface: VirtualMachineInterfaceSchema,
    VirtualMachineWithConfigContext: VirtualMachineWithConfigContextSchema,
    WritableCluster: WritableClusterSchema,
    WritableVirtualMachineInterface: WritableVirtualMachineInterfaceSchema,
    WritableVirtualMachineWithConfigContext: WritableVirtualMachineWithConfigContextSchema,
  })
  .get('/virtualization/cluster-groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: VirtualizationModel.virtualizationClusterGroupsListQuery,
    response: { 200: VirtualizationModel.virtualizationClusterGroupsListResponse200 },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_cluster-groups_list',
    },
  })
  .post('/virtualization/cluster-groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClusterGroup',
    response: { 201: 'ClusterGroup' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_cluster-groups_create' },
  })
  .get('/virtualization/cluster-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterGroupsReadParams,
    response: { 200: 'ClusterGroup' },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_cluster-groups_read',
    },
  })
  .put('/virtualization/cluster-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterGroupsUpdateParams,
    body: 'ClusterGroup',
    response: { 200: 'ClusterGroup' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_cluster-groups_update' },
  })
  .delete('/virtualization/cluster-groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterGroupsDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['virtualization'], operationId: 'virtualization_cluster-groups_delete' },
  })
  .patch('/virtualization/cluster-groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterGroupsPartialUpdateParams,
    body: 'ClusterGroup',
    response: { 200: 'ClusterGroup' },
    detail: {
      tags: ['virtualization'],
      operationId: 'virtualization_cluster-groups_partial_update',
    },
  })
  .get('/virtualization/cluster-types', ({ query }) => { throw new Error('Not implemented') }, {
    query: VirtualizationModel.virtualizationClusterTypesListQuery,
    response: { 200: VirtualizationModel.virtualizationClusterTypesListResponse200 },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_cluster-types_list',
    },
  })
  .post('/virtualization/cluster-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClusterType',
    response: { 201: 'ClusterType' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_cluster-types_create' },
  })
  .get('/virtualization/cluster-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterTypesReadParams,
    response: { 200: 'ClusterType' },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_cluster-types_read',
    },
  })
  .put('/virtualization/cluster-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterTypesUpdateParams,
    body: 'ClusterType',
    response: { 200: 'ClusterType' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_cluster-types_update' },
  })
  .delete('/virtualization/cluster-types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterTypesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['virtualization'], operationId: 'virtualization_cluster-types_delete' },
  })
  .patch('/virtualization/cluster-types/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationClusterTypesPartialUpdateParams,
    body: 'ClusterType',
    response: { 200: 'ClusterType' },
    detail: {
      tags: ['virtualization'],
      operationId: 'virtualization_cluster-types_partial_update',
    },
  })
  .get('/virtualization/clusters', ({ query }) => { throw new Error('Not implemented') }, {
    query: VirtualizationModel.virtualization_clusters_listQuery,
    response: { 200: VirtualizationModel.virtualization_clusters_listResponse200 },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_clusters_list',
    },
  })
  .post('/virtualization/clusters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableCluster',
    response: { 201: 'Cluster' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_clusters_create' },
  })
  .get('/virtualization/clusters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_clusters_readParams,
    response: { 200: 'Cluster' },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_clusters_read',
    },
  })
  .put('/virtualization/clusters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_clusters_updateParams,
    body: 'WritableCluster',
    response: { 200: 'Cluster' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_clusters_update' },
  })
  .delete('/virtualization/clusters/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_clusters_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['virtualization'], operationId: 'virtualization_clusters_delete' },
  })
  .patch('/virtualization/clusters/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_clusters_partial_updateParams,
    body: 'WritableCluster',
    response: { 200: 'Cluster' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_clusters_partial_update' },
  })
  .get('/virtualization/interfaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: VirtualizationModel.virtualization_interfaces_listQuery,
    response: { 200: VirtualizationModel.virtualization_interfaces_listResponse200 },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_interfaces_list',
    },
  })
  .post('/virtualization/interfaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualMachineInterface',
    response: { 201: 'VirtualMachineInterface' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_interfaces_create' },
  })
  .get('/virtualization/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_interfaces_readParams,
    response: { 200: 'VirtualMachineInterface' },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_interfaces_read',
    },
  })
  .put('/virtualization/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_interfaces_updateParams,
    body: 'WritableVirtualMachineInterface',
    response: { 200: 'VirtualMachineInterface' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_interfaces_update' },
  })
  .delete('/virtualization/interfaces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_interfaces_deleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['virtualization'], operationId: 'virtualization_interfaces_delete' },
  })
  .patch('/virtualization/interfaces/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualization_interfaces_partial_updateParams,
    body: 'WritableVirtualMachineInterface',
    response: { 200: 'VirtualMachineInterface' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_interfaces_partial_update' },
  })
  .get('/virtualization/virtual-machines', ({ query }) => { throw new Error('Not implemented') }, {
    query: VirtualizationModel.virtualizationVirtualMachinesListQuery,
    response: { 200: VirtualizationModel.virtualizationVirtualMachinesListResponse200 },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_virtual-machines_list',
    },
  })
  .post('/virtualization/virtual-machines', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WritableVirtualMachineWithConfigContext',
    response: { 201: 'VirtualMachineWithConfigContext' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_virtual-machines_create' },
  })
  .get('/virtualization/virtual-machines/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationVirtualMachinesReadParams,
    response: { 200: 'VirtualMachineWithConfigContext' },
    detail: {
      tags: ['virtualization'],
      description: 'Call to super to allow for caching',
      operationId: 'virtualization_virtual-machines_read',
    },
  })
  .put('/virtualization/virtual-machines/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationVirtualMachinesUpdateParams,
    body: 'WritableVirtualMachineWithConfigContext',
    response: { 200: 'VirtualMachineWithConfigContext' },
    detail: { tags: ['virtualization'], operationId: 'virtualization_virtual-machines_update' },
  })
  .delete('/virtualization/virtual-machines/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationVirtualMachinesDeleteParams,
    response: { 204: t.Void() },
    detail: { tags: ['virtualization'], operationId: 'virtualization_virtual-machines_delete' },
  })
  .patch('/virtualization/virtual-machines/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VirtualizationModel.virtualizationVirtualMachinesPartialUpdateParams,
    body: 'WritableVirtualMachineWithConfigContext',
    response: { 200: 'VirtualMachineWithConfigContext' },
    detail: {
      tags: ['virtualization'],
      operationId: 'virtualization_virtual-machines_partial_update',
    },
  })
