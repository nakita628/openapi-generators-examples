import { t, type UnwrapSchema } from 'elysia'
import {
  CustomerManagedChannelS3StorageSchema,
  RetentionPeriodInDaysSchema,
  ServiceManagedChannelS3StorageSchema,
  TagSchema,
  UnlimitedRetentionPeriodSchema,
} from '../../components/schemas'

export const ChannelsModel = {
  ListChannelsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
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
    channelName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
      description: 'The name of the channel.',
    }),
    channelStorage: t.Optional(
      t.Object(
        {
          serviceManagedS3: t.Optional(
            t.Intersect([ServiceManagedChannelS3StorageSchema, t.Unknown()]),
          ),
          customerManagedS3: t.Optional(
            t.Intersect([CustomerManagedChannelS3StorageSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        },
      ),
    ),
    retentionPeriod: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
          numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
        },
        { description: 'How long, in days, message data is kept.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'Metadata which can be used to manage the channel.',
      }),
    ),
  }),
  DescribeChannelParams: t.Object({
    channelName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DescribeChannelQuery: t.Object({ includeStatistics: t.Optional(t.Boolean()) }),
  DescribeChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateChannelParams: t.Object({
    channelName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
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
    channelStorage: t.Optional(
      t.Object(
        {
          serviceManagedS3: t.Optional(
            t.Intersect([ServiceManagedChannelS3StorageSchema, t.Unknown()]),
          ),
          customerManagedS3: t.Optional(
            t.Intersect([CustomerManagedChannelS3StorageSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        },
      ),
    ),
    retentionPeriod: t.Optional(
      t.Object(
        {
          unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
          numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
        },
        { description: 'How long, in days, message data is kept.' },
      ),
    ),
  }),
  DeleteChannelParams: t.Object({
    channelName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  DeleteChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SampleChannelDataParams: t.Object({
    channelName: t.String({
      pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
      minLength: 1,
      maxLength: 128,
    }),
  }),
  SampleChannelDataQuery: t.Object({
    maxMessages: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
    startTime: t.Optional(t.Date()),
    endTime: t.Optional(t.Date()),
  }),
  SampleChannelDataHeaders: t.Object({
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
