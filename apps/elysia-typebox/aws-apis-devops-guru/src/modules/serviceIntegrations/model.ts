import { t, type UnwrapSchema } from 'elysia'
import {
  LogsAnomalyDetectionIntegrationConfigSchema,
  OpsCenterIntegrationConfigSchema,
} from '../../components/schemas'

export const ServiceIntegrationsModel = {
  DescribeServiceIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateServiceIntegrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateServiceIntegrationBody: t.Object({
    ServiceIntegration: t.Object(
      {
        OpsCenter: t.Optional(OpsCenterIntegrationConfigSchema),
        LogsAnomalyDetection: t.Optional(
          t.Intersect([LogsAnomalyDetectionIntegrationConfigSchema, t.Unknown()]),
        ),
      },
      {
        description:
          ' Information about updating the integration status of an Amazon Web Services service, such as Amazon Web Services Systems Manager, with DevOps Guru. ',
      },
    ),
  }),
} as const

export type ServiceIntegrationsModel = {
  [k in keyof typeof ServiceIntegrationsModel]: UnwrapSchema<(typeof ServiceIntegrationsModel)[k]>
}
