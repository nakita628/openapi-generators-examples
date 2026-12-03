import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListCertificateAuthoritiesResponseSchema, ResourceOwnerSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAListCertificateAuthoritiesRouter = t.router({
  postXAmzTargetACMPrivateCAListCertificateAuthorities: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'ResourceOwner?': type(ResourceOwnerSchema).and(
          type('unknown').describe(
            'Use this parameter to filter the returned set of certificate authorities based on their owner. The default is SELF.',
          ),
        ),
      }),
    )
    .output(ListCertificateAuthoritiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
