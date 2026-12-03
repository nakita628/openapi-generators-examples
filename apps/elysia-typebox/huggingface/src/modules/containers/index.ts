import { Elysia } from 'elysia'
import { ContainersModel } from './model'

export const containers = new Elysia().get(
  '/containers/:namespace/:repo/resolve/:path',
  ({ params, query, headers }) => { throw new Error('Not implemented') },
  {
    params: ContainersModel.getContainersByNamespaceByRepoResolveByPathParams,
    query: ContainersModel.getContainersByNamespaceByRepoResolveByPathQuery,
    headers: ContainersModel.getContainersByNamespaceByRepoResolveByPathHeaders,
    response: {
      200: ContainersModel.getContainersByNamespaceByRepoResolveByPathResponse200,
      302: ContainersModel.getContainersByNamespaceByRepoResolveByPathResponse302,
      400: ContainersModel.getContainersByNamespaceByRepoResolveByPathResponse400,
      404: ContainersModel.getContainersByNamespaceByRepoResolveByPathResponse404,
    },
    detail: {
      tags: ['containers'],
      summary: 'Get file metadata',
      description: 'Returns file metadata including size, hash, and links to XET authentication',
      operationId: 'getContainersByNamespaceByRepoResolveByPath',
    },
  },
)
