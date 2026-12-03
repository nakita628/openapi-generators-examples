import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AwsRegionSchema,
  ListServiceQuotaIncreaseRequestsInTemplateResponseSchema,
  ServiceCodeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplateRouter =
  t.router({
    postXAmzTargetServiceQuotasV20190624ListServiceQuotaIncreaseRequestsInTemplate: t.procedure
      .input(
        type({
          'MaxResults?': 'string',
          'NextToken?': 'string',
          'ServiceCode?': type(ServiceCodeSchema).and(
            type('unknown').describe('The service identifier.'),
          ),
          'AwsRegion?': type(AwsRegionSchema).and(type('unknown').describe('The AWS Region.')),
        }),
      )
      .output(ListServiceQuotaIncreaseRequestsInTemplateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
