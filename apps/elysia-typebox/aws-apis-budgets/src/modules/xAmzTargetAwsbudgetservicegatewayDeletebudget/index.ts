import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  BudgetNameSchema,
  DeleteBudgetRequestSchema,
  DeleteBudgetResponseSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayDeletebudgetModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayDeletebudget = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    BudgetName: BudgetNameSchema,
    DeleteBudgetRequest: DeleteBudgetRequestSchema,
    DeleteBudgetResponse: DeleteBudgetResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudget', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsbudgetservicegatewayDeletebudgetModel.DeleteBudgetHeaders,
    body: 'DeleteBudgetRequest',
    response: {
      200: 'DeleteBudgetResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a budget. You can delete your budget at any time.</p> <important> <p>Deleting a budget also deletes the notifications and subscribers that are associated with that budget.</p> </important>',
      operationId: 'DeleteBudget',
    },
  })
