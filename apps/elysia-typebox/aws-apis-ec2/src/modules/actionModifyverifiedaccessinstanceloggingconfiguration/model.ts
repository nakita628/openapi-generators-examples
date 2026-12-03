import { t, type UnwrapSchema } from 'elysia'
import {
  VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema,
  VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema,
  VerifiedAccessLogS3DestinationOptionsSchema,
} from '../../components/schemas'

export const ActionModifyverifiedaccessinstanceloggingconfigurationModel = {
  GET_ModifyVerifiedAccessInstanceLoggingConfigurationQuery: t.Object({
    VerifiedAccessInstanceId: t.String(),
    AccessLogs: t.ObjectString(
      {
        S3: t.Optional(t.Intersect([VerifiedAccessLogS3DestinationOptionsSchema, t.Unknown()])),
        CloudWatchLogs: t.Optional(
          t.Intersect([VerifiedAccessLogCloudWatchLogsDestinationOptionsSchema, t.Unknown()]),
        ),
        KinesisDataFirehose: t.Optional(
          t.Intersect([VerifiedAccessLogKinesisDataFirehoseDestinationOptionsSchema, t.Unknown()]),
        ),
      },
      { description: 'Describes the destinations for Verified Access logs.' },
    ),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVerifiedAccessInstanceLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVerifiedAccessInstanceLoggingConfigurationQuery: t.Object({
    Action: t.Literal('ModifyVerifiedAccessInstanceLoggingConfiguration'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVerifiedAccessInstanceLoggingConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyverifiedaccessinstanceloggingconfigurationModel = {
  [k in keyof typeof ActionModifyverifiedaccessinstanceloggingconfigurationModel]: UnwrapSchema<
    (typeof ActionModifyverifiedaccessinstanceloggingconfigurationModel)[k]
  >
}
