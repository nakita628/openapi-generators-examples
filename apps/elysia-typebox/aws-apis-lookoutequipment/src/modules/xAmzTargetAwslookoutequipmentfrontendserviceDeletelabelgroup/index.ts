import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteLabelGroupRequestSchema,
  InternalServerExceptionSchema,
  LabelGroupNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDeletelabelgroupModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDeletelabelgroup = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteLabelGroupRequest: DeleteLabelGroupRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupName: LabelGroupNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceDeletelabelgroupModel.DeleteLabelGroupHeaders,
      body: 'DeleteLabelGroupRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'ThrottlingException',
        482: 'InternalServerException',
        483: 'AccessDeniedException',
        484: 'ConflictException',
        485: 'ValidationException',
      },
      detail: {
        tags: [],
        description: ' Deletes a group of labels. ',
        operationId: 'DeleteLabelGroup',
      },
    },
  )
