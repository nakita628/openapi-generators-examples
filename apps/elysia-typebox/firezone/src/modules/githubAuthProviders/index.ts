import { Elysia, t } from 'elysia'
import {
  GitHubAuthProviderSchema,
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
  PaginationMetadataSchema,
} from '../../components/schemas'
import { GithubAuthProvidersModel } from './model'

export const githubAuthProviders = new Elysia()
  .model({
    GitHubAuthProvider: GitHubAuthProviderSchema,
    GitHubAuthProviderListResponse: GitHubAuthProviderListResponseSchema,
    GitHubAuthProviderResponse: GitHubAuthProviderResponseSchema,
    PaginationMetadata: PaginationMetadataSchema,
  })
  .get('/github_auth_providers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GithubAuthProvidersModel.PortalAPIGitHubAuthProviderControllerShowParams,
    response: {
      200: 'GitHubAuthProviderResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['GitHub Auth Providers'],
      summary: 'Show GitHub Auth Provider',
      operationId: 'PortalAPI.GitHubAuthProviderController.show',
    },
  })
  .get('/github_auth_providers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GithubAuthProvidersModel.PortalAPIGitHubAuthProviderControllerIndexQuery,
    response: {
      200: 'GitHubAuthProviderListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['GitHub Auth Providers'],
      summary: 'List GitHub Auth Providers',
      operationId: 'PortalAPI.GitHubAuthProviderController.index',
    },
  })
