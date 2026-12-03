import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  DeleteImageRecipeResponseSchema,
  ForbiddenExceptionSchema,
  ImageRecipeArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeleteimagerecipeImagerecipearnModel } from './model'

export const deleteimagerecipeImagerecipearn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    DeleteImageRecipeResponse: DeleteImageRecipeResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ImageRecipeArn: ImageRecipeArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete('/DeleteImageRecipe#imageRecipeArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeleteimagerecipeImagerecipearnModel.DeleteImageRecipeQuery,
    headers: DeleteimagerecipeImagerecipearnModel.DeleteImageRecipeHeaders,
    response: {
      200: 'DeleteImageRecipeResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
      486: 'ResourceDependencyException',
    },
    detail: { tags: [], description: 'Deletes an image recipe.', operationId: 'DeleteImageRecipe' },
  })
