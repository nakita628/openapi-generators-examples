import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeServiceIntegrationResponseSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
  OpsCenterIntegrationConfigSchema,
  UpdateServiceIntegrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const serviceIntegrationsRouter = t.router({
  getServiceIntegrations: t.procedure.output(DescribeServiceIntegrationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServiceIntegrations: t.procedure
    .input(
      type({
        ServiceIntegration: type({
          'OpsCenter?': OpsCenterIntegrationConfigSchema,
          'LogsAnomalyDetection?': type(LogsAnomalyDetectionIntegrationConfigSchema).and(
            type('unknown').describe(
              ' Information about whether DevOps Guru is configured to perform log anomaly detection on Amazon CloudWatch log groups. ',
            ),
          ),
        }).describe(
          ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
        ),
      }),
    )
    .output(UpdateServiceIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
