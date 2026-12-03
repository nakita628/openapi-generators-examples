import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListRequestedServiceQuotaChangeHistoryResponseSchema,
  RequestStatusSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistoryRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624ListRequestedServiceQuotaChangeHistory: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          'ServiceCode?': type(ServiceCodeSchema).and(
            type('unknown').describe('The service identifier.'),
          ),
          'Status?': type(RequestStatusSchema).and(
            type('unknown').describe('The status of the quota increase request.'),
          ),
        }),
      )
      .output(ListRequestedServiceQuotaChangeHistoryResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
