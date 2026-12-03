import { Elysia, t } from 'elysia'
import { PaginationSchema } from '../../components/schemas'
import { V7Model } from './model'

export const v7 = new Elysia()
  .model({ Pagination: PaginationSchema })
  .post('/v7/domains', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V7Model.createOrTransferDomainQuery,
    body: V7Model.createOrTransferDomainBody,
    response: {
      200: V7Model.createOrTransferDomainResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
    },
    detail: {
      tags: ['domains'],
      summary: 'Add an existing domain to the Vercel platform',
      description:
        'This endpoint is used for adding a new apex domain name with Vercel for the authenticating user. Note: This endpoint is no longer used for initiating domain transfers from external registrars to Vercel. For this, please use the endpoint [Transfer-in a domain](https://vercel.com/docs/rest-api/reference/endpoints/domains-registrar/transfer-in-a-domain).',
      operationId: 'createOrTransferDomain',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v7/deployments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V7Model.getDeploymentsQuery,
    response: {
      200: V7Model.getDeploymentsResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'List deployments',
      description:
        'List deployments under the authenticated user or team. If a deployment hasn\'t finished uploading (is incomplete), the `url` property will have a value of `null`. To filter by a metadata key, add `meta-<key>=<value>` to the query string. For example, send `meta-prId=42` to get deployments that have `meta.prId` equal to `"42"`.',
      operationId: 'getDeployments',
      security: [{ bearerToken: [] }],
    },
  })
