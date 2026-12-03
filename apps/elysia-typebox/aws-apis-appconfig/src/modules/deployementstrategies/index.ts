import { Elysia, t } from 'elysia'
import {
  BadRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { DeployementstrategiesModel } from './model'

export const deployementstrategies = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .delete('/deployementstrategies/:DeploymentStrategyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeployementstrategiesModel.DeleteDeploymentStrategyParams,
    headers: DeployementstrategiesModel.DeleteDeploymentStrategyHeaders,
    response: {
      204: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a deployment strategy. Deleting a deployment strategy does not delete a configuration from a host.',
      operationId: 'DeleteDeploymentStrategy',
    },
  })
