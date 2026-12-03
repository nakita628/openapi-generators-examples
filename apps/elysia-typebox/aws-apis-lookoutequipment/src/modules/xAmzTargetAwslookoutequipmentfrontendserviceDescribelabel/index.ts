import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CommentsSchema,
  DescribeLabelRequestSchema,
  DescribeLabelResponseSchema,
  EquipmentSchema,
  FaultCodeSchema,
  InternalServerExceptionSchema,
  LabelGroupArnSchema,
  LabelGroupNameSchema,
  LabelIdSchema,
  LabelRatingSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDescribelabelModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDescribelabel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Comments: CommentsSchema,
    DescribeLabelRequest: DescribeLabelRequestSchema,
    DescribeLabelResponse: DescribeLabelResponseSchema,
    Equipment: EquipmentSchema,
    FaultCode: FaultCodeSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupArn: LabelGroupArnSchema,
    LabelGroupName: LabelGroupNameSchema,
    LabelId: LabelIdSchema,
    LabelRating: LabelRatingSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwslookoutequipmentfrontendserviceDescribelabelModel.DescribeLabelHeaders,
      body: 'DescribeLabelRequest',
      response: {
        200: 'DescribeLabelResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Returns the name of the label. ',
        operationId: 'DescribeLabel',
      },
    },
  )
