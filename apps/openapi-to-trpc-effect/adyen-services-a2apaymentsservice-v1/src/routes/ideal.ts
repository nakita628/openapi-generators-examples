import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(IdealAuthLinkRequestSchema))
    .output(Schema.toStandardSchemaV1(IdealAuthLinkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdealProfileAuthenticate: t.procedure
    .input(Schema.toStandardSchemaV1(IdealAuthenticateRequestSchema))
    .output(Schema.toStandardSchemaV1(IdealAuthenticateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdealProfileRegister: t.procedure
    .input(Schema.toStandardSchemaV1(ProfileRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(ProfileRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
