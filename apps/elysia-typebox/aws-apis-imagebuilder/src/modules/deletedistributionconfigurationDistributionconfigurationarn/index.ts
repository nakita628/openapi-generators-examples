import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  DeleteDistributionConfigurationResponseSchema,
  DistributionConfigurationArnSchema,
  ForbiddenExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeletedistributionconfigurationDistributionconfigurationarnModel } from './model'

export const deletedistributionconfigurationDistributionconfigurationarn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    DeleteDistributionConfigurationResponse: DeleteDistributionConfigurationResponseSchema,
    DistributionConfigurationArn: DistributionConfigurationArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete(
    '/DeleteDistributionConfiguration#distributionConfigurationArn',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query:
        DeletedistributionconfigurationDistributionconfigurationarnModel.DeleteDistributionConfigurationQuery,
      headers:
        DeletedistributionconfigurationDistributionconfigurationarnModel.DeleteDistributionConfigurationHeaders,
      response: {
        200: 'DeleteDistributionConfigurationResponse',
        480: 'ServiceException',
        481: 'ClientException',
        482: 'InvalidRequestException',
        483: 'ServiceUnavailableException',
        484: 'ForbiddenException',
        485: 'CallRateLimitExceededException',
        486: 'ResourceDependencyException',
      },
      detail: {
        tags: [],
        description: 'Deletes a distribution configuration.',
        operationId: 'DeleteDistributionConfiguration',
      },
    },
  )
