import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConfigurationPageInfoSchema, ConfigurationPageTypeSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(type({ 'name?': type('string | null').describe('The name of the page.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(
      type({
        'enableInMainMenu?': type('boolean | null').describe('Whether to enable in the main menu.'),
        'pageType?': ConfigurationPageTypeSchema,
      }),
    )
    .output(type(ConfigurationPageInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
