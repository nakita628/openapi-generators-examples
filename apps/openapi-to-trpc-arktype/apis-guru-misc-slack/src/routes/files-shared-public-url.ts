import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

const t = initTRPC.create()

export const filesSharedPublicURLRouter = t.router({
  postFilesSharedPublicURL: t.procedure
    .output(
      type({ file: ObjsFileSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
        'Schema for successful response from files.sharedPublicURL method',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
