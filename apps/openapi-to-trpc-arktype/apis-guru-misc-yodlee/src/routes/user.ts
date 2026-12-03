import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  UpdateUserRequestSchema,
  UserAccessTokensResponseSchema,
  UserDetailResponseSchema,
  UserRequestSchema,
  UserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(UserDetailResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUser: t.procedure.input(UpdateUserRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserAccessTokens: t.procedure
    .input(type({ appIds: 'string' }))
    .output(UserAccessTokensResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserRegister: t.procedure
    .input(UserRequestSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSamlLogin: t.procedure
    .input(type({ issuer: 'string', samlResponse: 'string', 'source?': 'string' }))
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUnregister: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
