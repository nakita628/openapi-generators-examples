import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetConfigurationResponseSchema, TagQueryConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationRouter = t.router({
  getConfiguration: t.procedure.output(GetConfigurationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putConfiguration: t.procedure
    .input(
      type({
        configuration: type({
          'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
            type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
          ),
        }).describe(' Includes all of the AppRegistry settings. '),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
