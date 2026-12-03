import { Elysia } from 'elysia'
import {
  ActionSchema,
  ActionDescriptionSchema,
  ActionIdSchema,
  ActionParameterSchema,
  ActionParameterDescriptionSchema,
  ActionParameterMapSchema,
  ActionParameterRequiredSchema,
  ActionSummarySchema,
  ActionSummaryListSchema,
  ActionTargetSchema,
  ActionTargetMapSchema,
  GetActionResponseSchema,
  ListActionsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  TargetResourceTypeIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ActionsModel } from './model'

export const actions = new Elysia()
  .model({
    Action: ActionSchema,
    ActionDescription: ActionDescriptionSchema,
    ActionId: ActionIdSchema,
    ActionParameter: ActionParameterSchema,
    ActionParameterDescription: ActionParameterDescriptionSchema,
    ActionParameterMap: ActionParameterMapSchema,
    ActionParameterRequired: ActionParameterRequiredSchema,
    ActionSummary: ActionSummarySchema,
    ActionSummaryList: ActionSummaryListSchema,
    ActionTarget: ActionTargetSchema,
    ActionTargetMap: ActionTargetMapSchema,
    GetActionResponse: GetActionResponseSchema,
    ListActionsResponse: ListActionsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    TargetResourceTypeId: TargetResourceTypeIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/actions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ActionsModel.GetActionParams,
    headers: ActionsModel.GetActionHeaders,
    response: {
      200: 'GetActionResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Gets information about the specified FIS action.',
      operationId: 'GetAction',
    },
  })
  .get('/actions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionsModel.ListActionsQuery,
    headers: ActionsModel.ListActionsHeaders,
    response: { 200: 'ListActionsResponse', 480: 'ValidationException' },
    detail: {
      tags: [],
      description: 'Lists the available FIS actions.',
      operationId: 'ListActions',
    },
  })
