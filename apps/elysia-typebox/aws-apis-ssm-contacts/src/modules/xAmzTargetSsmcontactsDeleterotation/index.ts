import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteRotationRequestSchema,
  DeleteRotationResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SsmContactsArnSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetSsmcontactsDeleterotationModel } from './model'

export const xAmzTargetSsmcontactsDeleterotation = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteRotationRequest: DeleteRotationRequestSchema,
    DeleteRotationResult: DeleteRotationResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SsmContactsArn: SsmContactsArnSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=SSMContacts.DeleteRotation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSsmcontactsDeleterotationModel.DeleteRotationHeaders,
    body: 'DeleteRotationRequest',
    response: {
      200: 'DeleteRotationResult',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule, this operation deletes it from all of them.',
      operationId: 'DeleteRotation',
    },
  })
