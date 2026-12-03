import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable: t.procedure
    .input(type({ themeId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: t.procedure
    .input(type({ themeId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
