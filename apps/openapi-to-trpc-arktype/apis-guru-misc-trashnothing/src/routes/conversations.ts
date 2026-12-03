import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversationSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      type({
        'category?': 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 30',
        'num_messages?': 'number.integer >= 0 & number.integer <= 30',
        'include_num_unread?': 'number.integer',
        'device_pixel_ratio?': 'number',
      }),
    )
    .output(
      type({
        'conversations?': type(ConversationSchema).array(),
        'num_unread?': type('number.integer').describe(
          'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
        ),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsArchiveAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConversationsMarkAllRead: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConversationsSearch: t.procedure
    .input(
      type({
        search: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 30',
        'device_pixel_ratio?': 'number',
      }),
    )
    .output(
      type({
        'conversations?': type(ConversationSchema).array(),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'search?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(type({ conversation_id: 'string', message_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdArchive: t.procedure
    .input(type({ conversation_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdBlock: t.procedure
    .input(type({ conversation_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMarkRead: t.procedure
    .input(type({ conversation_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMessages: t.procedure
    .input(
      type({
        conversation_id: 'string',
        'page?': 'number.integer >= 1',
        'per_page?': 'number.integer >= 1 & number.integer <= 30',
        'device_pixel_ratio?': 'number',
        'include_conversation?': 'number.integer',
      }),
    )
    .output(
      type({
        'conversation?': ConversationSchema,
        'messages?': type(MessageSchema).array(),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(type({ conversation_id: 'string' }))
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReport: t.procedure
    .input(type({ conversation_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdUnarchive: t.procedure
    .input(type({ conversation_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdUnblock: t.procedure
    .input(type({ conversation_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
