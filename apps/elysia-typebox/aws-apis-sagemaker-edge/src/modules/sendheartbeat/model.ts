import { t, type UnwrapSchema } from 'elysia'
import {
  DeploymentModelsSchema,
  EdgeMetricSchema,
  EntityNameSchema,
  ModelSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'

export const SendheartbeatModel = {
  SendHeartbeatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SendHeartbeatBody: t.Object({
    AgentMetrics: t.Optional(
      t.Array(EdgeMetricSchema, {
        description:
          'For internal use. Returns a list of SageMaker Edge Manager agent operating metrics.',
      }),
    ),
    Models: t.Optional(
      t.Array(ModelSchema, { description: 'Returns a list of models deployed on the the device.' }),
    ),
    AgentVersion: t.String({
      pattern: '[a-zA-Z0-9\\ \\_\\.]+',
      minLength: 1,
      maxLength: 64,
      description: 'Returns the version of the agent.',
    }),
    DeviceName: t.String({
      pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
      minLength: 1,
      maxLength: 63,
      description: 'The unique name of the device.',
    }),
    DeviceFleetName: t.String({
      pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
      minLength: 1,
      maxLength: 63,
      description: 'The name of the fleet that the device belongs to.',
    }),
    DeploymentResult: t.Optional(
      t.Object(
        {
          DeploymentName: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
          DeploymentStatus: t.Optional(t.Intersect([EntityNameSchema, t.Unknown()])),
          DeploymentStatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          DeploymentStartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
          DeploymentEndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
          DeploymentModels: t.Optional(t.Intersect([DeploymentModelsSchema, t.Unknown()])),
        },
        {
          description:
            'Information about the result of a deployment on an edge device that is registered with SageMaker Edge Manager.',
        },
      ),
    ),
  }),
} as const

export type SendheartbeatModel = {
  [k in keyof typeof SendheartbeatModel]: UnwrapSchema<(typeof SendheartbeatModel)[k]>
}
