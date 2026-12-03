import { t, type UnwrapSchema } from 'elysia'
import { AthenaIntegrationsSetSchema } from '../../components/schemas'

export const ActionGetflowlogsintegrationtemplateModel = {
  GET_GetFlowLogsIntegrationTemplateQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    FlowLogId: t.String(),
    ConfigDeliveryS3DestinationArn: t.String(),
    IntegrateService: t.ObjectString(
      { AthenaIntegrations: t.Optional(t.Intersect([AthenaIntegrationsSetSchema, t.Unknown()])) },
      { description: 'Describes service integrations with VPC Flow logs.' },
    ),
    Action: t.Literal('GetFlowLogsIntegrationTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_GetFlowLogsIntegrationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetFlowLogsIntegrationTemplateQuery: t.Object({
    Action: t.Literal('GetFlowLogsIntegrationTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_GetFlowLogsIntegrationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetflowlogsintegrationtemplateModel = {
  [k in keyof typeof ActionGetflowlogsintegrationtemplateModel]: UnwrapSchema<
    (typeof ActionGetflowlogsintegrationtemplateModel)[k]
  >
}
