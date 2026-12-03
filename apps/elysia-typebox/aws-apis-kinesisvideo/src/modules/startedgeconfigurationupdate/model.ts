import { t, type UnwrapSchema } from 'elysia'
import {
  DeletionConfigSchema,
  HubDeviceArnSchema,
  RecorderConfigSchema,
  UploaderConfigSchema,
} from '../../components/schemas'

export const StartedgeconfigurationupdateModel = {
  StartEdgeConfigurationUpdateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartEdgeConfigurationUpdateBody: t.Object({
    StreamName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.-]+',
        minLength: 1,
        maxLength: 256,
        description:
          'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    StreamARN: t.Optional(
      t.String({
        pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
        minLength: 1,
        maxLength: 1024,
        description:
          ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      }),
    ),
    EdgeConfig: t.Object(
      {
        HubDeviceArn: t.Optional(t.Intersect([HubDeviceArnSchema, t.Unknown()])),
        RecorderConfig: t.Optional(t.Intersect([RecorderConfigSchema, t.Unknown()])),
        UploaderConfig: t.Optional(t.Intersect([UploaderConfigSchema, t.Unknown()])),
        DeletionConfig: t.Optional(t.Intersect([DeletionConfigSchema, t.Unknown()])),
      },
      {
        description:
          "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
      },
    ),
  }),
} as const

export type StartedgeconfigurationupdateModel = {
  [k in keyof typeof StartedgeconfigurationupdateModel]: UnwrapSchema<
    (typeof StartedgeconfigurationupdateModel)[k]
  >
}
