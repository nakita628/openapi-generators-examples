import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeLabelGroupRequestSchema,
  DescribeLabelGroupResponseSchema,
  FaultCodeSchema,
  FaultCodesSchema,
  InternalServerExceptionSchema,
  LabelGroupArnSchema,
  LabelGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDescribelabelgroupModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDescribelabelgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeLabelGroupRequest: DescribeLabelGroupRequestSchema,
    DescribeLabelGroupResponse: DescribeLabelGroupResponseSchema,
    FaultCode: FaultCodeSchema,
    FaultCodes: FaultCodesSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupArn: LabelGroupArnSchema,
    LabelGroupName: LabelGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeLabelGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceDescribelabelgroupModel.DescribeLabelGroupHeaders,
      body: 'DescribeLabelGroupRequest',
      response: {
        200: 'DescribeLabelGroupResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Returns information about the label group. ',
        operationId: 'DescribeLabelGroup',
      },
    },
  )
