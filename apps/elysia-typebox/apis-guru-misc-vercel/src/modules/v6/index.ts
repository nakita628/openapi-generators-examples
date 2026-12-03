import { Elysia, t } from 'elysia'
import { FileTreeSchema, PaginationSchema } from '../../components/schemas'
import { V6Model } from './model'

export const v6 = new Elysia()
  .model({ FileTree: FileTreeSchema, Pagination: PaginationSchema })
  .get('/v6/deployments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V6Model.getDeploymentsQuery,
    response: { 200: V6Model.getDeploymentsResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['deployments'],
      summary: 'List deployments',
      description:
        "List deployments under the account corresponding to the API token. If a deployment hasn't finished uploading (is incomplete), the `url` property will have a value of `null`.",
      operationId: 'getDeployments',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v6/deployments/:id/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.listDeploymentFilesParams,
    query: V6Model.listDeploymentFilesQuery,
    response: {
      200: V6Model.listDeploymentFilesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'List Deployment Files',
      description:
        'Allows to retrieve the file structure of a deployment by supplying the deployment unique identifier.',
      operationId: 'listDeploymentFiles',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v6/deployments/:id/files/:fileId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.getDeploymentFileContentsParams,
    query: V6Model.getDeploymentFileContentsQuery,
    response: { 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['deployments'],
      summary: 'Get Deployment File Contents',
      description:
        'Allows to retrieve the content of a file by supplying the file identifier and the deployment unique identifier. The response body will contain the raw content of the file.',
      operationId: 'getDeploymentFileContents',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v6/domains/:domain', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.deleteDomainParams,
    query: V6Model.deleteDomainQuery,
    response: {
      200: V6Model.deleteDomainResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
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
  .get('/v6/domains/:domain/config', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V6Model.getDomainConfigParams,
    query: V6Model.getDomainConfigQuery,
    response: { 200: V6Model.getDomainConfigResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['domains'],
      summary: "Get a Domain's configuration",
      description: "Get a Domain's configuration.",
      operationId: 'getDomainConfig',
      security: [{ bearerToken: [] }],
    },
  })
