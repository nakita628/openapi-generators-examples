import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema,
  QuotaCodeSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuotaRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryByQuota: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          ServiceCode: type(ServiceCodeSchema).and(
            type('unknown').describe('The service identifier.'),
          ),
          QuotaCode: type(QuotaCodeSchema).and(type('unknown').describe('The quota identifier.')),
          'Status?': type(RequestStatusSchema).and(
            type('unknown').describe('The status value of the quota increase request.'),
          ),
        }),
      )
      .output(ListRequestedServiceQuotaChangeHistoryByQuotaResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
