import { t, type UnwrapSchema } from 'elysia'
import {
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  DataflowEndpointConfigSchema,
  S3RecordingConfigSchema,
  StringSchema,
  TrackingConfigSchema,
  UplinkEchoConfigSchema,
} from '../../components/schemas'

export const ConfigModel = {
  ListConfigsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 0, maximum: 100 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
    ),
  }),
  ListConfigsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateConfigBody: t.Object({
    configData: t.Object(
      {
        antennaDownlinkConfig: t.Optional(t.Intersect([AntennaDownlinkConfigSchema, t.Unknown()])),
        antennaDownlinkDemodDecodeConfig: t.Optional(
          t.Intersect([AntennaDownlinkDemodDecodeConfigSchema, t.Unknown()]),
        ),
        antennaUplinkConfig: t.Optional(t.Intersect([AntennaUplinkConfigSchema, t.Unknown()])),
        dataflowEndpointConfig: t.Optional(
          t.Intersect([DataflowEndpointConfigSchema, t.Unknown()]),
        ),
        s3RecordingConfig: t.Optional(t.Intersect([S3RecordingConfigSchema, t.Unknown()])),
        trackingConfig: t.Optional(t.Intersect([TrackingConfigSchema, t.Unknown()])),
        uplinkEchoConfig: t.Optional(t.Intersect([UplinkEchoConfigSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
      },
    ),
    name: t.String({
      pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
      minLength: 1,
      maxLength: 256,
      description: 'Name of a <code>Config</code>.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'Tags assigned to a <code>Config</code>.',
      }),
    ),
  }),
  GetConfigParams: t.Object({
    configId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
    configType: t.UnionEnum(
      [
        'antenna-downlink',
        'antenna-downlink-demod-decode',
        'antenna-uplink',
        'dataflow-endpoint',
        'tracking',
        'uplink-echo',
        's3-recording',
      ],
      { default: undefined },
    ),
  }),
  GetConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigParams: t.Object({
    configId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
    configType: t.UnionEnum(
      [
        'antenna-downlink',
        'antenna-downlink-demod-decode',
        'antenna-uplink',
        'dataflow-endpoint',
        'tracking',
        'uplink-echo',
        's3-recording',
      ],
      { default: undefined },
    ),
  }),
  UpdateConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConfigBody: t.Object({
    configData: t.Object(
      {
        antennaDownlinkConfig: t.Optional(t.Intersect([AntennaDownlinkConfigSchema, t.Unknown()])),
        antennaDownlinkDemodDecodeConfig: t.Optional(
          t.Intersect([AntennaDownlinkDemodDecodeConfigSchema, t.Unknown()]),
        ),
        antennaUplinkConfig: t.Optional(t.Intersect([AntennaUplinkConfigSchema, t.Unknown()])),
        dataflowEndpointConfig: t.Optional(
          t.Intersect([DataflowEndpointConfigSchema, t.Unknown()]),
        ),
        s3RecordingConfig: t.Optional(t.Intersect([S3RecordingConfigSchema, t.Unknown()])),
        trackingConfig: t.Optional(t.Intersect([TrackingConfigSchema, t.Unknown()])),
        uplinkEchoConfig: t.Optional(t.Intersect([UplinkEchoConfigSchema, t.Unknown()])),
      },
      {
        description:
          '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
      },
    ),
    name: t.String({
      pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
      minLength: 1,
      maxLength: 256,
      description: 'Name of a <code>Config</code>.',
    }),
  }),
  DeleteConfigParams: t.Object({
    configId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 128,
    }),
    configType: t.UnionEnum(
      [
        'antenna-downlink',
        'antenna-downlink-demod-decode',
        'antenna-uplink',
        'dataflow-endpoint',
        'tracking',
        'uplink-echo',
        's3-recording',
      ],
      { default: undefined },
    ),
  }),
  DeleteConfigHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
