import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelSchema,
  ConversationIdSchema,
  DisplayNameSchema,
  DisplayNameUserSchema,
  HrefSchema,
  HrefUserSchema,
  ImageUrlSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  TimestampSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(
      type(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema, 'name?': NameUserSchema })).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }).describe('Create a Member in invite state '),
    )
    .output(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'href?': 'string', 'id?': UserIdSchema, 'name?': NameUserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      type({
        user_id: 'string',
        'channels?': ChannelSchema,
        'display_name?': DisplayNameUserSchema,
        'image_url?': ImageUrlSchema,
        'name?': NameUserSchema,
      }),
    )
    .output(type({ 'href?': HrefUserSchema, 'id?': UserIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({}).describe('Empty JSON payload'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdConversations: t.procedure
    .input(type({ user_id: 'string' }))
    .output(
      type(
        type({
          'display_name?': DisplayNameSchema,
          'href?': HrefSchema,
          'id?': ConversationIdSchema,
          'image_url?': ImageUrlSchema,
          'member_id?': MemberIdSchema,
          'name?': NameConversationSchema,
          'sequence_number?': type('number.integer').describe(
            "the id of the last event of the conversation (event's id is an incremental number",
          ),
          'state?': MemberStateSchema,
          'timestamp?': type({ 'created?': TimestampSchema }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
