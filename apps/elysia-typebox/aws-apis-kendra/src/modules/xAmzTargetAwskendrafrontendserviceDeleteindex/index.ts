import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteIndexRequestSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeleteindexModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeleteindex = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteIndexRequest: DeleteIndexRequestSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.DeleteIndex', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceDeleteindexModel.DeleteIndexHeaders,
    body: 'DeleteIndexRequest',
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
      description:
        'Deletes an existing Amazon Kendra index. An exception is not thrown if the index is already being deleted. While the index is being deleted, the <code>Status</code> field returned by a call to the <code>DescribeIndex</code> API is set to <code>DELETING</code>.',
      operationId: 'DeleteIndex',
    },
  })
