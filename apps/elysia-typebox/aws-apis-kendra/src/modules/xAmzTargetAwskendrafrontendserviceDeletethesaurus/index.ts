import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteThesaurusRequestSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThesaurusIdSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeletethesaurusModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeletethesaurus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteThesaurusRequest: DeleteThesaurusRequestSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThesaurusId: ThesaurusIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.DeleteThesaurus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceDeletethesaurusModel.DeleteThesaurusHeaders,
    body: 'DeleteThesaurusRequest',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing Amazon Kendra thesaurus. ',
      operationId: 'DeleteThesaurus',
    },
  })
