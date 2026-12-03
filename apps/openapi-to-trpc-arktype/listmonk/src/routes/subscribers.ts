import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BounceSchema,
  NewSubscriberSchema,
  SubscriberDataSchema,
  SubscriberQueryRequestSchema,
  SubscriberSchema,
} from '../components'

const t = initTRPC.create()

export const subscribersRouter = t.router({
  getSubscribers: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': type(type('number.integer').describe('Number of items to return per page')).or(
          type("'all'").describe('Return all results without pagination'),
        ),
        'query?': 'string',
        'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
        'order?': "'ASC' | 'DESC'",
        'subscription_status?': 'string',
        'list_id?': 'number.integer[]',
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(SubscriberSchema).array(),
          'query?': 'string',
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribers: t.procedure
    .input(NewSubscriberSchema)
    .output(type({ 'data?': SubscriberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribers: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': SubscriberSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'email?': 'string',
        'name?': 'string',
        'status?': 'string',
        'lists?': 'number.integer[]',
        'list_uuids?': 'string[]',
        'preconfirm_subscriptions?': 'boolean',
        'attribs?': 'unknown',
      }),
    )
    .output(type({ 'data?': SubscriberSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersLists: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersListsId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
        'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
          'Whether to add, remove, or unsubscribe the users.',
        ),
        'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
        'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
          'confirmed, unconfirmed, or unsubscribed status.',
        ),
      }),
    )
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersBlocklist: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersIdBlocklist: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'query?': 'string',
        'ids?': type('number.integer[]').describe('The ids of the subscribers to be modified.'),
        'action?': type("'add' | 'remove' | 'unsubscribe'").describe(
          'Whether to add, remove, or unsubscribe the users.',
        ),
        'target_list_ids?': type('number.integer').describe('The ids of the lists to be modified.'),
        'status?': type("'confirmed' | 'unconfirmed' | 'unsubscribed'").describe(
          'confirmed, unconfirmed, or unsubscribed status.',
        ),
      }),
    )
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdExport: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SubscriberDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscribersIdBounces: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': type(BounceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubscribersIdBounces: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersIdOptin: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSubscribersQueryDelete: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryBlocklist: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSubscribersQueryLists: t.procedure
    .input(SubscriberQueryRequestSchema)
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
