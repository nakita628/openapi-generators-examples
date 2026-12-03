import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteExperienceRequestSchema,
  DeleteExperienceResponseSchema,
  ExperienceIdSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeleteexperienceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeleteexperience = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteExperienceRequest: DeleteExperienceRequestSchema,
    DeleteExperienceResponse: DeleteExperienceResponseSchema,
    ExperienceId: ExperienceIdSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.DeleteExperience', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceDeleteexperienceModel.DeleteExperienceHeaders,
    body: 'DeleteExperienceRequest',
    response: {
      200: 'DeleteExperienceResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'ConflictException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/deploying-search-experience-no-code.html">Building a search experience with no code</a>.',
      operationId: 'DeleteExperience',
    },
  })
