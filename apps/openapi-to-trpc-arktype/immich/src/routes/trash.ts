import { initTRPC, TRPCError } from '@trpc/server'
import { BulkIdsDtoSchema, TrashResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const trashRouter = t.router({
  postTrashEmpty: t.procedure.output(TrashResponseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTrashRestore: t.procedure.output(TrashResponseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTrashRestoreAssets: t.procedure
    .input(BulkIdsDtoSchema)
    .output(TrashResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
