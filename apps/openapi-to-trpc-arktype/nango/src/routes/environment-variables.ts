import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const environmentVariablesRouter = t.router({
  getEnvironmentVariables: t.procedure
    .output(
      type(
        type({
          'name?': type('string').describe('The name of the environment variable'),
          'value?': type('string').describe('The value of the environment variable'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
