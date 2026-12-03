import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CertificateStatusesSchema,
  FiltersSchema,
  ListCertificatesResponseSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCertificateManagerListCertificatesRouter = t.router({
  postXAmzTargetCertificateManagerListCertificates: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'NextToken?': 'string',
        'CertificateStatuses?': type(CertificateStatusesSchema).and(
          type('unknown').describe('Filter the certificate list by status value.'),
        ),
        'Includes?': type(FiltersSchema).and(
          type('unknown').describe(
            'Filter the certificate list. For more information, see the <a>Filters</a> structure.',
          ),
        ),
        'SortBy?': type(SortBySchema).and(
          type('unknown').describe(
            'Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.',
          ),
        ),
        'SortOrder?': type(SortOrderSchema).and(
          type('unknown').describe(
            'Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.',
          ),
        ),
      }),
    )
    .output(ListCertificatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
