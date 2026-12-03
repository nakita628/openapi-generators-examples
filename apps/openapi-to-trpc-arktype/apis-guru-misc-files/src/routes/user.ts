import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiKeyEntitySchema,
  GroupUserEntitySchema,
  PublicKeyEntitySchema,
  UserEntitySchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  patchUser: t.procedure.output(UserEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserApiKeys: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
      }),
    )
    .output(type(ApiKeyEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserApiKeys: t.procedure.output(ApiKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserGroups: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'group_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(GroupUserEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPublicKeys: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(PublicKeyEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserPublicKeys: t.procedure.output(PublicKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
