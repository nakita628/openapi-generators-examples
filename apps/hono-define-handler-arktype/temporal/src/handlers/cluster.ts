import { Hono } from 'hono'
import {
  getClusterHandler,
  getClusterNamespacesHandler,
  postClusterNamespacesHandler,
  getClusterNamespacesNamespaceHandler,
  getClusterNamespacesNamespaceSearchAttributesHandler,
  postClusterNamespacesNamespaceUpdateHandler,
  getClusterNexusEndpointsHandler,
  postClusterNexusEndpointsHandler,
  getClusterNexusEndpointsIdHandler,
  deleteClusterNexusEndpointsIdHandler,
  postClusterNexusEndpointsIdUpdateHandler,
} from '../routes'

export const clusterHandler = new Hono()
  .get(
    '/cluster',
    getClusterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/namespaces',
    getClusterNamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster/namespaces',
    postClusterNamespacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/namespaces/:namespace',
    getClusterNamespacesNamespaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/namespaces/:namespace/search-attributes',
    getClusterNamespacesNamespaceSearchAttributesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster/namespaces/:namespace/update',
    postClusterNamespacesNamespaceUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/nexus/endpoints',
    getClusterNexusEndpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster/nexus/endpoints',
    postClusterNexusEndpointsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/nexus/endpoints/:id',
    getClusterNexusEndpointsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cluster/nexus/endpoints/:id',
    deleteClusterNexusEndpointsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster/nexus/endpoints/:id/update',
    postClusterNexusEndpointsIdUpdateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
