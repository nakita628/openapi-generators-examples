import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateDeletionProtectionOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatedeletionprotectionModel } from './model'

export const updatedeletionprotection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDeletionProtectionOutput: UpdateDeletionProtectionOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/updateDeletionProtection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatedeletionprotectionModel.UpdateDeletionProtectionHeaders,
    body: UpdatedeletionprotectionModel.UpdateDeletionProtectionBody,
    response: {
      204: 'UpdateDeletionProtectionOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Update deletion protection to either allow or deny deletion of the final Region in a replication set.',
      operationId: 'UpdateDeletionProtection',
    },
  })
