import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiResponseSchema,
  AnalyticsEventCreateResponseSchema,
  AnalyticsEventSchema,
  AnalyticsEventsResponseSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleUpdateSchema,
  AnalyticsRuleSchema,
  AnalyticsStatusSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/events',
    describeRoute({
      tags: ['analytics'],
      summary: 'Retrieve analytics events',
      description: 'Retrieve the most recent events for a user and rule.',
      operationId: 'getAnalyticsEvents',
      responses: {
        '200': {
          description: 'Events fetched',
          content: { 'application/json': { schema: resolver(AnalyticsEventsResponseSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        user_id: v.string(),
        name: v.string(),
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/events',
    describeRoute({
      tags: ['analytics'],
      summary: 'Create an analytics event',
      description:
        'Submit a single analytics event. The event must correspond to an existing analytics rule by name.',
      operationId: 'createAnalyticsEvent',
      responses: {
        '200': {
          description: 'Analytics event successfully created',
          content: { 'application/json': { schema: resolver(AnalyticsEventCreateResponseSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('json', AnalyticsEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/flush',
    describeRoute({
      tags: ['analytics'],
      summary: 'Flush in-memory analytics to disk',
      description: 'Triggers a flush of analytics data to persistent storage.',
      operationId: 'flushAnalytics',
      responses: {
        '200': {
          description: 'Flush triggered',
          content: { 'application/json': { schema: resolver(AnalyticsEventCreateResponseSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/status',
    describeRoute({
      tags: ['analytics'],
      summary: 'Get analytics subsystem status',
      description: 'Returns sizes of internal analytics buffers and queues.',
      operationId: 'getAnalyticsStatus',
      responses: {
        '200': {
          description: 'Status fetched',
          content: { 'application/json': { schema: resolver(AnalyticsStatusSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/rules',
    describeRoute({
      tags: ['analytics'],
      summary: 'Retrieve analytics rules',
      description:
        'Retrieve all analytics rules. Use the optional rule_tag filter to narrow down results.',
      operationId: 'retrieveAnalyticsRules',
      responses: {
        '200': {
          description: 'Analytics rules fetched',
          content: { 'application/json': { schema: resolver(v.array(AnalyticsRuleSchema)) } },
        },
      },
    }),
    validator('query', v.partial(v.object({ rule_tag: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/rules',
    describeRoute({
      tags: ['analytics'],
      summary: 'Create analytics rule(s)',
      description:
        'Create one or more analytics rules. You can send a single rule object or an array of rule objects.',
      operationId: 'createAnalyticsRule',
      responses: {
        '200': {
          description: 'Analytics rule(s) successfully created',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  AnalyticsRuleSchema,
                  v.array(
                    v.union([AnalyticsRuleSchema, v.partial(v.object({ error: v.string() }))]),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('json', v.union([AnalyticsRuleCreateSchema, v.array(AnalyticsRuleCreateSchema)])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/rules/:ruleName',
    describeRoute({
      tags: ['analytics'],
      summary: 'Retrieves an analytics rule',
      description: "Retrieve the details of an analytics rule, given it's name",
      operationId: 'retrieveAnalyticsRule',
      responses: {
        '200': {
          description: 'Analytics rule fetched',
          content: { 'application/json': { schema: resolver(AnalyticsRuleSchema) } },
        },
        '404': {
          description: 'Analytics rule not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ ruleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/rules/:ruleName',
    describeRoute({
      tags: ['analytics'],
      summary: 'Upserts an analytics rule',
      description: 'Upserts an analytics rule with the given name.',
      operationId: 'upsertAnalyticsRule',
      responses: {
        '200': {
          description: 'Analytics rule successfully upserted',
          content: { 'application/json': { schema: resolver(AnalyticsRuleSchema) } },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ ruleName: v.string() })),
    validator('json', AnalyticsRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/rules/:ruleName',
    describeRoute({
      tags: ['analytics'],
      summary: 'Delete an analytics rule',
      description: "Permanently deletes an analytics rule, given it's name",
      operationId: 'deleteAnalyticsRule',
      responses: {
        '200': {
          description: 'Analytics rule deleted',
          content: { 'application/json': { schema: resolver(AnalyticsRuleSchema) } },
        },
        '404': {
          description: 'Analytics rule not found',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ ruleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
