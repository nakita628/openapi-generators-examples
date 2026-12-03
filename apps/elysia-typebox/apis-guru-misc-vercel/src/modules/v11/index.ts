import { Elysia, t } from 'elysia'
import { V11Model } from './model'

export const v11 = new Elysia().get(
  '/v11/deployments/:deploymentId/builds',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: V11Model.listDeploymentBuildsParams,
    query: V11Model.listDeploymentBuildsQuery,
    response: {
      200: V11Model.listDeploymentBuildsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['deployments'],
      summary: 'List Deployment Builds',
      description: "Retrieves the list of builds given their deployment's unique identifier.",
      operationId: 'listDeploymentBuilds',
      security: [{ bearerToken: [] }],
    },
  },
)
