import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeCertificatesResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeCertificatesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeCertificates: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        'Filters?': type(FilterListSchema).and(
          type('unknown').describe(
            'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
          ),
        ),
      }),
    )
    .output(DescribeCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
