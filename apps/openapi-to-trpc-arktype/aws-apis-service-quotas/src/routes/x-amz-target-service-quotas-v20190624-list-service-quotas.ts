import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListServiceQuotasResponseSchema, ServiceCodeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServiceQuotasRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListServiceQuotas: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ServiceCode: type(ServiceCodeSchema).and(
          type('unknown').describe('The service identifier.'),
        ),
      }),
    )
    .output(ListServiceQuotasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
