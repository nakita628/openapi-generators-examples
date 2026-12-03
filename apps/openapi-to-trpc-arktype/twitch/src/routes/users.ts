import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetUserActiveExtensionsResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUsersResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'id?': 'string[]', 'login?': 'string[]' }))
    .output(GetUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsers: t.procedure
    .input(type({ 'description?': 'string' }))
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersBlocks: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetUserBlockListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersBlocks: t.procedure
    .input(
      type({
        target_user_id: 'string',
        'source_context?': "'chat' | 'whisper'",
        'reason?': "'harassment' | 'spam' | 'other'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersBlocks: t.procedure.input(type({ target_user_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtensionsList: t.procedure.output(GetUserExtensionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtensions: t.procedure
    .input(type({ 'user_id?': 'string' }))
    .output(GetUserActiveExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersExtensions: t.procedure
    .input(UpdateUserExtensionsBodySchema)
    .output(UpdateUserExtensionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
