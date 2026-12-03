import { Hono } from 'hono'
import {
  getVirtualizationClusterGroupsIndexHandler,
  putVirtualizationClusterGroupsIndexHandler,
  postVirtualizationClusterGroupsIndexHandler,
  deleteVirtualizationClusterGroupsIndexHandler,
  patchVirtualizationClusterGroupsIndexHandler,
  getVirtualizationClusterGroupsIdIndexHandler,
  putVirtualizationClusterGroupsIdIndexHandler,
  deleteVirtualizationClusterGroupsIdIndexHandler,
  patchVirtualizationClusterGroupsIdIndexHandler,
  getVirtualizationClusterTypesIndexHandler,
  putVirtualizationClusterTypesIndexHandler,
  postVirtualizationClusterTypesIndexHandler,
  deleteVirtualizationClusterTypesIndexHandler,
  patchVirtualizationClusterTypesIndexHandler,
  getVirtualizationClusterTypesIdIndexHandler,
  putVirtualizationClusterTypesIdIndexHandler,
  deleteVirtualizationClusterTypesIdIndexHandler,
  patchVirtualizationClusterTypesIdIndexHandler,
  getVirtualizationClustersIndexHandler,
  putVirtualizationClustersIndexHandler,
  postVirtualizationClustersIndexHandler,
  deleteVirtualizationClustersIndexHandler,
  patchVirtualizationClustersIndexHandler,
  getVirtualizationClustersIdIndexHandler,
  putVirtualizationClustersIdIndexHandler,
  deleteVirtualizationClustersIdIndexHandler,
  patchVirtualizationClustersIdIndexHandler,
  getVirtualizationInterfacesIndexHandler,
  putVirtualizationInterfacesIndexHandler,
  postVirtualizationInterfacesIndexHandler,
  deleteVirtualizationInterfacesIndexHandler,
  patchVirtualizationInterfacesIndexHandler,
  getVirtualizationInterfacesIdIndexHandler,
  putVirtualizationInterfacesIdIndexHandler,
  deleteVirtualizationInterfacesIdIndexHandler,
  patchVirtualizationInterfacesIdIndexHandler,
  getVirtualizationVirtualMachinesIndexHandler,
  putVirtualizationVirtualMachinesIndexHandler,
  postVirtualizationVirtualMachinesIndexHandler,
  deleteVirtualizationVirtualMachinesIndexHandler,
  patchVirtualizationVirtualMachinesIndexHandler,
  getVirtualizationVirtualMachinesIdIndexHandler,
  putVirtualizationVirtualMachinesIdIndexHandler,
  deleteVirtualizationVirtualMachinesIdIndexHandler,
  patchVirtualizationVirtualMachinesIdIndexHandler,
} from '../routes'

export const virtualizationHandler = new Hono()
  .get(
    '/virtualization/cluster-groups/',
    getVirtualizationClusterGroupsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/cluster-groups/',
    putVirtualizationClusterGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualization/cluster-groups/',
    postVirtualizationClusterGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/cluster-groups/',
    deleteVirtualizationClusterGroupsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/cluster-groups/',
    patchVirtualizationClusterGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/cluster-groups/:id/',
    getVirtualizationClusterGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/cluster-groups/:id/',
    putVirtualizationClusterGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/cluster-groups/:id/',
    deleteVirtualizationClusterGroupsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/cluster-groups/:id/',
    patchVirtualizationClusterGroupsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/cluster-types/',
    getVirtualizationClusterTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/cluster-types/',
    putVirtualizationClusterTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualization/cluster-types/',
    postVirtualizationClusterTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/cluster-types/',
    deleteVirtualizationClusterTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/cluster-types/',
    patchVirtualizationClusterTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/cluster-types/:id/',
    getVirtualizationClusterTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/cluster-types/:id/',
    putVirtualizationClusterTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/cluster-types/:id/',
    deleteVirtualizationClusterTypesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/cluster-types/:id/',
    patchVirtualizationClusterTypesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/clusters/',
    getVirtualizationClustersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/clusters/',
    putVirtualizationClustersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualization/clusters/',
    postVirtualizationClustersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/clusters/',
    deleteVirtualizationClustersIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/clusters/',
    patchVirtualizationClustersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/clusters/:id/',
    getVirtualizationClustersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/clusters/:id/',
    putVirtualizationClustersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/clusters/:id/',
    deleteVirtualizationClustersIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/clusters/:id/',
    patchVirtualizationClustersIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/interfaces/',
    getVirtualizationInterfacesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/interfaces/',
    putVirtualizationInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualization/interfaces/',
    postVirtualizationInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/interfaces/',
    deleteVirtualizationInterfacesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/interfaces/',
    patchVirtualizationInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/interfaces/:id/',
    getVirtualizationInterfacesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/interfaces/:id/',
    putVirtualizationInterfacesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/interfaces/:id/',
    deleteVirtualizationInterfacesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/interfaces/:id/',
    patchVirtualizationInterfacesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/virtual-machines/',
    getVirtualizationVirtualMachinesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/virtual-machines/',
    putVirtualizationVirtualMachinesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtualization/virtual-machines/',
    postVirtualizationVirtualMachinesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/virtual-machines/',
    deleteVirtualizationVirtualMachinesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/virtual-machines/',
    patchVirtualizationVirtualMachinesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtualization/virtual-machines/:id/',
    getVirtualizationVirtualMachinesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/virtualization/virtual-machines/:id/',
    putVirtualizationVirtualMachinesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/virtualization/virtual-machines/:id/',
    deleteVirtualizationVirtualMachinesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/virtualization/virtual-machines/:id/',
    patchVirtualizationVirtualMachinesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
