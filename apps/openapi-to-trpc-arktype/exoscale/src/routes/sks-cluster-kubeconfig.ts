import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sksClusterKubeconfigRouter = t.router({
  postSksClusterKubeconfigId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'ttl?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data > 0n || ctx.mustBe('more than 0'))
          .describe('Validity in seconds of the Kubeconfig user certificate (default: 30 days)'),
        user: type('string').describe(
          'User name in the generated Kubeconfig. The certificate present in the Kubeconfig will also have this name set for the CN field.',
        ),
        groups: type('string[]').describe(
          'List of roles. The certificate present in the Kubeconfig will have these roles set in the Org field.',
        ),
      }),
    )
    .output(type({ 'kubeconfig?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
