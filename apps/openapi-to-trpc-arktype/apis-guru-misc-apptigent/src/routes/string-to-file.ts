import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InputStringToFileSchema } from '../components'

const t = initTRPC.create()

export const StringToFileRouter = t.router({
  postStringToFile: t.procedure
    .input(InputStringToFileSchema)
    .output(type('File'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
