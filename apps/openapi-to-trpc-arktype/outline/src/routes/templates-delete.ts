import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const templatesDeleteRouter = t.router({
  postTemplatesDelete: t.procedure
    .input(
      type({
        id: type('string').describe(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
