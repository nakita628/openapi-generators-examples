import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  SubscriptionSchema,
  TimeCreatedSchema,
  TimeExpireSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      operationId: 'getSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(SubscriptionSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of subscriptions',
        },
      },
      summary: 'Get all subscriptions',
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        topic_filter: z.string().exactOptional(),
        description: z.string().exactOptional(),
        database_hold_time_h: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        populate_events: z.stringbool().exactOptional(),
        verify_target_certificate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      operationId: 'addSubscription',
      responses: { '201': OkPostResponse },
      summary: 'Create subscription',
      tags: ['subscriptions'],
    }),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id',
    describeRoute({
      operationId: 'getSubscriptionById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'A JSON object containing the subscription',
        },
      },
      summary: 'Get subscription',
      tags: ['subscriptions'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:id',
    describeRoute({
      operationId: 'updateSubscription',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing subscription',
      tags: ['subscriptions'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:id',
    describeRoute({
      operationId: 'deleteSubscription',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete subscription',
      tags: ['subscriptions'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/events',
    describeRoute({
      operationId: 'getEventsForSubscriptionById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(EventSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing the events for a specific subscription',
        },
      },
      summary: 'Get subscription events',
      tags: ['subscriptions'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
        'topic.action': EventTopicActionSchema.exactOptional(),
        'topic.resource': IdReadOnlySchema.exactOptional(),
        time_event: TimeExpireSchema.exactOptional(),
        time_expire: TimeExpireSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
