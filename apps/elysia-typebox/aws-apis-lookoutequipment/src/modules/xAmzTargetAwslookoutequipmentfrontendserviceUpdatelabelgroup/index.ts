import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  FaultCodeSchema,
  FaultCodesSchema,
  InternalServerExceptionSchema,
  LabelGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateLabelGroupRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceUpdatelabelgroupModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceUpdatelabelgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    FaultCode: FaultCodeSchema,
    FaultCodes: FaultCodesSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupName: LabelGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateLabelGroupRequest: UpdateLabelGroupRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceUpdatelabelgroupModel.UpdateLabelGroupHeaders,
      body: 'UpdateLabelGroupRequest',
      response: {
        200: t.Void(),
        480: 'ConflictException',
        481: 'ResourceNotFoundException',
        482: 'ValidationException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Updates the label group. ',
        operationId: 'UpdateLabelGroup',
      },
    },
  )
