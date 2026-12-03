import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  AttemptStatusSchema,
  AttemptTriggerSchema,
  ConsoleLineSchema,
  DeliveryIssueSchema,
  DeliveryIssueAggregationKeysSchema,
  DeliveryIssueDataSchema,
  DeliveryIssueReferenceSchema,
  DeliveryIssueWithDataSchema,
  EventSchema,
  EventAttemptSchema,
  EventStatusSchema,
  IssueSchema,
  IssueCountSchema,
  IssueStatusSchema,
  IssueWithDataSchema,
  IssueWithDataPaginatedResultSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  SeekPaginationSchema,
  ShortEventDataSchema,
  TransformationExecutionSchema,
  TransformationExecutionLogLevelSchema,
  TransformationIssueSchema,
  TransformationIssueAggregationKeysSchema,
  TransformationIssueDataSchema,
  TransformationIssueReferenceSchema,
  TransformationIssueWithDataSchema,
} from '../../components/schemas'
import { IssuesModel } from './model'

export const issues = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AttemptErrorCodes: AttemptErrorCodesSchema,
    AttemptStatus: AttemptStatusSchema,
    AttemptTrigger: AttemptTriggerSchema,
    ConsoleLine: ConsoleLineSchema,
    DeliveryIssue: DeliveryIssueSchema,
    DeliveryIssueAggregationKeys: DeliveryIssueAggregationKeysSchema,
    DeliveryIssueData: DeliveryIssueDataSchema,
    DeliveryIssueReference: DeliveryIssueReferenceSchema,
    DeliveryIssueWithData: DeliveryIssueWithDataSchema,
    Event: EventSchema,
    EventAttempt: EventAttemptSchema,
    EventStatus: EventStatusSchema,
    Issue: IssueSchema,
    IssueCount: IssueCountSchema,
    IssueStatus: IssueStatusSchema,
    IssueWithData: IssueWithDataSchema,
    IssueWithDataPaginatedResult: IssueWithDataPaginatedResultSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    SeekPagination: SeekPaginationSchema,
    ShortEventData: ShortEventDataSchema,
    TransformationExecution: TransformationExecutionSchema,
    TransformationExecutionLogLevel: TransformationExecutionLogLevelSchema,
    TransformationIssue: TransformationIssueSchema,
    TransformationIssueAggregationKeys: TransformationIssueAggregationKeysSchema,
    TransformationIssueData: TransformationIssueDataSchema,
    TransformationIssueReference: TransformationIssueReferenceSchema,
    TransformationIssueWithData: TransformationIssueWithDataSchema,
  })
  .get('/issues', ({ query }) => { throw new Error('Not implemented') }, {
    query: IssuesModel.getIssuesQuery,
    response: {
      200: 'IssueWithDataPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Issues'], summary: 'Get issues', operationId: 'getIssues' },
  })
  .get('/issues/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: IssuesModel.getIssueCountQuery,
    response: { 200: 'IssueCount', 422: 'APIErrorResponse' },
    detail: { tags: ['Issues'], summary: 'Get the number of issues', operationId: 'getIssueCount' },
  })
  .get('/issues/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssuesModel.getIssueParams,
    response: { 200: 'IssueWithData', 404: 'APIErrorResponse' },
    detail: { tags: ['Issues'], summary: 'Get a single issue', operationId: 'getIssue' },
  })
  .put('/issues/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IssuesModel.updateIssueParams,
    body: IssuesModel.updateIssueBody,
    response: { 200: 'Issue', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: { tags: ['Issues'], summary: 'Update issue', operationId: 'updateIssue' },
  })
  .delete('/issues/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssuesModel.dismissIssueParams,
    response: { 200: 'Issue', 404: 'APIErrorResponse' },
    detail: { tags: ['Issues'], summary: 'Dismiss an issue', operationId: 'dismissIssue' },
  })
