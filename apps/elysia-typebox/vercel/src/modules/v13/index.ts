import { Elysia, t } from 'elysia'
import { FlagJSONValueSchema } from '../../components/schemas'
import { V13Model } from './model'

export const v13 = new Elysia()
  .model({ FlagJSONValue: FlagJSONValueSchema })
  .get('/v13/deployments/:idOrUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V13Model.getDeploymentParams,
    query: V13Model.getDeploymentQuery,
    response: {
      200: V13Model.getDeploymentResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      410: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Get a deployment by ID or URL',
      description:
        'Retrieves information for a deployment either by supplying its ID (`id` property) or Hostname (`url` property). Additional details will be included when the authenticated user or team is an owner of the deployment.',
      operationId: 'getDeployment',
      security: [{ bearerToken: [] }],
    },
  })
  .post('/v13/deployments', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V13Model.createDeploymentQuery,
    body: V13Model.createDeploymentBody,
    response: {
      200: V13Model.createDeploymentResponse200,
      400: t.Void(),
      401: t.Void(),
      402: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
      426: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'Create a new deployment',
      description:
        'Creates a new deployment for the authenticated team or user. For non-git deployments, upload files first via the file upload API, then reference them here by SHA — or inline small files directly in the request body. To redeploy an existing deployment, provide its `deploymentId`; all settings are inherited unless explicitly overridden. The deployment begins building immediately and transitions through `QUEUED` → `INITIALIZING` → `BUILDING` before reaching `READY` or `ERROR`.',
      operationId: 'createDeployment',
      security: [{ bearerToken: [] }],
    },
  })
  .delete('/v13/deployments/:idOrUrl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V13Model.deleteDeploymentParams,
    query: V13Model.deleteDeploymentQuery,
    response: {
      200: V13Model.deleteDeploymentResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      410: t.Void(),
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
