import { Elysia } from 'elysia'
import { SpacesModel } from './model'

export const spaces = new Elysia().get(
  '/spaces/:namespace/:repo/resolve/:rev/:path',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: SpacesModel.getSpacesByNamespaceByRepoResolveByRevByPathParams,
    headers: SpacesModel.getSpacesByNamespaceByRepoResolveByRevByPathHeaders,
    response: {
      200: SpacesModel.getSpacesByNamespaceByRepoResolveByRevByPathResponse200,
      302: SpacesModel.getSpacesByNamespaceByRepoResolveByRevByPathResponse302,
      304: SpacesModel.getSpacesByNamespaceByRepoResolveByRevByPathResponse304,
      307: SpacesModel.getSpacesByNamespaceByRepoResolveByRevByPathResponse307,
    },
    detail: {
      tags: ['spaces'],
      summary: 'Resolve a file',
      description: 'This endpoint requires to follow redirection',
      operationId: 'getSpacesByNamespaceByRepoResolveByRevByPath',
    },
  },
)
