import { Elysia, t } from 'elysia'
import { AuthTokenSchema, FileTreeSchema, PaginationSchema } from '../../components/schemas'
import { V6Model } from './model'

export const v6 = new Elysia()
  .model({ AuthToken: AuthTokenSchema, FileTree: FileTreeSchema, Pagination: PaginationSchema })
  .get('/v6/domains/:domain/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.getDomainConfigParams,
    query: V6Model.getDomainConfigQuery,
    response: {
      200: V6Model.getDomainConfigResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: "Get a Domain's configuration",
      description: "Get a Domain's configuration.",
      operationId: 'getDomainConfig',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v6/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.deleteDomainParams,
    query: V6Model.deleteDomainQuery,
    response: {
      200: V6Model.deleteDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Remove a domain by name',
      description:
        'Delete a previously registered domain name from Vercel. Deleting a domain will automatically remove any associated aliases.',
      operationId: 'deleteDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v6/user/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: V6Model.listAuthTokensQuery,
    response: {
      200: V6Model.listAuthTokensResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['authentication'],
      summary: 'List Auth Tokens',
      description: "Retrieve a list of the current User's authentication tokens.",
      operationId: 'listAuthTokens',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v6/deployments/:id/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.listDeploymentFilesParams,
    query: V6Model.listDeploymentFilesQuery,
    response: {
      200: V6Model.listDeploymentFilesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'List Deployment Files',
      description:
        'Allows to retrieve the file structure of the source code of a deployment by supplying the deployment unique identifier. If the deployment was created with the Vercel CLI or the API directly with the `files` key, it will have a file tree that can be retrievable.',
      operationId: 'listDeploymentFiles',
      security: [{ bearerToken: [] }],
    },
  })
