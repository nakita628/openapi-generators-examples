import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginationSchema,
  StatusPageImpactSchema,
  StatusPagePostPostRequestSchema,
  StatusPagePostPutRequestSchema,
  StatusPagePostSchema,
  StatusPagePostUpdateRequestSchema,
  StatusPagePostUpdateSchema,
  StatusPagePostmortemRequestSchema,
  StatusPagePostmortemSchema,
  StatusPageSchema,
  StatusPageServiceSchema,
  StatusPageSeveritySchema,
  StatusPageStatusSchema,
  StatusPageSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const statusPagesRouter = t.router({
  getStatusPages: t.procedure
    .input(
      type({
        'status_page_type?': "'public' | 'private' | 'audience_specific'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(type(PaginationSchema).and(type({ 'status_pages?': type(StatusPageSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdImpacts: t.procedure
    .input(
      type({
        id: 'string',
        'post_type?': "'incident' | 'maintenance'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(type(PaginationSchema).and(type({ 'impacts?': type(StatusPageImpactSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdImpactsImpactId: t.procedure
    .input(type({ id: 'string', impact_id: 'string' }))
    .output(type({ 'impact?': StatusPageImpactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdServices: t.procedure
    .input(
      type({
        id: 'string',
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(
      type(PaginationSchema).and(type({ 'services?': type(StatusPageServiceSchema).array() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdServicesServiceId: t.procedure
    .input(type({ id: 'string', service_id: 'string' }))
    .output(type({ 'service?': StatusPageServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSeverities: t.procedure
    .input(
      type({
        id: 'string',
        'post_type?': "'incident' | 'maintenance'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(
      type(PaginationSchema).and(type({ 'severities?': type(StatusPageSeveritySchema).array() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSeveritiesSeverityId: t.procedure
    .input(type({ id: 'string', severity_id: 'string' }))
    .output(type({ 'severity?': StatusPageSeveritySchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdStatuses: t.procedure
    .input(
      type({
        id: 'string',
        'post_type?': "'incident' | 'maintenance'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(type(PaginationSchema).and(type({ 'statuses?': type(StatusPageStatusSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdStatusesStatusId: t.procedure
    .input(type({ id: 'string', status_id: 'string' }))
    .output(type({ 'status?': StatusPageStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPosts: t.procedure
    .input(
      type({
        id: 'string',
        'post_type?': "'incident' | 'maintenance'",
        'reviewed_status?': "'approved' | 'not_reviewed'",
        'status[]?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(type(PaginationSchema).and(type({ 'posts?': type(StatusPagePostSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdPosts: t.procedure
    .input(type({ id: 'string', post: StatusPagePostPostRequestSchema }))
    .output(type({ 'post?': StatusPagePostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostId: t.procedure
    .input(type({ id: 'string', post_id: 'string', 'include[]?': "'status_page_post_update'[]" }))
    .output(type({ 'post?': StatusPagePostSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostId: t.procedure
    .input(type({ id: 'string', post_id: 'string', post: StatusPagePostPutRequestSchema }))
    .output(type({ 'post?': StatusPagePostSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostId: t.procedure
    .input(type({ id: 'string', post_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostUpdates: t.procedure
    .input(
      type({
        id: 'string',
        post_id: 'string',
        'reviewed_status?': "'approved' | 'not_reviewed'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ 'post_updates?': type(StatusPagePostUpdateSchema).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdPostsPostIdPostUpdates: t.procedure
    .input(
      type({ id: 'string', post_id: 'string', post_update: StatusPagePostUpdateRequestSchema }),
    )
    .output(type({ 'post_update?': StatusPagePostUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(type({ id: 'string', post_id: 'string', post_update_id: 'string' }))
    .output(type({ 'post_update?': StatusPagePostUpdateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(
      type({
        id: 'string',
        post_id: 'string',
        post_update_id: 'string',
        post_update: StatusPagePostUpdateRequestSchema,
      }),
    )
    .output(type({ 'post_update?': StatusPagePostUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateId: t.procedure
    .input(type({ id: 'string', post_id: 'string', post_update_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(type({ id: 'string', post_id: 'string' }))
    .output(type({ 'postmortem?': StatusPagePostmortemSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(type({ id: 'string', post_id: 'string', postmortem: StatusPagePostmortemRequestSchema }))
    .output(type({ 'postmortem?': StatusPagePostmortemSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdPostsPostIdPostmortem: t.procedure
    .input(type({ id: 'string', post_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSubscriptions: t.procedure
    .input(
      type({
        id: 'string',
        'status?': "'active' | 'pending' | 'suspended'",
        'channel?': "'webhook' | 'email' | 'slack'",
        'limit?': 'number.integer >= 0 & number.integer <= 100',
        'offset?': 'number.integer >= 0',
        'total?': 'boolean',
      }),
    )
    .output(
      type(PaginationSchema).and(
        type({ 'subscriptions?': type(StatusPageSubscriptionSchema).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatusPagesIdSubscriptions: t.procedure
    .input(
      type({
        id: 'string',
        subscription: type({
          channel: type("'webhook' | 'email'").describe('The channel of the Subscription.'),
          contact: type('string').describe(
            "The subscriber's contact - email address or webhook URL.",
          ),
          status_page: type({
            id: type('string').describe('The id of the status page.'),
            type: type('string').describe('A string that determines the schema of the object.'),
          }).describe('Status Page'),
          subscribable_object: type({
            'id?': type('string').describe(
              'The ID of the subscribed entity for a given subscription.',
            ),
            'type?': type("'status_page' | 'status_page_service' | 'status_page_post'").describe(
              'The type of the subscribed entity for a given subscription.',
            ),
          }).describe('The subscribed entity for a given subscription.'),
          type: type('string').describe('A string that determines the schema of the object.'),
        }).describe('Request schema for creating a StatusPageSubscription.'),
      }),
    )
    .output(type({ 'subscription?': StatusPageSubscriptionSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusPagesIdSubscriptionsSubscriptionId: t.procedure
    .input(type({ id: 'string', subscription_id: 'string' }))
    .output(type({ 'subscription?': StatusPageSubscriptionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStatusPagesIdSubscriptionsSubscriptionId: t.procedure
    .input(type({ id: 'string', subscription_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
