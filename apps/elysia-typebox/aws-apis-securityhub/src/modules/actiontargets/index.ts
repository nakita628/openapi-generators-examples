import { Elysia } from 'elysia'
import {
  ActionTargetSchema,
  ActionTargetListSchema,
  CreateActionTargetResponseSchema,
  DeleteActionTargetResponseSchema,
  DescribeActionTargetsResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateActionTargetResponseSchema,
} from '../../components/schemas'
import { ActiontargetsModel } from './model'

export const actiontargets = new Elysia()
  .model({
    ActionTarget: ActionTargetSchema,
    ActionTargetList: ActionTargetListSchema,
    CreateActionTargetResponse: CreateActionTargetResponseSchema,
    DeleteActionTargetResponse: DeleteActionTargetResponseSchema,
    DescribeActionTargetsResponse: DescribeActionTargetsResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateActionTargetResponse: UpdateActionTargetResponseSchema,
  })
  .post('/actionTargets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ActiontargetsModel.CreateActionTargetHeaders,
    body: ActiontargetsModel.CreateActionTargetBody,
    response: {
      200: 'CreateActionTargetResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a custom action target in Security Hub.</p> <p>You can use custom actions on findings and insights in Security Hub to trigger target actions in Amazon CloudWatch Events.</p>',
      operationId: 'CreateActionTarget',
    },
  })
  .delete('/actionTargets/:ActionTargetArn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ActiontargetsModel.DeleteActionTargetParams,
    headers: ActiontargetsModel.DeleteActionTargetHeaders,
    response: {
      200: 'DeleteActionTargetResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a custom action target from Security Hub.</p> <p>Deleting a custom action target does not affect any findings or insights that were already sent to Amazon CloudWatch Events using the custom action.</p>',
      operationId: 'DeleteActionTarget',
    },
  })
  .patch('/actionTargets/:ActionTargetArn', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ActiontargetsModel.UpdateActionTargetParams,
    headers: ActiontargetsModel.UpdateActionTargetHeaders,
    body: ActiontargetsModel.UpdateActionTargetBody,
    response: {
      200: 'UpdateActionTargetResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'ResourceNotFoundException',
      483: 'InvalidAccessException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Updates the name and description of a custom action target in Security Hub.',
      operationId: 'UpdateActionTarget',
    },
  })
  .post('/actionTargets/get', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ActiontargetsModel.DescribeActionTargetsQuery,
    headers: ActiontargetsModel.DescribeActionTargetsHeaders,
    body: ActiontargetsModel.DescribeActionTargetsBody,
    response: {
      200: 'DescribeActionTargetsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of the custom action targets in Security Hub in your account.',
      operationId: 'DescribeActionTargets',
    },
  })
