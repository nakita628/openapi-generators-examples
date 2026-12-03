import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PacerCredentialListResponseSchema,
  PacerCredentialRequestSchema,
  PacerCredentialSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const pacerCredentialRouter = t.router({
  getPacerCredential: t.procedure
    .input(type({ 'pageNumber?': 'number.integer >= 1' }))
    .output(PacerCredentialListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPacerCredential: t.procedure
    .input(PacerCredentialRequestSchema)
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCredentialPacerUserId: t.procedure
    .input(
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      }),
    )
    .output(PacerCredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePacerCredentialPacerUserId: t.procedure
    .input(
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
