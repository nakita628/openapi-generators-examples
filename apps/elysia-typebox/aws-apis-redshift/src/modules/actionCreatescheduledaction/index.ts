import { Elysia, t } from 'elysia'
import {
  BooleanOptionalSchema,
  IntegerOptionalSchema,
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionCreatescheduledactionModel } from './model'

export const actionCreatescheduledaction = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    IntegerOptional: IntegerOptionalSchema,
    PauseClusterMessage: PauseClusterMessageSchema,
    ResizeClusterMessage: ResizeClusterMessageSchema,
    ResumeClusterMessage: ResumeClusterMessageSchema,
    String: StringSchema,
  })
  .get('/#Action=CreateScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatescheduledactionModel.GET_CreateScheduledActionQuery,
    headers: ActionCreatescheduledactionModel.GET_CreateScheduledActionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      operationId: 'GET_CreateScheduledAction',
    },
  })
  .post('/#Action=CreateScheduledAction', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatescheduledactionModel.POST_CreateScheduledActionQuery,
    headers: ActionCreatescheduledactionModel.POST_CreateScheduledActionHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      operationId: 'POST_CreateScheduledAction',
    },
  })
