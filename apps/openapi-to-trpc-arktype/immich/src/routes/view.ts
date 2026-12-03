import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssetResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const viewRouter = t.router({
  getViewFolder: t.procedure
    .input(type({ path: 'string' }))
    .output(type(AssetResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getViewFolderUniquePaths: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
