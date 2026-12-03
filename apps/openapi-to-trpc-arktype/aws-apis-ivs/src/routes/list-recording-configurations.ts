import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListRecordingConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListRecordingConfigurationsRouter = t.router({
  postListRecordingConfigurations: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListRecordingConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
