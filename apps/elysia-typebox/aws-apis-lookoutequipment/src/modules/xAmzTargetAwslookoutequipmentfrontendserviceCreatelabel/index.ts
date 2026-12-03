import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CommentsSchema,
  ConflictExceptionSchema,
  CreateLabelRequestSchema,
  CreateLabelResponseSchema,
  EquipmentSchema,
  FaultCodeSchema,
  IdempotenceTokenSchema,
  InternalServerExceptionSchema,
  LabelGroupNameSchema,
  LabelIdSchema,
  LabelRatingSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceCreatelabel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Comments: CommentsSchema,
    ConflictException: ConflictExceptionSchema,
    CreateLabelRequest: CreateLabelRequestSchema,
    CreateLabelResponse: CreateLabelResponseSchema,
    Equipment: EquipmentSchema,
    FaultCode: FaultCodeSchema,
    IdempotenceToken: IdempotenceTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupName: LabelGroupNameSchema,
    LabelId: LabelIdSchema,
    LabelRating: LabelRatingSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelModel.CreateLabelHeaders,
      body: 'CreateLabelRequest',
      response: {
        200: 'CreateLabelResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ConflictException',
        483: 'ThrottlingException',
        484: 'ServiceQuotaExceededException',
        485: 'AccessDeniedException',
        486: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Creates a label for an event. ',
        operationId: 'CreateLabel',
      },
    },
  )
