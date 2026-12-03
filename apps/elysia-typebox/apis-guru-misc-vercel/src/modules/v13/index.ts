import { Elysia, t } from 'elysia'
import { V13Model } from './model'

export const v13 = new Elysia()
  .post('/v13/deployments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V13Model.createDeploymentQuery,
    body: V13Model.createDeploymentBody,
    response: {
      200: V13Model.createDeploymentResponse200,
      400: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Create a new deployment',
      description:
        'Create a new deployment with all the required and intended data. If the deployment is not a git deployment, all files must be provided with the request, either referenced or inlined. Additionally, a deployment id can be specified to redeploy a previous deployment.',
      operationId: 'createDeployment',
      security: [{ bearerToken: [] }],
    },
  })
  .get('/v13/deployments/:idOrUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V13Model.getDeploymentParams,
    query: V13Model.getDeploymentQuery,
    response: {
      200: V13Model.getDeploymentResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Get a deployment by ID or URL',
      description:
        'Retrieves information for a deployment either by supplying its ID (`id` property) or Hostname (`url` property). Additional details will be included when the authenticated user is an owner of the deployment.',
      operationId: 'getDeployment',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v13/deployments/:idOrUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V13Model.deleteDeploymentParams,
    query: V13Model.deleteDeploymentQuery,
    response: {
      200: V13Model.deleteDeploymentResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Delete a Deployment',
      description:
        'This API allows you to delete a deployment, either by supplying its `id` in the URL or the `url` of the deployment as a query parameter. You can obtain the ID, for example, by listing all deployments.',
      operationId: 'deleteDeployment',
      security: [{ bearerToken: [] }],
    },
  })
