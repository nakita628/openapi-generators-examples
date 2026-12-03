import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MountSchema, OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesExternalApiV1Mounts: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(MountSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
