import { Elysia } from 'elysia'
import {
  AccessControlConfigurationIdSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteAccessControlConfigurationRequestSchema,
  DeleteAccessControlConfigurationResponseSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfigurationModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfiguration = new Elysia()
  .model({
    AccessControlConfigurationId: AccessControlConfigurationIdSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteAccessControlConfigurationRequest: DeleteAccessControlConfigurationRequestSchema,
    DeleteAccessControlConfigurationResponse: DeleteAccessControlConfigurationResponseSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDeleteaccesscontrolconfigurationModel.DeleteAccessControlConfigurationHeaders,
      body: 'DeleteAccessControlConfigurationRequest',
      response: {
        200: 'DeleteAccessControlConfigurationResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'ConflictException',
        483: 'ResourceNotFoundException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Deletes an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
        operationId: 'DeleteAccessControlConfiguration',
      },
    },
  )
