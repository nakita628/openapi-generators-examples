import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteLabelRequestSchema,
  InternalServerExceptionSchema,
  LabelGroupNameSchema,
  LabelIdSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceDeletelabelModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceDeletelabel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteLabelRequest: DeleteLabelRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupName: LabelGroupNameSchema,
    LabelId: LabelIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers: XAmzTargetAwslookoutequipmentfrontendserviceDeletelabelModel.DeleteLabelHeaders,
      body: 'DeleteLabelRequest',
      response: {
        200: t.Void(),
        480: 'ResourceNotFoundException',
        481: 'ThrottlingException',
        482: 'InternalServerException',
        483: 'AccessDeniedException',
        484: 'ConflictException',
        485: 'ValidationException',
      },
      detail: { tags: [], description: ' Deletes a label. ', operationId: 'DeleteLabel' },
    },
  )
