import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StoredValueIssueRequestSchema, StoredValueIssueResponseSchema } from '../components'

const t = initTRPC.create()

export const issueRouter = t.router({
  postIssue: t.procedure
    .input(Schema.toStandardSchemaV1(StoredValueIssueRequestSchema))
    .output(Schema.toStandardSchemaV1(StoredValueIssueResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
