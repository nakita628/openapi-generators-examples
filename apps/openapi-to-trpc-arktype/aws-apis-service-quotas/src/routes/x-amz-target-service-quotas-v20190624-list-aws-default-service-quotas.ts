import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAWSDefaultServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotasRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListAWSDefaultServiceQuotas: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceCode: type(ServiceCodeSchema).and(
          type('unknown').describe('The service identifier.'),
        ),
      }),
    )
    .output(ListAWSDefaultServiceQuotasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
