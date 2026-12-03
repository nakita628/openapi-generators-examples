import { initTRPC, TRPCError } from '@trpc/server'
import { ChecksumIndexSchema } from '../components'

const t = initTRPC.create()

export const checksumJsonRouter = t.router({
  getChecksumJson: t.procedure.output(ChecksumIndexSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
