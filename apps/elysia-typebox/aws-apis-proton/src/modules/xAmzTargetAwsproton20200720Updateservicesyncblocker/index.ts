import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BlockerStatusSchema,
  BlockerTypeSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  SyncBlockerSchema,
  SyncBlockerContextSchema,
  SyncBlockerContextsSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateServiceSyncBlockerInputSchema,
  UpdateServiceSyncBlockerOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720UpdateservicesyncblockerModel } from './model'

export const xAmzTargetAwsproton20200720Updateservicesyncblocker = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BlockerStatus: BlockerStatusSchema,
    BlockerType: BlockerTypeSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    SyncBlocker: SyncBlockerSchema,
    SyncBlockerContext: SyncBlockerContextSchema,
    SyncBlockerContexts: SyncBlockerContextsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateServiceSyncBlockerInput: UpdateServiceSyncBlockerInputSchema,
    UpdateServiceSyncBlockerOutput: UpdateServiceSyncBlockerOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.UpdateServiceSyncBlocker', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsproton20200720UpdateservicesyncblockerModel.UpdateServiceSyncBlockerHeaders,
    body: 'UpdateServiceSyncBlockerInput',
    response: {
      200: 'UpdateServiceSyncBlockerOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ConflictException',
      484: 'ResourceNotFoundException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Update the service sync blocker by resolving it.',
      operationId: 'UpdateServiceSyncBlocker',
    },
  })
