import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(AnalyticsEventsResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          user_id: Type.String(),
          name: Type.String(),
          n: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(AnalyticsEventCreateResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(AnalyticsEventSchema)),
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
              schema: resolver(toStandardSchemaV1(AnalyticsEventCreateResponseSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AnalyticsStatusSchema)) },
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
              schema: resolver(toStandardSchemaV1(Type.Array(AnalyticsRuleSchema))),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ rule_tag: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    AnalyticsRuleSchema,
                    Type.Array(
                      Type.Union([
                        AnalyticsRuleSchema,
                        Type.Object({ error: Type.Optional(Type.String()) }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([AnalyticsRuleCreateSchema, Type.Array(AnalyticsRuleCreateSchema)]),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AnalyticsRuleSchema)) },
          },
        },
        '404': {
          description: 'Analytics rule not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleName: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AnalyticsRuleSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleName: Type.String() }))),
    validator('json', toStandardSchemaV1(AnalyticsRuleUpdateSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AnalyticsRuleSchema)) },
          },
        },
        '404': {
          description: 'Analytics rule not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ruleName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
