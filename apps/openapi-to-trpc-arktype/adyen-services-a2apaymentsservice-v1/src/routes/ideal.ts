import { initTRPC, TRPCError } from '@trpc/server'
import {
  IdealAuthLinkRequestSchema,
  IdealAuthLinkResponseSchema,
  IdealAuthenticateRequestSchema,
  IdealAuthenticateResponseSchema,
  ProfileRegistrationRequestSchema,
  ProfileRegistrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const idealRouter = t.router({
  postIdealProfileAuthLink: t.procedure
    .input(IdealAuthLinkRequestSchema)
    .output(IdealAuthLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdealProfileAuthenticate: t.procedure
    .input(IdealAuthenticateRequestSchema)
    .output(IdealAuthenticateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdealProfileRegister: t.procedure
    .input(ProfileRegistrationRequestSchema)
    .output(ProfileRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
