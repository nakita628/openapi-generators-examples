import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTestCardRangesRequestSchema, CreateTestCardRangesResultSchema } from '../components'

const t = initTRPC.create()

export const createTestCardRangesRouter = t.router({
  postCreateTestCardRanges: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTestCardRangesRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTestCardRangesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
