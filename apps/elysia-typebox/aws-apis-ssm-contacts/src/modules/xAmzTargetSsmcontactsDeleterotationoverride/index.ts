import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteRotationOverrideRequestSchema,
  DeleteRotationOverrideResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  UuidSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsDeleterotationoverrideModel } from './model'

export const xAmzTargetSsmcontactsDeleterotationoverride = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteRotationOverrideRequest: DeleteRotationOverrideRequestSchema,
    DeleteRotationOverrideResult: DeleteRotationOverrideResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Uuid: UuidSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.DeleteRotationOverride', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDeleterotationoverrideModel.DeleteRotationOverrideHeaders,
    body: 'DeleteRotationOverrideRequest',
    response: {
      200: 'DeleteRotationOverrideResult',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing override for an on-call rotation.',
      operationId: 'DeleteRotationOverride',
    },
  })
