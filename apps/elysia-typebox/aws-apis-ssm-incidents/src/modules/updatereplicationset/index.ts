import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AddRegionActionSchema,
  ConflictExceptionSchema,
  DeleteRegionActionSchema,
  InternalServerExceptionSchema,
  RegionNameSchema,
  ResourceNotFoundExceptionSchema,
  SseKmsKeySchema,
  ThrottlingExceptionSchema,
  UpdateReplicationSetActionSchema,
  UpdateReplicationSetOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatereplicationsetModel } from './model'

export const updatereplicationset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AddRegionAction: AddRegionActionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteRegionAction: DeleteRegionActionSchema,
    InternalServerException: InternalServerExceptionSchema,
    RegionName: RegionNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SseKmsKey: SseKmsKeySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateReplicationSetAction: UpdateReplicationSetActionSchema,
    UpdateReplicationSetOutput: UpdateReplicationSetOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/updateReplicationSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatereplicationsetModel.UpdateReplicationSetHeaders,
    body: UpdatereplicationsetModel.UpdateReplicationSetBody,
    response: {
      204: 'UpdateReplicationSetOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'ConflictException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Add or delete Regions from your replication set.',
      operationId: 'UpdateReplicationSet',
    },
  })
