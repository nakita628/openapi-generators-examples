import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ChannelsModel = {
  ConfigureLogsParams: t.Object({ id: t.String() }),
  ConfigureLogsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ConfigureLogsBody: t.Object({
    egressAccessLogs: t.Optional(
      t.Object(
        { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Configure egress access logging.' },
      ),
    ),
    ingressAccessLogs: t.Optional(
      t.Object(
        { LogGroupName: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
        { description: 'Configure ingress access logging.' },
      ),
    ),
  }),
  ListChannelsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    nextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChannelsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateChannelBody: t.Object({
    description: t.Optional(t.String({ description: 'A short text description of the Channel.' })),
    id: t.String({
      description:
        'The ID of the Channel. The ID must be unique within the region and it\ncannot be changed after a Channel is created.\n',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringSchema, {
        description: 'A collection of tags associated with a resource',
      }),
    ),
  }),
  DescribeChannelParams: t.Object({ id: t.String() }),
  DescribeChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelParams: t.Object({ id: t.String() }),
  UpdateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelBody: t.Object({
    description: t.Optional(t.String({ description: 'A short text description of the Channel.' })),
  }),
  DeleteChannelParams: t.Object({ id: t.String() }),
  DeleteChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RotateChannelCredentialsParams: t.Object({ id: t.String() }),
  RotateChannelCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RotateIngestEndpointCredentialsParams: t.Object({
    id: t.String(),
    ingest_endpoint_id: t.String(),
  }),
  RotateIngestEndpointCredentialsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
