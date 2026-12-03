import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AppSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsUpdatenotificationApiApiVersionApplistNewVersion: t.procedure
    .input(type({ apiVersion: "'v1'", newVersion: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ missing: type(AppSchema).array(), available: type(AppSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUpdatenotificationApiApiVersionChangelogAppId: t.procedure
    .input(type({ apiVersion: "'v1'", appId: 'string', 'version?': 'string | null' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ appName: 'string', content: 'string', version: 'string' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
