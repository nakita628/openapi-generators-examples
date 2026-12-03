import { t, type UnwrapSchema } from 'elysia'
import {
  LogLevelSchema,
  TagSchema,
  WirelessDeviceFrameInfoSchema,
  WirelessDeviceIdSchema,
  WirelessGatewayIdSchema,
} from '../../components/schemas'

export const NetworkAnalyzerConfigurationsModel = {
  ListNetworkAnalyzerConfigurationsQuery: t.Object({
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNetworkAnalyzerConfigurationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNetworkAnalyzerConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateNetworkAnalyzerConfigurationBody: t.Object({
    Name: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 1024,
      description: 'Name of the network analyzer configuration.',
    }),
    TraceContent: t.Optional(
      t.Object(
        {
          WirelessDeviceFrameInfo: t.Optional(WirelessDeviceFrameInfoSchema),
          LogLevel: t.Optional(LogLevelSchema),
        },
        { description: 'Trace content for your wireless gateway and wireless device resources.' },
      ),
    ),
    WirelessDevices: t.Optional(
      t.Array(WirelessDeviceIdSchema, {
        minItems: 0,
        maxItems: 250,
        description:
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
      }),
    ),
    WirelessGateways: t.Optional(
      t.Array(WirelessGatewayIdSchema, {
        description:
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
      }),
    ),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
  }),
  GetNetworkAnalyzerConfigurationParams: t.Object({
    ConfigurationName: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 1024,
      description: 'Name of the network analyzer configuration.',
    }),
  }),
  GetNetworkAnalyzerConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteNetworkAnalyzerConfigurationParams: t.Object({
    ConfigurationName: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 1024,
      description: 'Name of the network analyzer configuration.',
    }),
  }),
  DeleteNetworkAnalyzerConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNetworkAnalyzerConfigurationParams: t.Object({
    ConfigurationName: t.String({
      pattern: '[a-zA-Z0-9-_]+',
      minLength: 1,
      maxLength: 1024,
      description: 'Name of the network analyzer configuration.',
    }),
  }),
  UpdateNetworkAnalyzerConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateNetworkAnalyzerConfigurationBody: t.Object({
    TraceContent: t.Optional(
      t.Object(
        {
          WirelessDeviceFrameInfo: t.Optional(WirelessDeviceFrameInfoSchema),
          LogLevel: t.Optional(LogLevelSchema),
        },
        { description: 'Trace content for your wireless gateway and wireless device resources.' },
      ),
    ),
    WirelessDevicesToAdd: t.Optional(
      t.Array(WirelessDeviceIdSchema, {
        minItems: 0,
        maxItems: 250,
        description:
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
      }),
    ),
    WirelessDevicesToRemove: t.Optional(
      t.Array(WirelessDeviceIdSchema, {
        minItems: 0,
        maxItems: 250,
        description:
          'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
      }),
    ),
    WirelessGatewaysToAdd: t.Optional(
      t.Array(WirelessGatewayIdSchema, {
        description:
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
      }),
    ),
    WirelessGatewaysToRemove: t.Optional(
      t.Array(WirelessGatewayIdSchema, {
        description:
          'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
      }),
    ),
    Description: t.Optional(
      t.String({ maxLength: 2048, description: 'The description of the new resource.' }),
    ),
  }),
} as const

export type NetworkAnalyzerConfigurationsModel = {
  [k in keyof typeof NetworkAnalyzerConfigurationsModel]: UnwrapSchema<
    (typeof NetworkAnalyzerConfigurationsModel)[k]
  >
}
