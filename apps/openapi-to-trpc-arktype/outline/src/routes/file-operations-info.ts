import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const fileOperationsInfoRouter = t.router({
  postFileOperationsInfo: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
    .output(type({ 'data?': FileOperationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
