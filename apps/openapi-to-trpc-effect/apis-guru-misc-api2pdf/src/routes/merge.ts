import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiResponseSuccessSchema, MergeRequestSchema } from '../components'

const t = initTRPC.create()

export const mergeRouter = t.router({
  postMerge: t.procedure
    .input(Schema.toStandardSchemaV1(MergeRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiResponseSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
