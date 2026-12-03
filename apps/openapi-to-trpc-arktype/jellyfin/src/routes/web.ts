import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigurationPageInfoSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure.input(type({ 'name?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWebConfigurationPages: t.procedure
    .input(type({ 'enableInMainMenu?': 'boolean' }))
    .output(type(ConfigurationPageInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
