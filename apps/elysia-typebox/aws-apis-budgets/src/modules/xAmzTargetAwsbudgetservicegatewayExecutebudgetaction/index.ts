import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  ActionIdSchema,
  BudgetNameSchema,
  ExecuteBudgetActionRequestSchema,
  ExecuteBudgetActionResponseSchema,
  ExecutionTypeSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  NotFoundExceptionSchema,
  ResourceLockedExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsbudgetservicegatewayExecutebudgetactionModel } from './model'

export const xAmzTargetAwsbudgetservicegatewayExecutebudgetaction = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    ActionId: ActionIdSchema,
    BudgetName: BudgetNameSchema,
    ExecuteBudgetActionRequest: ExecuteBudgetActionRequestSchema,
    ExecuteBudgetActionResponse: ExecuteBudgetActionResponseSchema,
    ExecutionType: ExecutionTypeSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ResourceLockedException: ResourceLockedExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsbudgetservicegatewayExecutebudgetactionModel.ExecuteBudgetActionHeaders,
    body: 'ExecuteBudgetActionRequest',
    response: {
      200: 'ExecuteBudgetActionResponse',
      480: 'InternalErrorException',
      481: 'InvalidParameterException',
      482: 'NotFoundException',
      483: 'AccessDeniedException',
      484: 'ResourceLockedException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: ' Executes a budget action. ',
      operationId: 'ExecuteBudgetAction',
    },
  })
