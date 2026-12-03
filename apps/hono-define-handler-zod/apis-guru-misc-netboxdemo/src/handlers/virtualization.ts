import { Hono } from 'hono'
import {
  getVirtualizationClusterGroupsIndexHandler,
  postVirtualizationClusterGroupsIndexHandler,
  getVirtualizationClusterGroupsIdIndexHandler,
  putVirtualizationClusterGroupsIdIndexHandler,
  deleteVirtualizationClusterGroupsIdIndexHandler,
  patchVirtualizationClusterGroupsIdIndexHandler,
  getVirtualizationClusterTypesIndexHandler,
  postVirtualizationClusterTypesIndexHandler,
  getVirtualizationClusterTypesIdIndexHandler,
  putVirtualizationClusterTypesIdIndexHandler,
  deleteVirtualizationClusterTypesIdIndexHandler,
  patchVirtualizationClusterTypesIdIndexHandler,
  getVirtualizationClustersIndexHandler,
  postVirtualizationClustersIndexHandler,
  getVirtualizationClustersIdIndexHandler,
  putVirtualizationClustersIdIndexHandler,
  deleteVirtualizationClustersIdIndexHandler,
  patchVirtualizationClustersIdIndexHandler,
  getVirtualizationInterfacesIndexHandler,
  postVirtualizationInterfacesIndexHandler,
  getVirtualizationInterfacesIdIndexHandler,
  putVirtualizationInterfacesIdIndexHandler,
  deleteVirtualizationInterfacesIdIndexHandler,
  patchVirtualizationInterfacesIdIndexHandler,
  getVirtualizationVirtualMachinesIndexHandler,
  postVirtualizationVirtualMachinesIndexHandler,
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
  .post(
    '/virtualization/cluster-groups/',
    postVirtualizationClusterGroupsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/virtualization/cluster-types/',
    postVirtualizationClusterTypesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/virtualization/clusters/',
    postVirtualizationClustersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/virtualization/interfaces/',
    postVirtualizationInterfacesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
  .post(
    '/virtualization/virtual-machines/',
    postVirtualizationVirtualMachinesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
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
