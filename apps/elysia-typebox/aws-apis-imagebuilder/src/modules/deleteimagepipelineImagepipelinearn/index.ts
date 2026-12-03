import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  DeleteImagePipelineResponseSchema,
  ForbiddenExceptionSchema,
  ImagePipelineArnSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeleteimagepipelineImagepipelinearnModel } from './model'

export const deleteimagepipelineImagepipelinearn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    DeleteImagePipelineResponse: DeleteImagePipelineResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    ImagePipelineArn: ImagePipelineArnSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete('/DeleteImagePipeline#imagePipelineArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeleteimagepipelineImagepipelinearnModel.DeleteImagePipelineQuery,
    headers: DeleteimagepipelineImagepipelinearnModel.DeleteImagePipelineHeaders,
    response: {
      200: 'DeleteImagePipelineResponse',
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
      description: 'Deletes an image pipeline.',
      operationId: 'DeleteImagePipeline',
    },
  })
