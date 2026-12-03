import { Elysia } from 'elysia'
import { DeployTargetSchema } from '../../components/schemas'
import { DeployTargetModel } from './model'

export const deployTarget = new Elysia()
  .model({ DeployTarget: DeployTargetSchema })
  .get('/deploy-target', () => { throw new Error('Not implemented') }, {
    response: { 200: DeployTargetModel.listDeployTargetsResponse200 },
    detail: {
      tags: ['deploy-target'],
      summary: 'List Deploy Targets',
      operationId: 'list-deploy-targets',
    },
  })
  .get('/deploy-target/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeployTargetModel.getDeployTargetParams,
    response: { 200: 'DeployTarget' },
    detail: {
      tags: ['deploy-target'],
      summary: 'Retrieve Deploy Target details',
      operationId: 'get-deploy-target',
    },
  })
