import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  DeletePrincipalMappingRequestSchema,
  GroupIdSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  PrincipalOrderingIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeleteprincipalmappingModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeleteprincipalmapping = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DeletePrincipalMappingRequest: DeletePrincipalMappingRequestSchema,
    GroupId: GroupIdSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    PrincipalOrderingId: PrincipalOrderingIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DeletePrincipalMapping',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDeleteprincipalmappingModel.DeletePrincipalMappingHeaders,
      body: 'DeletePrincipalMappingRequest',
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
          '<p>Deletes a group so that all users and sub groups that belong to the group can no longer access documents only available to that group.</p> <p>For example, after deleting the group "Summer Interns", all interns who belonged to that group no longer see intern-only documents in their search results.</p> <p>If you want to delete or replace users or sub groups of a group, you need to use the <code>PutPrincipalMapping</code> operation. For example, if a user in the group "Engineering" leaves the engineering team and another user takes their place, you provide an updated list of users or sub groups that belong to the "Engineering" group when calling <code>PutPrincipalMapping</code>. You can update your internal list of users or sub groups and input this list when calling <code>PutPrincipalMapping</code>.</p> <p> <code>DeletePrincipalMapping</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'DeletePrincipalMapping',
      },
    },
  )
