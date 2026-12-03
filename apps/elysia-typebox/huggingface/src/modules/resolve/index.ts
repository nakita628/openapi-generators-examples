import { Elysia } from 'elysia'
import { ResolveModel } from './model'

export const resolve = new Elysia().get(
  '/:namespace/:repo/resolve/:rev/:path',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: ResolveModel.getByNamespaceByRepoResolveByRevByPathParams,
    headers: ResolveModel.getByNamespaceByRepoResolveByRevByPathHeaders,
    response: {
      200: ResolveModel.getByNamespaceByRepoResolveByRevByPathResponse200,
      302: ResolveModel.getByNamespaceByRepoResolveByRevByPathResponse302,
      304: ResolveModel.getByNamespaceByRepoResolveByRevByPathResponse304,
      307: ResolveModel.getByNamespaceByRepoResolveByRevByPathResponse307,
    },
    detail: {
      tags: ['models'],
      summary: 'Resolve a file',
      description: 'This endpoint requires to follow redirection',
      operationId: 'getByNamespaceByRepoResolveByRevByPath',
    },
  },
)
