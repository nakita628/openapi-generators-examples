import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  DeleteInfrastructureConfigurationResponseSchema,
  ForbiddenExceptionSchema,
  InfrastructureConfigurationArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel } from './model'

export const deleteinfrastructureconfigurationInfrastructureconfigurationarn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    DeleteInfrastructureConfigurationResponse: DeleteInfrastructureConfigurationResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InfrastructureConfigurationArn: InfrastructureConfigurationArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete(
    '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel.DeleteInfrastructureConfigurationQuery,
      headers:
        DeleteinfrastructureconfigurationInfrastructureconfigurationarnModel.DeleteInfrastructureConfigurationHeaders,
      response: {
        200: 'DeleteInfrastructureConfigurationResponse',
        480: 'ServiceException',
        481: 'ClientException',
        482: 'ServiceUnavailableException',
        483: 'InvalidRequestException',
        484: 'ForbiddenException',
        485: 'CallRateLimitExceededException',
        486: 'ResourceDependencyException',
      },
      detail: {
        tags: [],
        description: 'Deletes an infrastructure configuration.',
        operationId: 'DeleteInfrastructureConfiguration',
      },
    },
  )
