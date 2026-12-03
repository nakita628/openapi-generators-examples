import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeResourceRouter = t.router({
  postDescribeResource: t.procedure
    .input(type({ ResourceArn: type('string').describe('The resource ARN.') }))
    .output(DescribeResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
