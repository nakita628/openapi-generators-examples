import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsProfileApiV1ResourcesUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(SharedResourceSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
