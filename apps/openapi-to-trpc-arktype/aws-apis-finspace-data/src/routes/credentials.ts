import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetProgrammaticAccessCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const credentialsRouter = t.router({
  getCredentialsProgrammaticEnvironmentId: t.procedure
    .input(
      type({
        'durationInMinutes?': 'number.integer >= 60 & number.integer <= 720',
        environmentId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 26 || ctx.mustBe('at most 26 characters')),
      }),
    )
    .output(GetProgrammaticAccessCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
