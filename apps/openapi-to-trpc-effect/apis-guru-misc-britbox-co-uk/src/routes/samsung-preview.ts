import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SamsungPreviewSchema } from '../components'

const t = initTRPC.create()

export const samsungPreviewRouter = t.router({
  getSamsungPreview: t.procedure
    .output(Schema.toStandardSchemaV1(SamsungPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
