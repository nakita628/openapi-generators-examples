import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  CreateLabelGroupRequestSchema,
  CreateLabelGroupResponseSchema,
  FaultCodeSchema,
  FaultCodesSchema,
  IdempotenceTokenSchema,
  InternalServerExceptionSchema,
  LabelGroupArnSchema,
  LabelGroupNameSchema,
  ServiceQuotaExceededExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroupModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    CreateLabelGroupRequest: CreateLabelGroupRequestSchema,
    CreateLabelGroupResponse: CreateLabelGroupResponseSchema,
    FaultCode: FaultCodeSchema,
    FaultCodes: FaultCodesSchema,
    IdempotenceToken: IdempotenceTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupArn: LabelGroupArnSchema,
    LabelGroupName: LabelGroupNameSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceCreatelabelgroupModel.CreateLabelGroupHeaders,
      body: 'CreateLabelGroupRequest',
      response: {
        200: 'CreateLabelGroupResponse',
        480: 'ValidationException',
        481: 'ConflictException',
        482: 'ThrottlingException',
        483: 'ServiceQuotaExceededException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Creates a group of labels. ',
        operationId: 'CreateLabelGroup',
      },
    },
  )
