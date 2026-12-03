import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
} from '../components'

const t = initTRPC.create()

export const businessServicesRouter = t.router({
  getBusinessServices: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer', 'total?': 'boolean' }))
    .output(
      type(PaginationSchema).and(type({ business_services: type(BusinessServiceSchema).array() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServices: t.procedure
    .input(
      type({
        'business_service?': type({
          'name?': type('string').describe('The name of the Business Service.'),
          'description?': type('string').describe('The description of the Business Service.'),
          'point_of_contact?': type('string').describe('The owner of the Business Service.'),
          'team?': type({ 'id?': type('string').describe('The Team ID') }).describe(
            'Reference to the team that owns the Business Service.',
          ),
        }).describe('The Business Service to be created'),
      }),
    )
    .output(type({ business_service: BusinessServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ business_service: BusinessServiceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesId: t.procedure
    .input(
      type({
        id: 'string',
        'business_service?': type({
          'name?': type('string').describe('The name of the Business Service.'),
          'description?': type('string').describe('The description of the Business Service.'),
          'point_of_contact?': type('string').describe('The owner of the Business Service.'),
          'team?': type({ 'id?': type('string').describe('The team ID') }).describe(
            'Reference to the team that owns the Business Service.',
          ),
        }).describe('The Business Service to be created'),
      }),
    )
    .output(type({ business_service: BusinessServiceSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBusinessServicesIdAccountSubscription: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ account_is_subscribed: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesIdAccountSubscription: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSubscribers: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(
        type(PaginationSchema).and(
          type({ 'subscribers?': type(NotificationSubscriberSchema).array() }),
        ),
      ).and(
        type({
          'account_id?': type('string').describe(
            'The ID of the account belonging to the subscriber entity',
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdSubscribers: t.procedure
    .input(
      type({
        id: 'string',
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesIdSupportingServicesImpacts: t.procedure
    .input(
      type({
        id: 'string',
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
        'ids[]?': 'string',
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessServicesIdUnsubscribe: t.procedure
    .input(
      type({
        id: 'string',
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(
      type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpactors: t.procedure
    .input(type({ 'ids[]?': 'string' }))
    .output(type(LiveListResponseSchema).and(type({ 'impactors?': type(ImpactorSchema).array() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesImpacts: t.procedure
    .input(
      type({
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
        'ids[]?': 'string',
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBusinessServicesPriorityThresholds: t.procedure
    .output(
      type({
        'global_threshold?': type(type({ 'id?': 'string', 'order?': 'number.integer' })).or('null'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBusinessServicesPriorityThresholds: t.procedure
    .input(
      type({
        global_threshold: type({
          id: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          order: 'number',
        }),
      }).describe(''),
    )
    .output(type({ global_threshold: type({ id: 'string', order: 'number' }) }).describe(''))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBusinessServicesPriorityThresholds: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
