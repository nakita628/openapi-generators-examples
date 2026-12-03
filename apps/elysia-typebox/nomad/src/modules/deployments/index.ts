import { Elysia, t } from 'elysia'
import { DeploymentSchema, DeploymentStateSchema } from '../../components/schemas'
import { DeploymentsModel } from './model'

export const deployments = new Elysia()
  .model({ Deployment: DeploymentSchema, DeploymentState: DeploymentStateSchema })
  .get('/deployments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeploymentsModel.GetDeploymentsQuery,
    headers: DeploymentsModel.GetDeploymentsHeaders,
    response: {
      200: DeploymentsModel.GetDeploymentsResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'GetDeployments',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
