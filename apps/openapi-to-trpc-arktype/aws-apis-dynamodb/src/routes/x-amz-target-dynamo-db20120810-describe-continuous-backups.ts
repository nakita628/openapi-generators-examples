import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeContinuousBackupsInputSchema,
  DescribeContinuousBackupsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeContinuousBackupsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeContinuousBackups: t.procedure
    .input(DescribeContinuousBackupsInputSchema)
    .output(DescribeContinuousBackupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
