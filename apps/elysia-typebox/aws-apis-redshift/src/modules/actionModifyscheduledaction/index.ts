import { Elysia, t } from 'elysia'
import {
  BooleanOptionalSchema,
  IntegerOptionalSchema,
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionModifyscheduledactionModel } from './model'

export const actionModifyscheduledaction = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    IntegerOptional: IntegerOptionalSchema,
    PauseClusterMessage: PauseClusterMessageSchema,
    ResizeClusterMessage: ResizeClusterMessageSchema,
    ResumeClusterMessage: ResumeClusterMessageSchema,
    String: StringSchema,
  })
  .get('/#Action=ModifyScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyscheduledactionModel.GET_ModifyScheduledActionQuery,
    headers: ActionModifyscheduledactionModel.GET_ModifyScheduledActionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Modifies a scheduled action. ',
      operationId: 'GET_ModifyScheduledAction',
    },
  })
  .post('/#Action=ModifyScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyscheduledactionModel.POST_ModifyScheduledActionQuery,
    headers: ActionModifyscheduledactionModel.POST_ModifyScheduledActionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Modifies a scheduled action. ',
      operationId: 'POST_ModifyScheduledAction',
    },
  })
