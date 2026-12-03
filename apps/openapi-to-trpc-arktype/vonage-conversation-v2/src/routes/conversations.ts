import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllEventsSchema, ConversationListSchema, MemberListSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      type({
        'page_size?': 'number.integer <= 100',
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
        'date_start?': 'string',
        'date_end?': 'string',
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'conversations?': type(ConversationListSchema)
              .array()
              .describe('List of conversations matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'cursor?': type('string').describe('Current cursor'),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEvents: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'page_size?': 'number.integer <= 100',
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
        'start_id?': 'string',
        'end_id?': 'string',
        'event_type?': 'string',
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'events?': type(AllEventsSchema)
              .array()
              .describe('List of events matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembers: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'page_size?': 'number.integer <= 100',
        'order?': "'asc' | 'desc'",
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        '_embedded?': type({
          'data?': type({
            'members?': type(MemberListSchema)
              .array()
              .describe('List of members matching the provided filter'),
          }),
        }),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'next?': type({ 'href?': 'string' }),
          'prev?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'page_size?': type('number.integer').describe(
          'The number of results returned on this page',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
