import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExportInputSchema, DescribeExportOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeExportRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeExport: t.procedure
    .input(DescribeExportInputSchema)
    .output(DescribeExportOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
