import { Elysia } from 'elysia'
import {
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  EmptySchema,
  ErrorSchema,
} from '../../components/schemas'
import { DeploymentenvironmentsModel } from './model'

export const deploymentenvironments = new Elysia()
  .model({
    DeploymentEnvironment: DeploymentEnvironmentSchema,
    DeploymentEnvironments: DeploymentEnvironmentsSchema,
    Empty: EmptySchema,
    Error: ErrorSchema,
  })
  .get('/deploymentEnvironments', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeploymentenvironmentsModel.getDeploymentEnvironmentsQuery,
    response: {
      200: 'DeploymentEnvironments',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getDeploymentEnvironments',
      security: [{ OAuth2: ['api.lucidtech.ai/secrets:read'] }],
    },
  })
  .options('/deploymentEnvironments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsDeploymentEnvironments' },
  })
  .get('/deploymentEnvironments/:deploymentEnvironmentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeploymentenvironmentsModel.getDeploymentEnvironmentsByDeploymentEnvironmentIdParams,
    response: {
      200: 'DeploymentEnvironment',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: {
      tags: [],
      operationId: 'getDeploymentEnvironmentsByDeploymentEnvironmentId',
      security: [{ OAuth2: ['api.lucidtech.ai/organizations:read'] }],
    },
  })
  .options('/deploymentEnvironments/:deploymentEnvironmentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      DeploymentenvironmentsModel.optionsDeploymentEnvironmentsByDeploymentEnvironmentIdParams,
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsDeploymentEnvironmentsByDeploymentEnvironmentId' },
  })
