import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteResponsePlanOutputSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleteresponseplanModel } from './model'

export const deleteresponseplan = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteResponsePlanOutput: DeleteResponsePlanOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteResponsePlan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteresponseplanModel.DeleteResponsePlanHeaders,
    body: DeleteresponseplanModel.DeleteResponsePlanBody,
    response: {
      204: 'DeleteResponsePlanOutput',
      480: 'ThrottlingException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified response plan. Deleting a response plan stops all linked CloudWatch alarms and EventBridge events from creating an incident with this response plan.',
      operationId: 'DeleteResponsePlan',
    },
  })
