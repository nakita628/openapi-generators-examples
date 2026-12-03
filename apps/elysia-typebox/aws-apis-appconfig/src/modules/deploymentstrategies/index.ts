import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  DeploymentStrategiesSchema,
  DeploymentStrategySchema,
  DeploymentStrategyListSchema,
  DescriptionSchema,
  GrowthTypeSchema,
  IdSchema,
  InternalServerExceptionSchema,
  MinutesBetween0And24HoursSchema,
  NameSchema,
  NextTokenSchema,
  PercentageSchema,
  ReplicateToSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
} from '../../components/schemas'
import { DeploymentstrategiesModel } from './model'

export const deploymentstrategies = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    DeploymentStrategies: DeploymentStrategiesSchema,
    DeploymentStrategy: DeploymentStrategySchema,
    DeploymentStrategyList: DeploymentStrategyListSchema,
    Description: DescriptionSchema,
    GrowthType: GrowthTypeSchema,
    Id: IdSchema,
    InternalServerException: InternalServerExceptionSchema,
    MinutesBetween0And24Hours: MinutesBetween0And24HoursSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Percentage: PercentageSchema,
    ReplicateTo: ReplicateToSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
  })
  .get('/deploymentstrategies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeploymentstrategiesModel.ListDeploymentStrategiesQuery,
    headers: DeploymentstrategiesModel.ListDeploymentStrategiesHeaders,
    response: {
      200: 'DeploymentStrategies',
      480: 'InternalServerException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists deployment strategies.',
      operationId: 'ListDeploymentStrategies',
    },
  })
  .post('/deploymentstrategies', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeploymentstrategiesModel.CreateDeploymentStrategyHeaders,
    body: DeploymentstrategiesModel.CreateDeploymentStrategyBody,
    response: {
      201: 'DeploymentStrategy',
      480: 'InternalServerException',
      481: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Creates a deployment strategy that defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time.',
      operationId: 'CreateDeploymentStrategy',
    },
  })
  .get('/deploymentstrategies/:DeploymentStrategyId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeploymentstrategiesModel.GetDeploymentStrategyParams,
    headers: DeploymentstrategiesModel.GetDeploymentStrategyHeaders,
    response: {
      200: 'DeploymentStrategy',
      480: 'ResourceNotFoundException',
      481: 'InternalServerException',
      482: 'BadRequestException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves information about a deployment strategy. A deployment strategy defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time.',
      operationId: 'GetDeploymentStrategy',
    },
  })
  .patch('/deploymentstrategies/:DeploymentStrategyId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploymentstrategiesModel.UpdateDeploymentStrategyParams,
    headers: DeploymentstrategiesModel.UpdateDeploymentStrategyHeaders,
    body: DeploymentstrategiesModel.UpdateDeploymentStrategyBody,
    response: {
      200: 'DeploymentStrategy',
      480: 'BadRequestException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Updates a deployment strategy.',
      operationId: 'UpdateDeploymentStrategy',
    },
  })
