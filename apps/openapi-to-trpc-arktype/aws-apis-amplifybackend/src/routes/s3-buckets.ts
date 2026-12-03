import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListS3BucketsResponseSchema } from '../components'

const t = initTRPC.create()

export const s3BucketsRouter = t.router({
  postS3Buckets: t.procedure
    .input(type({ 'nextToken?': type('string').describe('Reserved for future use.') }))
    .output(ListS3BucketsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
