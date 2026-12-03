import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLastBlockNumberSchema } from '../components'

const t = initTRPC.create()

export const getLastBlockNumberRouter = t.router({
  postGetLastBlockNumber: t.procedure
    .output(Schema.toStandardSchemaV1(GetLastBlockNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
