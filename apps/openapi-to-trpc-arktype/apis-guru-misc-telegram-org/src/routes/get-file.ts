import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

const t = initTRPC.create()

export const getFileRouter = t.router({
  postGetFile: t.procedure
    .input(type({ file_id: type('string').describe('File identifier to get info about') }))
    .output(type({ ok: 'boolean', result: FileSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
