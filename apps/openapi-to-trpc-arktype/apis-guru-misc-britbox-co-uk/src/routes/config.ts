import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppConfigSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(
      type({
        'include?': type(
          "'classification' | 'playback' | 'sitemap' | 'navigation' | 'subscription' | 'general' | 'display' | 'i18n' | 'linear'",
        ).array(),
        'system?': 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(AppConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
