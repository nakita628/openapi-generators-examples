import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointGetConversationsIDMessagesSchema,
  EndpointGetConversationsIDSchema,
  EndpointGetConversationsIDStatusesSchema,
  EndpointGetConversationsStatusesSchema,
  EndpointPatchConversationsIDStatusesSchema,
  EndpointPostConversationsIDMessagesSchema,
  EndpointPostConversationsIDSchedulesSchema,
  EndpointPostConversationsIDSearchesSchema,
  EndpointPostConversationsSchedulesSchema,
  EndpointPostConversationsSearchesSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsSchedules: t.procedure
    .output(EndpointPostConversationsSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSearches: t.procedure
    .output(EndpointPostConversationsSearchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsStatuses: t.procedure
    .input(
      type({
        'filter?': "'new' | 'introductions' | 'unreplied' | 'notifications'",
        'include_archived?': 'boolean',
        'bubbled?': 'boolean',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetConversationsStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsID: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetConversationsIDSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIDMessages: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'gt_message_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'exclude_self?': 'boolean',
        'date?': 'string',
        'bubbled?': 'boolean',
        'record_seen?': 'boolean',
        'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(EndpointGetConversationsIDMessagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDMessages: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPostConversationsIDMessagesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDSchedules: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointPostConversationsIDSchedulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIDSearches: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointPostConversationsIDSearchesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIDStatuses: t.procedure
    .input(
      type({
        ID: type(
          type(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .output(EndpointGetConversationsIDStatusesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsIDStatuses: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPatchConversationsIDStatusesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
