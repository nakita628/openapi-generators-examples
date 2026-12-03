import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeSecretRequestSchema, DescribeSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerDescribeSecretRouter = t.router({
  postXAmzTargetSecretsmanagerDescribeSecret: t.procedure
    .input(DescribeSecretRequestSchema)
    .output(DescribeSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
