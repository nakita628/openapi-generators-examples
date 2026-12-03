import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AthenaIntegrationsSetSchema } from '../components'

const t = initTRPC.create()

export const ActionGetFlowLogsIntegrationTemplateRouter = t.router({
  getActionGetFlowLogsIntegrationTemplate: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        FlowLogId: 'string',
        ConfigDeliveryS3DestinationArn: 'string',
        IntegrateService: type({
          'AthenaIntegrations?': type(AthenaIntegrationsSetSchema).and(
            type('unknown').describe('Information about the integration with Amazon Athena.'),
          ),
        }).describe('Describes service integrations with VPC Flow logs.'),
        Action: "'GetFlowLogsIntegrationTemplate'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetFlowLogsIntegrationTemplate: t.procedure
    .input(type({ Action: "'GetFlowLogsIntegrationTemplate'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
