import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  DeletedIssueTriggerResponseSchema,
  IssueTriggerSchema,
  IssueTriggerBackpressureConfigsSchema,
  IssueTriggerBackpressureDelaySchema,
  IssueTriggerChannelsSchema,
  IssueTriggerDeliveryConfigsSchema,
  IssueTriggerEmailChannelSchema,
  IssueTriggerIntegrationChannelSchema,
  IssueTriggerPaginatedResultSchema,
  IssueTriggerReferenceSchema,
  IssueTriggerSlackChannelSchema,
  IssueTriggerStrategySchema,
  IssueTriggerTransformationConfigsSchema,
  IssueTypeSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  SeekPaginationSchema,
  TransformationExecutionLogLevelSchema,
} from '../../components/schemas'
import { IssueTriggersModel } from './model'

export const issueTriggers = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    DeletedIssueTriggerResponse: DeletedIssueTriggerResponseSchema,
    IssueTrigger: IssueTriggerSchema,
    IssueTriggerBackpressureConfigs: IssueTriggerBackpressureConfigsSchema,
    IssueTriggerBackpressureDelay: IssueTriggerBackpressureDelaySchema,
    IssueTriggerChannels: IssueTriggerChannelsSchema,
    IssueTriggerDeliveryConfigs: IssueTriggerDeliveryConfigsSchema,
    IssueTriggerEmailChannel: IssueTriggerEmailChannelSchema,
    IssueTriggerIntegrationChannel: IssueTriggerIntegrationChannelSchema,
    IssueTriggerPaginatedResult: IssueTriggerPaginatedResultSchema,
    IssueTriggerReference: IssueTriggerReferenceSchema,
    IssueTriggerSlackChannel: IssueTriggerSlackChannelSchema,
    IssueTriggerStrategy: IssueTriggerStrategySchema,
    IssueTriggerTransformationConfigs: IssueTriggerTransformationConfigsSchema,
    IssueType: IssueTypeSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    SeekPagination: SeekPaginationSchema,
    TransformationExecutionLogLevel: TransformationExecutionLogLevelSchema,
  })
  .get('/issue-triggers', ({ query }) => { throw new Error('Not implemented') }, {
    query: IssueTriggersModel.getIssueTriggersQuery,
    response: {
      200: 'IssueTriggerPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Get issue triggers',
      operationId: 'getIssueTriggers',
    },
  })
  .put('/issue-triggers', ({ body }) => { throw new Error('Not implemented') }, {
    body: IssueTriggersModel.upsertIssueTriggerBody,
    response: { 200: 'IssueTrigger', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Create or update an issue trigger',
      operationId: 'upsertIssueTrigger',
    },
  })
  .post('/issue-triggers', ({ body }) => { throw new Error('Not implemented') }, {
    body: IssueTriggersModel.createIssueTriggerBody,
    response: { 200: 'IssueTrigger', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Create an issue trigger',
      operationId: 'createIssueTrigger',
    },
  })
  .get('/issue-triggers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueTriggersModel.getIssueTriggerParams,
    response: { 200: 'IssueTrigger', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Get a single issue trigger',
      operationId: 'getIssueTrigger',
    },
  })
  .put('/issue-triggers/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: IssueTriggersModel.updateIssueTriggerParams,
    body: IssueTriggersModel.updateIssueTriggerBody,
    response: { 200: 'IssueTrigger', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Update an issue trigger',
      operationId: 'updateIssueTrigger',
    },
  })
  .delete('/issue-triggers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueTriggersModel.deleteIssueTriggerParams,
    response: { 200: 'DeletedIssueTriggerResponse', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Delete an issue trigger',
      operationId: 'deleteIssueTrigger',
    },
  })
  .put('/issue-triggers/:id/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueTriggersModel.disableIssueTriggerParams,
    response: { 200: 'IssueTrigger', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Disable an issue trigger',
      operationId: 'disableIssueTrigger',
    },
  })
  .put('/issue-triggers/:id/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: IssueTriggersModel.enableIssueTriggerParams,
    response: { 200: 'IssueTrigger', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Issue Triggers'],
      summary: 'Enable an issue trigger',
      operationId: 'enableIssueTrigger',
    },
  })
