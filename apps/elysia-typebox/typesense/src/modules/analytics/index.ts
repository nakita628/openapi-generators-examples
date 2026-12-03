import { Elysia } from 'elysia'
import {
  AnalyticsEventSchema,
  AnalyticsEventCreateResponseSchema,
  AnalyticsEventsResponseSchema,
  AnalyticsRuleSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleTypeSchema,
  AnalyticsRuleUpdateSchema,
  AnalyticsStatusSchema,
  ApiResponseSchema,
} from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({
    AnalyticsEvent: AnalyticsEventSchema,
    AnalyticsEventCreateResponse: AnalyticsEventCreateResponseSchema,
    AnalyticsEventsResponse: AnalyticsEventsResponseSchema,
    AnalyticsRule: AnalyticsRuleSchema,
    AnalyticsRuleCreate: AnalyticsRuleCreateSchema,
    AnalyticsRuleType: AnalyticsRuleTypeSchema,
    AnalyticsRuleUpdate: AnalyticsRuleUpdateSchema,
    AnalyticsStatus: AnalyticsStatusSchema,
    ApiResponse: ApiResponseSchema,
  })
  .get('/analytics/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalyticsModel.getAnalyticsEventsQuery,
    response: { 200: 'AnalyticsEventsResponse', 400: 'ApiResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve analytics events',
      description: 'Retrieve the most recent events for a user and rule.',
      operationId: 'getAnalyticsEvents',
    },
  })
  .post('/analytics/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnalyticsEvent',
    response: { 200: 'AnalyticsEventCreateResponse', 400: 'ApiResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Create an analytics event',
      description:
        'Submit a single analytics event. The event must correspond to an existing analytics rule by name.',
      operationId: 'createAnalyticsEvent',
    },
  })
  .post('/analytics/flush', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AnalyticsEventCreateResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Flush in-memory analytics to disk',
      description: 'Triggers a flush of analytics data to persistent storage.',
      operationId: 'flushAnalytics',
    },
  })
  .get('/analytics/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AnalyticsStatus' },
    detail: {
      tags: ['analytics'],
      summary: 'Get analytics subsystem status',
      description: 'Returns sizes of internal analytics buffers and queues.',
      operationId: 'getAnalyticsStatus',
    },
  })
  .get('/analytics/rules', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalyticsModel.retrieveAnalyticsRulesQuery,
    response: { 200: AnalyticsModel.retrieveAnalyticsRulesResponse200 },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieve analytics rules',
      description:
        'Retrieve all analytics rules. Use the optional rule_tag filter to narrow down results.',
      operationId: 'retrieveAnalyticsRules',
    },
  })
  .post('/analytics/rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnalyticsModel.createAnalyticsRuleBody,
    response: { 200: AnalyticsModel.createAnalyticsRuleResponse200, 400: 'ApiResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Create analytics rule(s)',
      description:
        'Create one or more analytics rules. You can send a single rule object or an array of rule objects.',
      operationId: 'createAnalyticsRule',
    },
  })
  .get('/analytics/rules/:ruleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.retrieveAnalyticsRuleParams,
    response: { 200: 'AnalyticsRule', 404: 'ApiResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Retrieves an analytics rule',
      description: "Retrieve the details of an analytics rule, given it's name",
      operationId: 'retrieveAnalyticsRule',
    },
  })
  .put('/analytics/rules/:ruleName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.upsertAnalyticsRuleParams,
    body: 'AnalyticsRuleUpdate',
    response: { 200: 'AnalyticsRule', 400: 'ApiResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Upserts an analytics rule',
      description: 'Upserts an analytics rule with the given name.',
      operationId: 'upsertAnalyticsRule',
    },
  })
  .delete('/analytics/rules/:ruleName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AnalyticsModel.deleteAnalyticsRuleParams,
    response: { 200: 'AnalyticsRule', 404: 'ApiResponse' },
    detail: {
      tags: ['analytics'],
      summary: 'Delete an analytics rule',
      description: "Permanently deletes an analytics rule, given it's name",
      operationId: 'deleteAnalyticsRule',
    },
  })
