import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ContainerRecipeArnSchema,
  DeleteContainerRecipeResponseSchema,
  ForbiddenExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeletecontainerrecipeContainerrecipearnModel } from './model'

export const deletecontainerrecipeContainerrecipearn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ContainerRecipeArn: ContainerRecipeArnSchema,
    DeleteContainerRecipeResponse: DeleteContainerRecipeResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete('/DeleteContainerRecipe#containerRecipeArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeletecontainerrecipeContainerrecipearnModel.DeleteContainerRecipeQuery,
    headers: DeletecontainerrecipeContainerrecipearnModel.DeleteContainerRecipeHeaders,
    response: {
      200: 'DeleteContainerRecipeResponse',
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
      description: 'Deletes a container recipe.',
      operationId: 'DeleteContainerRecipe',
    },
  })
