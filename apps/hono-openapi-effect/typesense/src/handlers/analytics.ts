import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsEventsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String,
          name: Schema.String,
          n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsEventCreateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AnalyticsEventSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsEventCreateResponseSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsStatusSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AnalyticsRuleSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ rule_tag: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    AnalyticsRuleSchema,
                    Schema.Array(
                      Schema.Union([
                        AnalyticsRuleSchema,
                        Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
                      ]),
                    ),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AnalyticsRuleCreateSchema, Schema.Array(AnalyticsRuleCreateSchema)]),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsRuleSchema)),
            },
          },
        },
        '404': {
          description: 'Analytics rule not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsRuleSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AnalyticsRuleUpdateSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsRuleSchema)),
            },
          },
        },
        '404': {
          description: 'Analytics rule not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
